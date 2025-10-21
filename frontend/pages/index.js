import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, clearError } from '../store/slices/userSlice';
import Link from 'next/link';

export default function Home() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    // Clear any previous errors on component mount
    dispatch(clearError());
    // Fetch users on component mount
    dispatch(fetchUsers());

    // NOTE: [dispatch]
  }, [dispatch]);

  return (
    <div className="container">
      <main className="main">
        <h1 className="title">Hello Users</h1>
        
        {loading && <p className="loading">Loading users...</p>}
        {error && <p className="error">Error: {error}</p>}
        
        <div className="users-table-container">
          {users && Array.isArray(users) && users.length > 0 && (
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>ID</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="user-row">
                    <td>{user.name || 'No Name'}</td>
                    <td>{user.email || 'No Email'}</td>
                    <td>{user._id}</td>
                    <td>
                      <Link href={`/users/${user._id}`} className="view-details">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {users && Array.isArray(users) && users.length === 0 && !loading && !error && (
          <p className="no-users">No users found</p>
        )}
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .main {
          padding: 2rem 0;
        }

        .title {
          font-size: 3rem;
          text-align: center;
          margin-bottom: 2rem;
          color: #333;
        }

        .loading {
          text-align: center;
          font-size: 1.2rem;
          color: #666;
        }

        .error {
          text-align: center;
          font-size: 1.2rem;
          color: #e00;
          background: #ffe6e6;
          padding: 1rem;
          border-radius: 8px;
          margin: 1rem 0;
        }

        .no-users {
          text-align: center;
          font-size: 1.2rem;
          color: #666;
          margin-top: 2rem;
        }

        .users-table-container {
          margin-top: 2rem;
          overflow-x: auto;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .users-table thead {
          background: #f8f9fa;
        }

        .users-table th {
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          color: #333;
          border-bottom: 2px solid #e0e0e0;
        }

        .users-table td {
          padding: 1rem;
          border-bottom: 1px solid #e0e0e0;
          color: #666;
        }

        .user-row:hover {
          background: #f8f9fa;
        }

        .user-row:last-child td {
          border-bottom: none;
        }

        .view-details {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: #0070f3;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 500;
          transition: background 0.2s ease;
          font-size: 0.9rem;
        }

        .view-details:hover {
          background: #0051a2;
        }
      `}</style>
    </div>
  );
}
