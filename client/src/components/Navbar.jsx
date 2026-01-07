import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <nav style={{
            padding: '10px 20px',
            borderBottom: '2px solid #ccc',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div>
                <Link to="/" style={{ marginRight: '20px' }}>Home</Link>
            </div>

            <div>
                {isAuthenticated ? (
                    <>
                        <span style={{ marginRight: '15px' }}>
                            Hello, {user?.name}!
                        </span>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;