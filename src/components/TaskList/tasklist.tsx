import { TaskItem } from "../TaskItem/taskitem";
import styles from './tasklist.module.css'

export function TaskList(){
    return(
        <section className={styles.list}>
        <TaskItem isCompleted={false} time="10:00" title="Tarefa 1"/>
        <TaskItem isCompleted={false} time="09:00" title="Tarefa 2"/>
        <TaskItem isCompleted={false} time="08:00" title="Tarefa 3"/>
    </section>
    )
    }