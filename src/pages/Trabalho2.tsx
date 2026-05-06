import { useState } from 'react';
import { cityNetwork, routersConnected, routersDisconnected } from '../data/mockData';
import { dfsRecursivePath, dfsStackConnectivity } from '../utils/algorithms';
import styles from './Pages.module.css';

export const Trabalho2 = () => {
  const [origem, setOrigem] = useState('Sao Paulo');
  const [destino, setDestino] = useState('Presidente Prudente');
  
  const [cenario, setCenario] = useState<'conectado' | 'desconectado'>('conectado');
  const redeAtual = cenario === 'conectado' ? routersConnected : routersDisconnected;

  const pathDFS = dfsRecursivePath(cityNetwork, origem, destino, new Set(), []);
  const { visited, isConnected } = dfsStackConnectivity(redeAtual, 'R1');

  return (
    <div className={styles.pageContainer}>
      
      {/* Situação 1 */}
      <div className={styles.sectionCard}>
        <h3>Otimização de Frota e Rotas Logísticas (Motor DFS)</h3>
        <p className={styles.description}>Mapeamento de caminhos interurbanos garantindo eficiência sem redundância de rotas.</p>
        
        <div className={styles.controlsCard}>
          <div className={styles.inputGroup}>
            <label>Hub de Origem:</label>
            <select value={origem} onChange={e => setOrigem(e.target.value)}>
              {Object.keys(cityNetwork).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Destino Final:</label>
            <select value={destino} onChange={e => setDestino(e.target.value)}>
              {Object.keys(cityNetwork).map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        
        <div className={styles.resultsCard}>
          <p><strong>Trajeto Calculado:</strong> {pathDFS ? pathDFS.join(' ➔ ') : 'Isolamento logístico detectado'}</p>
        </div>
      </div>

      {/* Situação 2 */}
      <div className={styles.sectionCard}>
        <h3>Auditoria de Resiliência de Infraestrutura (Pilha DFS)</h3>
        <p className={styles.description}>Simulação de falhas em tempo real (Disaster Recovery) a partir do Core Router (R1).</p>
        
        <div className={styles.controlsCard}>
          <div className={styles.inputGroup}>
            <label>Cenário de Teste (Stress Test):</label>
            <select value={cenario} onChange={e => setCenario(e.target.value as 'conectado' | 'desconectado')}>
              <option value="conectado">Operação Normal (Rede Íntegra)</option>
              <option value="desconectado">Simular Falha Crítica (Queda de R4 e R5)</option>
            </select>
          </div>
        </div>
        
        <div className={styles.resultsCard}>
          <p><strong>Log de Rastreamento (Ping Recursivo):</strong> {visited.join(' ➔ ')}</p>
          <p>
            <strong>Status de Resiliência: </strong>
            {isConnected ? (
              <span className={styles.statusOk}>✓ Rede 100% Operacional</span>
            ) : (
              <span className={styles.statusError}>⚠ Falha de Conectividade Detectada</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};