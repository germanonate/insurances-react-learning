import type { Insurance } from '../../../types/insurance';
import { useNavigate } from 'react-router-dom';

interface InsuranceTableProps {
  insurances: Insurance[];
}

export const InsuranceTable = ({ insurances }: InsuranceTableProps) => {
  const navigate = useNavigate();

  // Format currency helper function
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format date helper function
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (insurances.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-500">No insurances found.</div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Policy Number
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Property Address
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Coverage
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
              Start Date
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {insurances.map((insurance) => (
            <tr
              key={insurance.id}
              className="hover:bg-gray-50 hover:cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/insurance/${insurance.id}`);
              }}
            >
              <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {insurance.policyNumber}
              </td>
              <td className="px-4 py-4 text-sm text-gray-700">
                {insurance.propertyAddress}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                {formatCurrency(insurance.coverageAmount)}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">
                {formatDate(insurance.startDate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
