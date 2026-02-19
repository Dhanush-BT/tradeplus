import { Link } from 'react-router-dom';
import './Logo.css';

const Logo = ({ size = 'default', linkTo = '/' }) => {
    return (
        <Link to={linkTo} className={`tp-logo tp-logo--${size}`}>
            <div className="tp-logo-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor" opacity="0.15" />
                    <path d="M8 12C8 9.79 9.79 8 12 8s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
                </svg>
            </div>
            <span className="tp-logo-text">TradePulse</span>
        </Link>
    );
};

export default Logo;
