import { useEffect, useState } from 'react';
import { FixedSizeList } from 'react-window';
import { getUsers, type User } from '../../../services/userService';

export const AxiosPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading users:', error);
        setLoading(false);
      });
  }, []);

  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const user = users[index];
    return (
      <div style={style} className="px-2">
        <div className="p-3 border rounded hover:bg-gray-50">
          <span className="font-semibold">
            {user.firstName} {user.lastName}
          </span>
          <span className="ml-1">{user.email}</span>
        </div>
      </div>
    );
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Axios + Virtual Scroll</h1>
      <h2 className="text-xl font-bold text-gray-900 mb-3">Users Loaded: {users.length}</h2>
      <FixedSizeList
        height={420}
        itemCount={users.length}
        itemSize={70}
        width="100%"
      >
        {Row}
      </FixedSizeList>
    </div>
  );
};