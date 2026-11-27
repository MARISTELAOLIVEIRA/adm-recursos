/* ===================================================================
   mundo.js: o mundo do Stela Infra (ARC) para o motor do Stela Cloud (nuvem.js) · versão 1 · 2026-11-16
   Os serviços, a "vida real" de cada um e as notificações de plantão. Só deste site.
   =================================================================== */
window.STELA_MUNDO = {
  marca: "Stela Infra",
  rotuloReal: "na vida real",
  fraseReal: "Na vida real, isto é o ",
  notaGabarito: "O porquê de cada correção e o comando ou arquivo de configuração de verdade. Boa revisão para a prova e para o estágio.",
  servicos: [
    { id: "rede", nome: "Stela Rede", azure: "a configuração da placa de rede (ip a, netplan)", faz: "IP, máscara, gateway e DNS: o endereço da casa" },
    { id: "dhcp", nome: "Stela DHCP", azure: "o servidor DHCP (isc-dhcp-server)", faz: "faixa, opções, concessão e reservas: a recepção do hotel" },
    { id: "dns", nome: "Stela DNS", azure: "o servidor DNS (BIND)", faz: "registros, TTL, transferência e recursão: a lista telefônica" },
    { id: "contas", nome: "Stela Contas", azure: "os usuários e grupos do Linux (adduser, usermod, sudo)", faz: "contas, grupos e a chave mestra: os crachás do prédio" },
    { id: "permissoes", nome: "Stela Permissões", azure: "as permissões de arquivos (chmod, chown)", faz: "r, w e x de dono, grupo e outros: o chaveiro" },
    { id: "correio", nome: "Stela Correio", azure: "o servidor de e-mail (Postfix) e o DNS do e-mail (SPF, DKIM, DMARC)", faz: "envio, relay e a carta falsa: os Correios" },
    { id: "diretorio", nome: "Stela Diretório", azure: "o serviço de diretório (OpenLDAP)", faz: "login único, árvore e quem pode ler: a agenda da empresa" },
    { id: "monitor", nome: "Stela Monitor", azure: "o monitoramento (Zabbix e SNMP)", faz: "gatilhos, avisos e histórico: o painel do carro" }
  ],
  piadas: [
    "O cabo de rede da recepção virou brinquedo do gato da vizinha. De novo.",
    "Alguém deixou um pendrive sem nome na recepção. Ninguém vai plugar, né?",
    "O servidor do almoxarifado está há 412 dias sem reiniciar e com medo de tentar.",
    "O estagiário perguntou se pode \"só testar uma coisinha\" no servidor de produção.",
    "Lembrete: o nobreak apita quando a luz cai. Não é um alarme de incêndio."
  ]
};
