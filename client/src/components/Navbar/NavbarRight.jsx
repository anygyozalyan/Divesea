import styles from './Navbar.module.css'
import { useState } from 'react';
import { Link } from 'react-router-dom'
import { TfiSearch } from "react-icons/tfi";
import { SlMenu } from "react-icons/sl";
import MobileMenu from './MobileMenu';

const NavbarRight = ({ links }) => {

    const [openMenu, setOpenMenu] = useState(false)

    const handleToggleMenu = () => {
        setOpenMenu(prev => !prev)
    }

    return (
        <div className={styles.nav_rightBlock}>

            <form className={styles.search_block} onSubmit={e => e.preventDefault()}>
                <TfiSearch className={styles.search_icon} />
                <input type="search" placeholder='Search Art Work / Creator' />
            </form>

            <Link to={'/wallet'} className={styles.wallet_btn}>
                connect wallet
            </Link>

            <SlMenu onClick={handleToggleMenu} className={styles.burger_menu} />

            {openMenu && <MobileMenu handleToggleMenu={handleToggleMenu} links={links} />}
        </div>
    )
}

export default NavbarRight
