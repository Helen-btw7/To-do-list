import { Header } from "./components/Header/header";
import styles from './App.module.css'
import { TaskItem } from "./components/TaskItem/taskitem";

export function App() {
  return (
    <main className={styles.container}>
       <Header/>
       <TaskItem/>
    </main>
  )
}
