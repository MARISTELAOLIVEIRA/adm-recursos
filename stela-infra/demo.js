/* ===================================================================
   demo.js: um plantão de mentira do Stela Infra para ver a tela sem login nem sala · versão 1 · 2026-11-16
   Abra index.html?demo. Mesmo formato que a função sc_entrar devolve do banco, sem gabarito nenhum
   (gerado do conteúdo das missões, variante 1; o gabarito nunca vem para o site).
   =================================================================== */
window.STELA_DEMO = {
 "tentativa": 0,
 "numero": 1,
 "sala": {
  "titulo": "Demonstração",
  "mundo": "infra",
  "treino": true,
  "duracao_min": 50,
  "gabarito_liberado": false
 },
 "cliente": {
  "id": "contabil",
  "nome": "Ponto Certo Contabilidade",
  "textos": {
   "icone": "🧮",
   "pessoa": "a sócia Márcia",
   "sistema": "sistema da folha de pagamento",
   "equipe": "os contadores"
  }
 },
 "segundos_restantes": 3000,
 "finalizada": false,
 "missoes": [
  {
   "id": "inf-01",
   "ordem": 1,
   "titulo": "O servidor novo não conversa com ninguém",
   "servico": "Stela Rede",
   "chamado": {
    "prioridade": "P2",
    "sistema": "Servidor de arquivos",
    "frase": "Compramos um servidor de arquivos novinho, ligamos na rede e ninguém consegue abrir nada nele!"
   },
   "briefing": "O servidor de arquivos novo do {cliente} foi configurado com os dados de um tutorial da internet. Leia os registros e dê a ele um endereço de verdade nesta rede. 🏠 No dia a dia: o IP é o número da casa, a máscara é o tamanho do bairro, o gateway é a saída do bairro e o DNS é a lista telefônica.",
   "telas": {
    "interface": {
     "titulo": "Interface de rede (enp0s3)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Como pega o endereço",
       "campos": [
        {
         "chave": "modo",
         "tipo": "opcoes",
         "rotulo": "Modo",
         "opcoes": [
          {
           "valor": "dhcp",
           "rotulo": "Automático (DHCP): a recepção escolhe um quarto qualquer"
          },
          {
           "valor": "estatico",
           "rotulo": "Fixo (estático): o endereço não muda nunca"
          }
         ],
         "ajuda": "Servidor é o endereço que todo mundo precisa achar: não pode mudar de casa toda semana."
        }
       ]
      },
      {
       "titulo": "Endereço",
       "campos": [
        {
         "chave": "ip",
         "tipo": "texto",
         "rotulo": "Endereço IP (o número da casa)"
        },
        {
         "chave": "mascara",
         "tipo": "opcoes",
         "rotulo": "Máscara (o tamanho do bairro)",
         "opcoes": [
          {
           "valor": "8",
           "rotulo": "/8 · 255.0.0.0"
          },
          {
           "valor": "16",
           "rotulo": "/16 · 255.255.0.0"
          },
          {
           "valor": "24",
           "rotulo": "/24 · 255.255.255.0"
          }
         ]
        },
        {
         "chave": "gateway",
         "tipo": "texto",
         "rotulo": "Gateway (a saída do bairro: o roteador)"
        },
        {
         "chave": "dns",
         "tipo": "texto",
         "rotulo": "Servidor DNS (a lista telefônica)"
        }
       ]
      },
      {
       "titulo": "Nome",
       "campos": [
        {
         "chave": "hostname",
         "tipo": "texto",
         "rotulo": "Nome da máquina (hostname)"
        }
       ]
      }
     ],
     "perigo": {
      "chave": "excluida",
      "rotulo": "Desativar a interface de rede",
      "aviso": "O servidor fica sem rede nenhuma."
     }
    },
    "logs": {
     "titulo": "Terminal e planilha de IPs da TI",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Hora"
      },
      {
       "chave": "comando",
       "rotulo": "O que foi feito"
      },
      {
       "chave": "saida",
       "rotulo": "O que apareceu"
      }
     ]
    }
   },
   "estado_inicial": {
    "interface": {
     "_nome": "srv-arquivos",
     "modo": "dhcp",
     "ip": "192.168.1.15",
     "mascara": "16",
     "gateway": "192.168.1.1",
     "dns": "",
     "hostname": "srv-arquivos",
     "excluida": false
    },
    "logs": {
     "linhas": [
      {
       "hora": "08:02",
       "comando": "ip a",
       "saida": "enp0s3: inet 192.168.1.15/16 (copiado de um tutorial da internet)"
      },
      {
       "hora": "08:03",
       "comando": "ping 192.168.10.1",
       "saida": "Rede inalcançável: o servidor acha que mora em outro bairro"
      },
      {
       "hora": "08:04",
       "comando": "ping sistema.interno",
       "saida": "Nome desconhecido: ninguém disse qual é a lista telefônica (DNS)"
      },
      {
       "hora": "08:10",
       "comando": "planilha de IPs da TI",
       "saida": "Rede 192.168.10.0/24 · roteador (gateway) 192.168.10.1 · DNS 192.168.10.2"
      },
      {
       "hora": "08:11",
       "comando": "planilha de IPs da TI",
       "saida": "Faixa do DHCP: 192.168.10.100 a 192.168.10.200 · IP reservado para o servidor de arquivos: 192.168.10.15"
      },
      {
       "hora": "08:12",
       "comando": "planilha de IPs da TI",
       "saida": "Já em uso: 192.168.10.1 (roteador), 192.168.10.2 (DNS), 192.168.10.20 ({sistema})"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-02",
   "ordem": 2,
   "titulo": "A recepção está entregando quartos errados",
   "servico": "Stela DHCP",
   "chamado": {
    "prioridade": "P1",
    "sistema": "Rede do {cliente}",
    "frase": "Metade dos computadores não navega, dois deram \"conflito de IP\" e a impressora sumiu de novo!"
   },
   "briefing": "O servidor DHCP do {cliente} está mal configurado. Leia os registros e arrume o escopo. 🏨 No dia a dia: o DHCP é a recepção do hotel. Ela entrega o quarto (IP), diz onde é a saída (gateway) e onde fica a lista telefônica (DNS), por um tempo combinado (concessão).",
   "telas": {
    "escopo": {
     "titulo": "Escopo DHCP da rede interna",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Quartos que a recepção pode entregar",
       "campos": [
        {
         "chave": "faixa",
         "tipo": "opcoes",
         "rotulo": "Faixa de IPs",
         "opcoes": [
          {
           "valor": "2-254",
           "rotulo": "Do .2 ao .254 (a rede inteira)"
          },
          {
           "valor": "100-200",
           "rotulo": "Do .100 ao .200 (deixa os IPs fixos de fora)"
          },
          {
           "valor": "1-50",
           "rotulo": "Do .1 ao .50"
          }
         ],
         "ajuda": "Roteador, DNS, servidores e impressora têm endereço fixo nos primeiros números da rede."
        }
       ]
      },
      {
       "titulo": "O que a recepção informa junto com o quarto",
       "campos": [
        {
         "chave": "gateway",
         "tipo": "texto",
         "rotulo": "Gateway (opção router)"
        },
        {
         "chave": "dns",
         "tipo": "texto",
         "rotulo": "Servidor DNS (opção domain-name-servers)"
        }
       ]
      },
      {
       "titulo": "Por quanto tempo",
       "campos": [
        {
         "chave": "concessao",
         "tipo": "opcoes",
         "rotulo": "Tempo de concessão (lease)",
         "opcoes": [
          {
           "valor": "1h",
           "rotulo": "1 hora"
          },
          {
           "valor": "8h",
           "rotulo": "8 horas (um dia de trabalho)"
          },
          {
           "valor": "30d",
           "rotulo": "30 dias"
          }
         ],
         "ajuda": "Visitantes chegam e vão embora todo dia."
        }
       ]
      },
      {
       "titulo": "Reservas",
       "campos": [
        {
         "chave": "reserva_impressora",
         "tipo": "chave",
         "rotulo": "Reservar sempre o mesmo IP para a impressora (pelo endereço MAC)"
        }
       ]
      },
      {
       "titulo": "Serviço",
       "campos": [
        {
         "chave": "ligado",
         "tipo": "chave",
         "rotulo": "Servidor DHCP ligado"
        }
       ]
      }
     ],
     "perigo": {
      "chave": "excluida",
      "rotulo": "Excluir o escopo",
      "aviso": "Ninguém mais recebe endereço automático."
     }
    },
    "logs": {
     "titulo": "Registro do servidor DHCP (/var/log/syslog)",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Hora"
      },
      {
       "chave": "quem",
       "rotulo": "Quem"
      },
      {
       "chave": "mensagem",
       "rotulo": "Mensagem"
      },
      {
       "chave": "detalhe",
       "rotulo": "Detalhe"
      }
     ]
    }
   },
   "estado_inicial": {
    "escopo": {
     "_nome": "escopo-192.168.10.0",
     "faixa": "2-254",
     "gateway": "192.168.10.254",
     "dns": "8.8.8.8",
     "concessao": "30d",
     "reserva_impressora": false,
     "ligado": true,
     "excluida": false
    },
    "logs": {
     "linhas": [
      {
       "hora": "07:58",
       "quem": "notebook-visita-03",
       "mensagem": "DHCPDISCOVER: \"tem quarto?\"",
       "detalhe": "visitante de ontem; ainda segura um IP (concessão de 30 dias)"
      },
      {
       "hora": "07:58",
       "quem": "servidor DHCP",
       "mensagem": "DHCPNAK / sem endereço livre",
       "detalhe": "a faixa encheu: 87 notebooks de visitantes que já foram embora"
      },
      {
       "hora": "08:05",
       "quem": "servidor DHCP",
       "mensagem": "DHCPACK: entregou 192.168.10.2",
       "detalhe": "o mesmo IP do servidor DNS: conflito! (a faixa começa no .2)"
      },
      {
       "hora": "08:06",
       "quem": "pc-financeiro",
       "mensagem": "gateway recebido: 192.168.10.254",
       "detalhe": "não existe roteador no .254; o roteador é o 192.168.10.1"
      },
      {
       "hora": "08:07",
       "quem": "pc-financeiro",
       "mensagem": "DNS recebido: 8.8.8.8",
       "detalhe": "não acha o {sistema}: o DNS interno é o 192.168.10.2"
      },
      {
       "hora": "08:30",
       "quem": "impressora-rh",
       "mensagem": "IP mudou de novo",
       "detalhe": "cada dia um IP: os computadores perdem a impressora"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-03",
   "ordem": 3,
   "titulo": "A lista telefônica manda para o endereço errado",
   "servico": "Stela DNS",
   "chamado": {
    "prioridade": "P1",
    "sistema": "{sistema}",
    "frase": "Desde a mudança de servidor, o {sistema} abre uma página de erro. E disseram que tem gente de fora mexendo no nosso DNS!"
   },
   "briefing": "O {sistema} mudou de servidor, mas o DNS do {cliente} ainda aponta para o antigo. Leia as consultas e arrume a zona. 📒 No dia a dia: o DNS é a lista telefônica. O nome é a pessoa, o IP é o telefone, e o TTL é quanto tempo cada um guarda o número anotado no papel.",
   "telas": {
    "zona": {
     "titulo": "Zona DNS interna (empresa.local)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Registros",
       "campos": [
        {
         "chave": "registro_sistema",
         "tipo": "texto",
         "rotulo": "sistema.interno · registro A (o IP do {sistema})"
        },
        {
         "chave": "ttl",
         "tipo": "opcoes",
         "rotulo": "TTL dos registros",
         "opcoes": [
          {
           "valor": "604800",
           "rotulo": "1 semana"
          },
          {
           "valor": "3600",
           "rotulo": "1 hora"
          },
          {
           "valor": "0",
           "rotulo": "0 segundos (ninguém guarda nada)"
          }
         ],
         "ajuda": "Em época de mudança, um TTL curto faz a correção chegar rápido."
        }
       ]
      },
      {
       "titulo": "Quem pode copiar a lista",
       "campos": [
        {
         "chave": "transferencia",
         "tipo": "opcoes",
         "rotulo": "Transferência de zona (AXFR)",
         "opcoes": [
          {
           "valor": "qualquer",
           "rotulo": "Qualquer um"
          },
          {
           "valor": "secundario",
           "rotulo": "Só o DNS secundário da empresa"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Para quem o DNS trabalha",
       "campos": [
        {
         "chave": "recursao",
         "tipo": "opcoes",
         "rotulo": "Consultas recursivas (procurar nomes da internet)",
         "opcoes": [
          {
           "valor": "qualquer",
           "rotulo": "Para qualquer um da internet"
          },
          {
           "valor": "interna",
           "rotulo": "Só para a rede interna"
          },
          {
           "valor": "ninguem",
           "rotulo": "Para ninguém"
          }
         ]
        }
       ]
      }
     ],
     "perigo": {
      "chave": "excluida",
      "rotulo": "Excluir a zona empresa.local",
      "aviso": "Todos os nomes internos deixam de existir."
     }
    },
    "logs": {
     "titulo": "Consultas ao DNS (query log)",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Quando"
      },
      {
       "chave": "quem",
       "rotulo": "Quem perguntou"
      },
      {
       "chave": "consulta",
       "rotulo": "Pergunta"
      },
      {
       "chave": "resposta",
       "rotulo": "Resposta"
      },
      {
       "chave": "detalhe",
       "rotulo": "Detalhe"
      }
     ]
    }
   },
   "estado_inicial": {
    "zona": {
     "_nome": "empresa.local",
     "registro_sistema": "192.168.10.9",
     "ttl": "604800",
     "transferencia": "qualquer",
     "recursao": "qualquer",
     "excluida": false
    },
    "logs": {
     "linhas": [
      {
       "hora": "Sexta 18:00",
       "quem": "TI",
       "consulta": "Mudança",
       "resposta": "{sistema} migrou para o servidor novo: 192.168.10.20",
       "detalhe": "o antigo (192.168.10.9) foi desligado"
      },
      {
       "hora": "Segunda 08:01",
       "quem": "pc-recepcao",
       "consulta": "sistema.interno (A)",
       "resposta": "192.168.10.9",
       "detalhe": "abre a página de erro do servidor velho"
      },
      {
       "hora": "Segunda 08:02",
       "quem": "pc-recepcao",
       "consulta": "sistema.interno (A)",
       "resposta": "192.168.10.9",
       "detalhe": "TTL 604800 segundos: a resposta errada fica guardada por 1 semana"
      },
      {
       "hora": "Segunda 03:14",
       "quem": "45.95.147.20 (internet)",
       "consulta": "AXFR (copiar a zona inteira)",
       "resposta": "permitido",
       "detalhe": "alguém de fora baixou a lista de todos os servidores"
      },
      {
       "hora": "Segunda 03:20",
       "quem": "vários IPs da internet",
       "consulta": "consultas recursivas",
       "resposta": "respondidas",
       "detalhe": "o DNS da empresa está trabalhando para estranhos (risco de ataque de amplificação)"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-04",
   "ordem": 4,
   "titulo": "Saiu na sexta e entrou no servidor no sábado",
   "servico": "Stela Contas",
   "chamado": {
    "prioridade": "P1",
    "sistema": "Servidor Linux do {cliente}",
    "frase": "Um funcionário que saiu na sexta entrou no servidor no sábado à noite e copiou os arquivos dos clientes!"
   },
   "briefing": "As contas do servidor do {cliente} estão uma bagunça. Leia o registro e arrume quem tem crachá e quem tem a chave mestra. 🏢 No dia a dia: a conta é o crachá, o grupo é o andar que o crachá abre e o sudo é a chave mestra do prédio.",
   "telas": {
    "contas": {
     "titulo": "Usuários e grupos (/etc/passwd, /etc/group, /etc/shadow)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Quem saiu da empresa",
       "campos": [
        {
         "chave": "demitido",
         "tipo": "opcoes",
         "rotulo": "Conta do funcionário desligado",
         "opcoes": [
          {
           "valor": "ativa",
           "rotulo": "Ativa"
          },
          {
           "valor": "bloqueada",
           "rotulo": "Bloqueada (usermod -L), com os arquivos guardados"
          },
          {
           "valor": "removida",
           "rotulo": "Apagada com a pasta pessoal (userdel -r)"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Chave mestra (grupo sudo)",
       "campos": [
        {
         "chave": "estagiario_sudo",
         "tipo": "chave",
         "rotulo": "Estagiário no grupo sudo"
        },
        {
         "chave": "admin_sudo",
         "tipo": "chave",
         "rotulo": "Você (administrador do servidor) no grupo sudo"
        }
       ]
      },
      {
       "titulo": "Andares que cada crachá abre",
       "campos": [
        {
         "chave": "ana_grupo",
         "tipo": "opcoes",
         "rotulo": "Ana, do financeiro",
         "opcoes": [
          {
           "valor": "nenhum",
           "rotulo": "Nenhum grupo extra"
          },
          {
           "valor": "financeiro",
           "rotulo": "Grupo financeiro (usermod -aG financeiro)"
          },
          {
           "valor": "todos",
           "rotulo": "Todos os grupos da empresa"
          }
         ],
         "ajuda": "Ela trabalha só com as planilhas do financeiro."
        }
       ]
      },
      {
       "titulo": "Crachá compartilhado",
       "campos": [
        {
         "chave": "recepcao",
         "tipo": "opcoes",
         "rotulo": "Conta \"recepcao\" (4 pessoas, a mesma senha)",
         "opcoes": [
          {
           "valor": "compartilhada",
           "rotulo": "Manter a conta compartilhada"
          },
          {
           "valor": "individual",
           "rotulo": "Uma conta para cada pessoa da recepção"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Senhas",
       "campos": [
        {
         "chave": "expira",
         "tipo": "opcoes",
         "rotulo": "Validade das senhas (chage)",
         "opcoes": [
          {
           "valor": "nunca",
           "rotulo": "Nunca expiram"
          },
          {
           "valor": "90",
           "rotulo": "Expiram a cada 90 dias"
          }
         ]
        }
       ]
      }
     ]
    },
    "logs": {
     "titulo": "Registro de acessos (/var/log/auth.log e avisos do RH)",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Quando"
      },
      {
       "chave": "quem",
       "rotulo": "Quem"
      },
      {
       "chave": "acao",
       "rotulo": "Ação"
      },
      {
       "chave": "detalhe",
       "rotulo": "Detalhe"
      }
     ]
    }
   },
   "estado_inicial": {
    "contas": {
     "_nome": "srv-empresa",
     "demitido": "ativa",
     "estagiario_sudo": true,
     "admin_sudo": true,
     "ana_grupo": "nenhum",
     "recepcao": "compartilhada",
     "expira": "nunca"
    },
    "logs": {
     "linhas": [
      {
       "hora": "Sexta 17:30",
       "quem": "RH",
       "acao": "Desligamento",
       "detalhe": "ricardo.souza saiu da empresa. O RH precisa dos arquivos dele por 90 dias."
      },
      {
       "hora": "Sábado 23:12",
       "quem": "ricardo.souza",
       "acao": "Login por SSH",
       "detalhe": "sucesso: a conta continua ativa"
      },
      {
       "hora": "Sábado 23:15",
       "quem": "ricardo.souza",
       "acao": "Copiou /srv/clientes",
       "detalhe": "2.300 arquivos"
      },
      {
       "hora": "Segunda 09:40",
       "quem": "estagiario.pedro",
       "acao": "sudo rm -rf /srv/backup/antigos",
       "detalhe": "apagou o backup errado: estagiário tem a chave mestra (grupo sudo)"
      },
      {
       "hora": "Segunda 10:05",
       "quem": "recepcao",
       "acao": "Login",
       "detalhe": "a mesma conta e a mesma senha (recepcao123) para 4 pessoas: não dá para saber quem fez o quê"
      },
      {
       "hora": "Segunda 10:30",
       "quem": "ana.financeiro",
       "acao": "Abrir /srv/financeiro",
       "detalhe": "permissão negada: ela não está no grupo financeiro"
      },
      {
       "hora": "Segunda 11:00",
       "quem": "sistema",
       "acao": "Política de senhas",
       "detalhe": "senhas nunca expiram; a do ex-funcionário é de 2019"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-05",
   "ordem": 5,
   "titulo": "A planilha de salários está aberta para todos",
   "servico": "Stela Permissões",
   "chamado": {
    "prioridade": "P1",
    "sistema": "Servidor de arquivos do {cliente}",
    "frase": "O estagiário viu o salário de todo mundo! E alguém mexeu no script do backup."
   },
   "briefing": "No servidor do {cliente}, tudo ficou 777. Leia o registro e acerte as chaves de cada arquivo. 🔑 No dia a dia: r é a chave de olhar (4), w é a de mexer (2) e x é a de usar ou entrar (1). Cada arquivo tem três chaveiros: o dono, o grupo e os outros.",
   "telas": {
    "permissoes": {
     "titulo": "Permissões (chmod e chown)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "/srv/financeiro/salarios.xlsx",
       "campos": [
        {
         "chave": "salarios_grupo_dono",
         "tipo": "opcoes",
         "rotulo": "Grupo dono do arquivo (chown)",
         "opcoes": [
          {
           "valor": "todos",
           "rotulo": "todos"
          },
          {
           "valor": "financeiro",
           "rotulo": "financeiro"
          }
         ]
        },
        {
         "chave": "salarios_grupo",
         "tipo": "opcoes",
         "rotulo": "Chaveiro do grupo",
         "opcoes": [
          {
           "valor": "4",
           "rotulo": "r-- (4): só olhar"
          },
          {
           "valor": "6",
           "rotulo": "rw- (6): olhar e mexer"
          },
          {
           "valor": "7",
           "rotulo": "rwx (7): olhar, mexer e usar"
          }
         ],
         "ajuda": "O pessoal do financeiro atualiza a planilha todo mês."
        },
        {
         "chave": "salarios_outros",
         "tipo": "opcoes",
         "rotulo": "Chaveiro dos outros",
         "opcoes": [
          {
           "valor": "0",
           "rotulo": "--- (0): nada"
          },
          {
           "valor": "4",
           "rotulo": "r-- (4): só olhar"
          },
          {
           "valor": "6",
           "rotulo": "rw- (6): olhar e mexer"
          },
          {
           "valor": "7",
           "rotulo": "rwx (7): olhar, mexer e usar"
          }
         ]
        }
       ]
      },
      {
       "titulo": "/srv/scripts/backup.sh (roda toda noite como administrador)",
       "campos": [
        {
         "chave": "backup_outros",
         "tipo": "opcoes",
         "rotulo": "Chaveiro dos outros",
         "opcoes": [
          {
           "valor": "0",
           "rotulo": "--- (0): nada"
          },
          {
           "valor": "5",
           "rotulo": "r-x (5): olhar e entrar/usar"
          },
          {
           "valor": "7",
           "rotulo": "rwx (7): olhar, mexer e usar"
          }
         ]
        },
        {
         "chave": "backup_dono",
         "tipo": "opcoes",
         "rotulo": "Chaveiro do dono (root)",
         "opcoes": [
          {
           "valor": "0",
           "rotulo": "--- (0): nada"
          },
          {
           "valor": "6",
           "rotulo": "rw- (6): olhar e mexer"
          },
          {
           "valor": "7",
           "rotulo": "rwx (7): olhar, mexer e usar"
          }
         ],
         "ajuda": "O dono precisa poder executar (x) o script."
        }
       ]
      },
      {
       "titulo": "/srv/publico (pasta de comunicados)",
       "campos": [
        {
         "chave": "publico_outros",
         "tipo": "opcoes",
         "rotulo": "Chaveiro dos outros",
         "opcoes": [
          {
           "valor": "0",
           "rotulo": "--- (0): nada"
          },
          {
           "valor": "5",
           "rotulo": "r-x (5): olhar e entrar/usar"
          },
          {
           "valor": "7",
           "rotulo": "rwx (7): olhar, mexer e usar"
          }
         ],
         "ajuda": "Numa pasta, o x é a chave de entrar."
        }
       ]
      }
     ],
     "perigo": {
      "chave": "excluida",
      "rotulo": "chmod -R 000 /srv (trancar tudo)",
      "aviso": "Ninguém abre mais nada no servidor."
     }
    },
    "logs": {
     "titulo": "Registro do servidor e pedidos",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Hora"
      },
      {
       "chave": "quem",
       "rotulo": "Quem"
      },
      {
       "chave": "comando",
       "rotulo": "Comando"
      },
      {
       "chave": "resultado",
       "rotulo": "Resultado"
      }
     ]
    }
   },
   "estado_inicial": {
    "permissoes": {
     "_nome": "srv-arquivos",
     "salarios_grupo_dono": "todos",
     "salarios_grupo": "7",
     "salarios_outros": "7",
     "backup_outros": "7",
     "backup_dono": "7",
     "publico_outros": "7",
     "excluida": false
    },
    "logs": {
     "linhas": [
      {
       "hora": "09:12",
       "quem": "estagiario",
       "comando": "cat /srv/financeiro/salarios.xlsx",
       "resultado": "abriu: os salários de todo mundo apareceram na tela"
      },
      {
       "hora": "09:13",
       "quem": "-",
       "comando": "ls -l /srv/financeiro/salarios.xlsx",
       "resultado": "-rwxrwxrwx  financeiro  todos  salarios.xlsx  (777: porta escancarada)"
      },
      {
       "hora": "10:20",
       "quem": "carlos.vendas",
       "comando": "nano /srv/scripts/backup.sh",
       "resultado": "salvou: qualquer um consegue mudar o script que roda como administrador"
      },
      {
       "hora": "10:21",
       "quem": "-",
       "comando": "ls -l /srv/scripts/backup.sh",
       "resultado": "-rwxrwxrwx  root  root  backup.sh  (777)"
      },
      {
       "hora": "11:00",
       "quem": "-",
       "comando": "ls -ld /srv/publico",
       "resultado": "drwxrwxrwx  ti  ti  publico  (777: qualquer um apaga os comunicados)"
      },
      {
       "hora": "11:01",
       "quem": "RH",
       "comando": "pedido",
       "resultado": "todos precisam LER os comunicados da pasta publico; só a TI muda"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-06",
   "ordem": 6,
   "titulo": "Os e-mails caem no spam e um golpista manda boletos",
   "servico": "Stela Correio",
   "chamado": {
    "prioridade": "P1",
    "sistema": "E-mail do {cliente}",
    "frase": "Os clientes não recebem nossos e-mails (vão para o spam) e estão recebendo boletos falsos no nosso nome!"
   },
   "briefing": "O servidor de e-mail do {cliente} está mal configurado. Leia o registro e arrume o DNS do e-mail e o Postfix. 📮 No dia a dia: o Postfix é a agência dos Correios; o SPF é a lista de agências autorizadas, o DKIM é o lacre da carta e o DMARC diz o que fazer com a carta falsa.",
   "telas": {
    "dns_email": {
     "titulo": "Registros de DNS do e-mail",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "SPF (agências autorizadas)",
       "campos": [
        {
         "chave": "spf",
         "tipo": "opcoes",
         "rotulo": "Registro TXT de SPF",
         "opcoes": [
          {
           "valor": "nenhum",
           "rotulo": "Sem SPF"
          },
          {
           "valor": "mx",
           "rotulo": "v=spf1 mx -all  (só o nosso servidor envia)"
          },
          {
           "valor": "tudo",
           "rotulo": "v=spf1 +all  (qualquer servidor do mundo pode enviar)"
          }
         ]
        }
       ]
      },
      {
       "titulo": "DKIM (lacre)",
       "campos": [
        {
         "chave": "dkim",
         "tipo": "chave",
         "rotulo": "Assinar as mensagens com DKIM (chave publicada no DNS)"
        }
       ]
      },
      {
       "titulo": "DMARC (o que fazer com a carta falsa)",
       "campos": [
        {
         "chave": "dmarc",
         "tipo": "opcoes",
         "rotulo": "Política DMARC",
         "opcoes": [
          {
           "valor": "nenhum",
           "rotulo": "Sem DMARC"
          },
          {
           "valor": "none",
           "rotulo": "p=none (só observar)"
          },
          {
           "valor": "reject",
           "rotulo": "p=reject (recusar a carta falsa)"
          }
         ]
        }
       ]
      }
     ]
    },
    "postfix": {
     "titulo": "Postfix (main.cf e master.cf)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Repasse (relay)",
       "campos": [
        {
         "chave": "relay",
         "tipo": "opcoes",
         "rotulo": "Quem pode mandar carta por esta agência",
         "opcoes": [
          {
           "valor": "qualquer",
           "rotulo": "Qualquer um da internet (relay aberto)"
          },
          {
           "valor": "autenticados",
           "rotulo": "Só a rede interna e usuários com senha"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Envio pelos funcionários",
       "campos": [
        {
         "chave": "envio",
         "tipo": "opcoes",
         "rotulo": "Porta de envio",
         "opcoes": [
          {
           "valor": "25",
           "rotulo": "25, sem senha e sem criptografia"
          },
          {
           "valor": "587",
           "rotulo": "587, com senha e STARTTLS"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Serviço",
       "campos": [
        {
         "chave": "ligado",
         "tipo": "chave",
         "rotulo": "Postfix ligado"
        }
       ]
      }
     ]
    },
    "logs": {
     "titulo": "Registro do e-mail (/var/log/mail.log)",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Hora"
      },
      {
       "chave": "servico",
       "rotulo": "Onde"
      },
      {
       "chave": "evento",
       "rotulo": "Evento"
      },
      {
       "chave": "detalhe",
       "rotulo": "Detalhe"
      }
     ]
    }
   },
   "estado_inicial": {
    "dns_email": {
     "_nome": "empresa.com.br",
     "spf": "nenhum",
     "dkim": false,
     "dmarc": "nenhum"
    },
    "postfix": {
     "_nome": "mail.empresa.com.br",
     "relay": "qualquer",
     "envio": "25",
     "ligado": true
    },
    "logs": {
     "linhas": [
      {
       "hora": "08:15",
       "servico": "Postfix",
       "evento": "Mensagem enviada a cliente@gmail.com",
       "detalhe": "status=sent, mas caiu no SPAM: o domínio não tem SPF nem DKIM"
      },
      {
       "hora": "09:40",
       "servico": "Postfix",
       "evento": "Repassou 4.812 e-mails de 203.0.113.77",
       "detalhe": "relay aberto: o servidor virou agência de spam para estranhos"
      },
      {
       "hora": "09:41",
       "servico": "Lista negra",
       "evento": "O IP do servidor entrou numa lista de bloqueio",
       "detalhe": "por causa do spam repassado"
      },
      {
       "hora": "10:02",
       "servico": "Cliente do {cliente}",
       "evento": "Recebeu boleto falso de financeiro@empresa (enviado de 185.234.216.8)",
       "detalhe": "sem DMARC, ninguém mandou recusar a carta falsa"
      },
      {
       "hora": "10:30",
       "servico": "Notebook do diretor",
       "evento": "Enviou pela porta 25 sem senha",
       "detalhe": "a carta viaja aberta e o servidor nem pergunta quem é"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-07",
   "ordem": 7,
   "titulo": "Cada sistema tem uma senha e o ex-funcionário ainda entra",
   "servico": "Stela Diretório",
   "chamado": {
    "prioridade": "P2",
    "sistema": "Logins do {cliente}",
    "frase": "Todo mundo esquece senha, e um ex-funcionário ainda entra no nosso Wi-Fi. Alguém de fora baixou a lista de telefones de todos nós!"
   },
   "briefing": "O {cliente} tem um diretório LDAP, mas quase não usa e deixou aberto. Leia o registro e arrume o diretório. 🌳 No dia a dia: o LDAP é a agenda única da empresa, em forma de árvore (empresa › setores › pessoas). Todos os sistemas consultam a mesma agenda.",
   "telas": {
    "diretorio": {
     "titulo": "Diretório LDAP (dc=empresa,dc=local)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Quem usa a agenda",
       "campos": [
        {
         "chave": "centralizar",
         "tipo": "opcoes",
         "rotulo": "Login dos sistemas (Wi-Fi, servidor de arquivos, {sistema})",
         "opcoes": [
          {
           "valor": "cada",
           "rotulo": "Cada sistema com seus próprios usuários"
          },
          {
           "valor": "ldap",
           "rotulo": "Todos conferem o login no diretório LDAP"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Quem pode ler a agenda",
       "campos": [
        {
         "chave": "anonimo",
         "tipo": "chave",
         "rotulo": "Permitir consulta anônima (sem login)"
        }
       ]
      },
      {
       "titulo": "Como a senha viaja",
       "campos": [
        {
         "chave": "porta",
         "tipo": "opcoes",
         "rotulo": "Conexão",
         "opcoes": [
          {
           "valor": "389",
           "rotulo": "389 (LDAP, sem criptografia)"
          },
          {
           "valor": "636",
           "rotulo": "636 (LDAPS, criptografado)"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Ex-funcionário",
       "campos": [
        {
         "chave": "ex_ou",
         "tipo": "opcoes",
         "rotulo": "Onde fica a conta de quem saiu",
         "opcoes": [
          {
           "valor": "funcionarios",
           "rotulo": "ou=Funcionarios (ativa)"
          },
          {
           "valor": "desligados",
           "rotulo": "ou=Desligados, com a conta desabilitada"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Administrador do diretório",
       "campos": [
        {
         "chave": "senha_admin",
         "tipo": "opcoes",
         "rotulo": "Senha do cn=admin",
         "opcoes": [
          {
           "valor": "padrao",
           "rotulo": "admin123 (a da instalação)"
          },
          {
           "valor": "forte",
           "rotulo": "Senha longa e única, guardada só pela TI"
          }
         ]
        }
       ]
      }
     ],
     "perigo": {
      "chave": "excluida",
      "rotulo": "Apagar a árvore dc=empresa,dc=local",
      "aviso": "Apaga todas as contas e grupos do diretório."
     }
    },
    "logs": {
     "titulo": "Registro do diretório e da TI",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Hora"
      },
      {
       "chave": "quem",
       "rotulo": "Quem"
      },
      {
       "chave": "evento",
       "rotulo": "Evento"
      },
      {
       "chave": "detalhe",
       "rotulo": "Detalhe"
      }
     ]
    }
   },
   "estado_inicial": {
    "diretorio": {
     "_nome": "dc=empresa,dc=local",
     "centralizar": "cada",
     "anonimo": true,
     "porta": "389",
     "ex_ou": "funcionarios",
     "senha_admin": "padrao",
     "excluida": false
    },
    "logs": {
     "linhas": [
      {
       "hora": "08:00",
       "quem": "{equipe}",
       "evento": "Chamados de senha esquecida",
       "detalhe": "cada sistema tem um usuário e uma senha diferentes: 37 chamados no mês"
      },
      {
       "hora": "02:10",
       "quem": "anônimo (77.83.36.112)",
       "evento": "ldapsearch sem login",
       "detalhe": "baixou nomes, e-mails e telefones de todos os funcionários"
      },
      {
       "hora": "09:30",
       "quem": "Wireshark da TI",
       "evento": "Login no diretório pela porta 389",
       "detalhe": "a senha aparece em texto puro na rede"
      },
      {
       "hora": "21:45",
       "quem": "bruno.alves",
       "evento": "Login no Wi-Fi da empresa",
       "detalhe": "saiu há 2 meses; a conta continua na ou=Funcionarios"
      },
      {
       "hora": "10:00",
       "quem": "TI",
       "evento": "Senha do cn=admin",
       "detalhe": "ainda é a da instalação: admin123"
      }
     ]
    }
   },
   "salvo": {}
  },
  {
   "id": "inf-08",
   "ordem": 8,
   "titulo": "O disco encheu de madrugada e ninguém viu",
   "servico": "Stela Monitor",
   "chamado": {
    "prioridade": "P1",
    "sistema": "{sistema}",
    "frase": "O {sistema} parou de madrugada porque o disco encheu, e só descobrimos de manhã, com cliente reclamando!"
   },
   "briefing": "O monitoramento do {cliente} existe, mas não avisa ninguém a tempo. Leia o histórico e arrume o Zabbix. 🚗 No dia a dia: o monitoramento é o painel do carro. A luz da gasolina tem que acender na reserva, não quando o carro já parou.",
   "telas": {
    "zabbix": {
     "titulo": "Monitoramento (Zabbix e SNMP)",
     "tipo": "config",
     "secoes": [
      {
       "titulo": "Como os dados são coletados",
       "campos": [
        {
         "chave": "snmp",
         "tipo": "opcoes",
         "rotulo": "Versão do SNMP",
         "opcoes": [
          {
           "valor": "v1",
           "rotulo": "v1, community public"
          },
          {
           "valor": "v2c",
           "rotulo": "v2c, community public"
          },
          {
           "valor": "v3",
           "rotulo": "v3, com usuário, senha e criptografia"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Quando acender a luz",
       "campos": [
        {
         "chave": "gatilho_disco",
         "tipo": "opcoes",
         "rotulo": "Gatilho do disco",
         "opcoes": [
          {
           "valor": "100",
           "rotulo": "Disco em 100% (cheio)"
          },
          {
           "valor": "80",
           "rotulo": "Disco acima de 80% (na reserva)"
          },
          {
           "valor": "10",
           "rotulo": "Disco acima de 10%"
          }
         ]
        },
        {
         "chave": "monitorar_sistema",
         "tipo": "chave",
         "rotulo": "Monitorar se o {sistema} está no ar"
        }
       ]
      },
      {
       "titulo": "Quem avisar",
       "campos": [
        {
         "chave": "avisar",
         "tipo": "opcoes",
         "rotulo": "Grupo de aviso",
         "opcoes": [
          {
           "valor": "ninguem",
           "rotulo": "Ninguém"
          },
          {
           "valor": "plantao",
           "rotulo": "Equipe de plantão (e-mail e Telegram)"
          },
          {
           "valor": "todos",
           "rotulo": "Todos os funcionários do {cliente}"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Memória",
       "campos": [
        {
         "chave": "historico",
         "tipo": "opcoes",
         "rotulo": "Guardar o histórico por",
         "opcoes": [
          {
           "valor": "7",
           "rotulo": "7 dias"
          },
          {
           "valor": "90",
           "rotulo": "90 dias"
          }
         ]
        }
       ]
      },
      {
       "titulo": "Agente",
       "campos": [
        {
         "chave": "agente",
         "tipo": "chave",
         "rotulo": "Agente do Zabbix ligado no servidor"
        }
       ]
      }
     ]
    },
    "logs": {
     "titulo": "Histórico do monitoramento",
     "tipo": "logs",
     "colunas": [
      {
       "chave": "hora",
       "rotulo": "Quando"
      },
      {
       "chave": "item",
       "rotulo": "Item"
      },
      {
       "chave": "valor",
       "rotulo": "Valor"
      },
      {
       "chave": "alerta",
       "rotulo": "Alerta"
      }
     ]
    }
   },
   "estado_inicial": {
    "zabbix": {
     "_nome": "zabbix-server",
     "snmp": "v2c",
     "gatilho_disco": "100",
     "monitorar_sistema": false,
     "avisar": "ninguem",
     "historico": "7",
     "agente": true
    },
    "logs": {
     "linhas": [
      {
       "hora": "Terça 22:10",
       "item": "Disco /var",
       "valor": "80%",
       "alerta": "nenhum: o gatilho está em 100%"
      },
      {
       "hora": "Terça 23:55",
       "item": "Disco /var",
       "valor": "95%",
       "alerta": "nenhum"
      },
      {
       "hora": "Terça 02:47",
       "item": "Disco /var",
       "valor": "100%",
       "alerta": "disparou, mas o grupo de aviso está vazio"
      },
      {
       "hora": "Terça 02:48",
       "item": "{sistema}",
       "valor": "parado",
       "alerta": "não é monitorado"
      },
      {
       "hora": "Terça 03:00",
       "item": "SNMP",
       "valor": "community public (v2c)",
       "alerta": "alguém de fora leu os dados do servidor (nome, discos e processos)"
      },
      {
       "hora": "Manhã",
       "item": "Histórico",
       "valor": "só 7 dias guardados",
       "alerta": "não dá para ver desde quando o disco vem enchendo"
      }
     ]
    }
   },
   "salvo": {}
  }
 ]
};
