import axios from 'axios';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export const getUsers = async (): Promise<User[]> => {
  const response = await axios.get<UsersResponse>(
    'https://dummyjson.com/users?limit=0'
  );
  return response.data.users;
};
