import styles from './Hero.module.css'
import leftImage from '../../assets/images/hero_left_image.png'
import rightImage from '../../assets/images/hero_right_image.png'
import arrow from '../../assets/images/arrow.png'
import herobgImage from '../../assets/images/hero_bg.png'

const HeroImages = () => {
    return (
        <div className={styles.hero_images}>

            <div className={styles.image_block}>
                <img
                    className={styles.left_image}
                    src={leftImage}
                    alt="Left NFT artwork"
                />
                <img
                    className={styles.arrow_image}
                    src={arrow}
                    alt="Arrow icon"
                />
                <img
                    className={styles.right_image}
                    src={rightImage}
                    alt="Right NFT artwork"
                />
            </div>

            <img
                className={styles.hero_bg}
                src={herobgImage}
                alt="Hero background image"
            />
        </div>
    )
}

export default HeroImages
