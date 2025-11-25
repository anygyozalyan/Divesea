import styles from './DefaultLayout.module.css'
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const DefaultLayout = () => {
    return (
        <div className={styles.wrapper}>
            <Navbar />
            <main className={styles.defaultLayout_container}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default DefaultLayout;