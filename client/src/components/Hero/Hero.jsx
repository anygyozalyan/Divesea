import styles from './Hero.module.css'
import HeroContent from './HeroContent'
import HeroImages from './HeroImages'

const Hero = () => {
    return (
        <section className={styles.hero}>
            <HeroContent />
            <HeroImages />
        </section>
    )
}

export default Hero
