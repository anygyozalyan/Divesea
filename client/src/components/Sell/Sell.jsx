import styles from './Sell.module.css'
import nft1 from '../../assets/nft/nft_1.png'
import SellForm from './SellForm'

const Sell = () => {

    return (
        <section className={styles.sell_section}>

            <h3 className={styles.sell_title}>Create Your NFT</h3>

            <div className={styles.sell_container}>

                <SellForm />

                <div className={styles.image_container}>
                    <div className={styles.image_block}>
                        <img src={nft1} alt="NFT preview" />
                    </div>
                    <button className={styles.upload_btn} type='button'>Upload</button>
                </div>

            </div>

        </section>
    )
}

export default Sell