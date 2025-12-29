import type { Insurance } from '../types/insurance';
import insurancesData from '../data/insurances.json';

export const fetchInsurances = async (): Promise<Insurance[]> => {
  return insurancesData as Insurance[];
};