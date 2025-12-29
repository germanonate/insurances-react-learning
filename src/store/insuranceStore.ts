import { create } from 'zustand';
import type { Insurance } from '../types/insurance';
import { fetchInsurances } from '../services/insuranceService';

interface InsuranceState {
  insurances: Insurance[];
  error: string | null;
  
  // Actions
  loadInsurances: () => Promise<void>;
  addInsurance: (insurance: Omit<Insurance, 'id' | 'policyNumber'>) => Promise<void>;
  getInsuranceById: (id: string) => Insurance | undefined;
}

export const useInsuranceStore = create<InsuranceState>((set, get) => ({
  insurances: [],
  error: null,

  loadInsurances: async () => {
    const state = get();
    // Skip if already loaded
    if (state.insurances.length > 0) {
      return;
    }
    
    set({ error: null });
    try {
      const insurances = await fetchInsurances();
      set({ insurances });
    } catch (err) {
      set({ error: 'Failed to load insurances' });
      console.error('Error loading insurances:', err);
    }
  },

  addInsurance: async (insuranceData) => {
    set({ error: null });
    try {
      const state = get();
      
      // Generate policy number: POL-year-id
      const year = new Date().getFullYear();
      const nextId = (state.insurances.length + 1).toString();
      const policyNumber = `POL-${year}-${nextId}`;
      
      const newInsurance: Insurance = {
        id: nextId,
        policyNumber,
        ...insuranceData,
      };
      
      const updatedInsurances = [...state.insurances, newInsurance];
      
      set({ insurances: updatedInsurances });
    } catch (err) {
      set({ error: 'Failed to add insurance' });
      console.error('Error adding insurance:', err);
      throw err;
    }
  },

  // Get insurance by ID (helper method)
  getInsuranceById: (id: string) => {
    return get().insurances.find((insurance) => insurance.id === id);
  },
}));
