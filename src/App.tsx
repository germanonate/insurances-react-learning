import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Footer, Header } from './features/layout';
import { InsuranceListPage, InsuranceFormPage } from './features/insurance';
import { CustomHooksPage } from './features/customHooks';
import { AxiosPage } from './features/axios';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<InsuranceListPage />} />

            <Route path="/insurance/:id" element={<InsuranceFormPage />} />

            <Route path="/customHooks" element={<CustomHooksPage />} />

            <Route path="/axios" element={<AxiosPage />} />

            <Route
              path="*"
              element={
                <div className="text-center py-12">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                  <p className="text-gray-600">Page not found</p>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
