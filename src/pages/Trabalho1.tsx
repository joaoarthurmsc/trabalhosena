import { useState } from 'react';
import GraphModule from 'react-graph-vis';
import { startupNetwork } from '../data/mockData';
import { bfsShortestPath, findMostDistantUsers } from '../utils/algorithms';
import styles from './Pages.module.css';

// Extração segura do componente
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Graph = (GraphModule as any).default || GraphModule;

export const Trabalho1 = () => {
  const [setorOrigem, setSetorOrigem] = useState('Atendimento');
  const [setorDestino, setSetorDestino] = useState('Diretoria');

  const { path, distance } = bfsShortestPath(startupNetwork, setorOrigem, setorDestino);
  const mostDistant = findMostDistantUsers(startupNetwork);

  const graphData = {
    nodes: Object.keys(startupNetwork).map(name => ({
      id: name,
      label: name,
      color: path.includes(name) ? '#10B981' : '#DBEAFE', // Verde para o caminho de comunicação
      font: { size: 14, face: 'Inter' }
    })),
    edges: Object.entries(startupNetwork).flatMap(([node, edges]) => 
      edges.map(edge => ({ from: node, to: edge }))
    )
  };

  const options = {
    layout: { hierarchical: false },
    edges: { color: '#94A3B8', arrows: { to: { enabled: false } }, width: 2 },
    physics: { barnesHut: { springLength: 150 } }, // Espalha melhor os setores na tela
    height: '450px'
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.sectionCard}>
        <h3>Otimização de Fluxo Organizacional (Motor BFS)</h3>
        <p className={styles.description}>
          Mapeamos a estrutura da startup como uma rede inteligente. Reduza gargalos e encontre 
          o caminho mais eficiente para a comunicação entre departamentos operando com complexidade <strong>O(V+E)</strong> em tempo real.
        </p>
        
        <div className={styles.controlsCard}>
          <div className={styles.inputGroup}>
            <label>Setor Remetente:</label>
            <select value={setorOrigem} onChange={e => setSetorOrigem(e.target.value)}>
              {Object.keys(startupNetwork).map(setor => <option key={setor}>{setor}</option>)}
            </select>
          </div>
          <div className={styles.inputGroup}>
            <label>Setor Destinatário:</label>
            <select value={setorDestino} onChange={e => setSetorDestino(e.target.value)}>
              {Object.keys(startupNetwork).map(setor => <option key={setor}>{setor}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.resultsCard}>
          <p><strong>Custo Operacional:</strong> {distance !== -1 ? `${distance} repasses de informação` : 'Setores Isolados (Gargalo Crítico)'}</p>
          <p><strong>Rota Otimizada:</strong> {path.length > 0 ? path.join(' ➔ ') : 'Nenhum caminho detectado'}</p>
          <hr className={styles.divider} />
          <p>
            <strong>Auditoria Estrutural:</strong> Os setores mais distantes e suscetíveis a ruídos de comunicação são <strong>{mostDistant.userA}</strong> e <strong>{mostDistant.userB}</strong> ({mostDistant.distance} repasses de distância).
          </p>
        </div>

        <div className={styles.graphWrapper}>
          <Graph graph={graphData} options={options} />
        </div>
      </div>
    </div>
  );
};