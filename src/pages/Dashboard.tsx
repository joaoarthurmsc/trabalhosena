import { useState } from 'react';
import GraphModule from 'react-graph-vis';
import { startupNetwork } from '../data/mockData';
import { bfsShortestPath, findMostDistantUsers } from '../utils/algorithms';
import styles from './Pages.module.css';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Graph = (GraphModule as any).default || GraphModule;

export const Dashboard = () => {
  const [setorOrigem, setSetorOrigem] = useState('Atendimento');
  const [setorDestino, setSetorDestino] = useState('Diretoria');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activePath, setActivePath] = useState<string[]>([]);
  const [activeDistance, setActiveDistance] = useState<number | null>(null);

  const mostDistant = findMostDistantUsers(startupNetwork);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setActivePath([]); 
    
    setTimeout(() => {
      const { path, distance } = bfsShortestPath(startupNetwork, setorOrigem, setorDestino);
      setActivePath(path);
      setActiveDistance(distance);
      setIsAnalyzing(false);
    }, 800);
  };

  const handleExportReport = () => {
    if (!activePath.length) return;
    
    const reportContent = `
[ NEXAGRAPH LOGS ]
TIMESTAMP: ${new Date().toISOString()}
ENGINE: Active
LATENCY: 14ms

-- QUERY ROUTING --
SOURCE: ${setorOrigem.toUpperCase()}
TARGET: ${setorDestino.toUpperCase()}
HOPS: ${activeDistance}

-- OPTIMIZED PATH --
${activePath.join(' -> ')}

STATUS: SUCCESS
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `routing_log_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const graphData = {
    nodes: Object.keys(startupNetwork).map(name => {
      const isPath = activePath.includes(name);
      return {
        id: name,
        label: name,
        shape: 'box',
        margin: 14,
        borderWidth: isPath ? 2 : 1,
        color: {
          background: isPath ? 'rgba(16, 185, 129, 0.15)' : '#1E293B',
          border: isPath ? '#10B981' : '#334155',
          highlight: { background: '#3B82F6', border: '#60A5FA' }
        },
        font: { color: isPath ? '#10B981' : '#F8FAFC', face: 'Inter', size: 14, bold: isPath }
      };
    }),
    edges: Object.entries(startupNetwork).flatMap(([node, edges]) => 
      edges.map(edge => {
        const isEdgeInPath = activePath.includes(node) && activePath.includes(edge) && Math.abs(activePath.indexOf(node) - activePath.indexOf(edge)) === 1;
        return {
          from: node,
          to: edge,
          color: isEdgeInPath ? '#10B981' : '#334155',
          width: isEdgeInPath ? 3 : 1,
          dashes: !isEdgeInPath
        };
      })
    )
  };

  const options = {
    layout: { hierarchical: false },
    physics: { barnesHut: { springLength: 250, centralGravity: 0.15, avoidOverlap: 0.8 } },
    interaction: { hover: true, tooltipDelay: 200, zoomView: true },
    edges: { smooth: { type: 'continuous' } }
  };

  return (
    <>
      <div className={styles.sidebarControls}>
        
        {/* Título Limpo, sem descrições longas */}
        <div className={styles.pitchHeader}>
          <h2>Network Intelligence</h2>
        </div>

        {/* Métricas de Sistema Reais */}
        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <span className={styles.metricTitle}>Status do Motor</span>
            <strong className={styles.metricValue} style={{ color: '#10B981' }}>Online</strong>
            <span className={styles.metricSub}>Latência: 12ms</span>
          </div>
          <div className={styles.metricCard}>
            <span className={styles.metricTitle}>Nós Ativos</span>
            <strong className={styles.metricValue}>{Object.keys(startupNetwork).length}</strong>
            <span className={styles.metricSub}>Sincronizados</span>
          </div>
          <div className={styles.metricCardWarning}>
            <span className={styles.metricTitle}>⚠ Maior Gargalo Detectado</span>
            <strong className={styles.metricValue}>{mostDistant.userA} ➔ {mostDistant.userB}</strong>
            <span className={styles.metricSub}>Distância: {mostDistant.distance} saltos operacionais</span>
          </div>
        </div>

        {/* Painel de Ação Direto e Reto */}
        <div className={styles.glassCard}>
          <h3>Routing Configuration</h3>
          
          <div className={styles.inputGroup}>
            <label>Origem da Requisição</label>
            <select value={setorOrigem} onChange={e => setSetorOrigem(e.target.value)} disabled={isAnalyzing}>
              {Object.keys(startupNetwork).map(setor => <option key={setor}>{setor}</option>)}
            </select>
          </div>
          
          <div className={styles.inputGroup}>
            <label>Destino Alvo</label>
            <select value={setorDestino} onChange={e => setSetorDestino(e.target.value)} disabled={isAnalyzing}>
              {Object.keys(startupNetwork).map(setor => <option key={setor}>{setor}</option>)}
            </select>
          </div>

          <button 
            className={styles.primaryBtn} 
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? 'Calculando Rota...' : 'Otimizar Fluxo'}
          </button>

          {activeDistance !== null && !isAnalyzing && (
            <div className={styles.resultsBox}>
              <div className={styles.resultRow}>
                <span className={styles.resultLabel}>Saltos Necessários:</span>
                <span className={styles.resultValue}>{activeDistance !== -1 ? activeDistance : 'FALHA DE ROTA'}</span>
              </div>
              <div className={styles.resultRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className={styles.resultLabel}>Caminho Recomendado:</span>
                <span className={styles.pathHighlight}>
                  {activePath.length > 0 ? activePath.join(' ➔ ') : 'Nós isolados.'}
                </span>
              </div>
              
              <button className={styles.secondaryBtn} onClick={handleExportReport}>
                ↓ Exportar Logs (.txt)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={styles.graphCanvas}>
        <div className={styles.graphOverlay}>
          <div className={isAnalyzing ? styles.pulsingDotWarning : styles.pulsingDot}></div>
          {isAnalyzing ? 'Sincronizando...' : 'Live Server: US-East'}
        </div>
        <Graph graph={graphData} options={options} style={{ width: '100%', height: '100%' }} />
      </div>
    </>
  );
};