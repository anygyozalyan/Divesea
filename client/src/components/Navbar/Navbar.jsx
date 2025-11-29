import styles from './Navbar.module.css'
import NavbarLeft from './NavbarLeft';
import NavbarRight from './NavbarRight';


const Navbar = () => {

    const links = [
        { name: 'Discover', path: '/discover' },
        { name: 'Creators', path: '/creators' },
        { name: 'Sell', path: '/sell' },
        { name: 'Stats', path: '/stats' },
    ];

    return (
        <nav className={styles.navbar}>

            <div className={styles.navbar_container}>
                <NavbarLeft links={links} />
                <NavbarRight links={links} />
            </div>
        </nav>
    )
}

export default Navbar
