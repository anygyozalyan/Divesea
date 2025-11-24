import styles from './DefaultLayout.module.css'
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const DefaultLayout = () => {
    return (
        <>
            <Navbar />
            <main className={styles.defaultLayout_container}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default DefaultLayout;