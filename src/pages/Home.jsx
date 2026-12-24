import Hero from '../components/Hero';
import ExploreFoodBanner from '../components/ExploreFoodBanner';
import ProductGrid from '../components/ProductGrid';
import ChocolateHeaven from '../components/ChocolateHeaven';
import Offers from '../components/Offers';
import Reviews from '../components/Reviews';
import About from '../components/About';
import Contact from '../components/Contact';

export default function Home({
  filteredFoods,
  selectedCategory,
  onSelectCategory,
  dietFilter,
  onDietFilterChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onClearFilters,
  onViewDetails,
  isLoading,
}) {
  const scrollToExplore = () => {
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero onExploreMenu={scrollToExplore} onOrderNow={scrollToExplore} />

      <ExploreFoodBanner
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onViewDetails={onViewDetails}
      />

      <ProductGrid
        foods={filteredFoods}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        dietFilter={dietFilter}
        onDietFilterChange={onDietFilterChange}
        sortBy={sortBy}
        onSortChange={onSortChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onClearFilters={onClearFilters}
        onViewDetails={onViewDetails}
        isLoading={isLoading}
      />

      <ChocolateHeaven onViewDetails={onViewDetails} />

      <Offers />

      <Reviews />

      <About />

      <Contact />
    </>
  );
}
