import { Pencil, Trash } from "lucide-react";
import styles from './taskitem.module.css'

type TaskItemProps ={
    title: string
    time: string
    isCompleted: boolean
}

export function TaskItem({isCompleted, time,title}:TaskItemProps) {
    return(
        <div className={`${styles.task} ${isCompleted ? styles.completed : ''}`}>
            <div className={styles.content}>
                <p className={styles.title}> {title}</p>
                <span className={styles.time}>{time}</span>
            </div>
            <div className={styles.actions}>
                <button className={styles.iconbutton}><Pencil size={18}/></button>
                <button className={styles.iconbutton}><Trash size={18}/></button>
                <button className={styles.checkbutton}></button>
            </div>
        </div>
    )
    
}