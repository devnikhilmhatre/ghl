import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserById, clearError, clearCurrentUser } from '../../store/slices/userSlice';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function UserDetails() {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const { currentUser, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    // Clear any previous errors and current user on component mount
    dispatch(clearError());
    dispatch(clearCurrentUser());
    
    // Fetch user by ID when component mounts or ID changes
    if (id) {
      dispatch(fetchUserById(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="container">
        <main className="main">
          <p className="loading">Loading user details...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <main className="main">
          <p className="error">Error: {error}</p>
          <Link href="/" className="back-link">← Back to Users</Link>
        </main>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container">
        <main className="main">
          <p className="no-user">User not found</p>
          <Link href="/" className="back-link">← Back to Users</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="container">
      <main className="main">
        <h1 className="title">User Details</h1>
        
        <div className="user-details">
          <div className="user-info">
            <h2>{currentUser.name || 'No Name'}</h2>
            <div className="info-grid">
              <div className="info-item">
                <strong>Email:</strong>
                <span>{currentUser.email || 'No Email'}</span>
              </div>
              <div className="info-item">
                <strong>ID:</strong>
                <span>{currentUser._id}</span>
              </div>
              <div className="info-item">
                <strong>Status:</strong>
                <span>{currentUser.status || 'Active'}</span>
              </div>
              <div className="info-item">
                <strong>Created:</strong>
                <span>{currentUser.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : 'Unknown'}</span>
              </div>
            </div>
          </div>
          
          <div className="actions">
            <Link href="/" className="back-link">← Back to Users</Link>
          </div>
        </div>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .main {
          padding: 2rem 0;
        }

        .title {
          font-size: 2.5rem;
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

        .no-user {
          text-align: center;
          font-size: 1.2rem;
          color: #666;
          margin: 2rem 0;
        }

        .user-details {
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .user-info h2 {
          margin: 0 0 1.5rem 0;
          color: #333;
          font-size: 2rem;
          text-align: center;
        }

        .info-grid {
          display: grid;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 8px;
          border-left: 4px solid #0070f3;
        }

        .info-item strong {
          color: #333;
          font-weight: 600;
        }

        .info-item span {
          color: #666;
          font-weight: 500;
        }

        .actions {
          text-align: center;
          padding-top: 1rem;
          border-top: 1px solid #e0e0e0;
        }

        .back-link {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background: #0070f3;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 500;
          transition: background 0.2s ease;
        }

        .back-link:hover {
          background: #0051a2;
        }
      `}</style>
    </div>
  );
}
