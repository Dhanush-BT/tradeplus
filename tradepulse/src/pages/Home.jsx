import SideNav from '../components/dashboard/SideNav';
import DashHeader from '../components/dashboard/DashHeader';
import DashSidebar from '../components/dashboard/DashSidebar';
import DashComposer from '../components/dashboard/DashComposer';
import FeedArticle from '../components/dashboard/FeedArticle';
import DashRightSidebar from '../components/dashboard/DashRightSidebar';
import './Home.css';

const feedArticles = [
    {
        tag: { label: 'Agriculture', className: 'dash-tag--agriculture' },
        time: '2h ago',
        title: 'Basmati Rice Surplus detected in Punjab',
        description: 'AI-driven analysis indicates a 15% surplus in high-quality Basmati rice. Suggested route: UAE (Dubai) corridor to capitalize on festive demand.',
        trend: { type: 'up', icon: 'trending_up', label: '+15%' },
        image: {
            src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
            alt: 'Grain processing',
            location: 'Amritsar, India'
        },
        votes: 48,
        comments: 12,
        actions: [
            { type: 'primary', icon: 'view_in_ar', label: 'Simulate' },
            { type: 'outline', icon: 'send', label: 'Route' }
        ]
    },
    {
        tag: { label: 'Logistics', className: 'dash-tag--logistics' },
        time: '4h ago',
        title: 'New Trade Corridor: India → Vietnam (HCMC)',
        description: 'Reduced transit times by 2 days. Market inquiries for Organic Spices are surging in the corridor. Verify your SECV score for faster clearance.',
        trend: { type: 'up', icon: 'speed', label: '-2 Days' },
        votes: 35,
        comments: 8,
        actions: [
            { type: 'outline', icon: 'verified_user', label: 'Verify SECV' }
        ]
    }
];

const Home = () => {
    return (
        <div className="dashboard-page">
            <SideNav />
            <div className="sidenav-page-content">
                <DashHeader />
                <div className="dash-grid">
                    <DashSidebar />
                    <main className="dash-feed">
                        <DashComposer />
                        {feedArticles.map((article, index) => (
                            <FeedArticle key={index} {...article} />
                        ))}
                    </main>
                    <DashRightSidebar />
                </div>
            </div>
        </div >
    );
};

export default Home;
