import { useEffect, useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { useDebouncedSearch } from "../hooks/useDebouncedSearch";
import type { SalesProduct } from "../modules/sales/types";
import { getProducts } from "../modules/products/service";
import { useBusiness } from "../modules/business/context";
import { getAsset } from "../modules/assets/asset.service";

export default function SaleNewPage() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<SalesProduct[]>([]);
  const [orderItems, setOrderItems] = useState<SalesProduct[]>([]);
  const [view, setView] = useState<'list' | 'grid'>('list');
  const PAGE_SIZE = 10;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const debouncedSearch = useDebouncedSearch(search, 300);
  const [productListLength, setProductListLength] = useState(0);
  const [isFetching, setIsFetching] = useState(false);

  const { business } = useBusiness();
  const currency = business?.currency ?? 'RD$';

  useEffect(() => {
    let canceled = false;

    // Only fetch if not all products are loaded
    if (products.length >= productListLength && productListLength > 0) return;

    // Skip fetch if initial fetch already done for visibleCount
    if (products.length > 0 && visibleCount <= products.length) return;

    getProducts(visibleCount, debouncedSearch).then((data) => {
      if (canceled) return;

      const newProducts = [data.products].flat().map(p => ({ ...p, qty: 1 })) as SalesProduct[];
      setProducts(newProducts);
      setProductListLength(data.pagination.total);
      setIsFetching(false);
    });

    return () => { canceled = true; };
  }, [visibleCount, productListLength]);

  useEffect(() => {
    let canceled = false;
    // Always fetch products whenever visibleCount changes, including empty search

    setIsFetching(true);
    getProducts(visibleCount, debouncedSearch).then((data) => {
      if (canceled) return;

      setProducts(data.products.map(p => ({ ...p, qty: 1 })));
      setProductListLength(data.pagination.total);
      setIsFetching(false);
    });
    return () => { canceled = true; };
  }, [debouncedSearch]);

  const filteredProducts = useMemo(() => {
    const base = debouncedSearch
      ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          p.code.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
      : products;

    return base.slice(0, visibleCount);
  }, [products, debouncedSearch, visibleCount]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch]);

  const addItem = (product: SalesProduct) => {
    setOrderItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number | string, qty: number) => {
    setOrderItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id: number | string) => {
    setOrderItems((prev) => prev.filter((i) => i.id !== id));
  };

  const cancelOrder = () => {
    setOrderItems([]);
  };

  const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const formatAmount = (value: number) => {
    return value.toFixed(2);
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 420px',
        gap: 16,
        height: '100%',
        alignItems: 'stretch',
        overflow: 'auto',
      }}
    >
      <Card style={{ height: '100%', overflow: 'auto' }}>
        <CardContent style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto' }}>
          <h2 style={{ marginBottom: 8 }}>Productos</h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '1px solid #e5e7eb',
              borderRadius: 8,
              padding: '10px 15px',
              background: '#fff',
            }}
          >
            <span style={{ opacity: 0.6 }}>🔍</span>
            <Input
              placeholder="Buscar por nombre o código"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', paddingLeft: 0, paddingRight: 0 }}
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setVisibleCount(PAGE_SIZE);
                }}
                title="Limpiar búsqueda"
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: 16,
                  opacity: 0.6,
                }}
              >
                ✕
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 8, marginBottom: 8, justifyContent: 'flex-end' }}>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setView('list')}
              disabled={view === 'list'}
            >
              <img src={getAsset('icons.list')} alt="List View" style={{ width: 24, height: 24 }} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setView('grid')}
              disabled={view === 'grid'}
            >
              <img src={getAsset('icons.grid')} alt="Grid View" style={{ width: 24, height: 24 }} />
            </Button>
          </div>

          <div
            onScroll={(e) => {
              const el = e.currentTarget;
              if (!isFetching && el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
                setIsFetching(true);
                setVisibleCount((prev) => prev + PAGE_SIZE);
              }
            }}
            style={
              view === 'grid'
                ? {
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                  gap: 12,
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  flex: 1,
                  position: 'relative',
                }
                : {
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  flex: 1,
                  position: 'relative',
                }
            }
          >
            {filteredProducts.length === 0 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0.6,
                  padding: 24,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>
                  No se encontraron productos
                </div>
                <div style={{ fontSize: 14 }}>
                  Intenta con otro nombre o código
                </div>
              </div>
            )}
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => addItem(p)}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 6,
                  padding: 8,
                  cursor: 'pointer',
                  display: 'flex',
                  gap: 12,
                  flexDirection: view === 'grid' ? 'column' : 'row',
                }}
              >
                <img src={p.imageURL || getAsset('product.placeholder')} alt={p.name} style={{
                  objectFit: 'cover',
                  borderRadius: 6,
                  aspectRatio: 1,
                  ...(view === 'grid' ? { width: '100%' } : { height: 100 })
                }} />
                <div style={{ padding: '8px' }}>
                  <div
                    style={{
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '100%',
                    }}
                    title={p.name}
                  >
                    {p.name}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>{p.code}</div>
                  <div style={{ fontWeight: 600 }}>{currency} {formatAmount(p.price)}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <aside style={{ position: 'sticky', top: 16, height: '100%' }}>
        <Card style={{ height: '100%' }}>
          <CardContent style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h2 style={{ marginBottom: 12 }}>Venta actual</h2>

            {orderItems.length === 0 && (
              <div>
                No hay productos agregados
              </div>
            )}

            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
              {orderItems.map((i) => (
                <div
                  key={i.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto',
                    gap: 0,
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: 8,
                    paddingLeft: 0,
                    borderRadius: 6,
                    border: '1px solid #e5e7eb',
                    position: 'relative',
                  }}
                  className="order-item"
                >
                  <Button
                    variant="ghost"
                    onClick={() => removeItem(i.id)}
                  >
                    <img src={getAsset('icons.x')} alt="Remove" width={32} height={32} />
                  </Button>
                  <div>
                    <div
                      style={{
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '100%',
                      }}
                      title={i.name}
                    >
                      {i.name}
                    </div>
                    <div style={{ fontSize: 12, opacity: 0.7 }}>
                      {i.qty} × {currency} {formatAmount(i.price)}
                    </div>
                  </div>
                  <div style={{ minWidth: 120, textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <Input
                      type="counter"
                      value={i.qty}
                      onChange={(e) => {
                        const newValue = parseInt(e.target.value, 10);
                        if (!isNaN(newValue)) {
                          updateQty(i.id, newValue);
                        }
                      }}
                    />
                    <div style={{ fontWeight: 600 }}>
                      {currency} {formatAmount(i.price * i.qty)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 600,
                marginTop: 12,
              }}
            >
              <span>Total</span>
              <span>{currency} {formatAmount(total)}</span>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <Button
                variant='default'
                disabled={!orderItems.length}
                onClick={cancelOrder}
                style={{ paddingLeft: 30, paddingRight: 30 }}
              >
                Cancelar
              </Button>
              <Button style={{ flex: 1 }} disabled={!orderItems.length} variant="primary">
                Procesar Venta
              </Button>
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
