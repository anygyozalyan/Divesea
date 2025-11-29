import { useState } from 'react'
import styles from './Sell.module.css'

const SellForm = () => {
    const [isPutOnSale, setIsPutOnSale] = useState(false)
    const [isDirectSale, setIsDirectSale] = useState(false)

    return (
        <form action="#">

            <div className={styles.input_block}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" />
            </div>

            <div className={styles.description_block}>
                <label htmlFor="description">Description</label>
                <textarea id="description" className={styles.description_input}></textarea>
            </div>

            <div className={styles.tags_block}>
                <label htmlFor="tags">Tags</label>
                <input type="text" id="tags" />
            </div>

            <div className={styles.price_stock_row}>
                <div className={styles.price_block}>
                    <label htmlFor="price">Price</label>
                    <input type="text" id="price" />
                </div>

                <div className={styles.stock_block}>
                    <label htmlFor="stock">In Stock</label>
                    <input type="text" id="stock" />
                </div>
            </div>

            <div className={styles.toggle_block}>
                <div className={styles.toggle_item}>
                    <span>Put on sale</span>
                    <label className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={isPutOnSale}
                            onChange={(e) => setIsPutOnSale(e.target.checked)}
                        />
                        <span className={`${styles.slider} ${styles.round}`}></span>
                    </label>
                </div>
                <div className={styles.toggle_item}>
                    <span>Direct Sale</span>
                    <label className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={isDirectSale}
                            onChange={(e) => setIsDirectSale(e.target.checked)}
                        />
                        <span className={`${styles.slider} ${styles.round}`}></span>
                    </label>
                </div>
            </div>

            <button className={styles.create_btn} type='submit'>Create</button>

        </form>
    )
}

export default SellForm
