import styles from './DefaultLayout.module.css'
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';

const DefaultLayout = () => {
    return (
        <>
            <Navbar />
            <main className={styles.defaultLayout_container}>
                <Outlet />
            </main>
        </>
    );
};

export default DefaultLayout;