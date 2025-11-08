import styles from './MobileMenu.module.css'
import { NavLink, Link } from 'react-router-dom'
import { useRef, useEffect } from 'react';
import { MdOutlineClose } from "react-icons/md";

const MobileMenu = ({ links, handleToggleMenu }) => {

    const menuRef = useRef();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                handleToggleMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [handleToggleMenu]);

    return (
        <div className={styles.mobile_menu_overlay}>
            <div className={styles.mobile_menu} ref={menuRef}>

                <div className={styles.menu_header}>
                    <h3>Menu</h3>
                    <MdOutlineClose
                        onClick={handleToggleMenu}
                        className={styles.close_icon}
                    />
                </div>

                <nav className={styles.menu_nav}>
                    {links.map((link, index) => (
                        <NavLink
                            key={index}
                            to={link.path}
                            className={({ isActive }) =>
                                `${styles.nav_link} ${isActive ? styles.active : ''}`
                            }
                            onClick={handleToggleMenu}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                <div className={styles.menu_footer}>
                    <Link
                        to={'/wallet'}
                        className={styles.wallet_btn}
                        onClick={handleToggleMenu}
                    >
                        Connect Wallet
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MobileMenu