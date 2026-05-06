// Define o tipo padrão para os nossos Grafos (Lista de Adjacência)
export type Graph = Record<string, string[]>;

// ==========================================
// TRABALHO 1: Fluxo de Comunicação Interna (BFS)
// ==========================================
export const startupNetwork: Graph = {
  "Atendimento": ["Comercial", "Suporte"],
  "Comercial": ["Atendimento", "Marketing", "Financeiro"],
  "Marketing": ["Comercial", "Dados"],
  "Financeiro": ["Comercial", "RH"],
  "RH": ["Financeiro", "Diretoria"],
  "Desenvolvimento": ["Infraestrutura", "Dados"],
  "Suporte": ["Atendimento", "Infraestrutura"],
  "Infraestrutura": ["Suporte", "Desenvolvimento"],
  "Dados": ["Marketing", "Desenvolvimento"],
  "Diretoria": ["RH"]
};

// ==========================================
// TRABALHO 2: Cidades e Roteadores (Busca em Profundidade - DFS)
// ==========================================

// Situação Problema 1 - Mapa de Cidades (Rotas Logísticas)
export const cityNetwork: Graph = {
  "Sao Paulo": ["Campinas", "Sao Jose"],
  "Campinas": ["Sao Paulo", "Ribeirao Preto", "Bauru"],
  "Sao Jose": ["Sao Paulo", "Taubate"],
  "Ribeirao Preto": ["Campinas", "Franca"],
  "Bauru": ["Campinas", "Marilia"],
  "Taubate": ["Sao Jose", "Aparecida"],
  "Franca": ["Ribeirao Preto"],
  "Marilia": ["Bauru", "Presidente Prudente"],
  "Aparecida": ["Taubate"],
  "Presidente Prudente": ["Marilia"]
};

// Situação Problema 2 - Infraestrutura de Roteadores (Auditoria de Resiliência)

// Caso A: Cenário Realista Saudável (Rede 100% Conectada)
export const routersConnected: Graph = {
  "R1": ["R2", "R3"], 
  "R2": ["R1", "R4"], 
  "R3": ["R1", "R5"],
  "R4": ["R2"], 
  "R5": ["R3"]
};

// Caso B: Cenário de Falha Crítica (R4 e R5 ficaram isolados fisicamente)
export const routersDisconnected: Graph = {
  "R1": ["R2", "R3"], 
  "R2": ["R1"], 
  "R3": ["R1"],
  "R4": ["R5"], 
  "R5": ["R4"]
};