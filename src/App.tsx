import { AlertBox } from './Components/AlertBox/AlertBox';
import { UserProfileCard } from './Components/UserProfileCard/UserProfileCard';
import { ProductDisplay } from './Components/ProductDisplay/ProductDisplay';

function App() {
  return (
    <main className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">
        Alonso's Components
      </h1>

      <AlertBox
        type="success"
        message="This is a success alert."
      />

      <UserProfileCard
        user={{
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          role: 'Student',
        }}
        showEmail
        showRole
      />

      <ProductDisplay
  product={{
    id: '1',
    name: 'Sample Product',
    price: 29.99,
    description: 'This is a sample product.',
    inStock: true,
  }}
  showDescription
  showStockStatus
  onAddToCart={(productId) => {
    console.log(`Added product ${productId} to cart`);
  }}
/>
    </main>
  );
}

export default App;
