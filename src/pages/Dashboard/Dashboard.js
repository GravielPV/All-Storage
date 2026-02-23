import React, { useCallback } from 'react';
import './Dashboard.css';
import useProducts from '../../hooks/useProducts';
import useFilteredProducts from '../../hooks/useFilteredProducts';
import { useProductContext } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import SearchBar from '../../components/ui/SearchBar';
import Loader from '../../components/ui/Loader';
import ErrorMessage from '../../components/ui/ErrorMessage';
import FilterPanel from '../../components/product/FilterPanel';
import ProductGrid from '../../components/product/ProductGrid';
import ProductModal from '../../components/product/ProductModal';
import { FiGrid, FiList, FiPackage, FiDollarSign, FiTrendingUp, FiShoppingBag } from 'react-icons/fi';

const Dashboard = () => {
  const { products, categories, loading, error, fetchProducts } = useProducts();
  const {
    processedProducts,
    filters,
    sortBy,
    searchInput,
    setFilter,
    resetFilters,
    setSortBy,
    handleSearchChange,
    totalCount,
    filteredCount,
  } = useFilteredProducts(products);

  const { viewMode, setViewMode, selectedProduct, setSelectedProduct } = useProductContext();
  const { cartCount, cartTotal } = useCart();

  const handleViewProduct = useCallback(
    (product) => setSelectedProduct(product),
    [setSelectedProduct]
  );
  const handleCloseModal = useCallback(
    () => setSelectedProduct(null),
    [setSelectedProduct]
  );

  const stats = React.useMemo(() => {
    if (products.length === 0) return null;
    const totalValue = products.reduce((sum, p) => sum + p.price, 0);
    const avgRating = products.reduce((sum, p) => sum + p.rating.rate, 0) / products.length;
    return {
      totalProducts: products.length,
      totalValue: totalValue.toFixed(2),
      avgRating: avgRating.toFixed(1),
      cartItems: cartCount,
      cartTotal: cartTotal.toFixed(2),
    };
  }, [products, cartCount, cartTotal]);

  if (loading) return <Loader text="Loading products..." size="large" />;
  if (error) return <ErrorMessage message={error} onRetry={fetchProducts} />;

  return (
    <main className="dashboard">
      {/* Stats Bar */}
      {stats && (
        <section className="dashboard__stats">
          <div className="stat-card">
            <FiPackage className="stat-card__icon stat-card__icon--indigo" />
            <div>
              <span className="stat-card__value">{stats.totalProducts}</span>
              <span className="stat-card__label">Products</span>
            </div>
          </div>
          <div className="stat-card">
            <FiDollarSign className="stat-card__icon stat-card__icon--green" />
            <div>
              <span className="stat-card__value">${stats.totalValue}</span>
              <span className="stat-card__label">Catalog Value</span>
            </div>
          </div>
          <div className="stat-card">
            <FiTrendingUp className="stat-card__icon stat-card__icon--amber" />
            <div>
              <span className="stat-card__value">{stats.avgRating}</span>
              <span className="stat-card__label">Avg Rating</span>
            </div>
          </div>
          <div className="stat-card">
            <FiShoppingBag className="stat-card__icon stat-card__icon--rose" />
            <div>
              <span className="stat-card__value">{stats.cartItems}</span>
              <span className="stat-card__label">In Cart — ${stats.cartTotal}</span>
            </div>
          </div>
        </section>
      )}

      {/* Toolbar */}
      <section className="dashboard__toolbar">
        <SearchBar value={searchInput} onChange={handleSearchChange} />
        <div className="dashboard__view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'view-btn--active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid view"
          >
            <FiGrid />
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'view-btn--active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List view"
          >
            <FiList />
          </button>
        </div>
      </section>

      {/* Filter Panel */}
      <FilterPanel
        categories={categories}
        filters={filters}
        sortBy={sortBy}
        onFilterChange={setFilter}
        onSortChange={setSortBy}
        onReset={resetFilters}
        filteredCount={filteredCount}
        totalCount={totalCount}
      />

      {/* Product Grid */}
      <section className="dashboard__products">
        <ProductGrid
          products={processedProducts}
          viewMode={viewMode}
          onView={handleViewProduct}
        />
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </main>
  );
};

export default Dashboard;
