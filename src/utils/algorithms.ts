import type { Graph } from '../data/mockData';

// ============================================================================
// TRABALHO 1: BUSCA EM LARGURA (BFS - Breadth-First Search)
// ============================================================================

/**
 * Encontra o caminho mais curto entre dois nós em um grafo não direcionado.
 * Utiliza uma Fila (Queue) para explorar nível por nível.
 */
export const bfsShortestPath = (graph: Graph, start: string, end: string): { path: string[], distance: number } => {
  // Se origem for igual ao destino, a distância é 0
  if (start === end) return { path: [start], distance: 0 };

  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  
  // Mapeia "de onde vim" para reconstruir o caminho no final
  const parentMap: Record<string, string | null> = { [start]: null };

  while (queue.length > 0) {
    const current = queue.shift()!; // Remove o primeiro da fila
    
    // Se encontrou o destino, reconstrói o caminho de trás para frente
    if (current === end) {
      const path: string[] = [];
      let step: string | null = end;
      
      while (step) {
        path.push(step);
        step = parentMap[step];
      }
      
      return { path: path.reverse(), distance: path.length - 1 };
    }

    // Explora os vizinhos do nó atual
    for (const neighbor of graph[current] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        parentMap[neighbor] = current;
        queue.push(neighbor); // Adiciona no fim da fila
      }
    }
  }
  
  // Retorna -1 se não houver caminho possível (nós desconectados)
  return { path: [], distance: -1 }; 
};

/**
 * Descobre os 2 usuários mais distantes na rede executando o BFS 
 * entre todos os pares possíveis (Força Bruta O(V^2)).
 */
export const findMostDistantUsers = (graph: Graph): { userA: string, userB: string, distance: number } => {
  const nodes = Object.keys(graph);
  let maxDistance = -1;
  let result = { userA: "", userB: "", distance: 0 };

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const { distance } = bfsShortestPath(graph, nodes[i], nodes[j]);
      
      if (distance > maxDistance) {
        maxDistance = distance;
        result = { userA: nodes[i], userB: nodes[j], distance };
      }
    }
  }
  
  return result;
};

// ============================================================================
// TRABALHO 2: BUSCA EM PROFUNDIDADE (DFS - Depth-First Search)
// ============================================================================

/**
 * Situação 1: DFS Recursivo
 * Encontra um caminho possível entre duas cidades sem repetir visitas (Backtracking).
 */
export const dfsRecursivePath = (
  graph: Graph, 
  current: string, 
  destination: string, 
  visited: Set<string> = new Set(), 
  path: string[] = []
): string[] | null => {
  
  visited.add(current);
  path.push(current);

  // Condição de parada: chegou ao destino
  if (current === destination) return path;

  // Explora a fundo o primeiro vizinho disponível
  for (const neighbor of graph[current] || []) {
    if (!visited.has(neighbor)) {
      const result = dfsRecursivePath(graph, neighbor, destination, visited, path);
      if (result) return result; // Se achou um caminho válido, propaga o retorno
    }
  }

  // Backtracking: se chegou num beco sem saída, remove o nó do caminho e volta
  path.pop(); 
  return null;
};

/**
 * Situação 2: DFS com Pilha (Iterativo)
 * Verifica a conectividade global de uma rede de roteadores a partir de um ponto central.
 */
export const dfsStackConnectivity = (graph: Graph, startNode: string): { visited: string[], isConnected: boolean } => {
  const stack: string[] = [startNode];
  const visitedNodes = new Set<string>();
  const accessOrder: string[] = [];

  while (stack.length > 0) {
    const current = stack.pop()!; // Remove do topo da pilha
    
    if (!visitedNodes.has(current)) {
      visitedNodes.add(current);
      accessOrder.push(current);

      // Adiciona os vizinhos na pilha
      for (const neighbor of graph[current] || []) {
        if (!visitedNodes.has(neighbor)) {
          stack.push(neighbor);
        }
      }
    }
  }

  // Validação: A rede é conectada se o número de nós visitados for igual ao total de nós
  const allNodes = Object.keys(graph);
  const isConnected = allNodes.every(node => visitedNodes.has(node));

  return { visited: accessOrder, isConnected };
};