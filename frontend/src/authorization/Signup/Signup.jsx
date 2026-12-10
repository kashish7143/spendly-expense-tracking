import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE, apiRequest } from '../../services/api';
import './Signup.css';

function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSignup(e) {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await apiRequest('/api/users/signup', {
                method: 'POST',
                body: JSON.stringify({ name, email, password })
            });
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Unable to create your account.');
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
                    <div className="auth-wallet signup-wallet">
                        <div className="wallet-chip"></div>
                        <div className="wallet-line"></div>
                        <div className="wallet-line short"></div>
                        <div className="wallet-coin">+</div>
                    </div>
                    <div className="auth-float float-chart">✓ <small>New money habits</small></div>
                    <div className="auth-float float-coin">₹</div>
                </div>
                <div className="auth-illustration-copy">
                    <h1>A clearer view of your money starts here.</h1>
                    <p>Bring your income, expenses and monthly plans together in one simple place.</p>
                </div>
            </section>

            <section className="auth-panel">
                <form className="auth-form" onSubmit={handleSignup}>
                    <span className="auth-eyebrow">GET STARTED</span>
                    <h2>Create your account</h2>
                    <p className="auth-description">Join Spendly and take the first step towards smarter money management.</p>

                    {error && <div className="auth-error" role="alert">{error}</div>}

                    <label htmlFor="signup-name">Full name</label>
                    <input id="signup-name" type="text" autoComplete="name"
                        placeholder="Your name" value={name}
                        onChange={e => setName(e.target.value)} required />

                    <label htmlFor="signup-email">Email address</label>
                    <input id="signup-email" type="email" autoComplete="email"
                        placeholder="you@example.com" value={email}
                        onChange={e => setEmail(e.target.value)} required />

                    <label htmlFor="signup-password">Password</label>
                    <input id="signup-password" type="password" autoComplete="new-password"
                        placeholder="At least 6 characters" minLength="6"
                        value={password} onChange={e => setPassword(e.target.value)} required />

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>

                    <div className="auth-divider"><span>or sign up with</span></div>
                    <a className="auth-google" href={`${API_BASE}/oauth2/authorization/google`}>
                        <span className="google-mark">G</span> Continue with Google
                    </a>

                    <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
                    <Link className="auth-home-link" to="/">Back to home</Link>
                </form>
            </section>
        </main>
    );
}

export default Signup;
