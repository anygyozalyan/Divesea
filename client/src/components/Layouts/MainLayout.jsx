import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css'
import Navbar from '../Navbar/Navbar';
import Hero from '../Hero/Hero';
import TopNFT from '../TopNFT/TopNFT';

const MainLayout = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <TopNFT />
            <main className={styles.mainLayout_container}>
                <Outlet />
            </main>
        </>
    );
};

export default MainLayout;