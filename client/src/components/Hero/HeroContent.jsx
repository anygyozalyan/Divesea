import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

const HeroContent = () => {
    return (
        <div className={styles.hero_content}>
            <hr className={styles.line} />
            <h1 className={styles.hero_title}>Discover And Create NFTs</h1>
            <p className={styles.hero_subtitle}>Discover, Create and Sell NFTs On Our NFT Marketplace With Over Thousands Of NFTs And Get a <span className={styles.bold_text}>$20 bonus.</span></p>
            <div className={styles.hero_buttons_block}>
                <Link to='/discover' className={styles.explore_btn}>explore more</Link>
                <Link to='/sell' className={styles.create_btn}>create nft</Link>
            </div>

            <div className={styles.numbers}>

                <div className={styles.number_block}>
                    <p className={styles.number}>430K+</p>
                    <p className={styles.number_title}>Art works</p>
                </div>

                <div className={styles.number_block}>
                    <p className={styles.number}>159K+</p>
                    <p className={styles.number_title}>Creators</p>
                </div>

                <div className={styles.number_block}>
                    <p className={styles.number}>87K+</p>
                    <p className={styles.number_title}>Collections</p>
                </div>

            </div>

        </div>
    )
}

export default HeroContent
