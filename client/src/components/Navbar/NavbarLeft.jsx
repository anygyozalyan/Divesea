import styles from './Navbar.module.css'
import { NavLink, Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import logoText from '../../assets/text-logo.svg'

const NavbarLeft = ({ links }) => {
    return (
        <div className={styles.nav_leftBlock}>

            <Link className={styles.logo_container} to="/">
                <img src={logo} className={styles.logo} alt="logo" />
                <img src={logoText} className={styles.logo_text} alt="logo name" />
            </Link>


            <ul className={styles.nav_links}>
                {links.map((link) => (
                    <li key={link.name}>
                        <NavLink
                            className={({ isActive }) =>
                                `${styles.link} ${isActive ? styles.active : ''}`
                            }
                            to={link.path}
                        >
                            {link.name}
                        </NavLink>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default NavbarLeft
