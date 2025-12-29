import { useEffect, useMemo, useState } from 'react';
import { SearchBar } from '../../../components/insurance';
import { useInsuranceStore } from '../../../store/insuranceStore';
import { InsuranceTable } from '../components/InsuranceTable';

export const InsuranceListPage = () => {
  const { insurances, error, loadInsurances } = useInsuranceStore();
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    loadInsurances();
  }, [loadInsurances]);

  // Filter insurances based on search query
  const filteredInsurances = useMemo(() => {
    if (!searchQuery.trim()) {
      return insurances;
    }
    
    const query = searchQuery.toLowerCase();
    return insurances.filter(insurance => {
      return (
        insurance.policyNumber.toLowerCase().includes(query) ||
        insurance.propertyAddress.toLowerCase().includes(query) ||
        insurance.coverageAmount.toString().includes(query) ||
        insurance.startDate.includes(query) ||
        insurance.endDate.includes(query)
      );
    });
  }, [insurances, searchQuery]);

  return (
    <>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="bg-white rounded-lg shadow">
        <InsuranceTable
          insurances={filteredInsurances}
        />
      </div>
    </>
  );
};