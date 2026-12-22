import { Header } from "./components/Header/header";
import styles from './App.module.css'
import { TaskList } from "./components/TaskList/tasklist";

export function App() {
  return (
    <main className={styles.container}>
       <Header/>
       <TaskList/>
    </main>
  )
}
