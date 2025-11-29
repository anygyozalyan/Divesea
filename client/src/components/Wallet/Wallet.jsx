import styles from './Wallet.module.css'
import nft1 from '../../assets/nft/nft_1.png'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import metamask from '../../assets/icons/metamask.svg'
import trust from '../../assets/icons/trust-wallet.svg'
import link from '../../assets/icons/link.svg'
import { MdKeyboardArrowRight } from "react-icons/md";

const Wallet = () => {
    return (
        <section className={styles.wallet_section}>

            <div className={styles.wallet_container}>

                <div className={styles.wallet_top}>
                    <Link className={styles.logo_container} to="/">
                        <img src={logo} className={styles.logo} alt="logo" />
                    </Link>
                </div>

                <div className={styles.wallets_block}>
                    <h2 className={styles.title}>Choose Wallet</h2>

                    <div className={styles.wallet}>
                        <img src={metamask} alt="Metamask" />
                        <span>Metamask <MdKeyboardArrowRight /></span>
                    </div>

                    <div className={styles.wallet}>
                        <img src={trust} alt="Trust Wallet" />
                        <span>Trust Wallet <MdKeyboardArrowRight /></span>
                    </div>

                    <div className={styles.wallet}>
                        <img src={link} alt="Verify" />
                        <span>Verify Wallet <MdKeyboardArrowRight /></span>
                    </div>

                    <button className={styles.next_btn}>
                        Next
                    </button>
                </div>

                <div className={styles.wallet_footer}>
                    <span>Privacy Policy</span>
                    <span>Copyright 2025</span>
                </div>
            </div>

            <div className={styles.banner_container}>
                <img src={nft1} alt="nft " className={styles.banner} />

                <div className={styles.content}>
                    <h2 className={styles.content_title}>Start Your Own NFT Gallery</h2>
                    <span className={styles.content_subtitle}>
                        CloseSea Is A Great Platform For Discover Largest NFTs And Other Stuff !!
                    </span>
                </div>
            </div>

        </section>
    )
}

export default Wallet