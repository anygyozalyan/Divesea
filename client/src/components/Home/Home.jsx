import styles from './Home.module.css'
import TopCollection from '../TopCollection/TopCollection'
import Marketplace from '../Marketplace/Marketplace'
import JoinCommunity from './JoinCommunity'
import Accordion from '../Accordion/Accordion'

const Home = () => {
    return (
        <section className={styles.Home_section}>
            <TopCollection />
            <Marketplace showAll={false} showExploreButton={true} />
            <JoinCommunity />
            <Accordion />
        </section>
    )
}

export default Home
