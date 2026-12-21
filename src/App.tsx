import { Header } from "./components/Header/header";
import styles from './App.module.css'
import { TaskItem } from "./components/TaskItem/taskitem";

export function App() {
  return (
    <main className={styles.container}>
       <Header/>
       <TaskItem isCompleted={false} time="10:00" title="Tarefa 1"/>
       <TaskItem isCompleted={false} time="09:00" title="Tarefa 2"/>
    </main>
  )
}
