import { Pencil } from "lucide-react";
import { Trash } from "lucide-react";


import styles from './taskitem.module.css'

export function TaskItem() {
    let completed = false
    return(
        <div className={`${styles.task} ${completed ? styles.completed : ''}`}>
            <div className={styles.content}>
                <p className={styles.title}> Título</p>
                <span className={styles.time}>Horário</span>
            </div>
            <div className={styles.actions}>
                <button className={styles.iconbutton}><Pencil /></button>
                <button className={styles.iconbutton}><Trash /></button>
                <button className={styles.checkbutton}></button>
            </div>
        </div>
    )
    
}