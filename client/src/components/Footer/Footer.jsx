import styles from './Footer.module.css'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import logoText from '../../assets/text-logo.svg'

const Footer = () => {
    return (
        <footer>

            <div className={styles.footer__container}>

                <div className={styles.container__top}>

                    <Link className={styles.logo_container} to="/">
                        <img src={logo} className={styles.logo} alt="footer logo" />
                        <img src={logoText} className={styles.logo_text} alt="logo name" />
                    </Link>

                    <ul className={styles.footer__links}>
                        <li className={styles.link}>
                            <Link to="">Privacy Policy</Link>
                        </li>
                        <li className={styles.link}>
                            <Link to="">Term & Conditions</Link>
                        </li>
                        <li className={styles.link}>
                            <Link to="">About Us</Link>
                        </li>
                        <li className={styles.link}>
                            <Link to="">Contact</Link>
                        </li>
                    </ul>

                </div>

                <hr />

                <div className={styles.container__footer}>
                    <span className={styles.right__text}>© 2025 All Rights Reserved.</span>
                </div>

            </div>

        </footer>
    )
}

export default Footer
