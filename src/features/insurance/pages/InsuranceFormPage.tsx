import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useInsuranceStore } from '../../../store/insuranceStore';

export const InsuranceFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isCreating = !id || id === '0';
  
  const { getInsuranceById, addInsurance } = useInsuranceStore();

  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    policyNumber: '',
    propertyAddress: '',
    coverageAmount: 1000000,
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    if (isCreating) {
      return;
    }
    
    // For viewing, load existing insurance
    const data = getInsuranceById(id!);
    if (data) {
      setFormData({
        policyNumber: data.policyNumber,
        propertyAddress: data.propertyAddress,
        coverageAmount: data.coverageAmount,
        startDate: data.startDate,
        endDate: data.endDate,
      });
    } else {
      setError('Insurance not found');
    }
  }, [id, isCreating, getInsuranceById]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'coverageAmount' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await addInsurance({
        propertyAddress: formData.propertyAddress,
        coverageAmount: formData.coverageAmount,
        startDate: formData.startDate,
        endDate: formData.endDate,
      });
      navigate('/');
    } catch (err) {
      console.error('Error saving insurance:', err);
    }
  };

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        <Link to="/" className="text-primary hover:underline">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="text-primary hover:underline">
          Back to list
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {isCreating ? 'Create new Insurance' : 'Insurance Details'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Policy Number
            </label>
            <input
              type="text"
              name="policyNumber"
              value={formData.policyNumber}
              onChange={handleChange}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Property Address
            </label>
            <input
              type="text"
              name="propertyAddress"
              value={formData.propertyAddress}
              onChange={handleChange}
              disabled={!isCreating}
              className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Coverage Amount ($)
            </label>
            <input
              type="number"
              name="coverageAmount"
              value={formData.coverageAmount}
              onChange={handleChange}
              disabled={!isCreating}
              className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
              required
            />
            </div>
          {/* Start and End Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                disabled={!isCreating}
                className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                disabled={!isCreating}
                className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                required
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            {isCreating ? (
              <>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-hover transition-colors"
                >
                  Create Insurance
                </button>
              </>
            ) : (
              <></>
            )}
          </div>
          </form>
      </div>
    </div>
  );
}