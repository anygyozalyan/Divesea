import styles from './Home.module.css'
import TopCollection from '../TopCollection/TopCollection'
import Marketplace from '../Marketplace/Marketplace'

const Home = () => {
    return (
        <section className={styles.Home_section}>
            <TopCollection />
            <Marketplace />
        </section>
    )
}

export default Home
