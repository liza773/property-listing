import ListingsPage from './pages/ListingsPage';
import { PropertyProvider } from './context/PropertyContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <PropertyProvider>
        <ListingsPage />
      </PropertyProvider>
    </ThemeProvider>
  );
}
