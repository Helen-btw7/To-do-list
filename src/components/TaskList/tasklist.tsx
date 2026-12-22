import { TaskItem } from "../TaskItem/taskitem";
import styles from './tasklist.module.css'

export function TaskList(){
    const tasks =[
        { id: 1, title: "Aprender React", time:"10:00", isCompleted: true},
        { id: 2, title: "Tarefa 2", time:"09:00", isCompleted: false},
        { id: 3, title: "Tarefa 3", time:"08:00", isCompleted: false},
    ]
    return(
        <section className={styles.list}>
        {tasks.map((task,index)=> (
            <TaskItem 
            key={index}
            title={task.title}
            time={task.time}
            isCompleted={task.isCompleted}
            />
        ))}
    </section>
    )
    }