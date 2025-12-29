import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useInsuranceStore } from '../insuranceStore';
import * as insuranceService from '../../services/insuranceService';
import type { Insurance } from '../../types/insurance';

vi.mock('../../services/insuranceService');

describe('Insurance Store', () => {
  // Mock data
  const mockInsurances: Insurance[] = [
    {
      id: '1',
      policyNumber: 'POL-2024-1',
      propertyAddress: 'Av. Santa Fe 1234, Palermo, Buenos Aires',
      coverageAmount: 350000,
      startDate: '2024-01-15',
      endDate: '2025-01-14',
    },
    {
      id: '2',
      policyNumber: 'POL-2024-2',
      propertyAddress: 'Av. Corrientes 2456, Balvanera, Buenos Aires',
      coverageAmount: 520000,
      startDate: '2024-02-01',
      endDate: '2025-01-31',
    },
  ];

  beforeEach(() => {
    // Reset store state before each test
    const { setState } = useInsuranceStore;
    setState({ insurances: [], error: null });
    vi.clearAllMocks();
  });

  it('should have an empty initial state', () => {
    const { result } = renderHook(() => useInsuranceStore());
    
    expect(result.current.insurances).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it('should load insurances successfully', async () => {
    vi.mocked(insuranceService.fetchInsurances).mockResolvedValue(mockInsurances);
    
    const { result } = renderHook(() => useInsuranceStore());
    
    await act(async () => {
      await result.current.loadInsurances();
    });
    
    expect(result.current.insurances).toEqual(mockInsurances);
    expect(result.current.error).toBeNull();
  });

  it('should add a new insurance', async () => {
    const { result } = renderHook(() => useInsuranceStore());
    
    act(() => {
      const { setState } = useInsuranceStore;
      setState({ insurances: mockInsurances });
    });
    
    const newInsuranceData = {
      propertyAddress: 'Calle Florida 789, Microcentro, Buenos Aires',
      coverageAmount: 425000,
      startDate: '2024-03-10',
      endDate: '2025-03-09',
    };
    
    await act(async () => {
      await result.current.addInsurance(newInsuranceData);
    });
    
    const addedInsurance = result.current.insurances[2];
    
    expect(result.current.insurances).toHaveLength(3);
    expect(addedInsurance).toMatchObject(newInsuranceData);
    expect(addedInsurance.id).toBe('3');
  });

  it('should get insurance by id', () => {
    const { result } = renderHook(() => useInsuranceStore());
    
    act(() => {
      const { setState } = useInsuranceStore;
      setState({ insurances: mockInsurances });
    });
    
    const insurance = result.current.getInsuranceById('1');
    
    expect(insurance).toEqual(mockInsurances[0]);
  });
});
