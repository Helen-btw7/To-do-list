import { Calendar } from "lucide-react";
import { EllipsisVertical } from "lucide-react";
import { ListChecks } from "lucide-react";
import styles from './header.module.css'
export function Header(){
  return(
    <header className={styles.header}> 
      <div className={styles.content}> 
        <h1 className={styles.title}>Minhas tarefas</h1>
        <span><EllipsisVertical size={20} /></span>
      </div>
        
        <div className={styles.content}> 
          <div className={styles.info}> 
              <span className={styles.row}>
                  <Calendar />
                  Dom, 1 de nov de 2016
              </span>
              <span>.</span>
              <span>0 tarefas</span>
          </div> 
          <div className={styles.row}>
              <span className={styles.row}><ListChecks /> Todas as tarefas</span>
          </div>
        </div>
        
    </header>
  )
}