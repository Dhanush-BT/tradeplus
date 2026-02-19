import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ValueChain from '../components/ValueChain';
import Audience from '../components/Audience';
import Opportunity from '../components/Opportunity';
import Team from '../components/Team';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <ValueChain />
            <Audience />
            <Opportunity />
            <Team />
            <CTA />
            <Footer />
        </>
    );
};

export default LandingPage;
