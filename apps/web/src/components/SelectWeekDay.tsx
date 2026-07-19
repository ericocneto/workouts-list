"use client"

import { useState } from 'react'
import styles from './SelectWeekDay.module.css'

export default function SelectWeekDay() {
    const [selectedWeekdays, setSelectedWeekdays] = useState<string[]>([])
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    function toggleWeekday(weekday: string) {
        setSelectedWeekdays((currentWeekdays) =>
            currentWeekdays.includes(weekday)
                ? currentWeekdays.filter((currentWeekday) => currentWeekday !== weekday)
                : [...currentWeekdays, weekday],
        )
    }

    return <ul className={styles.weekdays}>
        {weekdays.map((weekday) => {
            const isSelected = selectedWeekdays.includes(weekday)

            return (
                <li
                    key={weekday}
                    className={`${styles.weekday} ${isSelected ? styles.selected : ''}`}
                >
                    <button
                        type="button"
                        className={styles.weekdayButton}
                        aria-pressed={isSelected}
                        onClick={() => toggleWeekday(weekday)}
                    >
                        {weekday}
                    </button>
                </li>
            )
        })}
    </ul>
}
