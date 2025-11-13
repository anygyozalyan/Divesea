import styles from './TopCollection.module.css'
import { ethereumIcon } from './tableData'

const Table = ({ data = [] }) => {
    return (
        <div className={styles.table_wrapper}>
            <table className={styles.topCollection_table}>
                <thead>
                    <tr>
                        <th>Collection</th>
                        <th>Volume</th>
                        <th>24h %</th>
                        <th>Floor Price</th>
                        <th>Owners</th>
                        <th>Items</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <div className={styles.created_info}>
                                    <img src={item.img} alt={item.name} />
                                    <div className={styles.created}>
                                        <p>{item.name}</p>
                                        <p>{item.author}</p>
                                    </div>
                                </div>
                            </td>
                            <td>{item.volume}</td>
                            <td className={styles.score}>{item.change}</td>
                            <td>
                                <div className={styles.floor_price}>
                                    <img src={ethereumIcon} alt="ETH" /> {item.floor}
                                </div>
                            </td>
                            <td>{item.owners}</td>
                            <td>{item.items}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Table