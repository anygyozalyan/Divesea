import styles from './Stats.module.css'
import TopCollection from '../TopCollection/TopCollection'

const Stats = () => {
    return (
        <section className={styles.stats_section}>
            <TopCollection limit={6} />
        </section>
    )
}

export default Stats
