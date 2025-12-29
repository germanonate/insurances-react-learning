import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <h1 className="text-2xl font-bold">Insurances</h1>
          </Link>

          <Link
            to="/insurance/0"
            className="bg-white text-primary px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Add Insurance
          </Link>
        </div>
      </div>
    </header>
  );
};
