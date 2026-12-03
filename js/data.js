// Mock Database - ServiceFlow HelpDesk System
const initialTickets = [
  {
    id: "TK-101",
    title: "Erro 500 ao gerar relatório financeiro mensal",
    client: "Construtora Horizonte",
    category: "Bug",
    priority: "Alta",
    status: "Aberto",
    assignee: "Gabriel",
    createdAt: "2026-11-28T09:15:00",
    responseTimeMinutes: 45
  },
  {
    id: "TK-102",
    title: "Solicitação de acesso ao painel administrativo",
    client: "Clínica Vida",
    category: "Acesso",
    priority: "Baixa",
    status: "Concluído",
    assignee: "Mariana",
    createdAt: "2026-11-28T11:30:00",
    responseTimeMinutes: 120
  },
  {
    id: "TK-103",
    title: "Integração com webhook de pagamento falhando",
    client: "Loja TechSul",
    category: "Integração",
    priority: "Alta",
    status: "Em Andamento",
    assignee: "Gabriel",
    createdAt: "2026-11-29T14:00:00",
    responseTimeMinutes: 30
  },
  {
    id: "TK-104",
    title: "Dúvida sobre exportação de planilha CSV",
    client: "Construtora Horizonte",
    category: "Dúvida",
    priority: "Média",
    status: "Aberto",
    assignee: null,
    createdAt: "2026-11-30T10:20:00",
    responseTimeMinutes: null
  },
  {
    id: "TK-105",
    title: "Lentidão na tela de login em horário de pico",
    client: "Supermercado Central",
    category: "Performance",
    priority: "Alta",
    status: "Concluído",
    assignee: "Lucas",
    createdAt: "2026-11-30T16:45:00",
    responseTimeMinutes: 95
  },
  {
    id: "TK-106",
    title: "Atualização de certificado SSL no subdomínio",
    client: "Clínica Vida",
    category: "Infraestrutura",
    priority: "Média",
    status: "Em Andamento",
    assignee: "Gabriel",
    createdAt: "2026-12-01T08:10:00",
    responseTimeMinutes: 60
  }
];