import styles from './SelectWeekDay.module.css'

export default function SelectWeekDay() {

    return <ul className={styles.weekdays}>
        <li className={styles.weekday}>Sun</li>
        <li className={styles.weekday}>Mon</li>
        <li className={styles.weekday}>Tue</li>
        <li className={styles.weekday}>Wed</li>
        <li className={styles.weekday}>Thu</li>
        <li className={styles.weekday}>Fri</li>
        <li className={styles.weekday}>Sat</li>
    </ul>
}
