import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Truck, Gavel, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import './Login.css';

const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [agreedTerms, setAgreedTerms] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { signup, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        navigate('/home', { replace: true });
        return null;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!fullname || !email || !password) {
            setError('Please fill in all fields.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        if (!agreedTerms) {
            setError('You must agree to the Terms of Service and Privacy Policy.');
            return;
        }

        const result = signup({ fullname, email, password });

        if (result.success) {
            setSuccess(result.message);
            setTimeout(() => navigate('/home'), 800);
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="auth-page">
            {/* Left Panel — Dashboard Preview */}
            <div className="auth-left">
                <div className="auth-left-glow auth-left-glow--1" />
                <div className="auth-left-glow auth-left-glow--2" />
                <div className="auth-left-dots" />

                <div className="preview-wrapper">
                    <div className="dashboard-preview">
                        <div className="preview-header">
                            <div className="window-dots">
                                <span className="dot dot--red" />
                                <span className="dot dot--yellow" />
                                <span className="dot dot--green" />
                            </div>
                            <div className="preview-url-bar" />
                        </div>

                        <div className="preview-stats">
                            <div className="preview-stat-card">
                                <span className="preview-stat-label">Active Shipments</span>
                                <span className="preview-stat-value">1,284</span>
                                <span className="preview-stat-change">+12% this week</span>
                            </div>
                            <div className="preview-stat-card">
                                <span className="preview-stat-label">Compliance Score</span>
                                <span className="preview-stat-value">98.5%</span>
                                <span className="preview-stat-change verified">Verified</span>
                            </div>
                        </div>

                        <div className="preview-chart">
                            <div className="preview-chart-grid" />
                            <svg className="preview-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0,80 Q25,30 50,60 T100,20 L100,100 L0,100 Z" fill="rgba(192,253,251,0.2)" stroke="rgba(192,253,251,0.8)" strokeWidth="2" />
                            </svg>
                        </div>

                        <div className="preview-list">
                            <div className="preview-list-item">
                                <div className="preview-list-icon">
                                    <Truck size={16} />
                                </div>
                                <div className="preview-list-content">
                                    <div className="preview-list-bar bar--long" />
                                    <div className="preview-list-bar bar--short" />
                                </div>
                                <span className="preview-list-badge badge--transit">In Transit</span>
                            </div>
                            <div className="preview-list-item">
                                <div className="preview-list-icon icon--accent">
                                    <Gavel size={16} />
                                </div>
                                <div className="preview-list-content">
                                    <div className="preview-list-bar bar--longer" />
                                    <div className="preview-list-bar bar--medium" />
                                </div>
                                <span className="preview-list-badge badge--cleared">Cleared</span>
                            </div>
                        </div>

                        <div className="ai-insight-badge">
                            <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1.5a.5.5 0 0 1 0 1H20v1a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-1H2.5a.5.5 0 0 1 0-1H4a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" fill="currentColor" opacity="0.2" />
                                <circle cx="9" cy="14" r="1.5" fill="currentColor" />
                                <circle cx="15" cy="14" r="1.5" fill="currentColor" />
                                <path d="M9 18c0 0 1.5 1 3 1s3-1 3-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                            </svg>
                            <span>AI Insight Detected</span>
                        </div>
                    </div>
                </div>

                <div className="auth-left-caption">
                    <p className="auth-left-title">Start your export journey</p>
                    <p className="auth-left-subtitle">Join 500+ SMEs already using TradePulse to predict demand and simplify compliance.</p>
                </div>
            </div>

            {/* Right Panel — Sign Up Form */}
            <div className="auth-right">
                <div className="auth-form-container">
                    <div className="auth-header">
                        <Logo size="large" />
                        <h1 className="auth-title">Create Account</h1>
                        <p className="auth-subtitle">Get started with your free TradePulse account.</p>
                    </div>

                    {error && (
                        <div className="auth-alert auth-alert--error">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    {success && (
                        <div className="auth-alert auth-alert--success">
                            <CheckCircle size={16} />
                            <span>{success}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="fullname" className="form-label">Full Name</label>
                            <div className="form-input-wrapper">
                                <User size={18} className="form-input-icon" />
                                <input
                                    type="text"
                                    id="fullname"
                                    name="fullname"
                                    placeholder="Enter your full name"
                                    required
                                    className="form-input"
                                    value={fullname}
                                    onChange={(e) => setFullname(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email Address</label>
                            <div className="form-input-wrapper">
                                <Mail size={18} className="form-input-icon" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    required
                                    className="form-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="form-label">Password</label>
                            <div className="form-input-wrapper">
                                <Lock size={18} className="form-input-icon" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    name="password"
                                    placeholder="Create a strong password (min 6 chars)"
                                    required
                                    className="form-input"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="form-input-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <label className="form-checkbox">
                            <input
                                type="checkbox"
                                name="terms"
                                checked={agreedTerms}
                                onChange={(e) => setAgreedTerms(e.target.checked)}
                            />
                            <span>I agree to the <a href="#" className="form-link" style={{ display: 'inline' }}>Terms of Service</a> and <a href="#" className="form-link" style={{ display: 'inline' }}>Privacy Policy</a></span>
                        </label>

                        <button type="submit" className="auth-submit-btn">
                            Create Account
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>Or continue with</span>
                    </div>

                    <div className="social-buttons">
                        <button className="social-btn" type="button">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
                            </svg>
                            <span>Google</span>
                        </button>
                        <button className="social-btn" type="button">
                            <svg width="20" height="20" viewBox="0 0 23 23" fill="currentColor">
                                <path d="M0,0h11v11H0V0z M12,0h11v11H12V0z M0,12h11v11H0V12z M12,12h11v11H12V12z" />
                            </svg>
                            <span>Microsoft</span>
                        </button>
                    </div>

                    <p className="auth-footer-text">
                        Already have an account? <Link to="/login" className="form-link-bold">Log In</Link>
                    </p>

                    <div className="auth-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
