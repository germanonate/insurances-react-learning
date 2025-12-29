import { Link } from 'react-router-dom';

export const Footer = () => {
  const routes = [
    { route: '/', label: 'Insurances' },
    { route: '/customHooks', label: 'Custom Hooks' },
    { route: '/axios', label: 'Axios + VS' }
  ];

  return (
    <footer className="border-t border-gray-300">
      <div className='container mx-auto px-4 py-4'>
        {routes.map(({ route, label }) => (
          <Link
            key={route}
            to={route}
            className="text-gray-600 hover:text-gray-800 mr-4"
          >
            {label}
          </Link>
        ))}
      </div>
    </footer>
  );
}