import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css'
import Navbar from '../Navbar/Navbar';
import Hero from '../Hero/Hero';
import TopNFT from '../TopNFT/TopNFT';
import Footer from '../Footer/Footer';

const MainLayout = () => {
    return (
        <div className={styles.wrapper}>
            <Navbar />
            <Hero />
            <TopNFT />
            <main className={styles.mainLayout_container}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;