import { Dashboard } from './pages/Dashboard';
import styles from './pages/Pages.module.css';

function App() {
  return (
    <div className={styles.appContainer}>
      {/* Topbar SaaS */}
      <header className={styles.topbar}>
        <div className={styles.logoContainer}>
          <div className={styles.logoIcon}>⬡</div>
          <h1 className={styles.logoText}>NexaGraph</h1>
          <span className={styles.versionBadge}>Enterprise v2.0</span>
        </div>
        <div className={styles.topbarActions}>
          <span className={styles.statusOk}>● Sistema Operacional</span>
        </div>
      </header>

      {/* Área Principal */}
      <main className={styles.mainContent}>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;