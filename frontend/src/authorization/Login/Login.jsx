import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE, apiRequest } from '../../services/api';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleLogin(e) {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await apiRequest('/api/users/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Unable to log in. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-illustration">
                <Link to="/" className="auth-brand"><span>₹</span> Spendly</Link>
                <div className="auth-art" aria-hidden="true">
                    <div className="auth-orbit orbit-one"></div>
                    <div className="auth-orbit orbit-two"></div>
                    <div className="auth-wallet">
                        <div className="wallet-chip"></div>
                        <div className="wallet-line"></div>
                        <div className="wallet-line short"></div>
                        <div className="wallet-coin">₹</div>
                    </div>
                    <div className="auth-float float-chart">↗ <small>Saving goals</small></div>
                    <div className="auth-float float-coin">₹</div>
                </div>
                <div className="auth-illustration-copy">
                    <h1>Make every rupee count.</h1>
                    <p>Understand your spending, plan your budget and feel more confident about your money.</p>
                </div>
            </section>

            <section className="auth-panel">
                <form className="auth-form" onSubmit={handleLogin}>
                    <span className="auth-eyebrow">WELCOME BACK</span>
                    <h2>Sign in to Spendly</h2>
                    <p className="auth-description">Your personal finance overview is waiting for you.</p>

                    {error && <div className="auth-error" role="alert">{error}</div>}

                    <label htmlFor="login-email">Email address</label>
                    <input id="login-email" type="email" autoComplete="email"
                        placeholder="you@example.com" value={email}
                        onChange={e => setEmail(e.target.value)} required />

                    <label htmlFor="login-password">Password</label>
                    <input id="login-password" type="password" autoComplete="current-password"
                        placeholder="Enter your password" value={password}
                        onChange={e => setPassword(e.target.value)} required />

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>

                    <div className="auth-divider"><span>or continue with</span></div>
                    <a className="auth-google" href={`${API_BASE}/oauth2/authorization/google`}>
                        <span className="google-mark">G</span> Continue with Google
                    </a>

                    <p className="auth-switch">New to Spendly? <Link to="/signup">Create an account</Link></p>
                    <Link className="auth-home-link" to="/">Back to home</Link>
                </form>
            </section>
        </main>
    );
}

export default Login;
