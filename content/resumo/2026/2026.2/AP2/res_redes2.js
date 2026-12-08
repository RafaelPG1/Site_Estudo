/* =============================================
   NEXUS STUDY — redes2.js
   Disciplina: Redes 2
   ============================================= */

window.__nexusConteudo = {

   aulas: [
    // aula 6
    {
      aula: "Introdução à Segurança de Redes",
      ideia_central: "A aula apresenta os fundamentos da segurança de redes de computadores, cobrindo vulnerabilidades, ameaças e ataques, mecanismos de proteção como criptografia, autenticação, firewalls e VPNs, além da legislação brasileira sobre crimes cibernéticos.",
      secoes: [
        {
          id: "objetivos",
          titulo: "Objetivos de Aprendizagem",
          blocos: [
            {
              tipo: "lista",
              itens: [
                "Compreender os princípios fundamentais da segurança de redes de computadores.",
                "Identificar as principais ameaças, vulnerabilidades e ataques que podem comprometer uma rede.",
                "Explicar os mecanismos básicos de proteção, como autenticação, criptografia, firewalls e controle de acesso.",
                "Reconhecer a importância das políticas e boas práticas de segurança para garantir a confidencialidade, integridade e disponibilidade das informações."
              ]
            }
          ]
        },
        {
          id: "vulnerabilidades",
          titulo: "Principais Vulnerabilidades em uma Rede",
          blocos: [
            {
              tipo: "texto",
              texto: "**\"Vulnerabilidade de Rede\"** se refere a uma fraqueza ou falha em uma rede de computadores que pode ser explorada por atacantes para comprometer a segurança dos sistemas conectados. Essas vulnerabilidades podem permitir acessos não autorizados, roubos de dados, interrupções de serviço ou execução de atividades maliciosas dentro da rede."
            },
            {
              tipo: "imagem",
              id: "representacao_visual_elo_fraco_corrente",
              src: "representacao_visual_elo_fraco_corrente.png",
              pasta: "imagens_redes2/aula_06",
              alt: "Corrente de elos verdes com um elo trincado sendo examinado por uma lupa segurada por uma mão, simbolizando uma vulnerabilidade como um elo fraco em uma rede",
              num: 1
            },
            {
              tipo: "lista",
              titulo: "Principais Vulnerabilidades em uma rede",
              itens: [
                "Falta de Criptografia: Riscos de transmissão de dados em texto aberto.",
                "Configurações Padrão: Riscos de usar configurações e senhas padrão de fábrica.",
                "Senhas Fracas: Importância de senhas fortes e políticas de autenticação.",
                "Ausência de Firewalls e Controle de Acesso: Consequências de redes expostas.",
                "Software Desatualizado: Vulnerabilidades em versões antigas de software."
              ]
            }
          ]
        },
        {
          id: "vulnerabilidade_ameaca_ataque",
          titulo: "Vulnerabilidade x Ameaça x Ataque",
          blocos: [
            {
              tipo: "topico",
              titulo: "Vulnerabilidade",
              texto: "É uma fraqueza. Exemplo: software desatualizado."
            },
            {
              tipo: "topico",
              titulo: "Ameaça",
              texto: "Algo ou alguém que pode explorar a fraqueza. Exemplo: um vírus conhecido que se aproveita da falta de atualizações."
            },
            {
              tipo: "topico",
              titulo: "Ataque",
              texto: "Ato de exploração de uma vulnerabilidade, em que a ameaça se materializa. Exemplo: o vírus infecta o sistema explorando a falha do software desatualizado."
            }
          ]
        },
        {
          id: "hackers",
          titulo: "Hackers",
          blocos: [
            {
              tipo: "texto",
              texto: "O termo **\"hacker\"** refere-se a uma pessoa com profundo conhecimento técnico em informática, redes e sistemas de segurança, capaz de explorar, modificar e manipular sistemas e softwares de maneira criativa e inovadora."
            },
            {
              tipo: "lista",
              titulo: "Tipos de Hackers",
              itens: [
                "Hackers \"White Hat\" (Chapéu Branco): Utilizam suas habilidades para proteger sistemas e encontrar falhas de segurança com a permissão dos proprietários, sendo conhecidos como \"hackers éticos.\"",
                "Hackers \"Black Hat\" (Chapéu Preto): Atuam de forma ilegal ou maliciosa, explorando vulnerabilidades para roubar dados, causar prejuízos ou ganhar acesso não autorizado a sistemas.",
                "Hackers \"Grey Hat\" (Chapéu Cinza): Operam entre os limites legais e ilegais, muitas vezes explorando sistemas sem permissão, mas sem intenção maliciosa. Podem, por exemplo, identificar falhas e notificá-las aos proprietários.",
                "Outros tipos: Hacktivistas (motivados por causas políticas), Script Kiddies (amadores sem conhecimento profundo), e Hackers de Estado (envolvidos em espionagem cibernética)."
              ]
            }
          ]
        },
        {
          id: "tipos_ataques",
          titulo: "Principais Tipos de Ataques",
          blocos: [
            {
              tipo: "topico",
              titulo: "Malware",
              texto: "Um programa ou código criado para danificar, roubar dados ou causar instabilidade em um sistema. Inclui vírus, worms, cavalos de Troia, spyware e ransomware. O malware geralmente se espalha por e-mails, sites infectados ou downloads."
            },
            {
              tipo: "topico",
              titulo: "Ransomware",
              texto: "Tipo específico de malware que criptografa os dados da vítima e exige um resgate financeiro para liberar o acesso. Esse tipo de ataque tem sido responsável por grandes prejuízos financeiros e operacionais para empresas."
            },
            {
              tipo: "topico",
              titulo: "Ataque de Engenharia Social",
              texto: "Técnica onde o atacante manipula pessoas para obter informações sensíveis ou para realizar ações específicas. Isso pode ocorrer por meio de interações telefônicas, e-mails falsos, ou até mesmo interações presenciais, explorando a confiança das vítimas."
            },
            {
              tipo: "topico",
              titulo: "Phishing",
              texto: "Uma técnica de engenharia social onde o atacante se passa por uma entidade confiável para enganar a vítima e obter informações confidenciais, como senhas e dados bancários."
            },
            {
              tipo: "topico",
              titulo: "Ataque de Negação de Serviço (Distributed Denial of Service - DDoS)",
              texto: "O atacante sobrecarrega o servidor, sistema ou rede com um grande volume de tráfego, tornando-o indisponível para usuários legítimos."
            },
            {
              tipo: "topico",
              titulo: "Ataque de Força Bruta",
              texto: "Consiste em tentar inúmeras combinações de senhas até encontrar a correta e obter acesso a um sistema. Esse ataque pode ser automatizado e é particularmente eficaz contra senhas fracas."
            },
            {
              tipo: "topico",
              titulo: "SQL Injection",
              texto: "Ocorre quando um atacante insere código SQL malicioso em um campo de entrada para manipular um banco de dados e obter, alterar ou excluir dados confidenciais. Esse ataque é comum em sites que não possuem validação adequada dos dados de entrada."
            },
            {
              tipo: "topico",
              titulo: "Ataque Man-in-the-Middle",
              texto: "O atacante intercepta e possivelmente altera a comunicação entre duas partes sem o conhecimento delas. O objetivo é roubar dados, como informações de login e dados bancários, durante a transmissão."
            }
          ]
        },
        {
          id: "barreiras",
          titulo: "Tipos de Barreiras e Medidas de Segurança",
          blocos: [
            {
              tipo: "lista",
              itens: [
                "Segurança Física: Controle de acesso a locais físicos, segurança de hardware, biometria, câmeras de vigilância e alarmes.",
                "Segurança Lógica: Criptografia, firewalls, antivírus, sistemas de detecção e prevenção de intrusões (IDS/IPS), autenticação multifator.",
                "Controles de Acesso: Políticas de acesso, permissões e privilégios de usuário, gerenciamento de senhas.",
                "Backups e Recuperação de Desastres: Importância de backups regulares e de planos de recuperação em caso de falha ou ataque.",
                "Monitoramento e Auditoria: Ferramentas de monitoramento de rede, registros de log e auditorias de segurança periódicas.",
                "Políticas e Treinamento de Segurança: Importância de uma política de segurança, conscientização e treinamento dos colaboradores."
              ]
            }
          ]
        },
        {
          id: "legislacao",
          titulo: "Legislação Brasileira",
          blocos: [
            {
              tipo: "lista",
              itens: [
                "Lei Carolina Dieckmann (Lei nº 12.737/2012): Introduziu no Código Penal o crime de invasão de dispositivo de informática.",
                "LGPD (Lei Geral de Proteção de Dados Pessoais, Lei nº 13.709/2018): Regula como os dados pessoais podem ser coletados, armazenados e compartilhados, garantindo a privacidade dos cidadãos.",
                "Lei nº 14.155/2021: Alterou o Código Penal e tornou mais graves crimes como invasão de dispositivo eletrônicos, furto e estelionato cometidos por meios eletrônicos.",
                "Lei nº 14.811/2024 criminalizou o bullying e o cyberbullying, estabelecendo penalidades para a conduta, que antes poderia ser enquadrada em outros crimes como difamação e ameaça."
              ]
            }
          ]
        },
        {
          id: "wannacry",
          titulo: "WannaCry",
          blocos: [
            {
              tipo: "exemplo",
              titulo: "WannaCry",
              texto: "WannaCry foi um ransomware (software de sequestro de dados) que causou um ataque global em maio de 2017. Ele criptografava arquivos dos computadores infectados e exigia pagamento em Bitcoin para liberar o acesso. O vírus se espalhou automaticamente usando a vulnerabilidade EternalBlue, explorando uma falha no protocolo SMBv1 do Windows (compartilhamento de arquivos em rede). Essa falha havia sido descoberta pela NSA e vazou por um grupo chamado Shadow Brokers. O ataque afetou mais de 200 mil computadores em mais de 150 países, incluindo hospitais, empresas e órgãos públicos.",
              detalhe: "Na tela de resgate, aparecia o texto: \"Oops! Your files have been encrypted! If you wanna cry, pay us in Bitcoin.\""
            }
          ]
        },
        {
          id: "criptografia_intro",
          titulo: "Introdução à Criptografia",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "História da criptografia"
            },
            {
              tipo: "texto",
              texto: "A história da criptografia remonta à Antiguidade e evoluiu consideravelmente ao longo dos séculos."
            },
            {
              tipo: "lista",
              itens: [
                "Código de César (c. 58 a.C.), onde as letras de uma mensagem eram deslocadas por um número fixo no alfabeto.",
                "Em 1466, o criptógrafo Leon Battista Alberti criou o \"ciframento de Alberti\".",
                "A máquina de Cifra de Vigenère, criada em 1586, ofereceu uma cifra polialfabética que era muito difícil de quebrar até o século XIX.",
                "Primeira e Segunda Guerra Mundial, o uso de criptografia se intensificou, com sistemas como o código Enigma da Alemanha, que usava uma máquina de cifra complexa."
              ]
            },
            {
              tipo: "imagem",
              id: "representacao_visual_cifra_cesar_tabela_substituicao",
              src: "representacao_visual_cifra_cesar_tabela_substituicao.png",
              pasta: "imagens_redes2/aula_06",
              alt: "Esquema com deslocamento de letras do alfabeto ilustrando o código de César, e uma tabela quadrada completa de A a Z representando a substituição alfabética usada em cifras polialfabéticas como a de Vigenère",
              num: 2
            },
            {
              tipo: "subtitulo",
              texto: "História da criptografia - Era Digital (Século XX até hoje)"
            },
            {
              tipo: "topico",
              titulo: "Criptografia Simétrica",
              lista: [
                "Algoritmo AES (Advanced Encryption Standard)",
                "Algoritmo DES (Data Encryption Standard)",
                "Triple DES (3DES)"
              ]
            },
            {
              tipo: "topico",
              titulo: "Criptografia Assimétrica",
              lista: [
                "Algoritmo RSA",
                "Algoritmo ECC (Elliptic Curve Cryptography)",
                "Algoritmo DSA (Digital Signature Algorithm)"
              ]
            },
            {
              tipo: "topico",
              titulo: "Funções Hash",
              lista: [
                "SHA-2 (Secure Hash Algorithm 2)",
                "SHA-3"
              ]
            },
            {
              tipo: "topico",
              titulo: "Assinaturas Digitais",
              texto: "Aplicação da criptografia, apresentada como uma das categorias que compõem a era digital da criptografia."
            },
            {
              tipo: "subtitulo",
              texto: "O que é a técnica de criptografia?"
            },
            {
              tipo: "texto",
              texto: "A técnica de criptografia é o conjunto de métodos e algoritmos usados para proteger informações, tornando-as ilegíveis para pessoas não autorizadas. O objetivo da criptografia é garantir a confidencialidade, integridade e, em alguns casos, a autenticidade das informações. Existem duas categorias principais de criptografia: **Criptografia simétrica** e **Criptografia assimétrica**."
            },
            {
              tipo: "topico",
              titulo: "Criptografia simétrica",
              texto: "Chave única: Usa uma única chave para criptografar e descriptografar os dados. Tanto o remetente quanto o destinatário devem conhecer essa chave secreta. Exemplo: o AES (Advanced Encryption Standard)."
            },
            {
              tipo: "topico",
              titulo: "Criptografia assimétrica",
              texto: "Chaves públicas e privadas: Usa um par de chaves — uma chave pública (para criptografar) e uma chave privada (para descriptografar). A chave pública pode ser compartilhada com qualquer pessoa, enquanto a chave privada deve ser mantida em segredo. Exemplo: o RSA (Rivest-Shamir-Adleman)."
            },
            {
              tipo: "texto",
              texto: "A criptografia também pode envolver técnicas como o hashing (geração de resumos fixos de dados) e o uso de assinaturas digitais para garantir que os dados não foram alterados."
            },
            {
              tipo: "topico",
              titulo: "Aplicações Práticas da Criptografia",
              lista: [
                "Segurança de redes: Uso de criptografia para proteger redes Wi-Fi (WPA2, WPA3).",
                "Segurança em comunicações: Uso de SSL/TLS para proteger conexões web.",
                "Proteção de arquivos: Criptografia de discos e dados (BitLocker, VeraCrypt)."
              ]
            }
          ]
        },
        {
          id: "criptografia_simetrica",
          titulo: "Criptografia Simétrica",
          blocos: [
            {
              tipo: "texto",
              texto: "A criptografia é o processo de codificar informações para impedir o acesso não autorizado. Na criptografia simétrica, é usada a mesma chave para criptografar e descriptografar."
            },
            {
              tipo: "topico",
              titulo: "Como funciona",
              lista: [
                "O remetente usa uma chave secreta e um algoritmo para cifrar o texto (texto plano → texto cifrado).",
                "O destinatário usa a mesma chave e o mesmo algoritmo para decifrar o texto (texto cifrado → texto plano).",
                "A segurança depende da proteção da chave: se ela for descoberta, todo o sistema fica vulnerável."
              ]
            },
            {
              tipo: "topico",
              titulo: "Como o Destinatário Recebe a Chave",
              lista: [
                "Pode ser entregue fisicamente (canal seguro) ou via canal criptografado (ex.: VPN).",
                "Em sistemas modernos, a chave simétrica é trocada usando criptografia assimétrica: O emissor cifra a chave com a chave pública do destinatário. O destinatário decifra com sua chave privada."
              ]
            },
            {
              tipo: "texto",
              texto: "Dentro da criptografia simétrica, existem dois grandes tipos de funcionamento quanto à forma como os dados são processados: **Criptografia de Bloco** e **Criptografia de Fluxo**."
            },
            {
              tipo: "subtitulo",
              texto: "Criptografia Simétrica de Fluxo"
            },
            {
              tipo: "texto",
              texto: "A Criptografia de Fluxo (ou `Stream Cipher`, em inglês) é um tipo de criptografia simétrica em que os dados são cifrados bit a bit ou byte a byte, ao invés de blocos inteiros de dados como na criptografia de bloco."
            },
            {
              tipo: "lista",
              itens: [
                "Ela gera uma sequência de chave pseudoaleatória (chamada keystream), que é combinada com os dados originais usando uma operação, geralmente o XOR.",
                "Cada bit ou byte do dado é cifrado individualmente, o que permite que a criptografia seja rápida e eficiente, especialmente em transmissões contínuas de dados, como streaming ou comunicação em tempo real.",
                "Exemplo: RC4, um dos algoritmos de fluxo mais usados historicamente (agora considerado inseguro)."
              ]
            },
            {
              tipo: "subtitulo",
              texto: "Criptografia Simétrica com Divisão em Blocos"
            },
            {
              tipo: "texto",
              texto: "Na criptografia por divisão de blocos (como DES, 3DES e AES), os dados são divididos em partes fixas chamadas \"blocos\". Cada bloco é processado como uma unidade durante a criptografia."
            },
            {
              tipo: "topico",
              titulo: "DES (Data Encryption Standard)",
              lista: [
                "Utiliza blocos de 64 bits e uma chave de 56 bits (apesar de tecnicamente ter 64 bits, 8 são de paridade).",
                "Aplica uma sequência de 16 rodadas de substituição e permutação.",
                "Permutação significa reorganizar a ordem dos bits em um bloco de dados segundo uma tabela predefinida.",
                "Hoje é considerado inseguro devido ao tamanho pequeno da chave (facilmente quebrável por força bruta).",
                "⚠️ Obsoleto, mas importante historicamente."
              ]
            },
            {
              tipo: "texto",
              texto: "O DES é baseado no algoritmo de Feistel, chamado de Rede de Feistel (Feistel Network) e funciona da seguinte forma:"
            },
            {
              tipo: "imagem",
              id: "diagrama_rede_feistel_des",
              src: "diagrama_rede_feistel_des.png",
              pasta: "imagens_redes2/aula_06",
              alt: "Diagrama da Rede de Feistel do DES mostrando o bloco de 64 bits dividido em metades R e L de 32 bits, passando por rodadas sucessivas com aplicação de função e XOR, troca de metades, repetição por mais 13 rodadas, até produzir o texto cifrado C",
              num: 3
            },
            {
              tipo: "tabela",
              titulo: "Etapas do algoritmo de Feistel (DES)",
              colunas: ["Etapa", "Descrição"],
              linhas: [
                ["1ª etapa", "Divide o bloco de 64 bits em L0 e R0 (32 bits cada)"],
                ["2ª etapa", "Aplica a função F sobre R com uma chave k, o resultado é combina com L através do XOR"],
                ["3ª etapa", "Troca as metades (swap)"],
                ["4ª etapa", "Repete 16 vezes com subchaves diferentes"],
                ["5ª etapa", "Junta L e R novamente → texto cifrado"]
              ]
            },
            {
              tipo: "topico",
              titulo: "Triple DES (3DES ou TDEA)",
              lista: [
                "Criado para reforçar a segurança do DES.",
                "Aplica o algoritmo DES três vezes sobre cada bloco de dados, usando 3 chaves: Criptografa com a primeira chave; Descriptografa com a segunda chave; Criptografa com a terceira chave.",
                "Mais seguro que o DES, mas mais lento, pois executa o processo três vezes."
              ]
            },
            {
              tipo: "topico",
              titulo: "Algoritmo AES (Advanced Encryption Standard)",
              lista: [
                "Substituto moderno do DES.",
                "Usa blocos de 128 bits e chaves de 128, 192 ou 256 bits.",
                "Funciona por meio de várias rodadas (10, 12 ou 14) com operações matemáticas e substituições complexas (baseadas em álgebra finita).",
                "É rápido, seguro e amplamente usado (ex: Wi-Fi, VPNs, criptografia de discos)."
              ]
            }
          ]
        },
        {
          id: "criptografia_assimetrica",
          titulo: "Criptografia Assimétrica",
          blocos: [
            {
              tipo: "topico",
              titulo: "Algoritmo RSA (Rivest-Shamir-Adleman)",
              lista: [
                "Baseado na dificuldade de fatorar grandes números primos.",
                "Um par de chaves é gerado a partir de dois números primos grandes.",
                "Pode ser usado para criptografar mensagens e assinaturas digitais.",
                "Funcionamento básico: O emissor criptografa com a chave pública do destinatário. O destinatário descriptografa com sua chave privada.",
                "Muito usado em HTTPS, e-mails, VPNs etc."
              ]
            },
            {
              tipo: "subtitulo",
              texto: "Algoritmo RSA — 1. Princípio básico"
            },
            {
              tipo: "lista",
              itens: [
                "RSA se baseia na dificuldade de fatoração de números grandes em fatores primos.",
                "Cada usuário possui: Chave pública (e, n) → usada para cifrar mensagens, pode ser compartilhada. Chave privada (d, n) → usada para decifrar mensagens, deve ser mantida em sigilo.",
                "A segurança depende de escolher dois números primos grandes, que formam `n = p × q`."
              ]
            },
            {
              tipo: "subtitulo",
              texto: "Algoritmo RSA — 2. Etapas do algoritmo"
            },
            {
              tipo: "topico",
              titulo: "1) Geração de chaves",
              lista: [
                "Escolha dois números primos grandes `p` e `q`.",
                "Calcule `n = p × q` → usado na chave pública e privada.",
                "Calcule a função totiente de Euler: `φ(n) = (p-1)(q-1)`.",
                "Escolha um número `e` tal que `1 < e < φ(n)` e `e` seja coprimo de `φ(n)` → este será o expoente público.",
                "Calcule `d` tal que `(d × e) mod φ(n) = 1` → este será o expoente privado.",
                "Chave pública: `(e, n)`",
                "Chave privada: `(d, n)`"
              ]
            },
            {
              tipo: "topico",
              titulo: "2) Criptografia",
              lista: [
                "Mensagem `M` (representada como número) é cifrada assim: `C = M^e mod n`",
                "`C` é o texto cifrado que pode ser enviado."
              ]
            },
            {
              tipo: "topico",
              titulo: "3) Descriptografia",
              lista: [
                "Para recuperar a mensagem original `M`: `M = C^d mod n`",
                "Apenas a chave privada `d` consegue fazer isso de forma eficiente."
              ]
            }
          ]
        },
        {
          id: "hash_e_assinaturas",
          titulo: "Funções Hash e Assinaturas Digitais",
          blocos: [
            {
              tipo: "texto",
              texto: "Uma função hash é um algoritmo que transforma uma entrada (mensagem, arquivo, senha, etc.) em uma sequência fixa de bits, chamada de resumo (ou hash digest)."
            },
            {
              tipo: "lista",
              titulo: "Principais características",
              itens: [
                "A mesma entrada gera sempre a mesma saída.",
                "Rápida de calcular.",
                "Irreversível: não dá para obter a entrada original a partir do hash.",
                "Pequenas mudanças na entrada causam grandes mudanças no hash.",
                "Única: é extremamente difícil (quase impossível) encontrar duas entradas diferentes com o mesmo hash (isso se chama colisão). Uma colisão acontece quando duas entradas diferentes geram o mesmo hash."
              ]
            },
            {
              tipo: "texto",
              texto: "Exemplo de algoritimos que geram hash: SHA-2 (Secure Hash Algorithm 2) e SHA-3"
            },
            {
              tipo: "subtitulo",
              texto: "Assinaturas Digitais - Criptografia Assimétrica"
            },
            {
              tipo: "texto",
              texto: "As assinaturas digitais são uma aplicação da criptografia assimétrica para garantir a autenticidade, integridade e não-repúdio de uma mensagem ou documento eletrônico."
            },
            {
              tipo: "lista",
              itens: [
                "Autenticidade – você sabe quem assinou.",
                "Integridade – o conteúdo não foi alterado.",
                "Não repúdio – o autor não pode negar que assinou."
              ]
            },
            {
              tipo: "topico",
              titulo: "Como funciona",
              lista: [
                "O remetente aplica uma função hash à mensagem, criando um resumo de tamanho fixo (por exemplo, SHA-256).",
                "Esse hash é único para aquela mensagem; qualquer alteração na mensagem muda o hash.",
                "O remetente criptografa o hash usando sua chave privada. O resultado é a assinatura digital.",
                "O remetente envia a mensagem original e a assinatura digital para o destinatário.",
                "O destinatário aplica a mesma função hash à mensagem recebida, obtendo o hash local.",
                "Em seguida, decifra a assinatura digital usando a chave pública do remetente, obtendo o hash enviado.",
                "Se os dois hashes coincidirem → a mensagem é autêntica e íntegra.",
                "Se não coincidirem → a mensagem foi alterada ou a assinatura é falsa."
              ]
            }
          ]
        },
        {
          id: "metodos_autenticacao",
          titulo: "Métodos de Autenticação",
          blocos: [
            {
              tipo: "lista",
              itens: [
                "Os métodos de autenticação permitem verifica a identidade de um usuário para conceder acesso a sistemas ou serviços.",
                "Os mais comuns são: algo que o usuário sabe (senha, PIN), algo que ele possui (token, celular) e algo que ele é (biometria, como digital ou rosto).",
                "Outros métodos incluem a autenticação multifatorial (MFA), que combina múltiplos fatores, e o Logon Único (SSO), que permite acessar vários aplicativos com um único login."
              ]
            },
            {
              tipo: "topico",
              titulo: "Senha (Password)",
              texto: "Método mais tradicional, baseado em algo que o usuário sabe."
            },
            {
              tipo: "lista",
              itens: [
                "Vantagens: Fácil de implementar e usar.",
                "Desvantagens: Vulnerável a ataques de força bruta, phishing, vazamento de dados.",
                "Boas práticas: Uso de senhas fortes (combinação de letras, números e símbolos). Troca periódica de senhas. Não reutilizar senhas em diferentes sistemas."
              ]
            },
            {
              tipo: "topico",
              titulo: "Token",
              texto: "Baseado em algo que o usuário possui. Pode ser físico ou digital."
            },
            {
              tipo: "lista",
              itens: [
                "Tipos: Hardware token: dispositivo que gera códigos temporários (ex: cartão ou chaveiro).",
                "Tipos: Software token: aplicativo no celular que gera códigos temporários (ex: Google Authenticator, Authy).",
                "Vantagens: Mais seguro que senha simples, difícil de replicar.",
                "Desvantagens: Pode ser perdido, danificado ou roubado."
              ]
            },
            {
              tipo: "topico",
              titulo: "Biometria",
              texto: "Baseado em algo que o usuário é."
            },
            {
              tipo: "lista",
              itens: [
                "Exemplos: Impressão digital, Reconhecimento facial, Reconhecimento de íris, Voz",
                "Vantagens: Difícil de falsificar, não precisa memorizar nada.",
                "Desvantagens: Custo elevado, risco de violação de privacidade, dados biométricos não podem ser alterados se comprometidos"
              ]
            },
            {
              tipo: "topico",
              titulo: "Autenticação Multifator (MFA – Multi-Factor Authentication)",
              texto: "Combina dois ou mais fatores de autenticação para aumentar a segurança."
            },
            {
              tipo: "lista",
              itens: [
                "Fatores típicos: Conhecimento: senha ou PIN; Posse: token, smartphone; Inerência: biometria.",
                "Vantagens: Reduz drasticamente o risco de acesso não autorizado.",
                "Desvantagens: Mais complexo, exige hardware ou software adicional."
              ]
            }
          ]
        },
        {
          id: "firewalls",
          titulo: "Firewalls",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "Principal ferramenta de defesa: Firewalls"
            },
            {
              tipo: "texto",
              texto: "Um firewall é uma ferramenta essencial de segurança que atua como uma barreira entre uma rede confiável (interna) e uma não confiável (externa, como a Internet). Ele controla o tráfego de entrada e saída com base em regras predefinidas, permitindo ou bloqueando pacotes de dados."
            },
            {
              tipo: "lista",
              itens: [
                "O firewall analisa os cabeçalhos dos pacotes (IP, porta de origem/destino, protocolo);",
                "Verifica se o pacote atende às regras configuradas pelo administrador;",
                "Decide se o pacote será permitido, bloqueado ou redirecionado."
              ]
            },
            {
              tipo: "imagem",
              id: "diagrama_fluxo_usuario_firewall_internet",
              src: "diagrama_fluxo_usuario_firewall_internet.png",
              pasta: "imagens_redes2/aula_06",
              alt: "Usuário em um computador conectado a um bloco central identificado como FIREWALL, que se conecta a uma nuvem rotulada INTERNET, com setas duplas indicando tráfego de dados em ambos os sentidos",
              num: 4
            },
            {
              tipo: "lista",
              titulo: "Principais funções de um firewall",
              itens: [
                "Filtragem de Pacotes: Inspeciona cada pacote de dados que tenta entrar ou sair da rede.",
                "Controle de Acesso: Define quais serviços ou portas estão disponíveis.",
                "Proteção contra Ameaças: Bloqueia tentativas de acesso não autorizado e ataques comuns, como varreduras de porta."
              ]
            },
            {
              tipo: "imagem",
              id: "diagrama_classificacao_firewall_software_hardware",
              src: "diagrama_classificacao_firewall_software_hardware.png",
              pasta: "imagens_redes2/aula_06",
              alt: "Diagrama hierárquico com o termo Firewall no topo, ramificando-se em duas caixas abaixo: Softwares e Hardware",
              num: 5
            },
            {
              tipo: "tabela",
              titulo: "Firewalls de software",
              colunas: ["Sistema Operacional", "Exemplo de Firewall", "Descrição breve"],
              linhas: [
                ["Windows", "Windows Defender Firewall", "Integrado ao Windows, controla conexões de entrada e saída com base em regras."],
                ["Linux", "iptables / firewalld / UFW", "Firewalls baseados em filtragem de pacotes e inspeção de estado."],
                ["macOS", "Application Firewall (PF)", "Protege o sistema bloqueando conexões não autorizadas de aplicativos."],
                ["Multiplataforma", "pfSense", "Firewall de software baseado em FreeBSD, muito usado em redes corporativas."]
              ]
            },
            {
              tipo: "tabela",
              titulo: "Firewalls de hardware",
              colunas: ["Fabricante / Modelo", "Tipo / Uso", "Principais Recursos"],
              linhas: [
                ["Cisco ASA (Adaptive Security Appliance)", "Firewall corporativo", "Suporte a VPN, IDS/IPS, controle de acesso e NAT."],
                ["Fortinet FortiGate", "Firewall de próxima geração (NGFW)", "Integra antivírus, filtragem de conteúdo, VPN e inspeção SSL."],
                ["Sophos XG Firewall", "Firewall corporativo", "Proteção contra ameaças avançadas, filtragem web e controle de aplicações."],
                ["Palo Alto Networks", "NGFW / Firewall de alto desempenho", "Detecção de malware, análise de tráfego e políticas baseadas em identidade."],
                ["pfSense", "Appliance / Equipamento baseado em software livre", "Pode ser instalado em hardware dedicado, com suporte a VPN, NAT e IDS."],
                ["WatchGuard Firebox", "Firewall corporativo", "Interface intuitiva, monitoramento de ameaças e proteção de perímetro."]
              ]
            },
            {
              tipo: "tabela",
              titulo: "Firewall de Software x Firewall de Hardware",
              colunas: ["Característica", "Firewall de Software", "Firewall de Hardware"],
              linhas: [
                ["Instalação", "Em cada computador/servidor", "Em um equipamento dedicado"],
                ["Nível de proteção", "Protege o dispositivo individual", "Protege toda a rede"],
                ["Custo", "Geralmente gratuito ou de baixo custo", "Maior custo (equipamento dedicado)"],
                ["Manutenção", "Requer atualização em cada máquina", "Centralizada"],
                ["Desempenho", "Pode afetar o desempenho do sistema", "Alto desempenho, pois tem hardware otimizado"]
              ]
            }
          ]
        },
        {
          id: "vpn",
          titulo: "VPN (Virtual Private Network)",
          blocos: [
            {
              tipo: "texto",
              texto: "Uma VPN (Rede Privada Virtual) é uma tecnologia que cria uma conexão segura e criptografada entre dois pontos de uma rede pública (como a internet), permitindo a transmissão de dados como se os dispositivos estivessem em uma rede privada local (LAN). Em outras palavras, a VPN estabelece um \"túnel seguro\" entre o usuário e a rede de destino, protegendo as informações contra interceptações e acessos não autorizados."
            },
            {
              tipo: "lista",
              titulo: "As VPNs garantem três princípios fundamentais da Segurança da Informação",
              itens: [
                "Confidencialidade: Os dados transmitidos são criptografados, impedindo que terceiros leiam ou acessem o conteúdo das comunicações.",
                "Integridade: As informações não podem ser alteradas ou corrompidas durante o envio; mecanismos de verificação asseguram que o conteúdo recebido é idêntico ao que foi enviado.",
                "Autenticidade: O sistema confirma a identidade das partes envolvidas na comunicação (cliente e servidor), evitando falsificações e ataques de impersonação."
              ]
            },
            {
              tipo: "subtitulo",
              texto: "Estrutura de Túneis e Encapsulamento de Pacotes"
            },
            {
              tipo: "texto",
              texto: "A VPN cria um túnel virtual onde os dados são encapsulados (ou \"envelopados\") dentro de outros pacotes IP antes de serem enviados pela internet. Funciona da seguinte maneira:"
            },
            {
              tipo: "lista",
              itens: [
                "O dado original é preparado para envio (ex.: uma requisição a um servidor).",
                "O protocolo VPN encapsula esse dado em um novo pacote com cabeçalhos adicionais.",
                "O pacote é criptografado e enviado pela internet.",
                "Ao chegar ao destino, o pacote é descriptografado e desencapsulado, restaurando os dados originais."
              ]
            },
            {
              tipo: "destaque",
              texto: "Esse encapsulamento impede que terceiros vejam o conteúdo real das comunicações."
            }
          ]
        },
        {
          id: "protocolos_seguros",
          titulo: "Protocolos Seguros",
          blocos: [
            {
              tipo: "texto",
              texto: "Com o aumento dos ataques cibernéticos e da troca constante de informações pela internet, surgiram protocolos que garantem comunicação segura entre dispositivos e sistemas. Esses protocolos aplicam criptografia, autenticação e verificação de integridade para proteger os dados durante a transmissão. Os três mais utilizados são SSL/TLS, IPSec e SSH. Cada um atua em diferentes camadas do modelo OSI e é projetado para tipos específicos de comunicação."
            },
            {
              tipo: "topico",
              titulo: "SSL/TLS – Segurança em Comunicações Web (HTTPS)",
              texto: "O SSL (Secure Sockets Layer) e seu sucessor, o TLS (Transport Layer Security), são protocolos que garantem segurança nas comunicações entre cliente e servidor, especialmente em sites acessados por navegador. Quando você acessa um site iniciado por `https://`, significa que há uma camada de criptografia TLS protegendo a conexão."
            },
            {
              tipo: "lista",
              titulo: "Como funciona (SSL/TLS)",
              itens: [
                "Atua na camada de transporte (Camada 4 do modelo OSI).",
                "Cria um canal seguro entre o navegador e o servidor.",
                "Utiliza certificados digitais (X.509) para autenticar a identidade do site.",
                "Garante três princípios: Confidencialidade, Autenticidade, Integridade."
              ]
            },
            {
              tipo: "topico",
              titulo: "IPSec – Criptografia e Autenticação no Nível IP",
              texto: "O IPSec (Internet Protocol Security) é um conjunto de protocolos que protege a comunicação no nível da camada de rede (Camada 3). É amplamente usado em VPNs corporativas, pois protege diretamente os pacotes IP transmitidos entre dois hosts, roteadores ou gateways."
            },
            {
              tipo: "lista",
              titulo: "Como funciona (IPSec)",
              itens: [
                "Adiciona camadas de segurança aos pacotes IP, realizando: Autenticação (verifica origem do pacote); Criptografia (protege o conteúdo); Verificação de integridade (detecta alterações no caminho).",
                "Pode operar em dois modos: Modo Transporte: protege apenas o conteúdo do pacote (usado entre hosts). Modo Túnel: encapsula o pacote inteiro (usado em VPNs site-to-site)."
              ]
            },
            {
              tipo: "topico",
              titulo: "SSH – Acesso Remoto Seguro",
              texto: "O SSH (Secure Shell) é um protocolo que permite acesso remoto criptografado a servidores e dispositivos de rede. Substitui métodos antigos como o Telnet, que transmitiam dados em texto simples."
            },
            {
              tipo: "lista",
              titulo: "Como funciona (SSH)",
              itens: [
                "Atua na camada de aplicação (Camada 7).",
                "Cria uma sessão segura entre cliente e servidor usando chaves assimétricas.",
                "Após a autenticação, toda a comunicação é criptografada.",
                "Permite: Acesso remoto a terminais; Transferência segura de arquivos (SCP, SFTP); Execução remota de comandos."
              ]
            }
          ]
        }
      ]
    },

    // aula 7
    {
  aula: "Serviços Multimídia em Redes de Computadores",
  ideia_central: "Os serviços multimídia na Internet (streaming de conteúdo armazenado, streaming ao vivo e áudio/vídeo interativos) dependem da digitalização e compressão de áudio e vídeo, de métodos de distribuição de conteúdo e de mecanismos de tempo real (timestamp, buffer, numeração de sequência) apoiados por protocolos como TCP, UDP, RTP, RTCP e RTSP, tendo o VoIP como aplicação interativa de voz com desafios de QoS e segurança.",
  secoes: [
    {
      id: "objetivos_introducao",
      titulo: "Objetivos e Introdução",
      blocos: [
        { tipo: "texto", texto: "Redes de computadores II – Profª Luzia Nogueira" },
        { tipo: "lista", titulo: "Objetivos de aprendizagem", itens: [
          "Classificar serviços multimídia, diferenciando streaming de conteúdo armazenado, streaming ao vivo e comunicação interativa.",
          "Comparar mecanismos de distribuição de conteúdo, incluindo download tradicional, streaming com servidor de mídia e controle de reprodução com RTSP.",
          "Analisar os desafios da transmissão em tempo real, explicando latência, jitter, perda de pacotes, buffer de reprodução e mecanismos de temporização.",
          "Diferenciar os protocolos de comunicação multimídia, especialmente TCP, UDP, RTP e RTCP, reconhecendo suas responsabilidades.",
          "Entender o funcionamento dos aplicativos VoIP"
        ] },
        { tipo: "texto", texto: "Os avanços das tecnologias de comunicação e da Internet transformaram a maneira como as pessoas consomem e compartilham conteúdos de áudio e vídeo." },
        { tipo: "texto", texto: "Antigamente, os principais meios de comunicação multimídia eram o rádio e a televisão, enquanto a rede telefônica era utilizada predominantemente para a comunicação interativa por voz." },
        { tipo: "texto", texto: "Com a evolução das redes de computadores, a Internet passou a oferecer diversos serviços multimídia, permitindo a transmissão de áudio e vídeo sob demanda, a realização de transmissões ao vivo e a comunicação interativa em tempo real." },
        { tipo: "texto", texto: "Os serviços multimídia podem ser divididos em três categorias principais:" },
        { tipo: "imagem", src: "figura_1_categorias_servicos_multimidia.png", pasta: "imagens_redes2/aula_07", alt: "Diagrama em árvore: 'Áudio/vídeo na Internet' se divide em três categorias: 'Streaming de áudio/vídeo armazenado', 'Streaming de áudio/vídeo em tempo real' e 'Áudio/vídeo interativo'.", num: 1 },
        { tipo: "destaque", texto: "Obs: Streaming é uma técnica de transmissão que permite reproduzir áudio ou vídeo enquanto os dados continuam sendo recebidos pela rede, sem exigir que o arquivo completo seja baixado antes do início da reprodução" },
        { tipo: "topico", titulo: "Streaming de conteúdo armazenado", texto: "O conteúdo está previamente gravado e armazenado em um servidor. O usuário pode iniciar a reprodução antes de o arquivo inteiro ser baixado. Exemplos: Netflix, Spotify e vídeos do YouTube já publicados." },
        { tipo: "topico", titulo: "Streaming de conteúdo ao vivo", texto: "O áudio ou vídeo é produzido e transmitido enquanto o evento acontece. O usuário recebe o conteúdo com um pequeno atraso em relação à origem. Exemplos: transmissões esportivas ao vivo e lives." },
        { tipo: "topico", titulo: "Áudio e vídeo interativos", texto: "Os participantes enviam e recebem informações, permitindo uma comunicação nos dois sentidos, geralmente com baixa latência. Exemplos: videoconferências, chamadas de vídeo e aulas síncronas." }
      ]
    },
    {
      id: "digitalizacao_audio_video",
      titulo: "Digitalização de Áudio e Vídeo",
      blocos: [
        { tipo: "texto", texto: "Antes de serem transmitidos pela Internet, os sinais de áudio e vídeo capturados do mundo real precisam ser convertidos para uma representação digital." },
        { tipo: "topico", titulo: "Sinal analógico", texto: "varia continuamente ao longo do tempo, como o som captado por um microfone." },
        { tipo: "topico", titulo: "Sinal digital", texto: "representa a informação por meio de valores discretos, codificados em bits." },
        { tipo: "topico", titulo: "Digitalização", texto: "processo de conversão de um sinal analógico em dados digitais que podem ser processados, armazenados e transmitidos por dispositivos computacionais." },
        { tipo: "texto", texto: "O processo de digitalização envolve principalmente:" },
        { tipo: "lista", itens: [
          "1. Amostragem: coleta de valores do sinal em intervalos regulares de tempo.",
          "2. Quantização: aproximação dos valores amostrados para níveis discretos.",
          "3. Codificação: representação dos valores quantizados em sequências de bits."
        ] },
        { tipo: "subtitulo", texto: "Por que precisamos comprimir áudio e vídeo?" },
        { tipo: "texto", texto: "A digitalização pode gerar grandes quantidades de dados. Para reduzir o consumo de largura de banda, o espaço de armazenamento e o tempo de transmissão, utilizamos técnicas de compressão." },
        { tipo: "texto", texto: "A compressão pode ser dividida em duas categorias:" },
        { tipo: "topico", titulo: "Compressão sem perdas (lossless)", texto: "permite recuperar exatamente os dados originais." },
        { tipo: "topico", titulo: "Compressão com perdas (lossy)", texto: "elimina informações consideradas menos relevantes para reduzir ainda mais o tamanho dos dados." },
        { tipo: "texto", texto: "A Figura 29.4 – Transformação DCT aplicada a uma imagem uniforme no processo de compressão JPEG: a informação dos pixels é concentrada no coeficiente DC, enquanto os coeficientes AC são nulos devido à ausência de variações espaciais. Essa transformação prepara os dados para as etapas posteriores de compressão, incluindo a quantização, na qual podem ocorrer perdas de informação." },
        { tipo: "imagem", src: "figura_2_transformacao_dct_jpeg.png", pasta: "imagens_redes2/aula_07", alt: "Figura 29.4 – Caso 1: escala de cinza uniforme. Uma imagem é convertida na matriz de pixels P(x,y), com todos os valores 20, e a transformação gera a matriz T(m,n), com 160 no primeiro coeficiente (DC) e 0 nos demais (AC).", num: 2 },
        { tipo: "subtitulo", texto: "Compressão de Vídeo: MPEG" },
        { tipo: "texto", texto: "O MPEG (Moving Picture Experts Group) é uma família de padrões utilizada para a compressão de áudio e vídeo digital, permitindo reduzir o volume de dados necessário para armazenar e transmitir conteúdos multimídia. Um vídeo é formado por uma sequência ordenada de quadros (frames), exibidos rapidamente para produzir a sensação de movimento." },
        { tipo: "texto", texto: "A compressão de vídeo explora duas formas principais de redundância:" },
        { tipo: "topico", titulo: "Compressão espacial", texto: "reduz a quantidade de dados dentro de cada quadro, considerando as semelhanças entre os pixels de uma mesma imagem." },
        { tipo: "topico", titulo: "Compressão temporal", texto: "reduz a quantidade de dados transmitidos entre quadros consecutivos, aproveitando as semelhanças entre eles." },
        { tipo: "subtitulo", texto: "Onde o MPEG é utilizado?" },
        { tipo: "topico", titulo: "MP4 (MPEG-4 Part 14)", texto: "É o formato de vídeo mais popular da internet. É usado pelo YouTube, redes sociais, smartphones e serviços de streaming para armazenar e reproduzir vídeos." },
        { tipo: "topico", titulo: "MP3 (MPEG-1 Audio Layer III)", texto: "Apesar de antigo, continua sendo o formato de áudio universal para músicas, podcasts e arquivos de som devido à sua compatibilidade com praticamente qualquer dispositivo." },
        { tipo: "topico", titulo: "AVC / H.264 (MPEG-4 Part 10)", texto: "É o codec de compressão de vídeo mais utilizado no mundo hoje. Ele está presente na transmissão de canais de TV digital, em videochamadas (Zoom, Teams) e em plataformas de streaming (Netflix, Prime Video)." },
        { tipo: "topico", titulo: "HEVC / H.265 (MPEG-H Part 2)", texto: "O sucessor do H.264, usado para compactar vídeos em 4K e 8K, reduzindo o tamanho dos arquivos pela metade sem perder qualidade. É o padrão em iPhones modernos e transmissões UHD." }
      ]
    },
    {
      id: "streaming_conteudo_armazenado",
      titulo: "Streaming de conteúdo armazenado",
      blocos: [
        { tipo: "texto", texto: "Baixar arquivos armazenados de um servidor Web pode ser muito diferente de baixar outros tipos de arquivos. Veremos quatro métodos de downloading:" },
        { tipo: "lista", itens: [
          "1º método: utilização de um servidor Web",
          "2º Método: Uso de um Servidor Web com Metafile",
          "3º método: utilização de um Media Server",
          "4º método: Media Server e RTSP"
        ] },
        { tipo: "topico", titulo: "1º método: utilização de um servidor Web", texto: "Nesse método, o arquivo de áudio ou vídeo comprimido é baixado por meio do protocolo HTTP/HTTPs, utilizando uma requisição GET. O navegador recebe o arquivo e, somente após o download completo, inicia sua reprodução em um player de mídia." },
        { tipo: "destaque", texto: "Principal desvantagem: como arquivos multimídia podem ser grandes, o usuário precisa esperar o término do download para começar a assistir ou ouvir o conteúdo. Esse método não utiliza streaming contínuo durante a reprodução." },
        { tipo: "imagem", src: "figura_3_metodo_1_servidor_web.png", pasta: "imagens_redes2/aula_07", alt: "Uso de um servidor Web: (1) o Browser do cliente envia GET arquivo de áudio/vídeo ao Servidor Web; (2) o servidor envia a RESPOSTA; (3) o arquivo de áudio/vídeo é repassado ao Media player.", num: 3 },
        { tipo: "topico", titulo: "2º Método: Uso de um Servidor Web com Metafile", texto: "Neste método, o media player acessa diretamente o servidor Web para fazer download do arquivo de áudio/vídeo. O servidor Web armazena dois arquivos: um arquivo com o áudio/vídeo real e um metafile que armazena informações específicas sobre o arquivo de áudio/vídeo." },
        { tipo: "imagem", src: "figura_4_metodo_2_servidor_web_metafile.png", pasta: "imagens_redes2/aula_07", alt: "Uso de um servidor Web com metafile: (1) o Browser envia GET metafile ao Servidor Web; (2) o servidor envia a RESPOSTA; (3) o metafile é repassado ao Media player; (4) o Media player envia GET arquivo de áudio/vídeo ao Servidor Web; (5) o servidor envia a RESPOSTA.", num: 4 },
        { tipo: "topico", titulo: "3º método: utilização de um Media Server", texto: "O Media Server (servidor de mídia) é utilizado para transmitir áudio e vídeo por streaming, permitindo que a reprodução comece antes do recebimento completo do arquivo." },
        { tipo: "lista", itens: [
          "Diferentemente do servidor Web tradicional, ele pode utilizar protocolos específicos de mídia e, em determinados sistemas, o UDP, que não realiza retransmissões de segmentos perdidos como o TCP. Isso reduz atrasos, favorecendo a reprodução em tempo real, embora possa ocorrer perda de dados.",
          "Exemplo: durante a transmissão de um vídeo, alguns pacotes podem ser perdidos, mas a reprodução continua sem precisar aguardar a retransmissão.",
          "Importante: o TCP também pode ser utilizado em streaming, dependendo da aplicação e dos protocolos adotados. O UDP é uma alternativa quando a baixa latência é prioritária."
        ] },
        { tipo: "lista", titulo: "3º método: utilização de um Media Server", itens: [
          "1. O cliente HTTP acessa o servidor Web enviando uma mensagem GET.",
          "2. As informações do metafile vêm junto com a resposta",
          "3. O metafile é repassado para o media player.",
          "4. O media player usa a URL contida no arquivo de metafile para acessar o media server e baixar o arquivo. O download pode ser realizado por qualquer protocolo que use o UDP.",
          "5. O media server responde."
        ] },
        { tipo: "imagem", src: "figura_5_metodo_3_media_server.png", pasta: "imagens_redes2/aula_07", alt: "Uso de um media server: (1) o Browser envia GET metafile ao Servidor Web; (2) RESPOSTA; (3) o metafile é repassado ao Media player; (4) o Media player envia GET arquivo de áudio/vídeo ao Media server; (5) o Media server envia RESPONSE.", num: 5 },
        { tipo: "topico", titulo: "4º método: Media Server e RTSP", texto: "O RTSP (Real-Time Streaming Protocol) é um protocolo de controle que permite gerenciar a reprodução de conteúdos multimídia transmitidos por um Media Server." },
        { tipo: "texto", texto: "Ele possibilita controlar ações como:" },
        { tipo: "lista", itens: [
          "PLAY: iniciar ou retomar a reprodução.",
          "PAUSE: pausar a reprodução.",
          "TEARDOWN: encerrar a sessão de streaming."
        ] },
        { tipo: "texto", texto: "O RTSP utiliza um canal de controle separado do fluxo de dados multimídia (out-of-band), permitindo controlar a reprodução sem transportar diretamente o conteúdo de áudio e vídeo nesse canal." },
        { tipo: "destaque", texto: "Importante: o RTSP controla a sessão de reprodução, enquanto outros protocolos são responsáveis pelo transporte do áudio e vídeo. O RTSP, por si só, não garante maior velocidade nem elimina perdas de pacotes." },
        { tipo: "lista", titulo: "4º método: Media Server e RTSP", itens: [
          "1. O cliente HTTP acessa o servidor Web enviando uma mensagem GET.",
          "2. As informações do metafile vêm junto com a resposta do servidor.",
          "3. O metafile é repassado para o media player.",
          "4. O media player envia uma mensagem de SETUP para estabelecer uma conexão com o media server.",
          "5.O media server responde.",
          "6.O media player envia uma mensagem PLAY para iniciar a reprodução (download).",
          "7.O arquivo de áudio/vídeo é baixado usando um outro protocolo que suporte o UDP",
          "8.A conexão é encerrada enviando-se a mensagem TEARDOWN.",
          "9.O media server responde"
        ] },
        { tipo: "imagem", src: "figura_6_metodo_4_media_server_rtsp.png", pasta: "imagens_redes2/aula_07", alt: "Media Server e RTSP: (1) GET metafile do Browser ao Servidor Web; (2) RESPOSTA; (3) metafile repassado ao Media player; (4) ESTABELECIMENTO DA CONEXÃO entre Media player e Media server; (5) RESPOSTA; (6) PLAY; (7) RESPOSTA, seguida do streaming de áudio e vídeo; (8) ENCERRAMENTO DA CONEXÃO; (9) RESPOSTA.", num: 6 }
      ]
    },
    {
      id: "streaming_tempo_real",
      titulo: "Streaming de áudio e vídeo em tempo real",
      blocos: [
        { tipo: "texto", texto: "O streaming em tempo real permite transmitir áudio e vídeo pela Internet à medida que o conteúdo é produzido, de forma semelhante às transmissões de rádio e televisão." },
        { tipo: "texto", texto: "Principais características:" },
        { tipo: "lista", itens: [
          "Transmissão contínua de áudio e vídeo.",
          "Reprodução próxima ao momento da captura.",
          "Sensibilidade a atrasos e variações no tempo de entrega dos pacotes.",
          "Necessidade de manter a continuidade da reprodução."
        ] },
        { tipo: "texto", texto: "Exemplos: transmissões esportivas ao vivo, lives, eventos online..." },
        { tipo: "subtitulo", texto: "Streaming armazenado × streaming em tempo real" },
        { tipo: "lista", titulo: "Streaming de conteúdo armazenado", itens: [
          "O conteúdo já está gravado.",
          "O usuário solicita a reprodução sob demanda.",
          "Pode utilizar unicast, com uma transmissão destinada a cada cliente.",
          "É possível armazenar dados em buffer antes e durante a reprodução."
        ] },
        { tipo: "lista", titulo: "Streaming em tempo real", itens: [
          "O conteúdo é transmitido enquanto é produzido.",
          "A reprodução ocorre próxima ao momento da captura.",
          "Pode utilizar unicast ou multicast, dependendo da arquitetura.",
          "Atrasos e variações na entrega prejudicam a experiência."
        ] },
        { tipo: "destaque", texto: "Obs: unicast é a comunicação de um emissor para um receptor específico; multicast permite distribuir um fluxo para um grupo de receptores interessados. Embora o multicast seja eficiente para distribuir conteúdo ao vivo a muitos usuários, muitas aplicações atuais utilizam múltiplas transmissões unicast." }
      ]
    },
    {
      id: "caracteristicas_comunicacao_tempo_real",
      titulo: "Características da comunicação multimídia em tempo real",
      blocos: [
        { tipo: "texto", texto: "A comunicação de áudio e vídeo em tempo real exige mecanismos que permitam transmitir, receber e reproduzir dados de maneira contínua, mesmo quando a rede apresenta atrasos ou perdas de pacotes." },
        { tipo: "texto", texto: "As principais características são:" },
        { tipo: "lista", itens: [
          "1. Relação temporal entre os pacotes.",
          "2. Timestamp (marca temporal).",
          "3. Buffer de reprodução.",
          "4. Numeração de sequência dos pacotes (Ordem dos Pacotes).",
          "5. Multicasting.",
          "6. Tradução ou transcodificação.",
          "7. Mixagem.",
          "8. Suporte dos protocolos da camada de transporte."
        ] },
        { tipo: "topico", titulo: "Relação temporal entre os pacotes", texto: "A relação temporal corresponde à preservação dos intervalos de tempo entre os dados transmitidos, para que o áudio e o vídeo sejam reproduzidos na sequência e no ritmo adequados. Se todos os pacotes sofrerem o mesmo atraso na rede, o receptor poderá reproduzi-los mantendo os intervalos originais." },
        { tipo: "imagem", src: "figura_7_relacao_temporal_pacotes.png", pasta: "imagens_redes2/aula_07", alt: "Relação de tempo: três pacotes transmitidos pelo servidor em 00.00.00, 00.00.10 e 00.00.20 chegam ao cliente em 00.00.01, 00.00.11 e 00.00.21 (e 00.00.31 ao final), todos com o mesmo atraso, preservando os intervalos originais (30 s).", num: 7 },
        { tipo: "texto", texto: "Problema: se os pacotes chegarem com atrasos diferentes, o receptor poderá ficar sem dados para continuar a reprodução. Esse problema está relacionado ao jitter, que representa a variação do atraso de chegada dos pacotes." },
        { tipo: "imagem", src: "figura_8_jitter.png", pasta: "imagens_redes2/aula_07", alt: "Jitter: os pacotes transmitidos em 00.00.00, 00.00.10 e 00.00.20 chegam ao cliente em 00.00.01, 00.00.15 e 00.00.27 (e 00.00.37 ao final), com atrasos diferentes, alterando os intervalos entre os pacotes.", num: 8 },
        { tipo: "topico", titulo: "Timestamp (marca temporal)", texto: "O timestamp é uma informação associada aos dados multimídia que indica sua referência temporal dentro do fluxo. Ele permite que o receptor determine quando os dados devem ser reproduzidos, preservando o ritmo do áudio e do vídeo." },
        { tipo: "texto", texto: "Importância: o timestamp auxilia na reconstrução temporal do fluxo, mas não elimina sozinho o jitter. É necessário considerar os atrasos de chegada e, geralmente, utilizar um buffer de reprodução." },
        { tipo: "imagem", src: "figura_9_timestamp.png", pasta: "imagens_redes2/aula_07", alt: "Timestamp: pacotes com timestamps 0, 10 e 20 transmitidos pelo servidor chegam ao cliente em 00.00.01, 00.00.15 e 00.00.27 (e 00.00.37 ao final); a escala 'Tempo de reprodução' à esquerda marca 00.00.08, 00.00.18, 00.00.28 e 00.00.38.", num: 9 },
        { tipo: "topico", titulo: "Buffer de reprodução", texto: "O buffer de reprodução é uma área de memória utilizada para armazenar temporariamente os dados recebidos antes de serem reproduzidos. Seu objetivo é compensar as variações no tempo de chegada dos pacotes, permitindo que o conteúdo seja reproduzido em um ritmo mais constante." },
        { tipo: "texto", texto: "Funcionamento:" },
        { tipo: "lista", itens: [
          "1. O receptor começa a receber os pacotes.",
          "2. Os dados são armazenados no buffer.",
          "3. A reprodução aguarda até que uma quantidade suficiente de dados esteja disponível.",
          "4. O conteúdo é reproduzido continuamente enquanto novos pacotes chegam."
        ] },
        { tipo: "texto", texto: "Exemplo: se a reprodução for configurada para começar sete segundos após o início do recebimento, esse intervalo poderá ajudar a absorver atrasos variáveis de curta duração." },
        { tipo: "imagem", src: "figura_10_buffer_reproducao.png", pasta: "imagens_redes2/aula_07", alt: "Buffer de reprodução: três momentos do buffer entre 'Chegada' e 'Reprodução'. No instante 00:00:08 o buffer contém 7 segundos de dados; no instante 00:00:18, 3; no instante 00:00:28, 1.", num: 10 },
        { tipo: "topico", titulo: "Numeração de sequência dos pacotes", texto: "A numeração de sequência identifica a posição de cada pacote no fluxo transmitido. Ela permite ao receptor verificar a ordem de chegada e identificar possíveis lacunas na sequência." },
        { tipo: "texto", texto: "Importância: o timestamp informa a referência temporal dos dados, enquanto o número de sequência auxilia na identificação de perdas e na ordenação dos pacotes." },
        { tipo: "topico", titulo: "Multicasting", texto: "Multicast é um método de comunicação em que um fluxo de dados é enviado a um grupo de receptores interessados." },
        { tipo: "lista", itens: [
          "Em vez de transmitir uma cópia individual para cada usuário em todos os trechos da rede, os pacotes podem ser replicados nos pontos em que os caminhos dos receptores se dividem.",
          "Exemplo: uma universidade transmite uma palestra ao vivo para vários laboratórios conectados à mesma infraestrutura de rede.",
          "Limitação: depende do suporte e da configuração do multicast na infraestrutura de rede. Muitas plataformas comerciais de streaming utilizam unicast, em vez de multicast IP."
        ] },
        { tipo: "topico", titulo: "Tradução ou transcodificação", texto: "A tradução, no contexto da multimídia, corresponde à adaptação de um fluxo de áudio ou vídeo para atender às condições do receptor ou da rede." },
        { tipo: "lista", itens: [
          "Isso pode envolver a alteração da resolução, da taxa de bits, do codec ou de outros parâmetros de codificação.",
          "Exemplo: um servidor recebe um vídeo codificado para transmissão a 5 Mbps, mas o destinatário possui uma conexão capaz de suportar menos de 1 Mbps. O servidor pode gerar uma versão de menor qualidade, com taxa de bits mais baixa."
        ] },
        { tipo: "topico", titulo: "Suporte dos protocolos da camada de transporte", texto: "As aplicações multimídia precisam de mecanismos para transportar os pacotes, identificar sua ordem, interpretar sua temporização e lidar com perdas e atrasos. Principais protocolos utilizados:" },
        { tipo: "lista", itens: [
          "TCP (Transmission Control Protocol): garante a entrega ordenada dos dados, retransmitindo segmentos perdidos. Isso é útil para transferências que exigem confiabilidade, mas as retransmissões podem aumentar o atraso.",
          "UDP (User Datagram Protocol): possui menor sobrecarga e não realiza retransmissões automaticamente. Por isso, é adequado a aplicações que priorizam a entrega no momento certo, mesmo que alguns pacotes sejam perdidos.",
          "RTP (Real Time Streaming Protocol): adiciona informações temporais, numeração de sequência e identificação do fluxo, sendo normalmente utilizado sobre UDP em aplicações multimídia interativas."
        ] },
        { tipo: "topico", titulo: "RTCP (Real-time Transport Control Protocol)", texto: "é um protocolo complementar ao RTP, utilizado em aplicações de áudio e vídeo em tempo real, como videoconferências, chamadas VoIP e transmissões multimídia. Função principal é monitorar a qualidade da transmissão e fornecer informações sobre o desempenho da comunicação em tempo real." },
        { tipo: "imagem", src: "figura_11_mensagens_rtcp.png", pasta: "imagens_redes2/aula_07", alt: "Tipos de mensagens TCP (RTCP): Sender report (200), Receiver report (201), Source description message (202), Bye message (203) e Application-specific message (204).", num: 11 },
        { tipo: "lista", titulo: "RTCP (Real-time Transport Control Protocol)", itens: [
          "Sender Report (SR): Envia periodicamente estatísticas sobre a transmissão e a recepção de pacotes RTP.",
          "Receiver Report (RR): Informa sobre a qualidade da rede, incluindo o desempenho da recepção dos pacotes.",
          "Source Description (SDES): Fornece informações sobre a fonte, como nome e dados de contato.",
          "BYE: Informa que uma fonte está deixando ou encerrando sua participação na sessão multimídia.",
          "APP: Permite enviar mensagens específicas de uma aplicação, definidas para finalidades não previstas no padrão RTCP."
        ] }
      ]
    },
    {
      id: "audio_video_interativos",
      titulo: "Áudio e vídeo interativos",
      blocos: [
        { tipo: "texto", texto: "Áudio e vídeo interativos são formas de comunicação multimídia em que os participantes enviam e recebem áudio e/ou vídeo simultaneamente, permitindo uma conversa nos dois sentidos, geralmente com baixa latência (pouco atraso)." },
        { tipo: "lista", itens: [
          "Por exemplo, em uma videoconferência, uma pessoa fala e sua voz e imagem são transmitidas aos demais participantes. Ao mesmo tempo, ela recebe o áudio e o vídeo deles, permitindo uma conversa natural.",
          "Aplicativos VoIP são outro exemplos de sistemas que possibilitam áudio interativo."
        ] }
      ]
    },
    {
      id: "servico_voip",
      titulo: "Serviço VoIP",
      blocos: [
        { tipo: "texto", texto: "A Voz sobre IP (Voice over Internet Protocol – VoIP) é uma tecnologia que permite realizar chamadas de voz utilizando redes IP, como a Internet ou redes locais, em vez de depender exclusivamente da rede telefônica tradicional." },
        { tipo: "texto", texto: "Na telefonia convencional, a comunicação pode utilizar comutação de circuitos, enquanto a tecnologia VoIP transmite a voz digitalizada em pacotes de dados pela rede." },
        { tipo: "texto", texto: "Principais características:" },
        { tipo: "lista", itens: [
          "Transmissão de voz por redes IP.",
          "Digitalização e codificação do sinal de voz.",
          "Transmissão de áudio em pacotes de dados.",
          "Possibilidade de integração com vídeo e outros serviços multimídia.",
          "Utilização de protocolos específicos para estabelecer, controlar e encerrar chamadas."
        ] },
        { tipo: "subtitulo", texto: "Vantagens" },
        { tipo: "topico", titulo: "Redução de Custos", texto: "pois, as chamadas VoIP são mais baratas que as chamadas tradicionais, especialmente em longas distâncias." },
        { tipo: "topico", titulo: "Flexibilidade", texto: "é possível fazer e receber chamadas de qualquer lugar, basta possui acesso à internet." },
        { tipo: "topico", titulo: "Recursos Avançados", texto: "Oferece funcionalidades como correio de voz, chamadas em conferência, gravação de chamadas, e muito mais" },
        { tipo: "texto", texto: "Principais aplicativos VoIP:" },
        { tipo: "lista", itens: [
          "WhatsApp",
          "Skype (desuso)",
          "Microsoft Teams",
          "Google Meet",
          "Telegram",
          "Facebook Messenger",
          "Discord"
        ] }
      ]
    },
    {
      id: "voip_desafios",
      titulo: "Serviço VoIP: Desafios",
      blocos: [
        { tipo: "texto", texto: "Embora a tecnologia VoIP (Voice over Internet Protocol) ofereça vantagens como redução de custos, flexibilidade e mobilidade, sua utilização também apresenta desafios relacionados à qualidade da comunicação e à segurança das informações transmitidas." },
        { tipo: "topico", titulo: "Qualidade de Serviço (QoS)", texto: "A qualidade das chamadas VoIP depende diretamente das condições da rede utilizada para transmitir voz em tempo real. Diferentemente de uma comunicação tradicional por telefonia, o VoIP utiliza redes IP, que podem apresentar congestionamentos, atrasos e perdas de pacotes, comprometendo a experiência dos usuários." },
        { tipo: "topico", titulo: "Segurança", texto: "A segurança é outro desafio importante para o VoIP, pois a comunicação ocorre por meio de redes IP e pode estar exposta a ameaças cibernéticas. Caso não sejam adotadas medidas de proteção adequadas, atacantes podem tentar interceptar conversas, utilizar contas indevidamente ou comprometer a disponibilidade dos serviços." },
        { tipo: "subtitulo", texto: "Serviço VoIP: Desafios QoS" },
        { tipo: "texto", texto: "Entre os principais fatores que afetam a qualidade das chamadas, destacam-se:" },
        { tipo: "topico", titulo: "Latência", texto: "corresponde ao tempo que os pacotes de voz levam para chegar ao destino. Atrasos elevados podem dificultar a comunicação e provocar interrupções na conversa." },
        { tipo: "topico", titulo: "Jitter", texto: "representa a variação do tempo de chegada dos pacotes. Quando essa variação é elevada, o áudio pode apresentar falhas, cortes ou distorções." },
        { tipo: "topico", titulo: "Perda de pacotes", texto: "ocorre quando parte dos dados transmitidos não chega ao destinatário, causando trechos de áudio ausentes ou prejudicando a compreensão da fala." },
        { tipo: "topico", titulo: "Congestionamento da rede", texto: "acontece quando muitos dispositivos compartilham os mesmos recursos de comunicação, reduzindo a disponibilidade de banda para as chamadas." },
        { tipo: "texto", texto: "Para minimizar esses problemas, podem ser utilizadas técnicas de QoS (Quality of Service), como priorização dos pacotes de voz, gerenciamento de congestionamento, dimensionamento adequado da largura de banda e monitoramento contínuo da rede." },
        { tipo: "texto", texto: "Essas medidas ajudam a manter a comunicação mais estável, embora não eliminem todos os problemas, especialmente aqueles que ocorrem fora da rede administrada." },
        { tipo: "subtitulo", texto: "Serviço VoIP: Desafios segurança" },
        { tipo: "texto", texto: "Entre as principais ameaças, destacam-se:" },
        { tipo: "topico", titulo: "Interceptação de chamadas", texto: "ocorre quando um invasor consegue capturar o tráfego de voz e, caso ele não esteja adequadamente protegido por criptografia, pode obter acesso ao conteúdo das conversas." },
        { tipo: "topico", titulo: "Fraudes telefônicas", texto: "envolvem o uso indevido de contas, credenciais ou sistemas VoIP para realizar chamadas não autorizadas, podendo gerar custos financeiros para usuários e organizações." },
        { tipo: "topico", titulo: "Roubo de credenciais", texto: "senhas fracas ou comprometidas podem permitir que terceiros se autentiquem como usuários legítimos e utilizem seus serviços." },
        { tipo: "topico", titulo: "Falsificação de identidade (spoofing)", texto: "ocorre quando um atacante manipula informações de identificação para se passar por outro usuário ou serviço, facilitando tentativas de fraude e engenharia social." },
        { tipo: "texto", texto: "Para reduzir esses riscos, é recomendável utilizar mecanismos de criptografia, como TLS, além de implementar autenticação forte, políticas de senhas seguras, atualização dos sistemas, controle de acesso e monitoramento de atividades suspeitas. Também é importante configurar corretamente os equipamentos de rede e os servidores VoIP para reduzir a exposição a ataques." }
      ]
    },
    {
      id: "servidores_voip_locais",
      titulo: "Servidores VoIP locais para comunicação interna",
      blocos: [
        { tipo: "texto", texto: "Um servidor VoIP local é um equipamento ou computador que executa um sistema de telefonia IP dentro de uma empresa, escola ou laboratório. Ele permite que os usuários façam chamadas de voz entre ramais utilizando a rede local (LAN), sem depender necessariamente de uma operadora telefônica ou da Internet." },
        { tipo: "texto", texto: "Opções de servidores VoIP:" },
        { tipo: "lista", itens: [
          "Asterisk",
          "FreePBX"
        ] },
        { tipo: "destaque", texto: "Obs: Um sistema de comunicação VoIP local pode manter a comunicação interna durante uma queda da Internet, desde que a rede local continue funcionando." }
      ]
    }
  ]
    },

    // aula 8

    {
      aula: "Gerenciamento de redes de computadores",
      ideia_central: "O gerenciamento de redes consiste em testar, monitorar, configurar e resolver problemas dos componentes de rede para garantir operação eficiente, segura e confiável. Organiza-se em cinco áreas definidas pela ISO (configuração, falhas, desempenho, segurança e contabilização) e usa o protocolo SNMP, apoiado pela SMI e pela MIB, com ferramentas como Zabbix, Nagios e Cacti.",
      secoes: [
        {
          id: "objetivos_introducao",
          titulo: "Objetivos e Introdução",
          blocos: [
            { tipo: "texto", texto: "Redes de computadores II – Profª Luzia Nogueira" },
            { tipo: "lista", titulo: "Objetivos de aprendizagem", itens: [
              "Compreender os conceitos fundamentais e a importância do gerenciamento de redes de computadores.",
              "Conhecer os protocolos de gerenciamento de redes.",
              "Reconhecer problemas comuns de conectividade e desempenho em redes de computadores.",
              "Compreender estratégias de gerenciamento e manutenção que contribuam para a disponibilidade, a segurança e a confiabilidade das redes."
            ] }
          ]
        },
        {
          id: "introducao_gerenciamento_redes",
          titulo: "Introdução ao gerenciamento de redes",
          blocos: [
            { tipo: "subtitulo", texto: "O que é gerenciamento de redes?" },
            { tipo: "citacao", texto: "Podemos definir o gerenciamento de redes como a tarefa de testar, monitorar, configurar e resolver problemas dos componentes de rede com o objetivo de atender um conjunto de requisitos definidos por uma organização. Esses requisitos incluem a operação regular e eficiente da rede, proporcionando a qualidade de serviço predefinida para os usuários. Para realizar essa tarefa, um sistema de gerenciamento de rede usa hardware, software e seres humanos.", autor: "Forouzan e Mosharraf (2013, p. 693)" },
            { tipo: "destaque", texto: "Multimídia: Introdução ao Gerenciamento de Redes - parte 1 (vídeo)." },
            { tipo: "subtitulo", texto: "E qual o objetivo do gerenciamento de redes?" },
            { tipo: "texto", texto: "O objetivo principal é garantir que a rede opere de maneira eficiente, segura e confiável, suportando o tráfego de dados e as necessidades dos usuários e sistemas." },
            { tipo: "imagem", src: "figura_1_ilustracao_rede_gerenciamento.png", pasta: "imagens_redes2/aula_08", alt: "Ilustração de uma rede com roteadores, computadores, servidores e nuvens, com vários pontos de interrogação em vermelho. Fonte: https://docentes.ifrn.edu.br/alexfurtunato/disciplinas/gerencia-de-redes/aula-1-introducao-ao-gerenciamento-de-rede", num: 1 },
            { tipo: "texto", texto: "Fonte: https://docentes.ifrn.edu.br/alexfurtunato/disciplinas/gerencia-de-redes/aula-1-introducao-ao-gerenciamento-de-rede" },
            { tipo: "texto", texto: "A Organização Internacional de Padronização (ISO – International Organization for Standardization) define cinco áreas de gerenciamento de redes" },
            { tipo: "imagem", src: "figura_2_areas_gerenciamento_iso.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama em árvore: 'Gerenciamento de redes' se divide em cinco áreas: Gerenciamento de configuração, Gerenciamento de falhas, Gerenciamento de desempenho, Gerenciamento de segurança e Gerenciamento de contabilização. Fonte: Forouzan e Mosharraf (2013, p. 694)", num: 2 }
          ]
        },
        {
          id: "gerenciamento_configuracao",
          titulo: "Gerenciamento de configuração",
          blocos: [
            { tipo: "topico", titulo: "Gerenciamento de configuração", texto: "está relacionado com o estado de cada entidade e o seu relacionamento com outras entidades." },
            { tipo: "lista", itens: [
              "Configuração inicial",
              "Reconfiguração: A reconfiguração de redes refere-se ao processo de modificar a estrutura, topologia, parâmetros ou configurações de uma rede de computadores para atender a novas necessidades, corrigir problemas ou melhorar o desempenho",
              "Documentação: A configuração de rede original e cada alteração posterior devem ser registradas meticulosamente. Isto significa que deve haver documentações específicas para hardware, software e contas de usuário."
            ] },
            { tipo: "subtitulo", texto: "Configuração/Reconfiguração" },
            { tipo: "topico", titulo: "De hardware (manualmente)", texto: "envolve todas as alterações no hardware." },
            { tipo: "topico", titulo: "De software (pode ser automatizada)", texto: "envolve todas as alterações no software." },
            { tipo: "topico", titulo: "De conta de usuário", texto: "envolve adicionar e excluir usuários a um sistema e configurar as permissões de acesso do usuário, tanto como indivíduo quanto como membro de um grupo." },
            { tipo: "subtitulo", texto: "Documentação" },
            { tipo: "subtitulo", texto: "Documentação de hardware" },
            { tipo: "topico", titulo: "Mapas", texto: "para rastreiam cada equipamento de hardware e sua conexão com a rede, podendo haver um mapa geral que mostre as relações lógicas entre sub-redes e um segundo mapa geral que mostre a localização física de cada sub-rede." },
            { tipo: "topico", titulo: "Especificações", texto: "cada equipamento deve ter suas especificações documentadas, incluindo informações como tipo de hardware, número de série, fornecedor (endereço e número de telefone), momento da compra e garantia." },
            { tipo: "topico", titulo: "Documentação de software", texto: "Todo software deve possuir uma documentação que inclui informações como o tipo de software, versão, instante de instalação e contrato de licença." },
            { tipo: "topico", titulo: "Documentação de conta de usuário", texto: "geralmente os SO possui um aplicativo que permite a documentação de conta de usuário e o gerenciamento deve se certificar de que os arquivos com essas informações sejam atualizados e protegidos em particular." }
          ]
        },
        {
          id: "gerenciamento_falhas",
          titulo: "Gerenciamento de falhas",
          blocos: [
            { tipo: "topico", titulo: "Gerenciamento de falhas", texto: "é a área do gerenciamento de redes que lida com questões relacionadas a interrupções no sistema." },
            { tipo: "topico", titulo: "Gerenciamento de falhas reativo", texto: "um sistema de gerenciamento de falhas reativo é responsável por detectar, isolar, corrigir e registrar falhas. Ele espera a falha ocorrer para trata-lá" },
            { tipo: "topico", titulo: "Gerenciamento de falhas proativo", texto: "busca prever e prevenir as falhas antes que eles afetem o desempenho ou causem interrupções. O gerenciamento proativo se concentra na identificação de sinais antecipados de falhas potenciais, de modo que ações corretivas possam ser implementadas antes que o problema se torne crítico." }
          ]
        },
        {
          id: "gerenciamento_desempenho",
          titulo: "Gerenciamento de desempenho",
          blocos: [
            { tipo: "topico", titulo: "Gerenciamento de desempenho", texto: "busca monitorar e controlar a rede para garantir que ela funcione da maneira mais eficiente possível. Para isso, busca quantificar o desempenho através dos seguintes aspectos:" },
            { tipo: "topico", titulo: "Capacidade", texto: "refere-se à quantidade máxima de dados que uma rede pode transmitir de forma eficiente em um determinado período de tempo" },
            { tipo: "topico", titulo: "Tráfego", texto: "transferência de pacotes. O tráfego interno é medido pelo número de pacotes (ou bytes) que são transmitidos no interior da rede. O tráfego externo é medido pela troca de pacotes (ou bytes) com entidades fora da rede." },
            { tipo: "topico", titulo: "Vazão", texto: "refere-se à taxa efetiva de transferência de dados em uma rede." },
            { tipo: "topico", titulo: "Tempo de respostas", texto: "tempo total do momento em que um usuário requisita um serviço ao momento em que o serviço é concedido." }
          ]
        },
        {
          id: "gerenciamento_seguranca",
          titulo: "Gerenciamento de segurança",
          blocos: [
            { tipo: "topico", titulo: "Gerenciamento de segurança", texto: "é responsável por controlar o acesso à rede com base em uma política predefinida." },
            { tipo: "imagem", src: "figura_3_pilares_seguranca_informacao.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama com um círculo central 'Segurança da Informação' e seis setas apontando para ele, vindas de: Integridade, Disponibilidade, Irretratabilidade ou Não Repúdio, Conformidade, Autenticidade e Confidencialidade.", num: 3 },
            { tipo: "topico", titulo: "Confidencialidade", texto: "garantia de que as informações só sejam acessíveis a pessoas autorizadas." },
            { tipo: "topico", titulo: "Integridade", texto: "garante que os dados permaneçam precisos e confiáveis ao longo do tempo. Os dados não devem ser modificados de maneira não autorizada ou acidental." },
            { tipo: "topico", titulo: "Disponibilidade", texto: "diz respeito à capacidade de acessar informações quando necessário ( por pessoas autorizadas)." },
            { tipo: "topico", titulo: "Autenticidade", texto: "A autenticidade está relacionada à garantia de que as informações e as partes envolvidas em uma transação ou comunicação sejam legítimas." },
            { tipo: "topico", titulo: "Conformidade", texto: "é o cumprimento da política de segurança da empresa e dos padrões da indústria a que ela pertence" },
            { tipo: "topico", titulo: "Não-repúdio", texto: "O não-repúdio, também conhecido como irretratabilidade, é o pilar que garante que uma ação não pode ser negada posteriormente." }
          ]
        },
        {
          id: "gerenciamento_contabilizacao",
          titulo: "Gerenciamento de contabilização",
          blocos: [
            { tipo: "topico", titulo: "Gerenciamento de contabilização", texto: "consiste em controlar o acesso dos usuários aos recursos de rede por meio de tarifas." },
            { tipo: "lista", itens: [
              "Ele impede que os usuários monopolizem os limitados recursos da rede.",
              "Ele impede que os usuários utilizem o sistema de forma ineficiente.",
              "Os gerentes de rede podem fazer planejamento de curto e longo prazo com base na demanda de uso da rede"
            ] }
          ]
        },
        {
          id: "protocolo_snmp",
          titulo: "Protocolo de Gerencia de Redes SNMP",
          blocos: [
            { tipo: "subtitulo", texto: "O que é o Simple Network Management Protocol (SNMP)?" },
            { tipo: "destaque", texto: "Multimídia: Introdução ao Gerenciamento de Redes - parte 4 - SNMP (vídeo)." },
            { tipo: "texto", texto: "O SNMP é uma estrutura para o gerenciamento de dispositivos em uma internet que use a camada de aplicação da pilha de protocolos TCP/IP. Ele fornece um conjunto de operações fundamentais para o monitoramento e a manutenção de uma internet." },
            { tipo: "subtitulo", texto: "Versões do SNMP" },
            { tipo: "lista", itens: [
              "SNMPv1: Limitações e introdução ao padrão.",
              "SNMPv2: Melhorias e novas funcionalidades.",
              "SNMPv3: Foco em segurança, autenticação e privacidade."
            ] },
            { tipo: "texto", texto: "O SNMP usa o conceito de gerente e agente, onde algumas poucas estações gerentes controlam um conjunto de agentes" },
            { tipo: "imagem", src: "figura_4_gerentes_e_agentes.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama de rede com uma estação Gerente, roteadores e uma estação Agente conectados por dispositivos de rede; três pontos rotulados 'Agente' e uma 'Variável dos agentes' ligada a um roteador. Fonte: Forouzan e Mosharraf (2013, p. 698)", num: 4 },
            { tipo: "subtitulo", texto: "Gerentes e agentes" },
            { tipo: "topico", titulo: "Gerente", texto: "é um host que executa o programa-servidor SNMP." },
            { tipo: "topico", titulo: "Agente", texto: "é uma estação gerenciada, um roteador (ou uma estação) que executa o programa-cliente SNMP." },
            { tipo: "texto", texto: "O gerenciamento é obtido por meio da simples interação entre um gerente e um agente." }
          ]
        },
        {
          id: "pdus_snmp",
          titulo: "PDUs e operações SNMP",
          blocos: [
            { tipo: "texto", texto: "O SNMPv3 define oito tipos de Unidades de Dados de Protocolo (PDUs – Protocol Data Units):" },
            { tipo: "lista", itens: [
              "GetRequest,",
              "GetNext-Request,",
              "GetBulkRequest,",
              "SetRequest,",
              "Response,",
              "Trap,",
              "InformRequest,",
              "Report."
            ] },
            { tipo: "imagem", src: "figura_5_pdus_snmp.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama entre 'Gerente SNMP' e 'Agente SNMP' com setas: GetRequest, GetNextRequest, GetBulkRequest e SetRequest do gerente ao agente; Response e Trap do agente ao gerente; InformRequest e Report 'Para outro gerente'. Fonte: Forouzan e Mosharraf (2013, p. 710)", num: 5 },
            { tipo: "subtitulo", texto: "Operações SNMP" },
            { tipo: "tabela", titulo: "Tabela 9.3 Tipos de PDU. Fonte: Forouzan e Mosharraf (2013, p. 712)", colunas: ["Tipo", "Rótulo (Hex)", "Tipo", "Rótulo (Hex)"], linhas: [
              ["GetRequest", "A0", "GetBulkRequest", "A5"],
              ["GetNextRequest", "A1", "InformRequest", "A6"],
              ["Response", "A2", "Trap (SNMPv2)", "A7"],
              ["SetRequest", "A3", "Report", "A8"]
            ] },
            { tipo: "subtitulo", texto: "Operações SNMP" },
            { tipo: "topico", titulo: "GetRequest", texto: "Solicita o valor de variáveis específicas. Exemplo: o gerente pede ao roteador o valor da variável que indica o uso atual da CPU." },
            { tipo: "topico", titulo: "GetNextRequest", texto: "Solicita o próximo valor na MIB. A MIB é o “catálogo” de informações que o SNMP usa para gerenciar dispositivos. Ela guarda valores como status, contadores e configurações, e o GetNextRequest permite percorrer esses dados item por item." },
            { tipo: "topico", titulo: "GetBulkRequest", texto: "Recupera grandes quantidades de dados de uma vez." },
            { tipo: "topico", titulo: "SetRequest", texto: "Modifica o valor de variáveis em um dispositivo. Exemplo: o gerente altera a configuração de um roteador, mudando o IP de uma interface." },
            { tipo: "subtitulo", texto: "Operações SNMP" },
            { tipo: "topico", titulo: "Response", texto: "Responde a uma solicitação de um gerente." },
            { tipo: "topico", titulo: "Trap", texto: "Notifica o gerente de eventos importantes de forma assíncrona. Exemplo: um switch envia um Trap quando uma porta cai ou um link falha." },
            { tipo: "topico", titulo: "InformRequest", texto: "Notificação com confirmação entre gerentes. Exemplo: Um gerente regional informa o gerente central sobre uma falha, e recebe confirmação." },
            { tipo: "topico", titulo: "Report", texto: "Relata erros ou problemas internos do protocolo SNMPv3." },
            { tipo: "subtitulo", texto: "Operações de erros SNMP" },
            { tipo: "tabela", titulo: "Tabela 9.4 Tipos de erros. Fonte: Forouzan e Mosharraf (2013, p. 712)", colunas: ["Estado", "Nome", "Significado"], linhas: [
              ["0", "noError", "Nenhum erro"],
              ["1", "tooBig", "Resposta é grande demais para caber em uma só mensagem"],
              ["2", "noSuchName", "Variável não existe"],
              ["3", "badValue", "O valor a ser armazenado é inválido"],
              ["4", "readOnly", "O valor não pode ser modificado"],
              ["5", "genErr", "Outros erros"]
            ] },
            { tipo: "subtitulo", texto: "Como funciona o gerenciamento no SNMP?" },
            { tipo: "lista", itens: [
              "Um gerente inspeciona um agente por meio de uma solicitação de informações que refletem no comportamento do agente.",
              "Um gerente força um agente a executar uma tarefa por meio da reinicialização de valores na base de dados daquele agente.",
              "Um agente contribui com o processo de gerenciamento por meio de alertas, avisando o gerente de uma situação incomum."
            ] }
          ]
        },
        {
          id: "componentes_gerenciamento",
          titulo: "Componentes de gerenciamento",
          blocos: [
            { tipo: "lista", itens: [
              "Protocolo Simples de Gerenciamento de Redes (SNMP - Simple Network Management Protocol )",
              "Estrutura de Gerenciamento da Informação (SMI – Structure of Management Information)",
              "Base de Informações de Gerenciamento (MIB – Management Information Base)",
              "Localizada no agente e consultada pelo gerente"
            ] },
            { tipo: "imagem", src: "figura_6_componentes_gerenciamento.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama: um retângulo 'Gerenciamento' contendo três blocos: SNMP (em cima), SMI e MIB (embaixo). Fonte: Forouzan e Mosharraf (2013, p. 699)", num: 6 },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 699)" },
            { tipo: "subtitulo", texto: "Papel do SNMP" },
            { tipo: "lista", itens: [
              "Define o formato do pacote a ser enviado de um gerente para um agente e vice-versa",
              "Interpreta o resultado e cria estatísticas (muitas vezes com a ajuda de outro software de gerenciamento)"
            ] },
            { tipo: "subtitulo", texto: "Papel da SMI" },
            { tipo: "lista", itens: [
              "SMI define as regras gerais para nomear objetos, definir os tipos de objetos (incluindo a faixa de valores e seu comprimento) e mostrar como codificar objetos e valores."
            ] },
            { tipo: "subtitulo", texto: "Papel da MIB" },
            { tipo: "lista", itens: [
              "A MIB cria uma coleção de objetos nomeados, seus tipos e os relacionamentos entre eles em uma entidade a ser gerenciada."
            ] },
            { tipo: "texto", texto: "Imagine uma estação-gerente que deseja enviar uma mensagem para uma estação--agente com o objetivo de determinar o número de datagramas de usuário UDP recebidos pelo agente." },
            { tipo: "lista", itens: [
              "A MIB é responsável por encontrar o objeto que contém o número de datagramas de usuário UDP recebidos.",
              "A SMI, com a ajuda de outro protocolo a ela incorporado, é responsável por codificar o nome do objeto.",
              "O SNMP é responsável por criar uma mensagem, conhecida como “GetRequest”, e por encapsular a mensagem codificada."
            ] },
            { tipo: "imagem", src: "figura_7_exemplo_getrequest.png", pasta: "imagens_redes2/aula_08", alt: "Diagrama de sequência entre Gerente, Internet e Agente: (1) Requisição 'Desejo saber o número de datagramas de usuário UDP recebidos?'; (2) SMI: 'Valores inteiros são definidos usando três atributos'; (3) MIB: 'O objetivo tem um valor inteiro e é denominado udpInDatagrama com id 1.3.6.1.2.1.7.1.0'; SNMP: 'Encapsula o pedido em uma mensagem SNMP do tipo GetRequest'; (4) Pacote SNMP GetRequest ao Agente; (5) Pacote SNMP Resposta; (6) Resposta 'Seis datagramas de usuário recebidos'. Fonte: Forouzan e Mosharraf (2013, p. 702)", num: 7 },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 702)" }
          ]
        },
        {
          id: "smi",
          titulo: "Estrutura de Gerenciamento da Informação (SMI)",
          blocos: [
            { tipo: "texto", texto: "A Estrutura de Gerenciamento de Informação (SMI) é uma diretriz usada pelo SNMP para define os três atributos de tratamento de um objeto: nome, tipo de dados e método de codificação." },
            { tipo: "lista", itens: [
              "Os objetos nomeados pelo SMI referem-se a informações ou variáveis que podem ser gerenciadas e monitoradas dentro de um dispositivo de rede.",
              "Os objeto gerenciado (como interfaces de rede, status de dispositivos, contadores de tráfego, etc.) tem um identificador único, conhecido como OID (Object Identifier)."
            ] },
            { tipo: "subtitulo", texto: "Estrutura hierárquica do SMI" },
            { tipo: "lista", itens: [
              "Para nomear objetos globalmente, a SMI usa um identificador de objeto, que consiste em um identificador hierárquico baseado em uma estrutura em árvore.",
              "A estrutura da árvore começa com uma raiz sem nome. Cada objeto pode ser definido usando uma sequência de inteiros separados por pontos. A estrutura da árvore também pode definir um objeto usando uma sequência de nomes textuais separados por pontos. A representação inteiro-ponto é usada pelo SNMP. A notação nomes-ponto é usada por pessoas."
            ] },
            { tipo: "imagem", src: "figura_8_identificador_de_objeto.png", pasta: "imagens_redes2/aula_08", alt: "Figura 9.6 – Identificador de objeto na SMI: árvore com 'raiz' e ramos itu-t (0), iso (1) e iso-itu-u (2); descendo de iso: org (3), dod (6), internet (1) = 1.3.6.1 (iso.org.dod.internet), mgmt (2) e mib-2 (1) = 1.3.6.1.2.1 (iso.org.dod.internet.mgmt.mib-2). Abaixo: iso.org.dod.internet.mgmt.mib-2 ↔ 1.3.6.1.2.1", num: 8 },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 703)" },
            { tipo: "subtitulo", texto: "Suas funções são:" },
            { tipo: "topico", titulo: "Nomear objetos", texto: "Para nomear objetos globalmente, a SMI usa um identificador de objeto, que consiste em um identificador hierárquico baseado em uma estrutura em árvore" },
            { tipo: "topico", titulo: "Definir o tipo de dado que pode ser armazenado dentro de um objeto", texto: "Para definir o tipo de dados, a SMI usa as definições da Notação Sintática Abstrata Um (ASN.1 – Abstract Syntax Notation One). Categorias de tipos de dados: simples e estruturada." },
            { tipo: "topico", titulo: "Mostrar como codificar dados para transmissão através da rede", texto: "" },
            { tipo: "subtitulo", texto: "Tipos de dados simples" },
            { tipo: "tabela", titulo: "Tabela 9.1 Tipos de dados. Fonte: Forouzan e Mosharraf (2013, p. 704)", colunas: ["Tipo", "Tamanho", "Descrição"], linhas: [
              ["INTEGER", "4 bytes", "Um inteiro com valor entre –2^31 e 2^31 –1"],
              ["Integer32", "4 bytes", "Igual ao INTEGER"],
              ["Unsigned32", "4 bytes", "Inteiro sem sinal com valor entre 0 e 2^32 –1"],
              ["OCTET STRING", "Variável", "Sequência de bytes com até 65.535 bytes de comprimento"],
              ["OBJECT IDENTIFIER", "Variável", "Um identificador de objeto"],
              ["IPAddress", "4 bytes", "Um endereço IP composto por quatro inteiros"],
              ["Counter32", "4 bytes", "Um contador na forma de um inteiro cujo valor pode ser incrementado de zero até 2^32; quando ele atinge seu valor máximo, volta a valer zero"],
              ["Counter64", "8 bytes", "Um contador de 64 bits, valendo de zero a 2^64"],
              ["Gauge32", "4 bytes", "Equivalente ao Counter32, mas quando ele atinge seu valor máximo, não retorna a zero; ele permanece nesse valor até ser reiniciado"],
              ["TimeTicks", "4 bytes", "Um valor de contagem incrementado em intervalos 1/100 segundos"],
              ["BITS", "Variável", "Uma sequência de bits"],
              ["Opaque", "Variável", "O tipo opaco consiste em uma sequência de bits não interpretada"]
            ] },
            { tipo: "subtitulo", texto: "Tipos de dados estruturados" },
            { tipo: "topico", titulo: "Sequência", texto: "um tipo de dados de sequência consiste em uma combinação de tipos de dados simples, não necessariamente do mesmo tipo." },
            { tipo: "topico", titulo: "Sequência de", texto: "um tipo de dados denominado “sequência de” é uma combinação de tipos de dados simples, todos do mesmo tipo." },
            { tipo: "subtitulo", texto: "Método de codificação" },
            { tipo: "lista", itens: [
              "Regras Básicas de Codificação (BER – Basic Encoding Rules), para codificar os dados a serem transmitidos pela rede.",
              "O BER especifica que cada dado seja codificado como uma tripla: rótulo, comprimento e valor (tag-length-value, ou TLV)."
            ] },
            { tipo: "imagem", src: "figura_9_formato_codificacao_ber.png", pasta: "imagens_redes2/aula_08", alt: "Formato da codificação BER: um bloco com três campos, Rótulo (um byte), Comprimento (um ou mais bytes) e Valor (tamanho variável); o campo Comprimento é detalhado: se o primeiro bit é 0, os demais bits indicam o comprimento do campo valor; se é 1, os demais bits indicam n, e os próximos n bytes definem o comprimento do campo valor.", num: 9 },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 705)" },
            { tipo: "imagem", src: "figura_10_rotulo_comprimento_valor.png", pasta: "imagens_redes2/aula_08", alt: "Composição com chamadas: 'Rótulo é um campo de 1 byte que define o tipo dos dados' (com a tabela de rótulos), o formato Rótulo/Comprimento/Valor, a Tabela 9.1 (INTEGER e Integer32), o Exemplo 9.1 com os bytes 0x02, 0x04, 0x00, 0x00, 0x00, 0x0E e a chamada 'O campo de valor codifica o valor dos dados de acordo com as regras definidas no BER', junto da legenda 'Números em hexadecimal: 10 - A, 11 - B, 12 - C, 13 - D, 14 - E, 15 - F'.", num: 10 },
            { tipo: "texto", texto: "Rótulo é um campo de 1 byte que define o tipo dos dados." },
            { tipo: "tabela", titulo: "Rótulos dos tipos de dados. Fonte: Forouzan e Mosharraf (2013, p. 705)", colunas: ["Tipo de dado", "Rótulo (Hex)", "Tipo de dado", "Rótulo (Hex)"], linhas: [
              ["INTEGER", "02", "IPAddress", "40"],
              ["OCTET STRING", "04", "Counter", "41"],
              ["OBJECT IDENTIFIER", "06", "Gauge", "42"],
              ["NULL", "05", "TimeTicks", "43"],
              ["SEQUÊNCIA, SEQUÊNCIA DE", "30", "Opaque", "44"]
            ] },
            { tipo: "texto", texto: "O campo de valor codifica o valor dos dados de acordo com as regras definidas no BER." },
            { tipo: "exemplo", titulo: "Exemplo 9.1", texto: "A Figura 9.9 mostra como definir um inteiro (INTEGER) de valor 14. O tamanho do campo de comprimento é dado na Tabela 9.1. Bytes: 0x02 (Rótulo – INTEGER), 0x04 (Comprimento – 4 bytes), 0x00, 0x00, 0x00, 0x0E (Valor – 14)." },
            { tipo: "texto", texto: "Números em hexadecimal: 10 - A; 11 - B; 12 - C; 13 - D; 14 - E; 15 - F" }
          ]
        },
        {
          id: "mib",
          titulo: "Base de Informações de Gerenciamento (MIB)",
          blocos: [
            { tipo: "texto", texto: "A Base de Informações de Gerenciamento versão 2 (MIB2) é o segundo componente utilizado no gerenciamento de redes. Cada agente tem sua própria MIB2, que é uma coleção de todos os objetos que o gerente pode gerenciar." },
            { tipo: "texto", texto: "Os objetos na mib-2 são categorizados em vários grupos: sistema, interface, tradução de endereços, ip, icmp, tcp, udp, egp, transmissão e snmp (note que o grupo 9 é obsoleto). Esses grupos estão abaixo do objeto mib-2 na árvore de identificadores de objeto." },
            { tipo: "imagem", src: "figura_11_arvore_mib2.png", pasta: "imagens_redes2/aula_08", alt: "Duas árvores: a primeira, a árvore de identificadores de objeto (raiz, itu-t 0, iso 1, iso-itu-u 2, org 3, dod 6, internet 1 = 1.3.6.1, mgmt 2, mib-2 1 = 1.3.6.1.2.1). A segunda, abaixo de mib-2 (1.3.6.1.2.1), os grupos: sys 1, if 2, at 3, ip 4, icmp 5, tcp 6, udp 7, egp 8, trans 10 e snmp 11. Fontes: Forouzan e Mosharraf (2013, p. 703 e p. 707)", num: 11 },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 703)" },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 707)" },
            { tipo: "lista", itens: [
              "`sys` Objeto (system, ou sistema) que define informações gerais sobre o nó (sistema), como nome, localização e tempo de vida.",
              "`if` Objeto (interface) que define informações sobre todas as interfaces do nó, incluindo o número de interface, endereço físico e endereço IP.",
              "`at` Objeto (address translation, ou tradução de endereços) que define informações sobre a tabela ARP.",
              "`ip` Objeto que define informações relacionadas ao IP, como a tabela de roteamento e o endereço IP.",
              "`icmp` Objeto que define informações relacionadas ao ICMP, como o número de pacotes enviados e recebidos e o número total de erros criados.",
              "`tcp` Objeto que define informações gerais relacionadas ao TCP, como a tabela de conexões, o valor do tempo-limite, os números de portas e o número de pacotes enviados e recebidos.",
              "`udp` Objeto que define informações gerais relacionadas ao UDP, como os números de portas e o número de pacotes enviados e recebidos.",
              "`egp` Objetos relacionados à operação do EGP.",
              "`trans` Objetos relacionados ao método específico de transmissão (reservado para uso futuro).",
              "`snmp` Objeto que define informações gerais relacionadas ao próprio SNMP."
            ] },
            { tipo: "destaque", texto: "Obs: Uma tabela ARP (Protocolo de Resolução de Endereços) é um registro em uma rede local que armazena o mapeamento entre endereços IP e seus endereços MAC correspondentes. O Exterior Gateway Protocol (EGP) é um protocolo de roteamento utilizado para trocar informações de acessibilidade de rede entre diferentes sistemas autônomos (SAs) na internet. ICMP (Protocolo de Mensagens de Controle da Internet) é um protocolo de rede usado para enviar mensagens de controle e de erro." },
            { tipo: "texto", texto: "Fonte: Forouzan e Mosharraf (2013, p. 707)" }
          ]
        },
        {
          id: "ferramentas_gerenciamento",
          titulo: "Ferramentas para o gerenciamento de Redes de Computadores",
          blocos: [
            { tipo: "destaque", texto: "Multimídia: Introdução ao Gerenciamento de Redes - parte 5 - Ferramentas de Monitoramento (vídeo)." },
            { tipo: "subtitulo", texto: "Ferramentas Populares" },
            { tipo: "lista", itens: [
              "Zabbix",
              "Nagios",
              "Cacti"
            ] }
          ]
        }
      ]
    },

   ],

simplificado: [
  // aula: Introdução à Segurança de Redes
  {
    aula: "Introdução à Segurança de Redes",
    ideia_central: "Segurança de redes protege confidencialidade, integridade e disponibilidade contra vulnerabilidades, ameaças e ataques, usando criptografia, autenticação, firewalls, VPNs e protocolos seguros, dentro da legislação brasileira.",
    secoes: [
      {
        id: "ameacas_e_defesas",
        titulo: "Vulnerabilidades, Ameaças e Ataques",
        blocos: [
          // 1 - vulnerabilidade ameaça ataque
          {
            tipo: "topico",
            titulo: "Vulnerabilidade x Ameaça x Ataque",
            lista: [
              "**Vulnerabilidade** → fraqueza ou falha explorável (ex.: software desatualizado)",
              "**Ameaça** → algo ou alguém que pode explorar a fraqueza (ex.: vírus conhecido)",
              "**Ataque** → exploração efetiva da vulnerabilidade, a ameaça se materializa"
            ]
          },
          // 2 - principais vulnerabilidades
          {
            tipo: "lista",
            itens: [
              "**Falta de criptografia** → dados trafegam em texto aberto",
              "**Configurações padrão** → senhas e ajustes de fábrica mantidos",
              "**Senhas fracas** → exigem senhas fortes e políticas de autenticação",
              "**Ausência de firewalls e controle de acesso** → rede exposta",
              "**Software desatualizado** → falhas conhecidas em versões antigas"
            ]
          },
          // 3 - hackers
          {
            tipo: "topico",
            titulo: "Hackers",
            lista: [
              "**Hacker** → pessoa com profundo conhecimento técnico em informática, redes e segurança",
              "**White Hat** → protege sistemas com permissão do dono (hacker ético)",
              "**Black Hat** → atua de forma ilegal ou maliciosa para roubar dados ou causar prejuízo",
              "**Grey Hat** → entre o legal e o ilegal, explora sem permissão mas sem intenção maliciosa",
              "**Hacktivistas** → motivados por causas políticas",
              "**Script Kiddies** → amadores sem conhecimento profundo",
              "**Hackers de Estado** → envolvidos em espionagem cibernética"
            ]
          },
          // 4 - principais ataques
          {
            tipo: "topico",
            titulo: "Principais Tipos de Ataques",
            lista: [
              "**Malware** → código criado para danificar, roubar dados ou causar instabilidade",
              "**Malware** inclui vírus, worms, cavalos de Troia, spyware e ransomware",
              "**Ransomware** → malware que criptografa os dados e exige resgate financeiro",
              "**Engenharia social** → o atacante manipula pessoas para obter informações ou ações",
              "**Phishing** → engenharia social em que o atacante se passa por entidade confiável",
              "**DDoS** → sobrecarga de tráfego que deixa o serviço indisponível",
              "**Força bruta** → tentativa de inúmeras senhas até acertar, eficaz contra senhas fracas",
              "**SQL Injection** → código SQL malicioso inserido em campo de entrada sem validação",
              "**Man-in-the-Middle** → intercepta e pode alterar a comunicação entre duas partes"
            ]
          },
          // 5 - wannacry
          {
            tipo: "topico",
            titulo: "WannaCry",
            lista: [
              "**Ransomware** de ataque global em maio de 2017",
              "Criptografava arquivos e exigia pagamento em Bitcoin",
              "Espalhava-se sozinho pela vulnerabilidade `EternalBlue`",
              "A falha estava no protocolo `SMBv1` do Windows",
              "Falha descoberta pela NSA e vazada pelo grupo Shadow Brokers",
              "Afetou mais de 200 mil computadores em mais de 150 países"
            ]
          },
          // 6 - medidas segurança
          {
            tipo: "topico",
            titulo: "Barreiras e Medidas de Segurança",
            lista: [
              "**Segurança física** → controle de acesso, biometria, câmeras e alarmes",
              "**Segurança lógica** → criptografia, firewalls, antivírus, `IDS/IPS`, autenticação multifator",
              "**Controles de acesso** → políticas, permissões, privilégios e gerenciamento de senhas",
              "**Backups e recuperação de desastres** → backups regulares e planos de recuperação",
              "**Monitoramento e auditoria** → ferramentas de rede, logs e auditorias periódicas",
              "**Políticas e treinamento** → conscientização dos colaboradores"
            ]
          },
          // 7 - legislação
          {
            tipo: "topico",
            titulo: "Legislação Brasileira",
            lista: [
              "**Lei Carolina Dieckmann** (Lei nº 12.737/2012) → crime de invasão de dispositivo de informática",
              "**LGPD** (Lei nº 13.709/2018) → regula coleta, armazenamento e compartilhamento de dados pessoais",
              "**Lei nº 14.155/2021** → agravou invasão de dispositivo, furto e estelionato por meios eletrônicos",
              "**Lei nº 14.811/2024** → criminalizou bullying e cyberbullying"
            ]
          }
        ]
      },
      {
        id: "criptografia_e_autenticacao",
        titulo: "Criptografia e Autenticação",
        blocos: [
          // 8 - história
          {
            tipo: "topico",
            titulo: "História da Criptografia",
            lista: [
              "**Código de César** (c. 58 a.C.) → letras deslocadas por um número fixo no alfabeto",
              "**Alberti** (1466) → ciframento de Alberti",
              "**Vigenère** (1586) → cifra polialfabética, difícil de quebrar até o século XIX",
              "**Guerras Mundiais** → uso intensificado, como a máquina Enigma da Alemanha"
            ]
          },
          // 9 - imagem césar
          {
            tipo: "imagem",
            id: "representacao_visual_cifra_cesar_tabela_substituicao",
            src: "representacao_visual_cifra_cesar_tabela_substituicao.png",
            pasta: "imagens_redes2/aula_06",
            num: 2,
            alt: "Esquema com deslocamento de letras do alfabeto ilustrando o código de César, e uma tabela quadrada completa de A a Z representando a substituição alfabética usada em cifras polialfabéticas como a de Vigenère"
          },
          // 10 - era digital
          {
            tipo: "topico",
            titulo: "Criptografia na Era Digital",
            lista: [
              "**Simétrica** → AES, DES, 3DES",
              "**Assimétrica** → RSA, ECC, DSA",
              "**Funções hash** → SHA-2, SHA-3",
              "**Assinaturas digitais** → aplicação da criptografia assimétrica",
              "**Criptografia** → métodos e algoritmos que tornam a informação ilegível a não autorizados",
              "Objetivos → confidencialidade, integridade e, às vezes, autenticidade",
              "**Aplicações** → Wi-Fi (`WPA2`, `WPA3`), conexões web (`SSL/TLS`), discos (BitLocker, VeraCrypt)"
            ]
          },
          // 11 - simétrica
          {
            tipo: "topico",
            titulo: "Criptografia Simétrica",
            lista: [
              "Usa a mesma chave secreta para cifrar e decifrar",
              "Texto plano → texto cifrado no remetente, e o inverso no destinatário",
              "A segurança depende da proteção da chave",
              "A chave pode ser entregue por canal seguro ou por canal criptografado (ex.: VPN)",
              "Em sistemas modernos, a chave simétrica é trocada com criptografia assimétrica",
              "Emissor cifra a chave com a chave pública do destinatário, que decifra com a privada",
              "Dois tipos de funcionamento → **cifra de fluxo** e **cifra de bloco**"
            ]
          },
          // 12 - cifra fluxo
          {
            tipo: "topico",
            titulo: "Cifra de Fluxo",
            lista: [
              "**Stream Cipher** → cifra bit a bit ou byte a byte",
              "Gera um `keystream` pseudoaleatório combinado aos dados, geralmente por `XOR`",
              "Rápida, boa para transmissões contínuas como streaming e tempo real",
              "Exemplo → `RC4`, historicamente muito usado e hoje inseguro"
            ]
          },
          // 13 - cifra bloco des
          {
            tipo: "topico",
            titulo: "Cifra de Bloco: DES",
            lista: [
              "Dados divididos em blocos fixos, cada um processado como unidade",
              "**DES** → blocos de 64 bits e chave de 56 bits (8 bits de paridade)",
              "16 rodadas de substituição e permutação",
              "**Permutação** → reorganizar a ordem dos bits segundo uma tabela predefinida",
              "Inseguro hoje, pois a chave pequena cai por força bruta",
              "Obsoleto, mas importante historicamente",
              "Baseado na **Rede de Feistel**"
            ]
          },
          // 14 - imagem feistel
          {
            tipo: "imagem",
            id: "diagrama_rede_feistel_des",
            src: "diagrama_rede_feistel_des.png",
            pasta: "imagens_redes2/aula_06",
            num: 3,
            alt: "Diagrama da Rede de Feistel do DES mostrando o bloco de 64 bits dividido em metades R e L de 32 bits, passando por rodadas sucessivas com aplicação de função e XOR, troca de metades, repetição por mais 13 rodadas, até produzir o texto cifrado C"
          },
          // 15 - etapas feistel
          {
            tipo: "topico",
            titulo: "Etapas da Rede de Feistel",
            lista: [
              "**1ª** → divide o bloco de 64 bits em `L0` e `R0` de 32 bits",
              "**2ª** → aplica a função `F` sobre `R` com a chave `k` e combina com `L` por `XOR`",
              "**3ª** → troca as metades (swap)",
              "**4ª** → repete 16 vezes com subchaves diferentes",
              "**5ª** → junta `L` e `R`, gerando o texto cifrado"
            ]
          },
          // 16 - 3des aes
          {
            tipo: "topico",
            titulo: "3DES e AES",
            lista: [
              "**3DES** → reforça o DES aplicando-o três vezes com 3 chaves",
              "3DES → cifra com a 1ª chave, decifra com a 2ª e cifra com a 3ª",
              "3DES é mais seguro que o DES, mas mais lento",
              "**AES** → substituto moderno do DES",
              "AES usa blocos de 128 bits e chaves de 128, 192 ou 256 bits",
              "AES faz 10, 12 ou 14 rodadas com operações de álgebra finita",
              "AES é rápido, seguro e usado em Wi-Fi, VPNs e criptografia de discos"
            ]
          },
          // 17 - rsa
          {
            tipo: "topico",
            titulo: "Criptografia Assimétrica: RSA",
            lista: [
              "**Assimétrica** → par de chaves, pública (cifra) e privada (decifra)",
              "A chave pública pode ser compartilhada, e a privada deve ficar em segredo",
              "**RSA** (Rivest-Shamir-Adleman) → baseado na dificuldade de fatorar números primos grandes",
              "Usado para cifrar mensagens e em assinaturas digitais",
              "Muito usado em HTTPS, e-mails e VPNs",
              "Chave pública → `(e, n)` e chave privada → `(d, n)`"
            ]
          },
          // 18 - rsa etapas
          {
            tipo: "topico",
            titulo: "RSA: Etapas",
            lista: [
              "Escolha dois primos grandes `p` e `q`",
              "Calcule `n = p × q`",
              "Calcule `φ(n) = (p-1)(q-1)` (função totiente de Euler)",
              "Escolha `e` com `1 < e < φ(n)` e coprimo de `φ(n)` (expoente público)",
              "Calcule `d` tal que `(d × e) mod φ(n) = 1` (expoente privado)",
              "**Criptografia** → `C = M^e mod n`",
              "**Descriptografia** → `M = C^d mod n`, só com a chave privada"
            ]
          },
          // 19 - hash
          {
            tipo: "topico",
            titulo: "Funções Hash",
            lista: [
              "**Hash** → transforma uma entrada em sequência fixa de bits, o resumo (hash digest)",
              "A mesma entrada gera sempre a mesma saída",
              "Rápida de calcular",
              "**Irreversível** → não se obtém a entrada a partir do hash",
              "Pequena mudança na entrada causa grande mudança no hash",
              "**Colisão** → duas entradas diferentes com o mesmo hash, quase impossível",
              "Exemplos → `SHA-2` e `SHA-3`"
            ]
          },
          // 20 - assinatura digital
          {
            tipo: "topico",
            titulo: "Assinatura Digital",
            lista: [
              "Aplicação da criptografia assimétrica",
              "**Autenticidade** → sabe-se quem assinou",
              "**Integridade** → o conteúdo não foi alterado",
              "**Não repúdio** → o autor não pode negar a assinatura",
              "Remetente aplica hash à mensagem (ex.: SHA-256)",
              "Remetente cifra o hash com sua chave privada, gerando a assinatura",
              "Envia a mensagem original e a assinatura",
              "Destinatário calcula o hash da mensagem recebida",
              "Destinatário decifra a assinatura com a chave pública do remetente",
              "Hashes iguais → mensagem autêntica e íntegra",
              "Hashes diferentes → mensagem alterada ou assinatura falsa"
            ]
          },
          // 21 - autenticação
          {
            tipo: "topico",
            titulo: "Métodos de Autenticação",
            lista: [
              "Verificam a identidade do usuário antes de liberar acesso",
              "**Conhecimento** → algo que o usuário sabe (senha, PIN)",
              "**Posse** → algo que ele possui (token, celular)",
              "**Inerência** → algo que ele é (biometria)",
              "**MFA** → combina dois ou mais fatores",
              "**SSO** (Logon Único) → um login para vários aplicativos"
            ]
          },
          // 22 - senha token
          {
            tipo: "topico",
            titulo: "Senha e Token",
            lista: [
              "**Senha** → fácil de usar, mas vulnerável a força bruta, phishing e vazamento",
              "Boas práticas → senhas fortes, troca periódica, não reutilizar",
              "**Token** → algo que o usuário possui, físico ou digital",
              "**Hardware token** → dispositivo que gera códigos temporários",
              "**Software token** → app no celular, como Google Authenticator e Authy",
              "Token é mais seguro que senha simples, mas pode ser perdido, danificado ou roubado"
            ]
          },
          // 23 - biometria mfa
          {
            tipo: "topico",
            titulo: "Biometria e MFA",
            lista: [
              "**Biometria** → digital, rosto, íris, voz",
              "Biometria é difícil de falsificar e dispensa memorização",
              "Desvantagens → custo alto, risco à privacidade, dado biométrico não pode ser trocado",
              "**MFA** → reduz drasticamente o risco de acesso não autorizado",
              "MFA é mais complexo e exige hardware ou software adicional"
            ]
          }
        ]
      },
      {
        id: "firewall_vpn_protocolos",
        titulo: "Firewalls, VPN e Protocolos Seguros",
        blocos: [
          // 24 - firewall
          {
            tipo: "topico",
            titulo: "Firewall",
            lista: [
              "**Firewall** → barreira entre rede confiável (interna) e não confiável (externa)",
              "Controla tráfego de entrada e saída por regras predefinidas",
              "Analisa cabeçalhos dos pacotes (IP, porta de origem/destino, protocolo)",
              "Decide se o pacote é permitido, bloqueado ou redirecionado",
              "**Filtragem de pacotes** → inspeciona cada pacote que entra ou sai",
              "**Controle de acesso** → define quais serviços e portas ficam disponíveis",
              "**Proteção contra ameaças** → bloqueia acessos não autorizados e varreduras de porta"
            ]
          },
          // 25 - imagem firewall
          {
            tipo: "imagem",
            id: "diagrama_fluxo_usuario_firewall_internet",
            src: "diagrama_fluxo_usuario_firewall_internet.png",
            pasta: "imagens_redes2/aula_06",
            num: 4,
            alt: "Usuário em um computador conectado a um bloco central identificado como FIREWALL, que se conecta a uma nuvem rotulada INTERNET, com setas duplas indicando tráfego de dados em ambos os sentidos"
          },
          // 26 - imagem classificação
          {
            tipo: "imagem",
            id: "diagrama_classificacao_firewall_software_hardware",
            src: "diagrama_classificacao_firewall_software_hardware.png",
            pasta: "imagens_redes2/aula_06",
            num: 5,
            alt: "Diagrama hierárquico com o termo Firewall no topo, ramificando-se em duas caixas abaixo: Softwares e Hardware"
          },
          // 27 - firewall software
          {
            tipo: "topico",
            titulo: "Firewalls de Software",
            lista: [
              "**Windows** → Windows Defender Firewall, integrado ao sistema",
              "**Linux** → `iptables`, `firewalld`, `UFW`, com filtragem de pacotes e inspeção de estado",
              "**macOS** → Application Firewall (PF), bloqueia conexões não autorizadas de aplicativos",
              "**Multiplataforma** → `pfSense`, baseado em FreeBSD, comum em redes corporativas"
            ]
          },
          // 28 - firewall hardware
          {
            tipo: "topico",
            titulo: "Firewalls de Hardware",
            lista: [
              "**Cisco ASA** → corporativo, com VPN, IDS/IPS, controle de acesso e NAT",
              "**Fortinet FortiGate** → NGFW, integra antivírus, filtragem de conteúdo, VPN e inspeção SSL",
              "**Sophos XG** → corporativo, com filtragem web e controle de aplicações",
              "**Palo Alto Networks** → NGFW de alto desempenho, com políticas baseadas em identidade",
              "**pfSense** → appliance baseado em software livre, com VPN, NAT e IDS",
              "**WatchGuard Firebox** → corporativo, com proteção de perímetro"
            ]
          },
          // 29 - software x hardware
          {
            tipo: "topico",
            titulo: "Firewall de Software x Hardware",
            lista: [
              "**Instalação** → software em cada máquina, hardware em equipamento dedicado",
              "**Proteção** → software protege o dispositivo, hardware protege toda a rede",
              "**Custo** → software gratuito ou barato, hardware mais caro",
              "**Manutenção** → software atualizado máquina a máquina, hardware centralizada",
              "**Desempenho** → software pode afetar o sistema, hardware tem alto desempenho"
            ]
          },
          // 30 - vpn
          {
            tipo: "topico",
            titulo: "VPN",
            lista: [
              "**VPN** (Rede Privada Virtual) → conexão segura e criptografada sobre rede pública",
              "Cria um \"túnel seguro\" como se os dispositivos estivessem em uma LAN",
              "**Confidencialidade** → dados criptografados",
              "**Integridade** → o conteúdo recebido é idêntico ao enviado",
              "**Autenticidade** → confirma a identidade de cliente e servidor"
            ]
          },
          // 31 - encapsulamento
          {
            tipo: "lista",
            itens: [
              "O dado original é preparado para envio",
              "O protocolo VPN encapsula o dado em um novo pacote com cabeçalhos adicionais",
              "O pacote é criptografado e enviado pela internet",
              "No destino, é descriptografado e desencapsulado, restaurando o dado original",
              "O encapsulamento impede terceiros de ver o conteúdo real"
            ]
          },
          // 32 - ssl tls
          {
            tipo: "topico",
            titulo: "Protocolos Seguros: SSL/TLS",
            lista: [
              "Aplicam criptografia, autenticação e verificação de integridade",
              "Os três mais usados → `SSL/TLS`, `IPSec` e `SSH`",
              "**SSL/TLS** → segurança entre cliente e servidor, base do `https://`",
              "Atua na camada de transporte (camada 4 do OSI)",
              "Cria canal seguro entre navegador e servidor",
              "Usa certificados digitais `X.509` para autenticar o site",
              "Garante confidencialidade, autenticidade e integridade"
            ]
          },
          // 33 - ipsec
          {
            tipo: "topico",
            titulo: "Protocolos Seguros: IPSec",
            lista: [
              "**IPSec** → conjunto de protocolos na camada de rede (camada 3)",
              "Muito usado em VPNs corporativas",
              "Oferece autenticação, criptografia e verificação de integridade nos pacotes IP",
              "**Modo Transporte** → protege só o conteúdo do pacote (entre hosts)",
              "**Modo Túnel** → encapsula o pacote inteiro (VPNs site-to-site)"
            ]
          },
          // 34 - ssh
          {
            tipo: "topico",
            titulo: "Protocolos Seguros: SSH",
            lista: [
              "**SSH** → acesso remoto criptografado a servidores e dispositivos",
              "Substitui o Telnet, que trafegava texto simples",
              "Atua na camada de aplicação (camada 7)",
              "Usa chaves assimétricas para criar a sessão segura",
              "Permite acesso remoto a terminais, transferência segura (`SCP`, `SFTP`) e execução remota de comandos"
            ]
          }
        ]
      }
    ]
  },

  // aula: Serviços Multimídia em Redes de Computadores
  {
    aula: "Serviços Multimídia em Redes de Computadores",
    ideia_central: "Serviços multimídia na Internet (streaming armazenado, em tempo real e interativo) dependem de digitalização, compressão e mecanismos de tempo real (timestamp, buffer, numeração de sequência), apoiados por TCP, UDP, RTP, RTCP e RTSP, tendo o VoIP como aplicação interativa com desafios de QoS e segurança.",
    secoes: [
      {
        id: "fundamentos_multimidia",
        titulo: "Categorias, Digitalização e Compressão",
        blocos: [
          // 1 - categorias
          {
            tipo: "topico",
            titulo: "Categorias de Serviços Multimídia",
            lista: [
              "**Streaming** → reproduz áudio ou vídeo enquanto os dados ainda chegam, sem baixar o arquivo todo",
              "**Streaming armazenado** → conteúdo gravado no servidor (Netflix, Spotify, YouTube)",
              "**Streaming ao vivo** → transmitido enquanto o evento ocorre, com pequeno atraso (lives, esportes)",
              "**Áudio e vídeo interativos** → comunicação nos dois sentidos com baixa latência (videoconferência)"
            ]
          },
          // 2 - imagem categorias
          {
            tipo: "imagem",
            id: "figura_1_categorias_servicos_multimidia",
            src: "figura_1_categorias_servicos_multimidia.png",
            pasta: "imagens_redes2/aula_07",
            num: 1,
            alt: "Diagrama em árvore: 'Áudio/vídeo na Internet' se divide em três categorias: 'Streaming de áudio/vídeo armazenado', 'Streaming de áudio/vídeo em tempo real' e 'Áudio/vídeo interativo'."
          },
          // 3 - digitalização
          {
            tipo: "topico",
            titulo: "Digitalização",
            lista: [
              "**Sinal analógico** → varia continuamente no tempo (som do microfone)",
              "**Sinal digital** → valores discretos codificados em bits",
              "**Digitalização** → converte sinal analógico em dados digitais",
              "**Amostragem** → coleta valores do sinal em intervalos regulares",
              "**Quantização** → aproxima os valores amostrados para níveis discretos",
              "**Codificação** → representa os valores quantizados em bits"
            ]
          },
          // 4 - compressão
          {
            tipo: "topico",
            titulo: "Compressão",
            lista: [
              "Reduz largura de banda, armazenamento e tempo de transmissão",
              "**Sem perdas** (lossless) → recupera exatamente os dados originais",
              "**Com perdas** (lossy) → elimina informação menos relevante para reduzir mais",
              "**DCT** (JPEG) → concentra a informação no coeficiente `DC`, e os `AC` ficam nulos em imagem uniforme",
              "A quantização, etapa seguinte, pode causar perda de informação"
            ]
          },
          // 5 - imagem dct
          {
            tipo: "imagem",
            id: "figura_2_transformacao_dct_jpeg",
            src: "figura_2_transformacao_dct_jpeg.png",
            pasta: "imagens_redes2/aula_07",
            num: 2,
            alt: "Figura 29.4 – Caso 1: escala de cinza uniforme. Uma imagem é convertida na matriz de pixels P(x,y), com todos os valores 20, e a transformação gera a matriz T(m,n), com 160 no primeiro coeficiente (DC) e 0 nos demais (AC)."
          },
          // 6 - mpeg
          {
            tipo: "topico",
            titulo: "Compressão de Vídeo: MPEG",
            lista: [
              "**MPEG** (Moving Picture Experts Group) → família de padrões de compressão de áudio e vídeo",
              "Vídeo é uma sequência ordenada de quadros (frames)",
              "**Compressão espacial** → reduz dados dentro de cada quadro",
              "**Compressão temporal** → reduz dados entre quadros consecutivos"
            ]
          },
          // 7 - formatos mpeg
          {
            tipo: "topico",
            titulo: "Formatos e Codecs",
            lista: [
              "**MP4** (MPEG-4 Part 14) → formato de vídeo mais popular da internet",
              "**MP3** (MPEG-1 Audio Layer III) → formato universal de áudio",
              "**AVC / H.264** (MPEG-4 Part 10) → codec de vídeo mais usado hoje",
              "**HEVC / H.265** (MPEG-H Part 2) → sucessor do H.264, para 4K e 8K, arquivos cerca de metade do tamanho"
            ]
          }
        ]
      },
      {
        id: "streaming_distribuicao",
        titulo: "Streaming e Distribuição de Conteúdo",
        blocos: [
          // 8 - método 1
          {
            tipo: "topico",
            titulo: "1º Método: Servidor Web",
            lista: [
              "Arquivo comprimido baixado por `HTTP/HTTPS` com requisição `GET`",
              "A reprodução só começa após o download completo",
              "Desvantagem → espera pelo download e não há streaming contínuo"
            ]
          },
          // 9 - imagem método 1
          {
            tipo: "imagem",
            id: "figura_3_metodo_1_servidor_web",
            src: "figura_3_metodo_1_servidor_web.png",
            pasta: "imagens_redes2/aula_07",
            num: 3,
            alt: "Uso de um servidor Web: (1) o Browser do cliente envia GET arquivo de áudio/vídeo ao Servidor Web; (2) o servidor envia a RESPOSTA; (3) o arquivo de áudio/vídeo é repassado ao Media player."
          },
          // 10 - método 2
          {
            tipo: "topico",
            titulo: "2º Método: Web com Metafile",
            lista: [
              "O media player acessa o servidor Web para baixar o arquivo",
              "O servidor guarda o arquivo de mídia e um **metafile** com informações sobre ele",
              "O navegador recebe o metafile e o repassa ao media player",
              "O player usa o metafile para pedir o arquivo ao servidor Web"
            ]
          },
          // 11 - imagem método 2
          {
            tipo: "imagem",
            id: "figura_4_metodo_2_servidor_web_metafile",
            src: "figura_4_metodo_2_servidor_web_metafile.png",
            pasta: "imagens_redes2/aula_07",
            num: 4,
            alt: "Uso de um servidor Web com metafile: (1) o Browser envia GET metafile ao Servidor Web; (2) o servidor envia a RESPOSTA; (3) o metafile é repassado ao Media player; (4) o Media player envia GET arquivo de áudio/vídeo ao Servidor Web; (5) o servidor envia a RESPOSTA."
          },
          // 12 - método 3
          {
            tipo: "topico",
            titulo: "3º Método: Media Server",
            lista: [
              "**Media Server** → transmite por streaming, reprodução começa antes do arquivo completo",
              "Pode usar protocolos de mídia e `UDP`, sem retransmissão de segmentos perdidos",
              "Reduz atrasos, mas pode haver perda de dados",
              "O `TCP` também pode ser usado em streaming, conforme a aplicação",
              "O `UDP` é alternativa quando a baixa latência é prioridade",
              "O cliente envia `GET` ao servidor Web e recebe o metafile",
              "O player usa a URL do metafile para acessar o media server",
              "O download pode usar qualquer protocolo sobre `UDP`"
            ]
          },
          // 13 - imagem método 3
          {
            tipo: "imagem",
            id: "figura_5_metodo_3_media_server",
            src: "figura_5_metodo_3_media_server.png",
            pasta: "imagens_redes2/aula_07",
            num: 5,
            alt: "Uso de um media server: (1) o Browser envia GET metafile ao Servidor Web; (2) RESPOSTA; (3) o metafile é repassado ao Media player; (4) o Media player envia GET arquivo de áudio/vídeo ao Media server; (5) o Media server envia RESPONSE."
          },
          // 14 - método 4 rtsp
          {
            tipo: "topico",
            titulo: "4º Método: Media Server e RTSP",
            lista: [
              "**RTSP** (Real-Time Streaming Protocol) → protocolo de controle da reprodução",
              "`PLAY` → inicia ou retoma",
              "`PAUSE` → pausa",
              "`TEARDOWN` → encerra a sessão",
              "Usa canal de controle separado do fluxo de dados (out-of-band)",
              "Não transporta áudio e vídeo, outros protocolos fazem o transporte",
              "Não garante mais velocidade nem elimina perdas de pacotes",
              "O player envia `SETUP` ao media server para abrir a conexão",
              "O player envia `PLAY` e o arquivo é baixado por protocolo sobre `UDP`",
              "A conexão termina com `TEARDOWN`"
            ]
          },
          // 15 - imagem método 4
          {
            tipo: "imagem",
            id: "figura_6_metodo_4_media_server_rtsp",
            src: "figura_6_metodo_4_media_server_rtsp.png",
            pasta: "imagens_redes2/aula_07",
            num: 6,
            alt: "Media Server e RTSP: (1) GET metafile do Browser ao Servidor Web; (2) RESPOSTA; (3) metafile repassado ao Media player; (4) ESTABELECIMENTO DA CONEXÃO entre Media player e Media server; (5) RESPOSTA; (6) PLAY; (7) RESPOSTA, seguida do streaming de áudio e vídeo; (8) ENCERRAMENTO DA CONEXÃO; (9) RESPOSTA."
          },
          // 16 - armazenado tempo real
          {
            tipo: "topico",
            titulo: "Armazenado x Tempo Real",
            lista: [
              "**Armazenado** → conteúdo já gravado, sob demanda, geralmente unicast, com buffer antes e durante",
              "**Tempo real** → transmitido enquanto é produzido, reprodução próxima à captura",
              "Tempo real usa unicast ou multicast, conforme a arquitetura",
              "Em tempo real, atrasos e variações na entrega prejudicam a experiência",
              "**Unicast** → de um emissor para um receptor específico",
              "**Multicast** → um fluxo para um grupo de receptores interessados",
              "Muitas aplicações atuais usam várias transmissões unicast"
            ]
          }
        ]
      },
      {
        id: "tempo_real_voip",
        titulo: "Tempo Real, Protocolos e VoIP",
        blocos: [
          // 17 - características tempo real
          {
            tipo: "lista",
            itens: [
              "**Relação temporal** entre os pacotes",
              "**Timestamp** (marca temporal)",
              "**Buffer de reprodução**",
              "**Numeração de sequência** dos pacotes",
              "**Multicasting**",
              "**Tradução ou transcodificação**",
              "**Mixagem**",
              "**Suporte** dos protocolos da camada de transporte"
            ]
          },
          // 18 - relação temporal
          {
            tipo: "topico",
            titulo: "Relação Temporal e Jitter",
            lista: [
              "**Relação temporal** → preservar os intervalos de tempo entre os dados",
              "Com o mesmo atraso em todos os pacotes, os intervalos originais se mantêm",
              "**Jitter** → variação do atraso de chegada dos pacotes",
              "Com jitter, o receptor pode ficar sem dados para continuar a reprodução"
            ]
          },
          // 19 - imagem relação
          {
            tipo: "imagem",
            id: "figura_7_relacao_temporal_pacotes",
            src: "figura_7_relacao_temporal_pacotes.png",
            pasta: "imagens_redes2/aula_07",
            num: 7,
            alt: "Relação de tempo: três pacotes transmitidos pelo servidor em 00.00.00, 00.00.10 e 00.00.20 chegam ao cliente em 00.00.01, 00.00.11 e 00.00.21 (e 00.00.31 ao final), todos com o mesmo atraso, preservando os intervalos originais (30 s)."
          },
          // 20 - imagem jitter
          {
            tipo: "imagem",
            id: "figura_8_jitter",
            src: "figura_8_jitter.png",
            pasta: "imagens_redes2/aula_07",
            num: 8,
            alt: "Jitter: os pacotes transmitidos em 00.00.00, 00.00.10 e 00.00.20 chegam ao cliente em 00.00.01, 00.00.15 e 00.00.27 (e 00.00.37 ao final), com atrasos diferentes, alterando os intervalos entre os pacotes."
          },
          // 21 - timestamp
          {
            tipo: "topico",
            titulo: "Timestamp",
            lista: [
              "Indica a referência temporal dos dados no fluxo",
              "Permite ao receptor saber quando reproduzir cada dado",
              "Ajuda a reconstruir o tempo do fluxo",
              "Sozinho não elimina o jitter, e em geral exige buffer de reprodução"
            ]
          },
          // 22 - imagem timestamp
          {
            tipo: "imagem",
            id: "figura_9_timestamp",
            src: "figura_9_timestamp.png",
            pasta: "imagens_redes2/aula_07",
            num: 9,
            alt: "Timestamp: pacotes com timestamps 0, 10 e 20 transmitidos pelo servidor chegam ao cliente em 00.00.01, 00.00.15 e 00.00.27 (e 00.00.37 ao final); a escala 'Tempo de reprodução' à esquerda marca 00.00.08, 00.00.18, 00.00.28 e 00.00.38."
          },
          // 23 - buffer
          {
            tipo: "topico",
            titulo: "Buffer de Reprodução",
            lista: [
              "Memória que guarda dados recebidos antes de reproduzi-los",
              "Compensa variações no tempo de chegada dos pacotes",
              "A reprodução espera acumular dados suficientes no buffer",
              "O conteúdo toca continuamente enquanto novos pacotes chegam",
              "Exemplo → começar a reproduzir 7 segundos após o início da recepção absorve atrasos curtos"
            ]
          },
          // 24 - imagem buffer
          {
            tipo: "imagem",
            id: "figura_10_buffer_reproducao",
            src: "figura_10_buffer_reproducao.png",
            pasta: "imagens_redes2/aula_07",
            num: 10,
            alt: "Buffer de reprodução: três momentos do buffer entre 'Chegada' e 'Reprodução'. No instante 00:00:08 o buffer contém 7 segundos de dados; no instante 00:00:18, 3; no instante 00:00:28, 1."
          },
          // 25 - sequência multicast
          {
            tipo: "topico",
            titulo: "Sequência, Multicasting e Tradução",
            lista: [
              "**Numeração de sequência** → posição do pacote no fluxo, mostra ordem e lacunas",
              "Timestamp dá a referência temporal, e o número de sequência ajuda em perdas e ordenação",
              "**Multicasting** → pacotes replicados onde os caminhos dos receptores se dividem",
              "Multicast depende de suporte e configuração na infraestrutura, e muitas plataformas usam unicast",
              "**Tradução (transcodificação)** → adapta o fluxo à rede ou ao receptor",
              "Pode alterar resolução, taxa de bits ou codec",
              "Exemplo → vídeo de 5 Mbps convertido para versão menor se o receptor suporta menos de 1 Mbps"
            ]
          },
          // 26 - protocolos transporte
          {
            tipo: "topico",
            titulo: "Protocolos de Transporte",
            lista: [
              "**TCP** → entrega ordenada com retransmissão, útil para confiabilidade mas aumenta o atraso",
              "**UDP** → menor sobrecarga e sem retransmissão, serve a quem prioriza entrega no tempo certo",
              "**RTP** (Real-time Transport Protocol) → acrescenta informações temporais, numeração de sequência e identificação do fluxo",
              "`RTP` costuma rodar sobre `UDP` em aplicações multimídia interativas"
            ]
          },
          // 27 - rtcp
          {
            tipo: "topico",
            titulo: "RTCP",
            lista: [
              "**RTCP** (Real-time Transport Control Protocol) → complementa o RTP",
              "Monitora a qualidade da transmissão e informa o desempenho",
              "Usado em videoconferências, VoIP e transmissões multimídia",
              "**Sender Report (SR)** → estatísticas de envio e recepção de pacotes RTP",
              "**Receiver Report (RR)** → qualidade da rede e desempenho da recepção",
              "**Source Description (SDES)** → nome e contato da fonte",
              "**BYE** → fonte deixa a sessão",
              "**APP** → mensagens específicas de uma aplicação"
            ]
          },
          // 28 - interativo e voip
          {
            tipo: "topico",
            titulo: "Áudio e Vídeo Interativos e VoIP",
            lista: [
              "**Interativo** → participantes enviam e recebem áudio e/ou vídeo ao mesmo tempo, com baixa latência",
              "**VoIP** (Voice over IP) → chamadas de voz sobre redes IP",
              "Telefonia convencional pode usar comutação de circuitos, e o VoIP envia a voz digitalizada em pacotes",
              "Usa protocolos específicos para estabelecer, controlar e encerrar chamadas",
              "**Vantagens** → redução de custos, flexibilidade e recursos avançados (correio de voz, conferência, gravação)",
              "Exemplos → WhatsApp, Microsoft Teams, Google Meet, Telegram, Messenger, Discord, Skype (em desuso)"
            ]
          },
          // 29 - voip qos
          {
            tipo: "topico",
            titulo: "VoIP: Desafios de QoS",
            lista: [
              "A qualidade depende das condições da rede IP",
              "**Latência** → tempo de chegada dos pacotes de voz, atraso alto atrapalha a conversa",
              "**Jitter** → variação do tempo de chegada, causa falhas e cortes",
              "**Perda de pacotes** → trechos de áudio ausentes",
              "**Congestionamento** → muitos dispositivos disputando a banda",
              "**QoS** → priorizar voz, gerenciar congestionamento, dimensionar banda e monitorar a rede",
              "QoS ajuda, mas não elimina problemas fora da rede administrada"
            ]
          },
          // 30 - voip segurança
          {
            tipo: "topico",
            titulo: "VoIP: Desafios de Segurança",
            lista: [
              "**Interceptação de chamadas** → captura do tráfego, expõe a conversa se não houver criptografia",
              "**Fraudes telefônicas** → uso indevido de contas e credenciais para chamadas não autorizadas",
              "**Roubo de credenciais** → senhas fracas permitem se passar por usuário legítimo",
              "**Spoofing** → falsificação de identidade para fraude e engenharia social",
              "**Mitigação** → `TLS`, autenticação forte, senhas seguras, atualização, controle de acesso e monitoramento"
            ]
          },
          // 31 - servidores voip
          {
            tipo: "topico",
            titulo: "Servidores VoIP Locais",
            lista: [
              "Executam telefonia IP dentro de empresa, escola ou laboratório",
              "Fazem chamadas entre ramais pela LAN, sem depender de operadora ou Internet",
              "Opções → `Asterisk` e `FreePBX`",
              "A comunicação interna continua em queda da Internet, se a rede local funcionar"
            ]
          }
        ]
      }
    ]
  },

  // aula: Gerenciamento de redes de computadores
  {
    aula: "Gerenciamento de redes de computadores",
    ideia_central: "Gerenciar redes é testar, monitorar, configurar e resolver problemas dos componentes para garantir operação eficiente, segura e confiável, em cinco áreas da ISO, usando o protocolo SNMP com SMI e MIB e ferramentas como Zabbix, Nagios e Cacti.",
    secoes: [
      {
        id: "areas_gerenciamento",
        titulo: "Conceito e Áreas de Gerenciamento",
        blocos: [
          // 1 - conceito
          {
            tipo: "topico",
            titulo: "Gerenciamento de Redes",
            lista: [
              "**Gerenciamento de redes** → testar, monitorar, configurar e resolver problemas dos componentes",
              "Atende requisitos da organização, com operação regular e eficiente e qualidade de serviço predefinida",
              "Usa hardware, software e pessoas (Forouzan e Mosharraf, 2013)",
              "**Objetivo** → rede eficiente, segura e confiável, que suporta o tráfego e as necessidades dos usuários",
              "A **ISO** define cinco áreas de gerenciamento"
            ]
          },
          // 2 - imagem áreas
          {
            tipo: "imagem",
            id: "figura_2_areas_gerenciamento_iso",
            src: "figura_2_areas_gerenciamento_iso.png",
            pasta: "imagens_redes2/aula_08",
            num: 2,
            alt: "Diagrama em árvore: 'Gerenciamento de redes' se divide em cinco áreas: Gerenciamento de configuração, Gerenciamento de falhas, Gerenciamento de desempenho, Gerenciamento de segurança e Gerenciamento de contabilização. Fonte: Forouzan e Mosharraf (2013, p. 694)"
          },
          // 3 - configuração
          {
            tipo: "topico",
            titulo: "Gerenciamento de Configuração",
            lista: [
              "Trata do estado de cada entidade e de sua relação com as demais",
              "**Configuração inicial**",
              "**Reconfiguração** → modificar estrutura, topologia, parâmetros ou configurações para novas necessidades, correção ou desempenho",
              "**Documentação** → registrar a configuração original e cada alteração",
              "**Hardware** → reconfigurado manualmente",
              "**Software** → pode ser automatizado",
              "**Conta de usuário** → adicionar e excluir usuários e definir permissões, individuais ou de grupo"
            ]
          },
          // 4 - documentação
          {
            tipo: "topico",
            titulo: "Documentação",
            lista: [
              "**Mapas de hardware** → rastreiam equipamentos e conexões, com mapa lógico das sub-redes e mapa da localização física",
              "**Especificações de hardware** → tipo, número de série, fornecedor, compra e garantia",
              "**Software** → tipo, versão, data de instalação e contrato de licença",
              "**Conta de usuário** → arquivos atualizados e protegidos em particular"
            ]
          },
          // 5 - falhas
          {
            tipo: "topico",
            titulo: "Gerenciamento de Falhas",
            lista: [
              "Lida com interrupções no sistema",
              "**Reativo** → detecta, isola, corrige e registra a falha depois que ocorre",
              "**Proativo** → prevê e previne falhas, agindo sobre sinais antecipados antes de ficar crítico"
            ]
          },
          // 6 - desempenho
          {
            tipo: "topico",
            titulo: "Gerenciamento de Desempenho",
            lista: [
              "Monitora e controla a rede para funcionar com a máxima eficiência",
              "**Capacidade** → quantidade máxima de dados transmitida de forma eficiente em um período",
              "**Tráfego** → transferência de pacotes, interno (dentro da rede) e externo (com entidades de fora)",
              "**Vazão** → taxa efetiva de transferência de dados",
              "**Tempo de resposta** → da requisição do serviço até sua concessão"
            ]
          },
          // 7 - segurança
          {
            tipo: "topico",
            titulo: "Gerenciamento de Segurança",
            lista: [
              "Controla o acesso à rede segundo uma política predefinida",
              "**Confidencialidade** → informação só para pessoas autorizadas",
              "**Integridade** → dados precisos e sem modificação não autorizada ou acidental",
              "**Disponibilidade** → acesso à informação quando necessário, por autorizados",
              "**Autenticidade** → informações e partes legítimas",
              "**Conformidade** → cumprir a política da empresa e os padrões do setor",
              "**Não repúdio** (irretratabilidade) → uma ação não pode ser negada depois"
            ]
          },
          // 8 - contabilização
          {
            tipo: "topico",
            titulo: "Gerenciamento de Contabilização",
            lista: [
              "Controla o acesso dos usuários aos recursos de rede por meio de tarifas",
              "Impede que usuários monopolizem os recursos limitados",
              "Impede o uso ineficiente do sistema",
              "Permite planejar a curto e longo prazo conforme a demanda"
            ]
          }
        ]
      },
      {
        id: "snmp",
        titulo: "Protocolo SNMP",
        blocos: [
          // 9 - snmp
          {
            tipo: "topico",
            titulo: "SNMP",
            lista: [
              "**SNMP** (Simple Network Management Protocol) → estrutura de gerenciamento na camada de aplicação do `TCP/IP`",
              "Oferece operações básicas de monitoramento e manutenção",
              "**SNMPv1** → padrão inicial, com limitações",
              "**SNMPv2** → melhorias e novas funções",
              "**SNMPv3** → foco em segurança, autenticação e privacidade",
              "Poucas estações gerentes controlam vários agentes"
            ]
          },
          // 10 - imagem gerentes agentes
          {
            tipo: "imagem",
            id: "figura_4_gerentes_e_agentes",
            src: "figura_4_gerentes_e_agentes.png",
            pasta: "imagens_redes2/aula_08",
            num: 4,
            alt: "Diagrama de rede com uma estação Gerente, roteadores e uma estação Agente conectados por dispositivos de rede; três pontos rotulados 'Agente' e uma 'Variável dos agentes' ligada a um roteador. Fonte: Forouzan e Mosharraf (2013, p. 698)"
          },
          // 11 - gerente agente
          {
            tipo: "topico",
            titulo: "Gerente e Agente",
            lista: [
              "**Gerente** → host que executa o programa-servidor SNMP",
              "**Agente** → estação gerenciada (roteador ou host) que executa o programa-cliente SNMP",
              "O gerenciamento vem da interação simples entre gerente e agente",
              "Gerente inspeciona o agente por solicitação de informações",
              "Gerente força o agente a executar tarefa reinicializando valores em sua base de dados",
              "Agente avisa o gerente de situação incomum por alertas"
            ]
          },
          // 12 - pdus
          {
            tipo: "topico",
            titulo: "PDUs do SNMPv3",
            lista: [
              "O SNMPv3 define oito PDUs (Protocol Data Units)",
              "`GetRequest` (A0)",
              "`GetNextRequest` (A1)",
              "`Response` (A2)",
              "`SetRequest` (A3)",
              "`GetBulkRequest` (A5)",
              "`InformRequest` (A6)",
              "`Trap` (A7, SNMPv2)",
              "`Report` (A8)"
            ]
          },
          // 13 - imagem pdus
          {
            tipo: "imagem",
            id: "figura_5_pdus_snmp",
            src: "figura_5_pdus_snmp.png",
            pasta: "imagens_redes2/aula_08",
            num: 5,
            alt: "Diagrama entre 'Gerente SNMP' e 'Agente SNMP' com setas: GetRequest, GetNextRequest, GetBulkRequest e SetRequest do gerente ao agente; Response e Trap do agente ao gerente; InformRequest e Report 'Para outro gerente'. Fonte: Forouzan e Mosharraf (2013, p. 710)"
          },
          // 14 - operações
          {
            tipo: "topico",
            titulo: "Operações SNMP",
            lista: [
              "**GetRequest** → pede o valor de variáveis específicas (ex.: uso de CPU)",
              "**GetNextRequest** → pede o próximo valor na MIB, permitindo percorrer os dados item a item",
              "**GetBulkRequest** → recupera grande quantidade de dados de uma vez",
              "**SetRequest** → altera o valor de variáveis (ex.: IP de uma interface)",
              "**Response** → responde a solicitação do gerente",
              "**Trap** → notifica o gerente de eventos de forma assíncrona (ex.: porta caída)",
              "**InformRequest** → notificação com confirmação entre gerentes",
              "**Report** → relata erros internos do SNMPv3"
            ]
          },
          // 15 - erros
          {
            tipo: "topico",
            titulo: "Erros SNMP",
            lista: [
              "**0** `noError` → nenhum erro",
              "**1** `tooBig` → resposta grande demais para uma só mensagem",
              "**2** `noSuchName` → variável não existe",
              "**3** `badValue` → valor a armazenar é inválido",
              "**4** `readOnly` → valor não pode ser modificado",
              "**5** `genErr` → outros erros"
            ]
          }
        ]
      },
      {
        id: "smi_mib_ferramentas",
        titulo: "SMI, MIB e Ferramentas",
        blocos: [
          // 16 - componentes
          {
            tipo: "topico",
            titulo: "Componentes de Gerenciamento",
            lista: [
              "**SNMP** → define o formato do pacote entre gerente e agente e interpreta o resultado",
              "**SMI** (Structure of Management Information) → regras para nomear objetos, definir tipos e codificar valores",
              "**MIB** (Management Information Base) → coleção de objetos nomeados, seus tipos e relações",
              "A MIB fica no agente e é consultada pelo gerente"
            ]
          },
          // 17 - exemplo getrequest
          {
            tipo: "topico",
            titulo: "Exemplo: GetRequest",
            lista: [
              "Objetivo → saber quantos datagramas UDP o agente recebeu",
              "A **MIB** encontra o objeto com esse número",
              "A **SMI** codifica o nome do objeto",
              "O **SNMP** cria a mensagem `GetRequest` e encapsula o pedido codificado"
            ]
          },
          // 18 - imagem exemplo
          {
            tipo: "imagem",
            id: "figura_7_exemplo_getrequest",
            src: "figura_7_exemplo_getrequest.png",
            pasta: "imagens_redes2/aula_08",
            num: 7,
            alt: "Diagrama de sequência entre Gerente, Internet e Agente: (1) Requisição 'Desejo saber o número de datagramas de usuário UDP recebidos?'; (2) SMI: 'Valores inteiros são definidos usando três atributos'; (3) MIB: 'O objetivo tem um valor inteiro e é denominado udpInDatagrama com id 1.3.6.1.2.1.7.1.0'; SNMP: 'Encapsula o pedido em uma mensagem SNMP do tipo GetRequest'; (4) Pacote SNMP GetRequest ao Agente; (5) Pacote SNMP Resposta; (6) Resposta 'Seis datagramas de usuário recebidos'. Fonte: Forouzan e Mosharraf (2013, p. 702)"
          },
          // 19 - smi
          {
            tipo: "topico",
            titulo: "SMI",
            lista: [
              "Define três atributos de um objeto → nome, tipo de dados e método de codificação",
              "Objeto gerenciado (interface, status, contador de tráfego) tem identificador único, o `OID` (Object Identifier)",
              "O OID é hierárquico, em árvore que começa em uma raiz sem nome",
              "**Inteiros com pontos** → usados pelo SNMP (ex.: `1.3.6.1.2.1`)",
              "**Nomes com pontos** → usados por pessoas (ex.: `iso.org.dod.internet.mgmt.mib-2`)",
              "Tipos de dados definidos pela `ASN.1` (Abstract Syntax Notation One), em simples e estruturados"
            ]
          },
          // 20 - imagem oid
          {
            tipo: "imagem",
            id: "figura_8_identificador_de_objeto",
            src: "figura_8_identificador_de_objeto.png",
            pasta: "imagens_redes2/aula_08",
            num: 8,
            alt: "Figura 9.6 – Identificador de objeto na SMI: árvore com 'raiz' e ramos itu-t (0), iso (1) e iso-itu-u (2); descendo de iso: org (3), dod (6), internet (1) = 1.3.6.1 (iso.org.dod.internet), mgmt (2) e mib-2 (1) = 1.3.6.1.2.1 (iso.org.dod.internet.mgmt.mib-2). Abaixo: iso.org.dod.internet.mgmt.mib-2 ↔ 1.3.6.1.2.1"
          },
          // 21 - tipos simples
          {
            tipo: "topico",
            titulo: "Tipos de Dados Simples",
            lista: [
              "`INTEGER` / `Integer32` → 4 bytes, de –2^31 a 2^31 –1",
              "`Unsigned32` → 4 bytes, de 0 a 2^32 –1",
              "`OCTET STRING` → variável, até 65.535 bytes",
              "`OBJECT IDENTIFIER` → variável, identificador de objeto",
              "`IPAddress` → 4 bytes, endereço IP",
              "`Counter32` → 4 bytes, volta a zero ao atingir o máximo",
              "`Counter64` → 8 bytes, de 0 a 2^64",
              "`Gauge32` → 4 bytes, permanece no máximo até ser reiniciado",
              "`TimeTicks` → 4 bytes, incrementa a cada 1/100 s",
              "`BITS` → sequência de bits",
              "`Opaque` → sequência de bits não interpretada"
            ]
          },
          // 22 - estruturados e ber
          {
            tipo: "topico",
            titulo: "Tipos Estruturados e Codificação BER",
            lista: [
              "**Sequência** → combinação de tipos simples, não necessariamente iguais",
              "**Sequência de** → combinação de tipos simples, todos do mesmo tipo",
              "**BER** (Basic Encoding Rules) → codifica os dados para transmissão",
              "Cada dado vira uma tripla **rótulo, comprimento e valor** (`TLV`)",
              "**Rótulo** → 1 byte, define o tipo do dado",
              "Rótulos → `INTEGER` 02, `OCTET STRING` 04, `NULL` 05, `OBJECT IDENTIFIER` 06, `SEQUÊNCIA` 30",
              "Rótulos → `IPAddress` 40, `Counter` 41, `Gauge` 42, `TimeTicks` 43, `Opaque` 44",
              "Exemplo → `INTEGER` 14 = `02 04 00 00 00 0E`"
            ]
          },
          // 23 - imagem ber
          {
            tipo: "imagem",
            id: "figura_9_formato_codificacao_ber",
            src: "figura_9_formato_codificacao_ber.png",
            pasta: "imagens_redes2/aula_08",
            num: 9,
            alt: "Formato da codificação BER: um bloco com três campos, Rótulo (um byte), Comprimento (um ou mais bytes) e Valor (tamanho variável); o campo Comprimento é detalhado: se o primeiro bit é 0, os demais bits indicam o comprimento do campo valor; se é 1, os demais bits indicam n, e os próximos n bytes definem o comprimento do campo valor."
          },
          // 24 - mib
          {
            tipo: "topico",
            titulo: "MIB-2",
            lista: [
              "Cada agente tem sua própria `MIB2`, com todos os objetos gerenciáveis",
              "Os grupos ficam abaixo de `mib-2` na árvore de OIDs",
              "`sys` → informações gerais do nó (nome, localização, tempo de vida)",
              "`if` → interfaces do nó (número, endereço físico e IP)",
              "`at` → tradução de endereços, tabela ARP",
              "`ip` → informações do IP (tabela de roteamento, endereço)",
              "`icmp` → pacotes enviados e recebidos e total de erros",
              "`tcp` → tabela de conexões, tempo-limite, portas, pacotes",
              "`udp` → portas e pacotes enviados e recebidos",
              "`egp` → operação do EGP",
              "`trans` → método de transmissão, reservado para uso futuro",
              "`snmp` → informações do próprio SNMP"
            ]
          },
          // 25 - imagem mib
          {
            tipo: "imagem",
            id: "figura_11_arvore_mib2",
            src: "figura_11_arvore_mib2.png",
            pasta: "imagens_redes2/aula_08",
            num: 11,
            alt: "Duas árvores: a primeira, a árvore de identificadores de objeto (raiz, itu-t 0, iso 1, iso-itu-u 2, org 3, dod 6, internet 1 = 1.3.6.1, mgmt 2, mib-2 1 = 1.3.6.1.2.1). A segunda, abaixo de mib-2 (1.3.6.1.2.1), os grupos: sys 1, if 2, at 3, ip 4, icmp 5, tcp 6, udp 7, egp 8, trans 10 e snmp 11. Fontes: Forouzan e Mosharraf (2013, p. 703 e p. 707)"
          },
          // 26 - siglas e ferramentas
          {
            tipo: "topico",
            titulo: "Siglas e Ferramentas",
            lista: [
              "**ARP** → tabela local que mapeia endereços IP a endereços MAC",
              "**EGP** → protocolo de roteamento entre sistemas autônomos na internet",
              "**ICMP** → protocolo para mensagens de controle e de erro",
              "**Ferramentas de monitoramento** → Zabbix, Nagios e Cacti"
            ]
          }
        ]
      }
    ]
  }
],

resumao:  [
{
  aula: "AULA RESUMÃO",
  ideia_central: "Segurança de redes (ameaças, criptografia, autenticação, firewalls, VPN e protocolos seguros), serviços multimídia (streaming, tempo real e VoIP) e gerenciamento de redes (áreas ISO, SNMP, SMI e MIB).",
  secoes: [
    {
      id: "visao_geral",
      titulo: "Visão Geral",
      blocos: [
        {
          tipo: "lista",
          itens: [
            "**Aula 6** → introdução à segurança de redes: vulnerabilidades, ataques, criptografia, hash, assinatura digital, autenticação, firewalls, VPN e protocolos seguros",
            "**Aula 7** → serviços multimídia: digitalização, compressão, streaming, tempo real (RTP, RTCP, RTSP) e VoIP",
            "**Aula 8** → gerenciamento de redes: cinco áreas da ISO, protocolo SNMP, SMI, MIB e ferramentas de monitoramento"
          ]
        }
      ]
    },
    {
      id: "conceitos_essenciais",
      titulo: "Conceitos Essenciais",
      blocos: [
        {
          tipo: "subtitulo",
          texto: "Segurança de redes"
        },
        {
          tipo: "tabela",
          colunas: ["Conceito", "Definição"],
          linhas: [
            ["Vulnerabilidade", "Fraqueza ou falha que pode ser explorada para comprometer a segurança (ex.: software desatualizado)"],
            ["Ameaça", "Algo ou alguém que pode explorar a fraqueza (ex.: um vírus conhecido)"],
            ["Ataque", "Ato de exploração de uma vulnerabilidade, em que a ameaça se materializa"],
            ["Hacker", "Pessoa com profundo conhecimento técnico em informática, redes e segurança"],
            ["Malware", "Programa criado para danificar, roubar dados ou causar instabilidade: vírus, worms, cavalos de Troia, spyware e ransomware"],
            ["Ransomware", "Malware que criptografa os dados e exige resgate financeiro"],
            ["Engenharia social", "Manipulação de pessoas para obter informações sensíveis ou ações específicas"],
            ["Phishing", "Engenharia social em que o atacante se passa por entidade confiável para obter senhas e dados bancários"],
            ["DDoS", "Sobrecarga de servidor, sistema ou rede com grande volume de tráfego, tornando-o indisponível"],
            ["Força bruta", "Tentativa de inúmeras combinações de senha, eficaz contra senhas fracas"],
            ["SQL Injection", "Inserção de código SQL malicioso em campo de entrada para manipular o banco de dados"],
            ["Man-in-the-Middle", "O atacante intercepta e possivelmente altera a comunicação entre duas partes sem que saibam"],
            ["Função hash", "Transforma uma entrada em resumo de tamanho fixo (hash digest)"],
            ["Assinatura digital", "Aplicação da criptografia assimétrica para garantir autenticidade, integridade e não repúdio"],
            ["MFA", "Autenticação multifator: combina dois ou mais fatores"],
            ["SSO", "Logon único: acesso a vários aplicativos com um só login"],
            ["Firewall", "Barreira entre rede confiável e não confiável que permite ou bloqueia pacotes por regras predefinidas"],
            ["VPN", "Conexão segura e criptografada entre dois pontos de rede pública, formando um túnel seguro"]
          ]
        },
        {
          tipo: "subtitulo",
          texto: "Multimídia"
        },
        {
          tipo: "tabela",
          colunas: ["Conceito", "Definição"],
          linhas: [
            ["Streaming", "Reproduz áudio ou vídeo enquanto os dados ainda são recebidos, sem baixar o arquivo completo"],
            ["Digitalização", "Conversão de sinal analógico em dados digitais por amostragem, quantização e codificação"],
            ["MPEG", "Família de padrões de compressão de áudio e vídeo digital"],
            ["Latência", "Tempo que os pacotes levam para chegar ao destino"],
            ["Jitter", "Variação do atraso de chegada dos pacotes"],
            ["Timestamp", "Marca temporal que indica a referência de tempo dos dados no fluxo"],
            ["Buffer de reprodução", "Memória que armazena dados antes da reprodução para compensar variações de chegada"],
            ["Numeração de sequência", "Identifica a posição do pacote no fluxo, ordena e revela perdas"],
            ["Multicast", "Um fluxo enviado a um grupo de receptores interessados"],
            ["Transcodificação", "Adaptação do fluxo (resolução, taxa de bits, codec) às condições do receptor ou da rede"],
            ["RTCP", "Protocolo complementar ao RTP que monitora a qualidade da transmissão em tempo real"],
            ["RTSP", "Protocolo de controle de reprodução de mídia em um Media Server, em canal separado (out-of-band)"],
            ["VoIP", "Voz sobre IP: chamadas de voz em pacotes de dados por redes IP"],
            ["QoS", "Qualidade de Serviço: priorização de voz, gestão de congestionamento, dimensionamento de banda e monitoramento"],
            ["Servidor VoIP local", "Sistema de telefonia IP interno (Asterisk, FreePBX) que mantém ramais na LAN mesmo sem Internet"]
          ]
        },
        {
          tipo: "subtitulo",
          texto: "Gerenciamento de redes"
        },
        {
          tipo: "tabela",
          colunas: ["Conceito", "Definição"],
          linhas: [
            ["Gerenciamento de redes", "Tarefa de testar, monitorar, configurar e resolver problemas dos componentes de rede, usando hardware, software e pessoas (Forouzan e Mosharraf, 2013)"],
            ["SNMP", "Estrutura de gerenciamento de dispositivos que usa a camada de aplicação do TCP/IP"],
            ["Gerente", "Host que executa o programa-servidor SNMP"],
            ["Agente", "Estação gerenciada (roteador ou host) que executa o programa-cliente SNMP"],
            ["SMI", "Define regras para nomear objetos, seus tipos de dados e a codificação"],
            ["MIB", "Coleção de objetos nomeados, seus tipos e relações, localizada no agente e consultada pelo gerente"],
            ["OID", "Identificador único de objeto, em estrutura de árvore"],
            ["ASN.1", "Notação usada pela SMI para definir os tipos de dados"],
            ["BER", "Regras Básicas de Codificação: cada dado vira uma tripla rótulo, comprimento e valor (TLV)"],
            ["Zabbix, Nagios, Cacti", "Ferramentas populares de monitoramento de redes"]
          ]
        }
      ]
    },
    {
      id: "comandos_sintaxe",
      titulo: "Comandos e Sintaxe",
      blocos: [
        {
          tipo: "exemplo",
          titulo: "RSA: geração de chaves",
          texto: "Escolher primos grandes p e q, calcular n e φ(n), escolher e coprimo de φ(n) com 1 < e < φ(n) e calcular d.",
          detalhe: "n = p × q\nφ(n) = (p-1)(q-1)\n(d × e) mod φ(n) = 1\nChave pública: (e, n)\nChave privada: (d, n)"
        },
        {
          tipo: "exemplo",
          titulo: "RSA: cifrar e decifrar",
          texto: "A mensagem M é representada como número.",
          detalhe: "C = M^e mod n\nM = C^d mod n"
        },
        {
          tipo: "exemplo",
          titulo: "BER: INTEGER de valor 14 (Exemplo 9.1)",
          texto: "Estrutura rótulo, comprimento e valor.",
          detalhe: "0x02 (rótulo INTEGER) | 0x04 (comprimento 4 bytes) | 0x00 0x00 0x00 0x0E (valor 14)"
        },
        {
          tipo: "exemplo",
          titulo: "OID de mib-2",
          texto: "A representação inteiro-ponto é usada pelo SNMP e a de nomes-ponto, pelas pessoas.",
          detalhe: "iso.org.dod.internet.mgmt.mib-2 = 1.3.6.1.2.1\nudpInDatagrama = 1.3.6.1.2.1.7.1.0"
        },
        {
          tipo: "tabela",
          titulo: "Comandos do RTSP",
          colunas: ["Comando", "Função"],
          linhas: [
            ["SETUP", "Estabelece a conexão com o media server"],
            ["PLAY", "Inicia ou retoma a reprodução"],
            ["PAUSE", "Pausa a reprodução"],
            ["TEARDOWN", "Encerra a sessão de streaming"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Mensagens do RTCP",
          colunas: ["Mensagem", "Código", "Função"],
          linhas: [
            ["Sender Report (SR)", "200", "Envia estatísticas de transmissão e recepção de pacotes RTP"],
            ["Receiver Report (RR)", "201", "Informa a qualidade da recepção e da rede"],
            ["Source Description (SDES)", "202", "Dá informações da fonte, como nome e contato"],
            ["BYE", "203", "Informa que a fonte deixa a sessão"],
            ["APP", "204", "Mensagens específicas de uma aplicação"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "PDUs do SNMPv3",
          colunas: ["PDU", "Rótulo (Hex)", "Função"],
          linhas: [
            ["GetRequest", "A0", "Solicita o valor de variáveis específicas (ex.: uso de CPU do roteador)"],
            ["GetNextRequest", "A1", "Solicita o próximo valor na MIB, percorrendo item por item"],
            ["Response", "A2", "Responde a uma solicitação do gerente"],
            ["SetRequest", "A3", "Modifica o valor de variáveis do dispositivo (ex.: IP de uma interface)"],
            ["GetBulkRequest", "A5", "Recupera grandes quantidades de dados de uma vez"],
            ["InformRequest", "A6", "Notificação com confirmação entre gerentes"],
            ["Trap (SNMPv2)", "A7", "Notifica o gerente de eventos de forma assíncrona (ex.: porta que cai)"],
            ["Report", "A8", "Relata erros internos do protocolo SNMPv3"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Erros do SNMP",
          colunas: ["Estado", "Nome", "Significado"],
          linhas: [
            ["0", "noError", "Nenhum erro"],
            ["1", "tooBig", "Resposta grande demais para uma só mensagem"],
            ["2", "noSuchName", "Variável não existe"],
            ["3", "badValue", "Valor a armazenar é inválido"],
            ["4", "readOnly", "O valor não pode ser modificado"],
            ["5", "genErr", "Outros erros"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Tipos de dados simples da SMI",
          colunas: ["Tipo", "Tamanho", "Descrição"],
          linhas: [
            ["INTEGER / Integer32", "4 bytes", "Inteiro entre -2^31 e 2^31 - 1"],
            ["Unsigned32", "4 bytes", "Inteiro sem sinal entre 0 e 2^32 - 1"],
            ["OCTET STRING", "Variável", "Sequência de até 65.535 bytes"],
            ["OBJECT IDENTIFIER", "Variável", "Identificador de objeto"],
            ["IPAddress", "4 bytes", "Endereço IP de quatro inteiros"],
            ["Counter32", "4 bytes", "Contador que volta a zero ao atingir o máximo"],
            ["Counter64", "8 bytes", "Contador de 64 bits, de zero a 2^64"],
            ["Gauge32", "4 bytes", "Como o Counter32, mas permanece no máximo até ser reiniciado"],
            ["TimeTicks", "4 bytes", "Contagem em intervalos de 1/100 de segundo"],
            ["BITS", "Variável", "Sequência de bits"],
            ["Opaque", "Variável", "Sequência de bits não interpretada"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Rótulos BER por tipo de dado",
          colunas: ["Tipo", "Rótulo (Hex)", "Tipo", "Rótulo (Hex)"],
          linhas: [
            ["INTEGER", "02", "IPAddress", "40"],
            ["OCTET STRING", "04", "Counter", "41"],
            ["OBJECT IDENTIFIER", "06", "Gauge", "42"],
            ["NULL", "05", "TimeTicks", "43"],
            ["SEQUÊNCIA, SEQUÊNCIA DE", "30", "Opaque", "44"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Grupos da mib-2 (1.3.6.1.2.1)",
          colunas: ["Grupo", "Nº", "Informação"],
          linhas: [
            ["sys", "1", "Nome, localização e tempo de vida do nó"],
            ["if", "2", "Interfaces do nó: número, endereço físico e IP"],
            ["at", "3", "Tradução de endereços (tabela ARP)"],
            ["ip", "4", "Tabela de roteamento e endereço IP"],
            ["icmp", "5", "Pacotes enviados e recebidos e erros do ICMP"],
            ["tcp", "6", "Tabela de conexões, tempo-limite, portas e pacotes do TCP"],
            ["udp", "7", "Portas e pacotes do UDP"],
            ["egp", "8", "Operação do EGP"],
            ["trans", "10", "Método específico de transmissão (reservado para uso futuro)"],
            ["snmp", "11", "Informações do próprio SNMP"]
          ]
        }
      ]
    },
    {
      id: "comparacoes",
      titulo: "Comparações",
      blocos: [
        {
          tipo: "tabela",
          titulo: "Vulnerabilidade x Ameaça x Ataque",
          colunas: ["Termo", "Significado", "Exemplo"],
          linhas: [
            ["Vulnerabilidade", "Fraqueza", "Software desatualizado"],
            ["Ameaça", "Quem ou o que pode explorar a fraqueza", "Vírus que se aproveita da falta de atualização"],
            ["Ataque", "Exploração efetiva da vulnerabilidade", "O vírus infecta o sistema pela falha"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Tipos de hackers",
          colunas: ["Tipo", "Atuação"],
          linhas: [
            ["White Hat", "Protege sistemas com permissão dos proprietários (hacker ético)"],
            ["Black Hat", "Atua de forma ilegal ou maliciosa para roubar dados ou causar prejuízo"],
            ["Grey Hat", "Entre o legal e o ilegal, explora sem permissão mas sem intenção maliciosa"],
            ["Hacktivista", "Motivado por causas políticas"],
            ["Script Kiddie", "Amador sem conhecimento profundo"],
            ["Hacker de Estado", "Envolvido em espionagem cibernética"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Criptografia simétrica x assimétrica",
          colunas: ["Aspecto", "Simétrica", "Assimétrica"],
          linhas: [
            ["Chaves", "Uma única chave secreta, conhecida por remetente e destinatário", "Par: chave pública (cifrar) e chave privada (decifrar)"],
            ["Sigilo", "A segurança depende de proteger a chave", "A pública é compartilhada e a privada fica em segredo"],
            ["Algoritmos", "AES, DES, 3DES, RC4", "RSA, ECC, DSA"],
            ["Troca de chave", "Física, por canal criptografado (ex.: VPN) ou cifrada com a chave pública do destinatário", "A chave pública pode ser compartilhada com qualquer pessoa"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Criptografia de fluxo x de bloco",
          colunas: ["Aspecto", "Fluxo (stream cipher)", "Bloco"],
          linhas: [
            ["Processamento", "Bit a bit ou byte a byte", "Blocos fixos de dados"],
            ["Mecanismo", "Keystream pseudoaleatório combinado por XOR", "Substituição e permutação por rodadas"],
            ["Uso", "Transmissões contínuas, como streaming e tempo real", "Cada bloco é processado como uma unidade"],
            ["Exemplos", "RC4 (hoje inseguro)", "DES, 3DES e AES"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "DES x 3DES x AES",
          colunas: ["Aspecto", "DES", "3DES (TDEA)", "AES"],
          linhas: [
            ["Bloco", "64 bits", "Aplica o DES três vezes sobre cada bloco", "128 bits"],
            ["Chave", "56 bits (64 com 8 de paridade)", "3 chaves: cifra, decifra, cifra", "128, 192 ou 256 bits"],
            ["Rodadas", "16", "Executa o processo três vezes", "10, 12 ou 14"],
            ["Situação", "Obsoleto, quebrável por força bruta", "Mais seguro que o DES, porém mais lento", "Substituto moderno, rápido e seguro"],
            ["Usos", "Importância histórica", "Reforço do DES", "Wi-Fi, VPNs e criptografia de discos"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Métodos de autenticação",
          colunas: ["Método", "Baseado em", "Vantagens", "Desvantagens"],
          linhas: [
            ["Senha", "Algo que o usuário sabe", "Fácil de implementar e usar", "Vulnerável a força bruta, phishing e vazamento"],
            ["Token", "Algo que o usuário possui (hardware ou software)", "Mais seguro que senha simples, difícil de replicar", "Pode ser perdido, danificado ou roubado"],
            ["Biometria", "Algo que o usuário é", "Difícil de falsificar, nada a memorizar", "Custo elevado, risco à privacidade e dado biométrico não pode ser alterado"],
            ["MFA", "Combinação de fatores (conhecimento, posse, inerência)", "Reduz drasticamente o acesso não autorizado", "Mais complexo, exige hardware ou software adicional"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Firewall de software x Firewall de hardware",
          colunas: ["Característica", "Software", "Hardware"],
          linhas: [
            ["Instalação", "Em cada computador ou servidor", "Em equipamento dedicado"],
            ["Proteção", "Dispositivo individual", "Toda a rede"],
            ["Custo", "Gratuito ou baixo", "Maior"],
            ["Manutenção", "Atualização em cada máquina", "Centralizada"],
            ["Desempenho", "Pode afetar o sistema", "Alto, com hardware otimizado"],
            ["Exemplos", "Windows Defender Firewall, iptables/firewalld/UFW, Application Firewall (PF), pfSense", "Cisco ASA, Fortinet FortiGate, Sophos XG, Palo Alto Networks, pfSense, WatchGuard Firebox"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "SSL/TLS x IPSec x SSH",
          colunas: ["Aspecto", "SSL/TLS", "IPSec", "SSH"],
          linhas: [
            ["Camada OSI", "Transporte (4)", "Rede (3)", "Aplicação (7)"],
            ["Uso", "Comunicações web seguras (HTTPS)", "VPNs corporativas, protege pacotes IP entre hosts, roteadores ou gateways", "Acesso remoto seguro, substitui o Telnet"],
            ["Recursos", "Certificados digitais X.509, confidencialidade, autenticidade e integridade", "Autenticação, criptografia e verificação de integridade", "Chaves assimétricas, SCP, SFTP e execução remota de comandos"],
            ["Modos", "Não se aplica", "Transporte (entre hosts) e túnel (VPNs site-to-site)", "Não se aplica"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Compressão sem perdas x com perdas; espacial x temporal",
          colunas: ["Tipo", "Característica"],
          linhas: [
            ["Sem perdas (lossless)", "Recupera exatamente os dados originais"],
            ["Com perdas (lossy)", "Elimina informações menos relevantes para reduzir mais o tamanho"],
            ["Espacial", "Reduz dados dentro de cada quadro, pela semelhança entre pixels"],
            ["Temporal", "Reduz dados entre quadros consecutivos, pela semelhança entre eles"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Formatos e codecs MPEG",
          colunas: ["Formato", "Descrição"],
          linhas: [
            ["MP4 (MPEG-4 Part 14)", "Formato de vídeo mais popular da internet"],
            ["MP3 (MPEG-1 Audio Layer III)", "Formato de áudio universal"],
            ["AVC / H.264 (MPEG-4 Part 10)", "Codec de vídeo mais usado, em TV digital, videochamadas e streaming"],
            ["HEVC / H.265 (MPEG-H Part 2)", "Sucessor do H.264 para 4K e 8K, com arquivos pela metade sem perda de qualidade"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Categorias de serviços multimídia",
          colunas: ["Categoria", "Característica", "Exemplos"],
          linhas: [
            ["Streaming de conteúdo armazenado", "Gravado em servidor, sob demanda, com unicast e buffer", "Netflix, Spotify, vídeos do YouTube"],
            ["Streaming em tempo real", "Transmitido enquanto é produzido, com unicast ou multicast", "Transmissões esportivas e lives"],
            ["Áudio e vídeo interativos", "Comunicação nos dois sentidos com baixa latência", "Videoconferência, chamadas de vídeo, aulas síncronas, VoIP"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Quatro métodos de download de conteúdo armazenado",
          colunas: ["Método", "Funcionamento", "Observação"],
          linhas: [
            ["1º Servidor Web", "Arquivo baixado por HTTP/HTTPS com GET, e reprodução só após o download completo", "Desvantagem: espera o fim do download, sem streaming contínuo"],
            ["2º Servidor Web com metafile", "O player acessa o servidor Web, que guarda o arquivo e um metafile com informações dele", "Metafile repassado ao player, que faz GET do arquivo"],
            ["3º Media Server", "Streaming com protocolos de mídia, podendo usar UDP, sem retransmissões", "Menor atraso, mas pode perder dados"],
            ["4º Media Server e RTSP", "RTSP controla a sessão com SETUP, PLAY e TEARDOWN, e o áudio e vídeo vêm por protocolo sobre UDP", "RTSP não garante velocidade nem elimina perdas"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Unicast x Multicast",
          colunas: ["Tipo", "Característica"],
          linhas: [
            ["Unicast", "Um emissor para um receptor específico"],
            ["Multicast", "Um fluxo para um grupo de receptores, com pacotes replicados onde os caminhos se dividem"],
            ["Limitação do multicast", "Depende de suporte e configuração na infraestrutura, e muitas plataformas usam múltiplos unicast"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "TCP x UDP x RTP x RTCP",
          colunas: ["Protocolo", "Função em multimídia"],
          linhas: [
            ["TCP", "Entrega ordenada com retransmissão, o que pode aumentar o atraso"],
            ["UDP", "Menor sobrecarga, sem retransmissão, para entrega no momento certo mesmo com perdas"],
            ["RTP", "Adiciona informação temporal, numeração de sequência e identificação do fluxo, normalmente sobre UDP"],
            ["RTCP", "Complementa o RTP, monitorando a qualidade e o desempenho da transmissão"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Desafios do VoIP",
          colunas: ["Desafio", "Descrição"],
          linhas: [
            ["Latência (QoS)", "Tempo de chegada dos pacotes, e atraso elevado dificulta a conversa"],
            ["Jitter (QoS)", "Variação do tempo de chegada, causa falhas, cortes e distorções"],
            ["Perda de pacotes (QoS)", "Trechos de áudio ausentes"],
            ["Congestionamento (QoS)", "Muitos dispositivos dividem a banda"],
            ["Interceptação de chamadas", "Captura do tráfego de voz sem criptografia"],
            ["Fraudes telefônicas", "Uso indevido de contas e credenciais para chamadas não autorizadas"],
            ["Roubo de credenciais", "Senhas fracas permitem se passar por usuário legítimo"],
            ["Spoofing", "Falsificação de identidade para fraude e engenharia social"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Cinco áreas de gerenciamento da ISO",
          colunas: ["Área", "Foco"],
          linhas: [
            ["Configuração", "Estado de cada entidade e relacionamento com outras: configuração inicial, reconfiguração e documentação"],
            ["Falhas", "Interrupções no sistema: reativo (detecta, isola, corrige e registra) e proativo (prevê e previne)"],
            ["Desempenho", "Monitorar e controlar a eficiência: capacidade, tráfego, vazão e tempo de resposta"],
            ["Segurança", "Controlar o acesso à rede conforme política predefinida"],
            ["Contabilização", "Controlar o acesso dos usuários aos recursos por tarifas, evitando monopólio e uso ineficiente e apoiando o planejamento"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Documentação e configuração",
          colunas: ["Item", "Conteúdo"],
          linhas: [
            ["Configuração de hardware", "Manual, envolve todas as alterações no hardware"],
            ["Configuração de software", "Pode ser automatizada, envolve alterações no software"],
            ["Configuração de conta de usuário", "Adicionar e excluir usuários e configurar permissões, individuais ou em grupo"],
            ["Documentação de hardware", "Mapas (relações lógicas e localização física das sub-redes) e especificações (tipo, número de série, fornecedor, compra e garantia)"],
            ["Documentação de software", "Tipo, versão, instante de instalação e contrato de licença"],
            ["Documentação de conta de usuário", "Arquivos atualizados e protegidos em particular"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Aspectos de desempenho",
          colunas: ["Aspecto", "Definição"],
          linhas: [
            ["Capacidade", "Quantidade máxima de dados que a rede transmite com eficiência em certo período"],
            ["Tráfego", "Transferência de pacotes: interno (dentro da rede) e externo (com entidades de fora)"],
            ["Vazão", "Taxa efetiva de transferência de dados"],
            ["Tempo de resposta", "Do pedido do usuário até a concessão do serviço"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Pilares da segurança da informação",
          colunas: ["Pilar", "Garantia"],
          linhas: [
            ["Confidencialidade", "Informação acessível só a pessoas autorizadas"],
            ["Integridade", "Dados precisos e confiáveis, sem modificação não autorizada ou acidental"],
            ["Disponibilidade", "Acesso à informação quando necessário, por pessoas autorizadas"],
            ["Autenticidade", "Informações e partes envolvidas são legítimas"],
            ["Conformidade", "Cumprimento da política de segurança e dos padrões da indústria"],
            ["Não repúdio (irretratabilidade)", "Uma ação não pode ser negada depois"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "SNMP x SMI x MIB",
          colunas: ["Componente", "Papel"],
          linhas: [
            ["SNMP", "Define o formato dos pacotes entre gerente e agente e interpreta o resultado"],
            ["SMI", "Regras gerais para nomear objetos, definir tipos (faixa de valores e comprimento) e codificar"],
            ["MIB", "Coleção de objetos nomeados, tipos e relações, na entidade gerenciada"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Tipos de dados estruturados da SMI",
          colunas: ["Tipo", "Descrição"],
          linhas: [
            ["Sequência", "Combinação de tipos simples, não necessariamente do mesmo tipo"],
            ["Sequência de", "Combinação de tipos simples, todos do mesmo tipo"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Versões do SNMP",
          colunas: ["Versão", "Característica"],
          linhas: [
            ["SNMPv1", "Limitações e introdução ao padrão"],
            ["SNMPv2", "Melhorias e novas funcionalidades"],
            ["SNMPv3", "Foco em segurança, autenticação e privacidade"]
          ]
        }
      ]
    },
    {
      id: "processos_etapas",
      titulo: "Processos e Etapas",
      blocos: [
        {
          tipo: "topico",
          titulo: "Algoritmo de Feistel (DES)",
          lista: [
            "1. Divide o bloco de 64 bits em L0 e R0, de 32 bits cada",
            "2. Aplica a função F sobre R com uma chave k, e combina o resultado com L por XOR",
            "3. Troca as metades (swap)",
            "4. Repete 16 vezes com subchaves diferentes",
            "5. Junta L e R novamente, formando o texto cifrado"
          ]
        },
        {
          tipo: "topico",
          titulo: "Assinatura digital",
          lista: [
            "1. O remetente aplica uma função hash à mensagem (ex.: SHA-256)",
            "2. Criptografa o hash com sua chave privada, e o resultado é a assinatura digital",
            "3. Envia a mensagem original e a assinatura",
            "4. O destinatário aplica o mesmo hash à mensagem recebida",
            "5. Decifra a assinatura com a chave pública do remetente e obtém o hash enviado",
            "6. Hashes iguais → mensagem autêntica e íntegra",
            "7. Hashes diferentes → mensagem alterada ou assinatura falsa"
          ]
        },
        {
          tipo: "topico",
          titulo: "Funcionamento do firewall",
          lista: [
            "1. Analisa os cabeçalhos dos pacotes (IP, porta de origem e destino, protocolo)",
            "2. Verifica se o pacote atende às regras do administrador",
            "3. Decide se o pacote é permitido, bloqueado ou redirecionado"
          ]
        },
        {
          tipo: "topico",
          titulo: "Encapsulamento na VPN",
          lista: [
            "1. O dado original é preparado para envio",
            "2. O protocolo VPN o encapsula em novo pacote com cabeçalhos adicionais",
            "3. O pacote é criptografado e enviado pela internet",
            "4. No destino, é descriptografado e desencapsulado, restaurando os dados originais"
          ]
        },
        {
          tipo: "topico",
          titulo: "Digitalização",
          lista: [
            "1. **Amostragem** → coleta de valores do sinal em intervalos regulares",
            "2. **Quantização** → aproximação dos valores para níveis discretos",
            "3. **Codificação** → representação dos valores em sequências de bits"
          ]
        },
        {
          tipo: "topico",
          titulo: "4º método: Media Server e RTSP",
          lista: [
            "1. O cliente HTTP envia GET ao servidor Web",
            "2. O metafile vem na resposta",
            "3. O metafile é repassado ao media player",
            "4. O player envia SETUP para estabelecer conexão com o media server",
            "5. O media server responde",
            "6. O player envia PLAY para iniciar a reprodução",
            "7. O áudio e vídeo são baixados por outro protocolo que suporte UDP",
            "8. A conexão é encerrada com TEARDOWN",
            "9. O media server responde"
          ]
        },
        {
          tipo: "topico",
          titulo: "Buffer de reprodução",
          lista: [
            "1. O receptor começa a receber os pacotes",
            "2. Os dados são armazenados no buffer",
            "3. A reprodução espera haver dados suficientes",
            "4. O conteúdo é reproduzido continuamente enquanto chegam novos pacotes"
          ]
        },
        {
          tipo: "topico",
          titulo: "Exemplo de GetRequest (UDP datagramas recebidos)",
          lista: [
            "1. A **MIB** encontra o objeto com o número de datagramas UDP recebidos (udpInDatagrama, 1.3.6.1.2.1.7.1.0)",
            "2. A **SMI** codifica o nome do objeto",
            "3. O **SNMP** cria a mensagem GetRequest e encapsula o pedido",
            "4. O agente responde com o valor (ex.: seis datagramas)"
          ]
        },
        {
          tipo: "topico",
          titulo: "Como o gerenciamento ocorre no SNMP",
          lista: [
            "O gerente inspeciona o agente por solicitação de informações",
            "O gerente força o agente a executar tarefa reinicializando valores em sua base de dados",
            "O agente contribui com alertas que avisam o gerente de situação incomum"
          ]
        },
        {
          tipo: "topico",
          titulo: "Codificação BER",
          lista: [
            "Cada dado é uma tripla: **rótulo** (1 byte, define o tipo), **comprimento** (1 ou mais bytes) e **valor** (tamanho variável)",
            "Comprimento: se o primeiro bit é 0, os demais bits dão o comprimento do valor",
            "Comprimento: se o primeiro bit é 1, os demais bits indicam n, e os n bytes seguintes dão o comprimento do valor"
          ]
        }
      ]
    },
    {
      id: "imagens_importantes",
      titulo: "Imagens Importantes",
      blocos: [
        {
          tipo: "imagem",
          id: "figura_5_pdus_snmp",
          src: "figura_5_pdus_snmp.png",
          pasta: "imagens_redes2/aula_08",
          num: 5,
          alt: "Diagrama entre 'Gerente SNMP' e 'Agente SNMP' com setas: GetRequest, GetNextRequest, GetBulkRequest e SetRequest do gerente ao agente; Response e Trap do agente ao gerente; InformRequest e Report 'Para outro gerente'. Fonte: Forouzan e Mosharraf (2013, p. 710)"
        },
        {
          tipo: "destaque",
          texto: "Direção das PDUs: GetRequest, GetNextRequest, GetBulkRequest e SetRequest vão do gerente ao agente; Response e Trap vão do agente ao gerente; InformRequest e Report são trocados com outro gerente."
        },
        {
          tipo: "imagem",
          id: "figura_8_identificador_de_objeto",
          src: "figura_8_identificador_de_objeto.png",
          pasta: "imagens_redes2/aula_08",
          num: 8,
          alt: "Figura 9.6 – Identificador de objeto na SMI: árvore com 'raiz' e ramos itu-t (0), iso (1) e iso-itu-u (2); descendo de iso: org (3), dod (6), internet (1) = 1.3.6.1 (iso.org.dod.internet), mgmt (2) e mib-2 (1) = 1.3.6.1.2.1 (iso.org.dod.internet.mgmt.mib-2). Abaixo: iso.org.dod.internet.mgmt.mib-2 ↔ 1.3.6.1.2.1"
        },
        {
          tipo: "destaque",
          texto: "A árvore de OID parte de uma raiz sem nome: iso (1) → org (3) → dod (6) → internet (1) → mgmt (2) → mib-2 (1), ou 1.3.6.1.2.1."
        },
        {
          tipo: "imagem",
          id: "figura_11_arvore_mib2",
          src: "figura_11_arvore_mib2.png",
          pasta: "imagens_redes2/aula_08",
          num: 11,
          alt: "Duas árvores: a primeira, a árvore de identificadores de objeto (raiz, itu-t 0, iso 1, iso-itu-u 2, org 3, dod 6, internet 1 = 1.3.6.1, mgmt 2, mib-2 1 = 1.3.6.1.2.1). A segunda, abaixo de mib-2 (1.3.6.1.2.1), os grupos: sys 1, if 2, at 3, ip 4, icmp 5, tcp 6, udp 7, egp 8, trans 10 e snmp 11. Fontes: Forouzan e Mosharraf (2013, p. 703 e p. 707)"
        },
        {
          tipo: "destaque",
          texto: "Abaixo de mib-2 ficam os grupos sys, if, at, ip, icmp, tcp, udp, egp, trans e snmp, e o grupo 9 é obsoleto."
        }
      ]
    },
    {
      id: "decore_para_prova",
      titulo: "Decore para a Prova",
      blocos: [
        {
          tipo: "tabela",
          titulo: "Números e siglas mais cobrados",
          colunas: ["Ponto", "Valor"],
          linhas: [
            ["DES", "Bloco de 64 bits, chave de 56 bits e 16 rodadas, baseado na Rede de Feistel"],
            ["AES", "Bloco de 128 bits, chaves de 128, 192 ou 256 e 10, 12 ou 14 rodadas"],
            ["3DES", "Três chaves: cifra, decifra e cifra"],
            ["RSA", "Baseado na dificuldade de fatorar números primos grandes"],
            ["Hash", "SHA-2 e SHA-3, resumo fixo, irreversível e com colisão quase impossível"],
            ["Tokens", "Hardware token e software token (Google Authenticator, Authy)"],
            ["WannaCry", "Ransomware de maio de 2017, usou EternalBlue (falha do SMBv1 do Windows), mais de 200 mil computadores em mais de 150 países, resgate em Bitcoin"],
            ["Leis", "Lei 12.737/2012 (invasão de dispositivo), LGPD 13.709/2018, Lei 14.155/2021 (crimes por meios eletrônicos), Lei 14.811/2024 (bullying e cyberbullying)"],
            ["RTCP", "Códigos 200 a 204"],
            ["SNMP", "Oito PDUs no SNMPv3"],
            ["TimeTicks", "Intervalos de 1/100 de segundo"],
            ["BER", "Rótulo INTEGER 02, OCTET STRING 04, OBJECT IDENTIFIER 06, SEQUÊNCIA 30"],
            ["mib-2", "OID 1.3.6.1.2.1"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Barreiras e medidas de segurança",
          colunas: ["Medida", "Exemplos"],
          linhas: [
            ["Segurança física", "Controle de acesso, hardware, biometria, câmeras e alarmes"],
            ["Segurança lógica", "Criptografia, firewalls, antivírus, IDS/IPS e autenticação multifator"],
            ["Controles de acesso", "Políticas, permissões, privilégios e gerenciamento de senhas"],
            ["Backups e recuperação de desastres", "Backups regulares e planos de recuperação"],
            ["Monitoramento e auditoria", "Ferramentas de monitoramento, logs e auditorias periódicas"],
            ["Políticas e treinamento", "Política de segurança e conscientização dos colaboradores"]
          ]
        },
        {
          tipo: "tabela",
          titulo: "Aplicações práticas da criptografia",
          colunas: ["Aplicação", "Tecnologia"],
          linhas: [
            ["Redes Wi-Fi", "WPA2 e WPA3"],
            ["Conexões web", "SSL/TLS"],
            ["Proteção de arquivos e discos", "BitLocker e VeraCrypt"]
          ]
        },
        {
          tipo: "destaque",
          texto: "Vulnerabilidade é a fraqueza, ameaça é quem pode explorá-la e ataque é a exploração em si."
        },
        {
          tipo: "destaque",
          texto: "Principais vulnerabilidades: falta de criptografia, configurações padrão, senhas fracas, ausência de firewalls e controle de acesso, e software desatualizado."
        },
        {
          tipo: "destaque",
          texto: "Na simétrica a mesma chave cifra e decifra, e na assimétrica a pública cifra e a privada decifra. Em sistemas modernos a chave simétrica é trocada por criptografia assimétrica."
        },
        {
          tipo: "destaque",
          texto: "Assinatura digital garante autenticidade, integridade e não repúdio, e usa a chave privada para cifrar o hash e a pública para conferir."
        },
        {
          tipo: "destaque",
          texto: "VPN garante confidencialidade, integridade e autenticidade por meio de túnel com encapsulamento e criptografia."
        },
        {
          tipo: "destaque",
          texto: "O RTSP controla a sessão (SETUP, PLAY, PAUSE, TEARDOWN) em canal separado, e não transporta o áudio e vídeo nem elimina perdas."
        },
        {
          tipo: "destaque",
          texto: "O timestamp reconstrói o tempo do fluxo, mas não elimina o jitter sozinho: é preciso buffer de reprodução. O número de sequência ordena e detecta perdas."
        },
        {
          tipo: "destaque",
          texto: "Counter32 volta a zero ao atingir o máximo, e Gauge32 permanece no valor máximo até ser reiniciado."
        },
        {
          tipo: "destaque",
          texto: "Trap é assíncrono (agente para gerente) e InformRequest é notificação com confirmação entre gerentes."
        },
        {
          tipo: "destaque",
          texto: "A MIB fica no agente e é consultada pelo gerente. O gerente executa o programa-servidor SNMP e o agente, o programa-cliente."
        }
      ]
    }
  ]
},
],

professor: [
  {
  aula: "Redes, Multimídia, Gerenciamento, Linux e Segurança [COMPLETO]",
  ideia_central: "Revisão integrada de segurança de redes e da informação, serviços multimídia e seus protocolos (RTP, RTCP, RTSP, UDP, VoIP e QoS), gerenciamento de redes (FCAPS e SNMP), Linux e Ubuntu Server, criptografia, hash, assinatura digital, autenticação, VPN e ataques.",
  secoes: [
    {
      id: "fundamentos_seguranca",
      titulo: "1. Fundamentos de segurança e ativos",
      blocos: [
        {
          tipo: "texto",
          texto: "Em uma infraestrutura de rede, servidores, computadores, roteadores, switches e sistemas são **ativos organizacionais**: recursos de valor para a instituição. A segurança de redes começa identificando o que precisa ser protegido contra acessos não autorizados, alterações indevidas e interrupções de serviço."
        },
        {
          tipo: "lista",
          titulo: "Para não confundir",
          itens: [
            "**Ativo**: o que tem valor e precisa de proteção.",
            "**Vulnerabilidade**: fraqueza que pode ser explorada (ex.: sistema operacional desatualizado com falha conhecida).",
            "**Ameaça**: agente ou evento com potencial de causar dano (ex.: um invasor, um malware). Não é a fraqueza em si.",
            "**Incidente**: evento de segurança que de fato ocorreu (ex.: uma invasão consumada). Nem toda falha de software é um incidente.",
            "**Controle de segurança (mecanismo de proteção)**: medida que reduz riscos (firewall, antivírus, atualizações, criptografia). Nenhum controle impede todos os ataques automaticamente."
          ]
        }
      ]
    },
    {
      id: "servicos_multimidia",
      titulo: "2. Serviços multimídia",
      blocos: [
        {
          tipo: "texto",
          texto: "Há três categorias principais:"
        },
        {
          tipo: "topico",
          titulo: "a) Streaming de conteúdo armazenado",
          texto: "O conteúdo já está gravado no servidor (filmes, aulas gravadas). O usuário começa a reproduzir antes de receber o arquivo completo, enquanto o restante continua chegando pela rede."
        },
        {
          tipo: "topico",
          titulo: "b) Streaming de conteúdo ao vivo",
          texto: "O conteúdo é produzido e transmitido durante o evento (palestra ao vivo). Há um pequeno atraso entre a produção e a recepção. Só quem transmite envia áudio e vídeo; quem assiste apenas recebe."
        },
        {
          tipo: "topico",
          titulo: "c) Comunicação multimídia interativa",
          texto: "Os participantes enviam e recebem áudio e vídeo ao mesmo tempo (videoconferência, VoIP)."
        },
        {
          tipo: "topico",
          titulo: "Download tradicional",
          texto: "A reprodução só começa depois da transferência integral do arquivo. É diferente de streaming."
        }
      ]
    },
    {
      id: "digitalizacao_compressao",
      titulo: "3. Digitalização e compressão de áudio e vídeo",
      blocos: [
        {
          tipo: "topico",
          titulo: "Digitalização de sinal analógico (ex.: som captado por microfone)",
          texto: "São três etapas, nesta ordem:",
          lista: [
            "1. **Amostragem**: medir o sinal em intervalos regulares de tempo.",
            "2. **Quantização**: arredondar cada amostra para um entre níveis discretos de valor.",
            "3. **Codificação**: representar cada nível quantizado em bits."
          ]
        },
        {
          tipo: "topico",
          titulo: "Compressão",
          lista: [
            "**Compressão temporal**: aproveita semelhanças entre quadros consecutivos. Em vez de enviar cada quadro inteiro, envia só o que mudou em relação ao anterior (ex.: MPEG, H.264).",
            "**Compressão espacial**: reduz redundância dentro de um único quadro, entre pixels vizinhos (ex.: JPEG). Não tem relação com diferenças entre dispositivos de captura.",
            "**Compressão sem perdas**: permite recuperar integralmente os dados originais.",
            "**Compressão com perdas**: descarta informações menos relevantes e não permite recuperar o original."
          ]
        },
        {
          tipo: "topico",
          titulo: "Padrões e formatos",
          lista: [
            "**MPEG**: família de padrões de compressão de áudio e vídeo.",
            "**MP3 (MPEG-1 Audio Layer III)**: formato de compressão de áudio com perdas.",
            "**H.264** (também chamado AVC ou MPEG-4 Parte 10): padrão de compressão de vídeo."
          ]
        }
      ]
    },
    {
      id: "protocolos_multimidia",
      titulo: "4. Protocolos multimídia: RTP, RTCP, RTSP e UDP",
      blocos: [
        {
          tipo: "texto",
          texto: "A ideia central é separar o controle da sessão do transporte dos dados."
        },
        {
          tipo: "topico",
          titulo: "RTSP (Real-Time Streaming Protocol)",
          texto: "Funciona como um \"controle remoto\" da sessão. Usa comandos como `SETUP`, `PLAY`, `PAUSE` e `TEARDOWN` para iniciar, pausar, retomar e encerrar a reprodução de vídeos armazenados. Não transporta os dados multimídia."
        },
        {
          tipo: "topico",
          titulo: "RTP (Real-Time Transport Protocol)",
          texto: "Transporta os dados de áudio e vídeo em tempo real. Seu cabeçalho fornece:",
          lista: [
            "número de sequência (detectar perdas e reordenar pacotes);",
            "timestamp (sincronização e reprodução no ritmo certo);",
            "tipo de payload."
          ]
        },
        {
          tipo: "texto",
          texto: "Com isso o receptor reconstrói o fluxo mesmo com jitter ou pacotes fora de ordem. O RTP puro não criptografa nem autentica usuários (isso exige o SRTP) e não controla sessões (isso é do RTSP)."
        },
        {
          tipo: "topico",
          titulo: "RTCP (RTP Control Protocol)",
          texto: "Acompanha o RTP e envia relatórios periódicos de transmissão e recepção (Sender Reports e Receiver Reports) com estatísticas de perda de pacotes, jitter e atraso. Serve para monitorar a qualidade, ajustar parâmetros e sincronizar áudio e vídeo. Trafega sobre UDP e não retransmite pacotes nem armazena ou reproduz arquivos."
        },
        {
          tipo: "topico",
          titulo: "UDP (protocolo de transporte)",
          lista: [
            "Não estabelece conexão, não retransmite pacotes perdidos e não controla fluxo nem congestionamento.",
            "Tem menos sobrecarga e menos latência.",
            "É adequado a aplicações sensíveis a atraso, como videoconferência e VoIP: um pacote atrasado já perdeu a utilidade, e é melhor perder um trecho do que travar a conversa esperando retransmissão.",
            "Não garante entrega nem ordem. Quem garante isso é o TCP.",
            "Não tem semântica de pausa ou retomada: isso é comando de aplicação (RTSP)."
          ]
        }
      ]
    },
    {
      id: "qos_voip",
      titulo: "5. QoS em VoIP",
      blocos: [
        {
          tipo: "texto",
          texto: "Problemas típicos: congestionamento, atraso e variação no tempo de chegada dos pacotes (jitter), causando falhas de áudio e interrupções."
        },
        {
          tipo: "topico",
          titulo: "Solução adequada",
          texto: "Tratar a causa com mecanismos de QoS.",
          lista: [
            "Priorizar o tráfego de voz (ex.: marcação DSCP e filas de prioridade).",
            "Monitorar a rede (perda, atraso, jitter, relatórios do RTCP).",
            "Dimensionar a largura de banda conforme o número de chamadas simultâneas."
          ]
        },
        {
          tipo: "topico",
          titulo: "O que não resolve",
          lista: [
            "Desativar monitoramento e não priorizar a voz: agrava o problema.",
            "Trocar UDP por TCP: o TCP não elimina atrasos; retransmissões e controle de congestionamento aumentam latência e jitter.",
            "Aumentar retransmissões: gera pacotes que chegam tarde demais e ainda aumenta o congestionamento."
          ]
        }
      ]
    },
    {
      id: "gerenciamento_redes",
      titulo: "6. Gerenciamento de redes (FCAPS)",
      blocos: [
        {
          tipo: "texto",
          texto: "**Objetivo geral**: manter a rede operando de forma eficiente, segura e confiável, atendendo aos requisitos da organização. Não significa centralizar tudo em um servidor, nem substituir protocolos de comunicação, nem cuidar só de segurança."
        },
        {
          tipo: "subtitulo",
          texto: "Áreas de gerenciamento"
        },
        {
          tipo: "topico",
          titulo: "Gerenciamento de configuração",
          texto: "Registra, controla e documenta equipamentos, conexões, versões de software e alterações feitas na infraestrutura. Mantém inventário e histórico de mudanças, o que ajuda em auditoria, reversão de alterações e resolução de problemas."
        },
        {
          tipo: "topico",
          titulo: "Gerenciamento de falhas",
          texto: "Detecta, isola, corrige e registra falhas, e notifica a equipe responsável.",
          lista: [
            "**Reativo**: age depois que o problema ocorre (ex.: servidor deixou de responder, o sistema registra, ajuda a achar a causa e notifica).",
            "**Proativo**: antecipa problemas acompanhando indicadores de funcionamento e identificando sinais antecipados, para intervir antes da interrupção."
          ]
        },
        {
          tipo: "topico",
          titulo: "Gerenciamento de desempenho",
          texto: "Monitora indicadores como capacidade, volume de tráfego, vazão (throughput) e tempo de resposta para avaliar a eficiência e identificar gargalos (ex.: lentidão em períodos de matrícula)."
        },
        {
          tipo: "topico",
          titulo: "Gerenciamento de contabilização",
          texto: "Controla e acompanha o uso dos recursos por usuário ou setor. Permite estabelecer limites, evitar que alguém monopolize recursos e fornece dados para planejar a expansão da infraestrutura (e para cobrança, quando aplicável)."
        },
        {
          tipo: "topico",
          titulo: "Gerenciamento de segurança",
          texto: "Controle de acesso, autenticação e proteção contra ameaças."
        }
      ]
    },
    {
      id: "snmp",
      titulo: "7. SNMP (Simple Network Management Protocol)",
      blocos: [
        {
          tipo: "texto",
          texto: "Protocolo padrão para monitorar e gerenciar dispositivos de rede de diferentes fabricantes. Permite consultar informações, modificar parâmetros e receber notificações de eventos."
        },
        {
          tipo: "topico",
          titulo: "Arquitetura",
          lista: [
            "**Gerente**: a estação central de gerenciamento. Executa as operações: envia consultas, altera parâmetros e recebe notificações.",
            "**Agente**: software no dispositivo monitorado (roteador, switch). Responde às consultas com os dados da MIB local.",
            "**MIB (Management Information Base)**: base onde as informações gerenciáveis ficam organizadas.",
            "Normalmente trafega sobre UDP, sem conexões TCP."
          ]
        },
        {
          tipo: "topico",
          titulo: "Operações",
          lista: [
            "**GetRequest**: o gerente lê o valor de uma variável específica do agente.",
            "**SetRequest**: o gerente modifica o valor de uma variável (altera um parâmetro de configuração).",
            "**GetNextRequest**: percorre a MIB variável a variável.",
            "**GetBulkRequest**: recupera grandes blocos de dados de uma vez.",
            "**Response**: resposta a uma requisição.",
            "**Trap**: notificação enviada pelo agente, por iniciativa própria, quando detecta um evento relevante (ex.: uma porta do switch caiu). É assíncrona e evita depender só de consultas periódicas (polling).",
            "**InformRequest**: notificação com confirmação.",
            "**Report**: usado internamente no SNMPv3 para sinalizar erros de processamento."
          ]
        },
        {
          tipo: "texto",
          texto: "Outros protocolos que não servem para isso: FTP (transferência de arquivos), HTTP (páginas web), RTP (áudio e vídeo em tempo real)."
        }
      ]
    },
    {
      id: "linux_ubuntu",
      titulo: "8. Linux e Ubuntu Server",
      blocos: [
        {
          tipo: "topico",
          titulo: "Máquinas virtuais",
          texto: "Criam ambientes isolados para instalar, configurar e testar servidores (inclusive com snapshots para desfazer erros), reduzindo o risco de alterar o ambiente principal ou de produção. A VM consome memória, processamento e disco do hospedeiro, não elimina a necessidade de configurar o sistema e não garante acesso à Internet automaticamente: isso depende da configuração de rede (NAT, bridge, rede interna)."
        },
        {
          tipo: "topico",
          titulo: "Diretórios principais",
          lista: [
            "`/etc`: arquivos de configuração do sistema e dos serviços (ex.: `/etc/passwd`, `/etc/hostname`, `/etc/ssh/sshd_config`).",
            "`/var`: dados variáveis, como logs (`/var/log`), filas e cache.",
            "`/tmp`: arquivos temporários, que podem ser apagados a qualquer momento.",
            "`/home`: diretórios pessoais dos usuários."
          ]
        },
        {
          tipo: "topico",
          titulo: "Comandos básicos",
          lista: [
            "`hostname`: mostra o nome da máquina.",
            "`ifconfig`: mostra interfaces de rede e endereços IP (no Ubuntu Server exige o pacote `net-tools`; o equivalente moderno é `ip addr`).",
            "`ping`: testa a conectividade com outro equipamento ou endereço.",
            "`mkdir`: cria diretório.",
            "`cd`: entra em um diretório (muda o diretório atual).",
            "`pwd`: mostra o diretório atual.",
            "`ls`: lista arquivos e subdiretórios.",
            "`cat`: exibe o conteúdo de um arquivo de texto.",
            "`cp`: copia arquivos.",
            "`mv`: move ou renomeia arquivos (renomear é mover para um novo nome).",
            "`rm`: remove arquivos. `rmdir`: remove diretórios vazios.",
            "`chmod`: altera permissões de leitura (r), escrita (w) e execução (x) para dono, grupo e outros. Ex.: `chmod +x script.sh` libera a execução de um script.",
            "`chdir`: não é um comando do bash (no bash dá \"command not found\"). Existe no CMD e no PowerShell do Windows, onde equivale ao `cd`, e como função em linguagens de programação. No Linux, para mudar de diretório use `cd`; `chdir` nunca altera permissões (isso é do `chmod`).",
            "`head`: mostra as primeiras linhas de um arquivo.",
            "`tail`: mostra as últimas linhas (por padrão, 10). Ideal para logs, pois os registros mais recentes ficam no fim. Com `tail -f` acompanha novas linhas em tempo real.",
            "`cut`: extrai colunas ou campos de cada linha.",
            "`sort`: ordena linhas.",
            "`grep`: busca padrões de texto.",
            "`find`: localiza arquivos.",
            "`nano`: editor de texto no terminal.",
            "`date`: mostra data e hora.",
            "`shutdown` e `reboot`: desligam e reiniciam o sistema."
          ]
        },
        {
          tipo: "topico",
          titulo: "Sessões de terminal: screen",
          texto: "Cria sessões independentes que continuam rodando mesmo se a conexão SSH cair. Desconectar: `Ctrl+A` seguido de `D`. Listar sessões: `screen -ls`. Retomar: `screen -r`. O `tmux` faz algo equivalente."
        },
        {
          tipo: "topico",
          titulo: "Gerenciador de pacotes APT",
          lista: [
            "`sudo apt-get update`: atualiza a lista de pacotes disponíveis nos repositórios configurados. Não instala nem atualiza os programas em si.",
            "`apt-get upgrade`: atualiza os pacotes instalados.",
            "`apt-get install`: instala pacotes.",
            "`apt-get remove`: desinstala um pacote.",
            "`apt-get autoremove`: remove dependências que não são mais necessárias.",
            "`apt-get clean`: apaga do cache os arquivos `.deb` baixados."
          ]
        }
      ]
    },
    {
      id: "triade_cia",
      titulo: "9. Segurança da informação: tríade CIA",
      blocos: [
        {
          tipo: "lista",
          itens: [
            "**Confidencialidade**: a informação só é acessada por quem está autorizado. É comprometida quando dados são vistos ou divulgados a terceiros.",
            "**Integridade**: a informação permanece precisa e confiável, sem modificação não autorizada. Exemplo: um invasor altera uma transferência de R$ 100 para R$ 1.000.",
            "**Disponibilidade**: a informação e os serviços estão acessíveis quando necessários. É comprometida quando o sistema deixa de atender."
          ]
        },
        {
          tipo: "texto",
          texto: "**Autenticidade** não faz parte da tríade CIA (é um princípio relacionado, ligado à comprovação de autoria e identidade)."
        }
      ]
    },
    {
      id: "criptografia_hash_assinatura",
      titulo: "10. Criptografia, hash e assinatura digital",
      blocos: [
        {
          tipo: "topico",
          titulo: "Criptografia simétrica",
          texto: "Usa uma única chave secreta, compartilhada entre os participantes. A mesma chave cifra e decifra (ex.: AES). O ponto crítico é proteger e distribuir a chave com segurança, pois quem a obtiver lê tudo."
        },
        {
          tipo: "topico",
          titulo: "Criptografia assimétrica",
          texto: "Cada participante tem um par de chaves matematicamente relacionadas: pública e privada (ex.: RSA, ECC).",
          lista: [
            "Para confidencialidade: quem envia cifra com a chave pública do destinatário; só o destinatário, com a chave privada correspondente, decifra. Mesmo que a mensagem seja interceptada e a chave pública seja conhecida, o conteúdo não é lido.",
            "A chave privada nunca deve ser compartilhada.",
            "A assinatura digital usa o par de chaves no sentido inverso: o remetente cifra o hash da mensagem com a chave privada, e qualquer pessoa verifica com a chave pública. Dá autenticidade e integridade, mas não confidencialidade, porque a chave pública é conhecida por todos (e porque a própria mensagem não é cifrada)."
          ]
        },
        {
          tipo: "topico",
          titulo: "Função hash (resumo criptográfico)",
          lista: [
            "É unidirecional (irreversível): não é possível recuperar o conteúdo original a partir do resumo.",
            "Não usa chave secreta compartilhada para \"descriptografar\" nada.",
            "**Efeito avalanche**: uma alteração mínima na entrada (um bit ou caractere) muda drasticamente o hash. Isso permite detectar qualquer modificação no arquivo e é a base da verificação de integridade."
          ]
        },
        {
          tipo: "topico",
          titulo: "Assinatura digital",
          texto: "Processo: calcula-se o hash do documento e usa-se a chave privada do responsável para gerar a assinatura. Os destinatários verificam a validade com a chave pública correspondente."
        },
        {
          tipo: "topico",
          titulo: "A assinatura digital garante",
          lista: [
            "**Autenticidade**: só quem tem a chave privada poderia assinar.",
            "**Integridade**: qualquer alteração muda o hash e a verificação falha.",
            "**Não repúdio**: o signatário não pode negar a autoria."
          ]
        },
        {
          tipo: "texto",
          texto: "Não garante confidencialidade (o documento não é cifrado), nem disponibilidade, e não tem relação com compressão."
        }
      ]
    },
    {
      id: "autenticacao_vpn_ataques",
      titulo: "11. Autenticação, VPN e ataques",
      blocos: [
        {
          tipo: "topico",
          titulo: "Autenticação multifator (MFA)",
          texto: "Combina fatores de categorias diferentes:",
          lista: [
            "algo que o usuário sabe (senha);",
            "algo que o usuário possui (smartphone com aplicativo gerador de código);",
            "algo que o usuário é (biometria)."
          ]
        },
        {
          tipo: "texto",
          texto: "Se a senha vazar, o invasor ainda precisa do segundo fator. O MFA complementa a senha (não a substitui), e não impede qualquer invasão: vulnerabilidades do sistema continuam podendo ser exploradas."
        },
        {
          tipo: "topico",
          titulo: "VPN (Virtual Private Network)",
          texto: "Cria um túnel seguro sobre uma rede pública como a Internet. Encapsula os pacotes, criptografa o conteúdo e autentica os pontos envolvidos. Ideal para acesso remoto de funcionários aos recursos internos (exemplos: IPsec, OpenVPN, WireGuard).",
          lista: [
            "**Firewall**: filtra tráfego por regras, mas não cria túnel nem criptografa a comunicação.",
            "**Telnet**: trafega dados, inclusive senhas, em texto claro. O protocolo seguro para sessões remotas é o SSH.",
            "**DNS**: resolve nomes em endereços IP e não foi projetado para criptografar a comunicação."
          ]
        },
        {
          tipo: "topico",
          titulo: "Tipos de ataque",
          lista: [
            "**Phishing**: técnica de engenharia social. Mensagens fraudulentas levam a vítima a uma página falsa, parecida com o portal institucional, para capturar credenciais ou outras informações confidenciais.",
            "**Ataque de repetição (replay)**: captura e retransmissão de mensagens legítimas.",
            "**Negação de serviço (DoS)**: sobrecarrega um servidor com requisições excessivas, atingindo a disponibilidade.",
            "**Força bruta**: realiza muitas tentativas de combinação de senhas."
          ]
        }
      ]
    },
    {
      id: "pontos_confundir",
      titulo: "12. Pontos que costumam confundir",
      blocos: [
        {
          tipo: "lista",
          itens: [
            "RTSP controla a sessão (play, pause); RTP transporta os dados; RTCP monitora a qualidade.",
            "Streaming ao vivo (conteúdo gerado na hora) é diferente de streaming armazenado (conteúdo já gravado) e de comunicação interativa (todos enviam e recebem).",
            "Compressão temporal usa semelhança entre quadros; compressão espacial usa redundância dentro do quadro.",
            "Vulnerabilidade é a fraqueza; ameaça é o agente ou evento; incidente é o evento consumado.",
            "Gerenciamento de falhas reativo age depois da falha; proativo age antes.",
            "Gerenciamento de configuração documenta mudanças; contabilização mede e limita o uso; desempenho mede eficiência e gargalos.",
            "No SNMP, o Trap parte do agente; Get e Set partem do gerente.",
            "`apt-get update` atualiza a lista de pacotes; `apt-get upgrade` atualiza os programas.",
            "`head` mostra o começo; `tail` mostra o fim.",
            "Hash é irreversível; criptografia (simétrica ou assimétrica) é reversível com a chave certa.",
            "Para confidencialidade, cifra-se com a chave pública do destinatário; para assinatura, usa-se a chave privada do signatário."
          ]
        }
      ]
    },
    {
      id: "anexo_seguranca",
      titulo: "Anexo A. Segurança de redes",
      blocos: [
        {
          tipo: "texto",
          texto: "Os acréscimos do anexo vêm do material das aulas e complementam as seções 1 a 12 acima, que permanecem sem alteração. Entre parênteses, a seção complementada."
        },
        {
          tipo: "topico",
          titulo: "A.1 Principais vulnerabilidades em uma rede (seção 1)",
          lista: [
            "**Falta de criptografia**: dados transmitidos em texto aberto.",
            "**Configurações padrão**: uso de configurações e senhas padrão de fábrica.",
            "**Senhas fracas**: ausência de senhas fortes e de política de autenticação.",
            "**Ausência de firewalls e de controle de acesso**: rede exposta.",
            "**Software desatualizado**: versões antigas com falhas conhecidas."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.2 Vulnerabilidade, ameaça e ataque (seção 1)",
          lista: [
            "**Ataque**: ato de exploração de uma vulnerabilidade, em que a ameaça se materializa.",
            "Exemplo completo: o software desatualizado é a vulnerabilidade; o vírus conhecido que se aproveita da falta de atualizações é a ameaça; o vírus infectar o sistema explorando a falha é o ataque."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.3 Tipos de hackers",
          lista: [
            "**White Hat (chapéu branco)**: usa suas habilidades para proteger sistemas e encontrar falhas com permissão dos proprietários (\"hacker ético\").",
            "**Black Hat (chapéu preto)**: atua de forma ilegal ou maliciosa, explorando vulnerabilidades para roubar dados, causar prejuízo ou obter acesso não autorizado.",
            "**Grey Hat (chapéu cinza)**: opera entre os limites legais e ilegais; muitas vezes explora sistemas sem permissão, mas sem intenção maliciosa (por exemplo, identifica falhas e as notifica aos proprietários).",
            "**Outros**: hacktivistas (motivados por causas políticas), script kiddies (amadores sem conhecimento profundo) e hackers de Estado (espionagem cibernética)."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.4 Outros ataques (seção 11)",
          lista: [
            "**Malware**: programa ou código criado para danificar, roubar dados ou causar instabilidade. Inclui vírus, worms, cavalos de Troia, spyware e ransomware. Costuma se espalhar por e-mails, sites infectados ou downloads.",
            "**Ransomware**: tipo de malware que criptografa os dados da vítima e exige resgate financeiro para liberar o acesso.",
            "**Engenharia social**: o atacante manipula pessoas para obter informações sensíveis ou levá-las a executar ações, explorando a confiança. Pode ocorrer por telefone, e-mail falso ou presencialmente. O phishing é uma técnica de engenharia social em que o atacante se passa por entidade confiável.",
            "**DDoS (Distributed Denial of Service)**: negação de serviço em que o atacante sobrecarrega servidor, sistema ou rede com grande volume de tráfego, tornando-o indisponível para usuários legítimos. É o termo usado nas aulas.",
            "**Força bruta**: tenta inúmeras combinações de senha até acertar. Pode ser automatizado e é particularmente eficaz contra senhas fracas.",
            "**SQL Injection**: o atacante insere código SQL malicioso em um campo de entrada para obter, alterar ou excluir dados do banco. É comum em sites sem validação adequada das entradas.",
            "**Man-in-the-Middle**: o atacante intercepta, e possivelmente altera, a comunicação entre duas partes sem que elas saibam, para roubar dados como logins e informações bancárias."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.5 Barreiras e medidas de segurança",
          lista: [
            "**Segurança física**: controle de acesso a locais, segurança de hardware, biometria, câmeras e alarmes.",
            "**Segurança lógica**: criptografia, firewalls, antivírus, IDS/IPS (detecção e prevenção de intrusões) e autenticação multifator.",
            "**Controles de acesso**: políticas de acesso, permissões e privilégios, gerenciamento de senhas.",
            "**Backups e recuperação de desastres**: backups regulares e planos de recuperação.",
            "**Monitoramento e auditoria**: monitoramento de rede, registros de log e auditorias periódicas.",
            "**Políticas e treinamento**: política de segurança, conscientização e treinamento dos colaboradores."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.6 Métodos de autenticação (seção 11)",
          lista: [
            "**Senha**: baseada em algo que o usuário sabe. É fácil de implementar, mas vulnerável a força bruta, phishing e vazamento. Boas práticas: senhas fortes (letras, números e símbolos), troca periódica e não reutilizar senhas.",
            "**Token**: baseado em algo que o usuário possui. Pode ser de hardware (dispositivo que gera códigos temporários) ou de software (aplicativo no celular, como Google Authenticator e Authy). É mais seguro que senha simples, mas pode ser perdido, danificado ou roubado.",
            "**Biometria**: baseada em algo que o usuário é (digital, rosto, íris, voz). É difícil de falsificar e dispensa memorização, mas tem custo elevado, risco à privacidade e os dados biométricos não podem ser trocados se comprometidos.",
            "**MFA**: combina dois ou mais fatores (conhecimento, posse, inerência). Reduz muito o risco de acesso não autorizado, mas é mais complexo e exige hardware ou software adicional.",
            "**SSO (logon único)**: permite acessar vários aplicativos com um único login."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.7 Firewalls (seção 11)",
          lista: [
            "Barreira entre uma rede confiável (interna) e uma não confiável (externa, como a Internet). Controla o tráfego de entrada e saída com base em regras predefinidas.",
            "Analisa os cabeçalhos dos pacotes (IP, porta de origem e destino, protocolo), verifica se atendem às regras e decide permitir, bloquear ou redirecionar.",
            "Funções: filtragem de pacotes, controle de acesso (quais serviços ou portas ficam disponíveis) e proteção contra ameaças (como varreduras de porta).",
            "**Firewall de software**: instalado em cada computador ou servidor, protege o dispositivo individual, custo baixo ou gratuito, exige atualização em cada máquina e pode afetar o desempenho (ex.: Windows Defender Firewall; iptables, firewalld e UFW no Linux).",
            "**Firewall de hardware**: equipamento dedicado, protege toda a rede, manutenção centralizada, maior custo e alto desempenho (ex.: Cisco ASA, Fortinet FortiGate, Sophos XG, Palo Alto, WatchGuard Firebox)."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.8 VPN (seção 11)",
          lista: [
            "Garante **confidencialidade** (dados criptografados), **integridade** (conteúdo não alterado no envio) e **autenticidade** (identidade das partes confirmada, evitando falsificação e impersonação).",
            "**Encapsulamento**: o dado original é preparado, o protocolo VPN o encapsula em um novo pacote com cabeçalhos adicionais, o pacote é criptografado e enviado pela Internet; no destino é descriptografado e desencapsulado."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.9 Protocolos seguros (seção 11)",
          lista: [
            "**SSL/TLS**: segurança em comunicações web (HTTPS). Funciona acima do TCP, entre a camada de aplicação e a de transporte (não pertence exatamente à camada 4 do modelo OSI; costuma ser descrito como \"entre as camadas 4 e 7\"). Cria um canal seguro entre navegador e servidor e usa certificados digitais (X.509) para autenticar o site. Garante confidencialidade, autenticidade e integridade. O TLS é o sucessor do SSL; o SSL está obsoleto e hoje se usa TLS (1.2 ou 1.3).",
            "**IPSec**: protege a comunicação na camada de rede (camada 3), diretamente nos pacotes IP. Muito usado em VPNs corporativas. Faz autenticação, criptografia e verificação de integridade. Modo transporte: protege só o conteúdo do pacote (entre hosts). Modo túnel: encapsula o pacote inteiro (VPNs site-to-site).",
            "**SSH**: acesso remoto criptografado a servidores e dispositivos. Atua na camada de aplicação (camada 7), usa chaves assimétricas e, após a autenticação, criptografa toda a comunicação. Permite acesso remoto a terminais, transferência segura de arquivos (SCP, SFTP) e execução remota de comandos. Substitui o Telnet, que trafega em texto simples."
          ]
        },
        {
          tipo: "topico",
          titulo: "A.10 Criptografia (seção 10)",
          lista: [
            "**Entrega da chave simétrica**: pode ser feita fisicamente (canal seguro) ou por canal criptografado (ex.: VPN). Em sistemas modernos, o emissor cifra a chave simétrica com a chave pública do destinatário, que a decifra com sua chave privada.",
            "**Simétrica de fluxo (stream cipher)**: cifra bit a bit ou byte a byte, gerando uma sequência pseudoaleatória (keystream) combinada com os dados, geralmente por XOR. É rápida e adequada a transmissões contínuas. Exemplo: RC4 (hoje considerado inseguro).",
            "**Simétrica de bloco**: divide os dados em blocos fixos, processados como unidade (DES, 3DES e AES).",
            "**DES**: blocos de 64 bits e chave de 56 bits (64 com 8 de paridade), 16 rodadas de substituição e permutação, baseado na rede de Feistel. Hoje é inseguro, pois a chave pequena permite quebra por força bruta. Permutação é reorganizar a ordem dos bits conforme uma tabela predefinida. Etapas da rede de Feistel: divide o bloco em L0 e R0 de 32 bits; aplica a função F sobre R com uma chave e combina o resultado com L por XOR; troca as metades; repete 16 vezes com subchaves diferentes; junta L e R, obtendo o texto cifrado.",
            "**3DES (TDEA)**: aplica o DES três vezes com três chaves (cifra com a primeira, decifra com a segunda, cifra com a terceira). É mais seguro que o DES, porém mais lento. Também está obsoleto: foi desaprovado pelo NIST e substituído pelo AES.",
            "**AES**: substituto moderno do DES. Blocos de 128 bits e chaves de 128, 192 ou 256 bits, com 10, 12 ou 14 rodadas. É rápido e seguro, usado em Wi-Fi, VPNs e criptografia de discos.",
            "**RSA**: baseado na dificuldade de fatorar o número `n`, produto de dois primos grandes (quem não conhece `p` e `q` não consegue obtê-los a partir de `n`). Geração de chaves: escolhem-se primos grandes `p` e `q`; `n = p × q`; `φ(n) = (p-1)(q-1)`; escolhe-se `e` com `1 < e < φ(n)`, coprimo de `φ(n)`; calcula-se `d` tal que `(d × e) mod φ(n) = 1`. Chave pública: `(e, n)`. Chave privada: `(d, n)`. Cifrar: `C = M^e mod n`. Decifrar: `M = C^d mod n`. Muito usado em HTTPS, e-mails e VPNs. Outros algoritmos assimétricos: ECC e DSA.",
            "**Hash**: o mesmo dado sempre gera o mesmo resumo; é rápido de calcular, irreversível e, pelo efeito avalanche, muda muito com pequenas alterações. Colisão é quando duas entradas diferentes geram o mesmo hash, o que deve ser extremamente difícil. Exemplos: SHA-2 e SHA-3.",
            "**Assinatura digital, passo a passo**: o remetente calcula o hash da mensagem (ex.: SHA-256); cifra o hash com sua chave privada, gerando a assinatura; envia a mensagem e a assinatura; o destinatário calcula o hash da mensagem recebida, decifra a assinatura com a chave pública do remetente e compara os dois hashes. Se coincidirem, a mensagem é autêntica e íntegra; se não, foi alterada ou a assinatura é falsa.",
            "**Aplicações práticas**: proteção de redes Wi-Fi (WPA2, WPA3), conexões web (SSL/TLS) e discos e arquivos (BitLocker, VeraCrypt)."
          ]
        }
      ]
    },
    {
      id: "anexo_multimidia",
      titulo: "Anexo B. Serviços multimídia",
      blocos: [
        {
          tipo: "topico",
          titulo: "B.1 Exemplos das categorias (seção 2)",
          lista: [
            "**Armazenado**: Netflix, Spotify e vídeos do YouTube já publicados.",
            "**Ao vivo**: transmissões esportivas ao vivo e lives.",
            "**Interativo**: videoconferências, chamadas de vídeo e aulas síncronas."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.2 Formatos e codecs (seção 3)",
          lista: [
            "**MP4 (MPEG-4 Part 14)**: formato de arquivo (contêiner) muito popular na Internet; guarda vídeo, áudio e legendas, geralmente com vídeo H.264 ou H.265. O contêiner não define, por si só, a compressão.",
            "**MP3 (MPEG-1 Audio Layer III)**: formato de áudio universal.",
            "**AVC / H.264 (MPEG-4 Part 10)**: codec de vídeo mais usado; TV digital, videochamadas e streaming.",
            "**HEVC / H.265 (MPEG-H Part 2)**: sucessor do H.264, usado em vídeos 4K e 8K, reduzindo o tamanho dos arquivos em cerca de metade para uma qualidade visual equivalente (continua sendo compressão com perdas; o ganho varia conforme o conteúdo)."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.3 Quatro métodos de download de conteúdo armazenado (seção 4)",
          lista: [
            "1. **Servidor Web**: o arquivo é baixado por HTTP/HTTPS (requisição GET) e só é reproduzido após o download completo. Não há streaming contínuo.",
            "2. **Servidor Web com metafile**: o servidor guarda o arquivo de mídia e um metafile com informações sobre ele. O navegador pede o metafile, repassa-o ao media player, e este baixa o arquivo diretamente do servidor Web.",
            "3. **Media server**: o metafile traz a URL do servidor de mídia, e o player baixa o arquivo dele, por qualquer protocolo que use UDP. O UDP não retransmite segmentos perdidos, o que reduz atrasos, embora possa haver perda de dados. O TCP também pode ser usado em streaming; o UDP é alternativa quando a baixa latência é prioridade.",
            "4. **Media server e RTSP**: o player envia `SETUP` para estabelecer a conexão, depois `PLAY` para iniciar a reprodução; o áudio e o vídeo são baixados por outro protocolo que suporte UDP; a conexão é encerrada com `TEARDOWN`. O RTSP usa um canal de controle separado do fluxo de dados (out-of-band). Por si só, não garante maior velocidade nem elimina perdas de pacotes."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.3.1 Comandos RTSP",
          lista: [
            "`SETUP` estabelece a sessão.",
            "`PLAY` inicia ou retoma a reprodução.",
            "`PAUSE` pausa.",
            "`TEARDOWN` encerra a sessão."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.4 Streaming armazenado × tempo real (seção 2)",
          lista: [
            "**Armazenado**: conteúdo já gravado, reprodução sob demanda, pode usar unicast e dados podem ficar em buffer antes e durante a reprodução.",
            "**Tempo real**: conteúdo transmitido enquanto é produzido, reprodução próxima da captura, pode usar unicast ou multicast, e atrasos e variações na entrega prejudicam a experiência.",
            "**Unicast**: comunicação de um emissor para um receptor específico. **Multicast**: um fluxo distribuído a um grupo de receptores interessados, com replicação dos pacotes onde os caminhos se dividem. Depende de suporte na infraestrutura; muitas plataformas comerciais usam várias transmissões unicast."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.5 Características da comunicação multimídia em tempo real (seção 4)",
          lista: [
            "**Relação temporal entre os pacotes**: preservar os intervalos de tempo entre os dados para reproduzir no ritmo certo. Se todos os pacotes sofrem o mesmo atraso, os intervalos originais são mantidos. Se os atrasos variam, ocorre jitter (variação do atraso de chegada) e o receptor pode ficar sem dados.",
            "**Timestamp**: indica a referência temporal dos dados no fluxo e ajuda a reconstruir o ritmo, mas não elimina sozinho o jitter.",
            "**Buffer de reprodução**: memória que armazena temporariamente os dados antes de reproduzi-los, compensando variações no tempo de chegada. A reprodução espera acumular dados suficientes e continua enquanto novos pacotes chegam.",
            "**Numeração de sequência**: identifica a posição de cada pacote, permitindo verificar a ordem e detectar lacunas. O timestamp informa a referência temporal; o número de sequência ajuda a identificar perdas e a ordenar.",
            "**Multicasting**: ver B.4.",
            "**Tradução ou transcodificação**: adaptação do fluxo às condições do receptor ou da rede, alterando resolução, taxa de bits, codec ou outros parâmetros. Exemplo: um vídeo a 5 Mbps pode ser convertido em versão de menor taxa para uma conexão que suporta menos de 1 Mbps.",
            "**Mixagem** e **suporte dos protocolos da camada de transporte** completam a lista de oito características apresentada na aula."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.6 Protocolos de transporte (seção 4)",
          lista: [
            "**TCP**: garante entrega ordenada, retransmitindo segmentos perdidos. É útil para confiabilidade, mas as retransmissões podem aumentar o atraso.",
            "**UDP**: menor sobrecarga e sem retransmissão automática; adequado a aplicações que priorizam entrega no momento certo, mesmo com perda de alguns pacotes.",
            "**RTP**: acrescenta informações temporais, numeração de sequência e identificação do fluxo; normalmente usado sobre UDP em aplicações multimídia interativas."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.7 Mensagens do RTCP (seção 4)",
          lista: [
            "**Sender Report (SR, tipo 200)**: estatísticas periódicas sobre a transmissão e a recepção de pacotes RTP.",
            "**Receiver Report (RR, tipo 201)**: qualidade da rede e desempenho da recepção.",
            "**Source Description (SDES, tipo 202)**: informações sobre a fonte, como nome e contato.",
            "**BYE (tipo 203)**: informa que uma fonte está deixando a sessão.",
            "**APP (tipo 204)**: mensagens específicas de uma aplicação."
          ]
        },
        {
          tipo: "topico",
          titulo: "B.8 VoIP (seção 5)",
          lista: [
            "**Definição**: Voz sobre IP permite chamadas de voz por redes IP (Internet ou redes locais), em vez de depender só da rede telefônica tradicional. A telefonia convencional pode usar comutação de circuitos; o VoIP transmite a voz digitalizada em pacotes.",
            "**Características**: digitalização e codificação da voz, transmissão em pacotes, possibilidade de integração com vídeo e outros serviços, e uso de protocolos específicos para estabelecer, controlar e encerrar chamadas.",
            "**Vantagens**: redução de custos (principalmente em longas distâncias), flexibilidade (chamar de qualquer lugar com Internet) e recursos avançados (correio de voz, conferência, gravação de chamadas).",
            "**Exemplos de aplicativos**: WhatsApp, Microsoft Teams, Google Meet, Telegram, Facebook Messenger, Discord (o Skype está em desuso).",
            "**Fatores de QoS**: latência (tempo que os pacotes levam para chegar), jitter (variação do tempo de chegada, causa falhas e distorções), perda de pacotes (trechos de áudio ausentes) e congestionamento (muitos dispositivos disputando os recursos). Técnicas de QoS reduzem os problemas, mas não eliminam os que ocorrem fora da rede administrada.",
            "**Ameaças de segurança**: interceptação de chamadas (se o tráfego não estiver criptografado), fraudes telefônicas (uso indevido de contas e credenciais), roubo de credenciais (senhas fracas ou comprometidas) e falsificação de identidade (spoofing).",
            "**Mitigação**: criptografia como TLS, autenticação forte, políticas de senhas seguras, atualização dos sistemas, controle de acesso, monitoramento de atividades suspeitas e configuração correta de equipamentos e servidores VoIP.",
            "**Servidores VoIP locais**: executam telefonia IP dentro de uma empresa, escola ou laboratório, permitindo chamadas entre ramais pela LAN. Exemplos: Asterisk e FreePBX. A comunicação interna pode continuar durante uma queda da Internet, desde que a rede local funcione."
          ]
        }
      ]
    },
    {
      id: "anexo_gerenciamento",
      titulo: "Anexo C. Gerenciamento de redes",
      blocos: [
        {
          tipo: "topico",
          titulo: "C.1 Definição e áreas (seção 6)",
          lista: [
            "Gerenciamento de redes é a tarefa de testar, monitorar, configurar e resolver problemas dos componentes de rede para atender a requisitos definidos pela organização, incluindo operação regular e eficiente e qualidade de serviço predefinida. Usa hardware, software e pessoas (Forouzan e Mosharraf, 2013).",
            "A ISO define cinco áreas: configuração, falhas, desempenho, segurança e contabilização."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.2 Gerenciamento de configuração (seção 6)",
          lista: [
            "Trata do estado de cada entidade e de seu relacionamento com as outras.",
            "Configuração inicial e reconfiguração (modificar estrutura, topologia, parâmetros ou configurações para atender a novas necessidades, corrigir problemas ou melhorar o desempenho).",
            "Reconfiguração de hardware (manual), de software (pode ser automatizada) e de conta de usuário (adicionar e excluir usuários e configurar permissões, individualmente ou por grupo).",
            "**Documentação de hardware**: mapas (cada equipamento e sua conexão; relações lógicas entre sub-redes e localização física) e especificações (tipo, número de série, fornecedor, data de compra e garantia).",
            "**Documentação de software**: tipo, versão, data de instalação e contrato de licença.",
            "**Documentação de conta de usuário**: arquivos atualizados e protegidos."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.3 Gerenciamento de desempenho (seção 6)",
          lista: [
            "**Capacidade**: quantidade máxima de dados que a rede transmite de forma eficiente em um período.",
            "**Tráfego**: transferência de pacotes. O interno é medido dentro da rede; o externo, na troca com entidades de fora.",
            "**Vazão**: taxa efetiva de transferência de dados.",
            "**Tempo de resposta**: tempo entre o usuário requisitar um serviço e o serviço ser concedido."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.4 Gerenciamento de segurança (seção 6)",
          lista: [
            "Controla o acesso à rede com base em uma política predefinida.",
            "Seis pilares: **confidencialidade** (informações só acessíveis a autorizados), **integridade** (dados precisos e confiáveis, sem modificação não autorizada ou acidental), **disponibilidade** (acesso quando necessário, por autorizados), **autenticidade** (informações e partes envolvidas são legítimas), **conformidade** (cumprimento da política de segurança da empresa e dos padrões do setor) e **não repúdio ou irretratabilidade** (uma ação não pode ser negada depois)."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.5 Gerenciamento de contabilização (seção 6)",
          lista: [
            "Controla o acesso dos usuários aos recursos da rede por meio de tarifas.",
            "Impede que usuários monopolizem os recursos limitados e que usem o sistema de forma ineficiente.",
            "Permite planejamento de curto e longo prazo com base na demanda de uso."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.6 SNMP (seção 7)",
          lista: [
            "Estrutura para gerenciar dispositivos de uma internet, na camada de aplicação da pilha TCP/IP.",
            "**Versões**: SNMPv1 (padrão inicial, com limitações), SNMPv2 (melhorias e novas funcionalidades) e SNMPv3 (segurança, autenticação e privacidade).",
            "Algumas poucas estações gerentes controlam um conjunto de agentes. O gerente é um host que executa o programa-cliente SNMP (ele inicia as consultas), e o agente é uma estação gerenciada (roteador ou estação) que executa o programa-servidor SNMP (ele responde, escutando na porta UDP 161). Atenção: o material da aula traz o inverso (gerente = servidor, agente = cliente); a literatura de referência (Forouzan) descreve como aqui.",
            "**Como funciona**: o gerente inspeciona um agente por meio de solicitação de informações; força o agente a executar uma tarefa reinicializando valores na base de dados dele; e o agente contribui com alertas, avisando o gerente de situações incomuns.",
            "O SNMPv3 define oito PDUs: `GetRequest`, `GetNextRequest`, `GetBulkRequest`, `SetRequest`, `Response`, `Trap`, `InformRequest` e `Report`.",
            "`GetRequest`, `GetNextRequest`, `GetBulkRequest` e `SetRequest` vão do gerente ao agente; `Response` e `Trap` vão do agente ao gerente; `InformRequest` e `Report` envolvem outro gerente.",
            "`GetNextRequest` solicita o próximo valor na MIB, permitindo percorrer os dados item por item.",
            "`InformRequest`: notificação com confirmação entre gerentes (ex.: um gerente regional informa o central sobre uma falha e recebe confirmação).",
            "`Report`: relata erros ou problemas internos do protocolo SNMPv3.",
            "**Exemplos**: `GetRequest` pede o uso atual da CPU de um roteador; `SetRequest` muda o IP de uma interface; `Trap` é enviado por um switch quando uma porta cai ou um link falha.",
            "**Erros SNMP**: 0 `noError` (nenhum erro), 1 `tooBig` (resposta grande demais para uma só mensagem), 2 `noSuchName` (variável não existe), 3 `badValue` (valor a armazenar é inválido), 4 `readOnly` (valor não pode ser modificado), 5 `genErr` (outros erros)."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.7 Componentes de gerenciamento: SNMP, SMI e MIB (seção 7)",
          lista: [
            "**SNMP**: define o formato do pacote trocado entre gerente e agente e interpreta o resultado, criando estatísticas (muitas vezes com ajuda de outro software de gerenciamento).",
            "**SMI (Structure of Management Information)**: define as regras gerais para nomear objetos, definir seus tipos (inclusive faixa de valores e comprimento) e codificar objetos e valores. Define três atributos de um objeto: nome, tipo de dados e método de codificação.",
            "**MIB (Management Information Base)**: coleção de objetos nomeados, seus tipos e os relacionamentos entre eles em uma entidade gerenciada. Fica no agente e é consultada pelo gerente. Cada agente tem sua própria MIB-2.",
            "**Exemplo da aula**: para saber quantos datagramas UDP o agente recebeu, a MIB encontra o objeto (`udpInDatagrams`), a SMI codifica o nome do objeto e o SNMP cria a mensagem `GetRequest` e encapsula a mensagem codificada.",
            "**OID (Object Identifier)**: identificador único de cada objeto gerenciado, hierárquico, em estrutura de árvore com raiz sem nome. O SNMP usa a representação inteiro-ponto; as pessoas usam nomes-ponto. Exemplo: `iso.org.dod.internet.mgmt.mib-2` corresponde a `1.3.6.1.2.1`.",
            "**Tipos de dados**: definidos pela ASN.1 (Abstract Syntax Notation One), em duas categorias: simples (`INTEGER`, `OCTET STRING`, `IPAddress`, `Counter32`, `Gauge32`, `TimeTicks` etc.) e estruturados (sequência e sequência de). `Counter32` volta a zero ao atingir o máximo; `Gauge32` permanece no valor máximo até ser reiniciado.",
            "**Codificação**: BER (Basic Encoding Rules), em que cada dado é codificado como uma tripla rótulo, comprimento e valor (TLV). O rótulo tem 1 byte e define o tipo de dado.",
            "**Grupos da MIB-2**: `sys` (informações gerais do nó), `if` (interfaces), `at` (tradução de endereços, tabela ARP), `ip`, `icmp`, `tcp`, `udp`, `egp`, `trans` (reservado para uso futuro) e `snmp`."
          ]
        },
        {
          tipo: "topico",
          titulo: "C.8 Ferramentas de monitoramento (seção 7)",
          lista: [
            "Zabbix, Nagios e Cacti."
          ]
        }
      ]
    }
  ]
},

{
  // aula: Redes, Multimídia, Gerenciamento, Linux e Segurança
  aula: "Redes, Multimídia, Gerenciamento, Linux e Segurança [SÍNTESE]",
  ideia_central: "Segurança, criptografia e autenticação protegem a rede; RTP, RTCP, RTSP e UDP entregam multimídia em tempo real; FCAPS e SNMP gerenciam a rede; Linux é a base dos servidores.",
  secoes: [
    {
      id: "seguranca_criptografia",
      titulo: "Segurança, criptografia e ataques",
      blocos: [
        // 1 - conceitos básicos
        {
          tipo: "topico",
          titulo: "Conceitos básicos",
          lista: [
            "**Ativo** → recurso de valor (servidores, roteadores, switches, sistemas) que precisa de proteção.",
            "**Vulnerabilidade** → fraqueza explorável (ex.: sistema operacional desatualizado).",
            "**Ameaça** → agente ou evento com potencial de dano (invasor, malware).",
            "**Incidente** → evento de segurança que de fato ocorreu.",
            "**Ataque** → exploração de uma vulnerabilidade; a ameaça se materializa.",
            "**Controle de segurança** → medida que reduz riscos (firewall, antivírus, criptografia); nenhum impede todos os ataques."
          ]
        },
        // 2 - vulnerabilidades comuns
        {
          tipo: "lista",
          itens: [
            "Falta de criptografia: dados em texto aberto.",
            "Configurações e senhas padrão de fábrica.",
            "Senhas fracas e ausência de política de autenticação.",
            "Ausência de firewall e de controle de acesso.",
            "Software desatualizado com falhas conhecidas."
          ]
        },
        // 3 - tríade cia
        {
          tipo: "topico",
          titulo: "Tríade CIA",
          lista: [
            "**Confidencialidade** → só quem está autorizado acessa a informação.",
            "**Integridade** → informação precisa, sem modificação não autorizada.",
            "**Disponibilidade** → informação e serviços acessíveis quando necessários.",
            "**Autenticidade** → não faz parte da tríade; comprova autoria e identidade."
          ]
        },
        // 4 - tipos hackers
        {
          tipo: "topico",
          titulo: "Tipos de hackers",
          lista: [
            "**White Hat** → hacker ético; encontra falhas com permissão do proprietário.",
            "**Black Hat** → age de forma ilegal ou maliciosa para roubar dados ou causar prejuízo.",
            "**Grey Hat** → entre o legal e o ilegal; explora sem permissão, mas sem intenção maliciosa.",
            "**Outros** → hacktivistas (causas políticas), script kiddies (amadores), hackers de Estado (espionagem)."
          ]
        },
        // 5 - tipos ataque
        {
          tipo: "topico",
          titulo: "Tipos de ataque",
          lista: [
            "**Phishing** → engenharia social; página falsa captura credenciais.",
            "**Engenharia social** → manipula pessoas explorando a confiança.",
            "**Malware** → código para danificar ou roubar dados (vírus, worms, trojans, spyware).",
            "**Ransomware** → criptografa os dados da vítima e exige resgate.",
            "**DoS / DDoS** → sobrecarrega o servidor ou a rede; atinge a disponibilidade.",
            "**Força bruta** → muitas tentativas de senha; eficaz contra senhas fracas.",
            "**SQL Injection** → código SQL malicioso em campo de entrada sem validação.",
            "**Man-in-the-Middle** → intercepta e pode alterar a comunicação entre duas partes.",
            "**Replay** → captura e retransmite mensagens legítimas."
          ]
        },
        // 6 - barreiras segurança
        {
          tipo: "topico",
          titulo: "Barreiras de segurança",
          lista: [
            "**Física** → controle de acesso, biometria, câmeras e alarmes.",
            "**Lógica** → criptografia, firewalls, antivírus, IDS/IPS e MFA.",
            "**Controles de acesso** → permissões, privilégios e gerência de senhas.",
            "**Backups** → cópias regulares e plano de recuperação de desastres.",
            "**Monitoramento** → logs e auditorias periódicas.",
            "**Políticas** → política de segurança e treinamento dos colaboradores."
          ]
        },
        // 7 - criptografia chaves
        {
          tipo: "topico",
          titulo: "Criptografia simétrica e assimétrica",
          lista: [
            "**Simétrica** → uma única chave secreta cifra e decifra (AES); o difícil é distribuir a chave.",
            "**Assimétrica** → par de chaves pública e privada (RSA, ECC).",
            "**Confidencialidade** → cifra com a chave pública do destinatário; só a privada dele decifra.",
            "A chave privada nunca deve ser compartilhada.",
            "**Chave simétrica** → pode ser entregue cifrada com a chave pública do destinatário."
          ]
        },
        // 8 - algoritmos cifra
        {
          tipo: "topico",
          titulo: "Algoritmos de cifra",
          lista: [
            "**Stream cipher** → cifra bit a bit com keystream por XOR; rápida (RC4, inseguro hoje).",
            "**Cifra de bloco** → processa blocos fixos (DES, 3DES, AES).",
            "**DES** → bloco de 64 bits, chave de 56 bits, 16 rodadas, rede de Feistel; inseguro (força bruta).",
            "**3DES** → DES três vezes com três chaves; mais lento e obsoleto (NIST).",
            "**AES** → blocos de 128 bits, chaves de 128, 192 ou 256, com 10, 12 ou 14 rodadas.",
            "**AES** → rápido e seguro; usado em Wi-Fi, VPNs e discos."
          ]
        },
        // 9 - rsa
        {
          tipo: "topico",
          titulo: "RSA",
          lista: [
            "Segurança → dificuldade de obter `p` e `q` a partir de `n`, produto de dois primos grandes.",
            "Chaves → `n = p × q`; `φ(n) = (p-1)(q-1)`; `e` coprimo de `φ(n)`; `(d × e) mod φ(n) = 1`.",
            "**Chave pública** → `(e, n)`. **Chave privada** → `(d, n)`.",
            "Cifrar → `C = M^e mod n`. Decifrar → `M = C^d mod n`.",
            "Usado em HTTPS, e-mails e VPNs; outros assimétricos: ECC e DSA."
          ]
        },
        // 10 - hash
        {
          tipo: "topico",
          titulo: "Função hash",
          lista: [
            "**Irreversível** → não recupera o conteúdo original; não usa chave para decifrar.",
            "**Efeito avalanche** → alteração mínima muda o hash por completo; base da integridade.",
            "**Colisão** → duas entradas com o mesmo hash; deve ser extremamente difícil.",
            "Exemplos → SHA-2 e SHA-3."
          ]
        },
        // 11 - assinatura digital
        {
          tipo: "topico",
          titulo: "Assinatura digital",
          lista: [
            "Remetente calcula o hash da mensagem e o cifra com a chave privada.",
            "Destinatário decifra a assinatura com a chave pública e compara os hashes.",
            "Hashes iguais → mensagem autêntica e íntegra; diferentes → alterada ou falsa.",
            "**Garante** → autenticidade, integridade e não repúdio.",
            "**Não garante** → confidencialidade (a mensagem não é cifrada), nem disponibilidade."
          ]
        },
        // 12 - autenticação
        {
          tipo: "topico",
          titulo: "Autenticação",
          lista: [
            "**Senha** → algo que sabe; vulnerável a força bruta, phishing e vazamento.",
            "**Token** → algo que possui (hardware ou app); pode ser perdido ou roubado.",
            "**Biometria** → algo que é; difícil de falsificar, mas não pode ser trocada se vazar.",
            "**MFA** → combina fatores de categorias diferentes; complementa a senha, não a substitui.",
            "**SSO** → vários aplicativos com um único login."
          ]
        },
        // 13 - firewall
        {
          tipo: "topico",
          titulo: "Firewall",
          lista: [
            "Barreira entre rede confiável e não confiável; filtra por regras (IP, porta, protocolo).",
            "Decide permitir, bloquear ou redirecionar; não cria túnel nem criptografa.",
            "**Software** → protege cada dispositivo; barato (Windows Defender Firewall, iptables, UFW).",
            "**Hardware** → equipamento dedicado que protege a rede toda (Cisco ASA, FortiGate, Palo Alto)."
          ]
        },
        // 14 - vpn
        {
          tipo: "topico",
          titulo: "VPN",
          lista: [
            "Túnel seguro sobre rede pública; encapsula, criptografa e autentica os pontos.",
            "Garante confidencialidade, integridade e autenticidade.",
            "Ideal para acesso remoto de funcionários (IPsec, OpenVPN, WireGuard).",
            "**Telnet** → texto claro; o seguro é o SSH.",
            "**DNS** → resolve nomes em IPs; não criptografa."
          ]
        },
        // 15 - protocolos seguros
        {
          tipo: "topico",
          titulo: "Protocolos seguros",
          lista: [
            "**SSL/TLS** → HTTPS; entre aplicação e transporte, acima do TCP; certificado X.509.",
            "**TLS** → sucessor do SSL, que é obsoleto; usar TLS 1.2 ou 1.3.",
            "**IPSec** → camada 3; modo transporte protege o conteúdo, modo túnel encapsula o pacote.",
            "**SSH** → acesso remoto cifrado (camada 7), com SCP e SFTP; substitui o Telnet."
          ]
        }
      ]
    },
    {
      id: "multimidia_protocolos",
      titulo: "Multimídia, protocolos e VoIP",
      blocos: [
        // 16 - serviços multimídia
        {
          tipo: "topico",
          titulo: "Serviços multimídia",
          lista: [
            "**Streaming armazenado** → conteúdo gravado; reproduz antes de baixar tudo (Netflix, YouTube).",
            "**Streaming ao vivo** → produzido durante o evento; só quem transmite envia.",
            "**Interativo** → todos enviam e recebem áudio e vídeo (videoconferência, VoIP).",
            "**Download tradicional** → reproduz só após a transferência completa."
          ]
        },
        // 17 - digitalização
        {
          tipo: "topico",
          titulo: "Digitalização",
          lista: [
            "Etapas, em ordem: **amostragem**, **quantização** e **codificação**.",
            "**Amostragem** → mede o sinal em intervalos regulares.",
            "**Quantização** → arredonda cada amostra a um nível discreto.",
            "**Codificação** → representa o nível em bits."
          ]
        },
        // 18 - compressão
        {
          tipo: "topico",
          titulo: "Compressão",
          lista: [
            "**Temporal** → envia só o que mudou entre quadros (MPEG, H.264).",
            "**Espacial** → reduz redundância dentro do quadro (JPEG).",
            "**Sem perdas** → recupera o original; **com perdas** → descarta informação.",
            "**MP3** → áudio com perdas. **H.264 (AVC)** → vídeo. **H.265 (HEVC)** → cerca de metade do tamanho.",
            "**MP4** → contêiner (vídeo, áudio, legendas); não define a compressão."
          ]
        },
        // 19 - rtsp rtp rtcp
        {
          tipo: "topico",
          titulo: "RTSP, RTP e RTCP",
          lista: [
            "**RTSP** → controle remoto da sessão: `SETUP`, `PLAY`, `PAUSE`, `TEARDOWN`; não transporta dados.",
            "**RTP** → transporta áudio e vídeo; cabeçalho com sequência, timestamp e tipo de payload.",
            "**RTP** → não criptografa (isso é SRTP) e não controla sessão.",
            "**RTCP** → relatórios de perda, jitter e atraso; monitora qualidade e sincroniza áudio e vídeo.",
            "**RTCP** → trafega sobre UDP; não retransmite pacotes."
          ]
        },
        // 20 - mensagens rtcp
        {
          tipo: "topico",
          titulo: "Mensagens RTCP",
          lista: [
            "**SR** (200) → relatório do transmissor.",
            "**RR** (201) → relatório do receptor.",
            "**SDES** (202) → descrição da fonte.",
            "**BYE** (203) → fonte deixa a sessão.",
            "**APP** (204) → mensagem específica da aplicação."
          ]
        },
        // 21 - udp tcp
        {
          tipo: "topico",
          titulo: "UDP e TCP",
          lista: [
            "**UDP** → sem conexão, sem retransmissão, sem controle de fluxo; menos latência.",
            "**UDP** → ideal para videoconferência e VoIP; não garante entrega nem ordem.",
            "**TCP** → entrega ordenada com retransmissão; pode aumentar atraso e jitter.",
            "**RTP** → acrescenta tempo e sequência, normalmente sobre UDP."
          ]
        },
        // 22 - métodos download
        {
          tipo: "topico",
          titulo: "Quatro métodos de download",
          lista: [
            "**1. Servidor Web** → HTTP/GET; reproduz só após baixar tudo.",
            "**2. Web com metafile** → navegador repassa o metafile ao player, que baixa do servidor Web.",
            "**3. Media server** → metafile traz a URL; player baixa por protocolo com UDP.",
            "**4. Media server e RTSP** → `SETUP`, `PLAY`, `TEARDOWN`; controle separado dos dados.",
            "RTSP não garante velocidade nem elimina perdas."
          ]
        },
        // 23 - tempo real
        {
          tipo: "topico",
          titulo: "Tempo real",
          lista: [
            "**Jitter** → variação do atraso de chegada; o receptor pode ficar sem dados.",
            "**Timestamp** → referência temporal; não elimina o jitter sozinho.",
            "**Buffer** → guarda dados antes de reproduzir e compensa o jitter.",
            "**Número de sequência** → ordena pacotes e detecta perdas.",
            "**Transcodificação** → adapta resolução, taxa ou codec à rede do receptor.",
            "**Unicast** → um para um. **Multicast** → um fluxo para um grupo de receptores."
          ]
        },
        // 24 - qos voip
        {
          tipo: "topico",
          titulo: "QoS em VoIP",
          lista: [
            "Problemas → congestionamento, atraso, jitter, perda de pacotes.",
            "**Solução** → priorizar voz (DSCP, filas), monitorar a rede e dimensionar a banda.",
            "**Não resolve** → trocar UDP por TCP, aumentar retransmissões, desativar monitoramento."
          ]
        },
        // 25 - voip
        {
          tipo: "topico",
          titulo: "VoIP",
          lista: [
            "**VoIP** → voz digitalizada enviada em pacotes por redes IP.",
            "Vantagens → menor custo, mobilidade, recursos como conferência e gravação.",
            "Ameaças → interceptação, fraude, roubo de credenciais e spoofing.",
            "Mitigação → TLS, autenticação forte, senhas seguras, atualizações e monitoramento.",
            "**Asterisk** e **FreePBX** → servidores VoIP locais; ramais seguem na LAN sem Internet."
          ]
        }
      ]
    },
    {
      id: "gerenciamento_linux",
      titulo: "Gerenciamento de redes, SNMP e Linux",
      blocos: [
        // 26 - fcaps
        {
          tipo: "topico",
          titulo: "Áreas de gerenciamento",
          lista: [
            "**Objetivo** → rede eficiente, segura e confiável; ISO define cinco áreas.",
            "**Configuração** → inventário, versões e histórico de mudanças; documenta hardware, software e contas.",
            "**Falhas** → detecta, isola, corrige e notifica; reativo age depois, proativo antecipa.",
            "**Desempenho** → capacidade, tráfego, vazão e tempo de resposta; acha gargalos.",
            "**Contabilização** → uso por usuário ou setor; limites e planejamento de expansão.",
            "**Segurança** → controle de acesso, autenticação e proteção contra ameaças."
          ]
        },
        // 27 - pilares segurança
        {
          tipo: "lista",
          itens: [
            "Seis pilares de segurança: confidencialidade, integridade, disponibilidade, autenticidade, conformidade e não repúdio."
          ]
        },
        // 28 - snmp arquitetura
        {
          tipo: "topico",
          titulo: "SNMP",
          lista: [
            "Monitora e gerencia dispositivos de vários fabricantes; usa UDP (porta 161).",
            "**Gerente** → estação central; consulta, altera e recebe notificações.",
            "**Agente** → software no dispositivo; responde com dados da MIB local.",
            "Aula traz gerente = servidor e agente = cliente; Forouzan descreve o inverso.",
            "**Versões** → v1 (inicial), v2 (melhorias), v3 (segurança, autenticação, privacidade)."
          ]
        },
        // 29 - pdus snmp
        {
          tipo: "topico",
          titulo: "PDUs do SNMP",
          lista: [
            "**GetRequest** → lê uma variável. **GetNextRequest** → percorre a MIB item a item.",
            "**GetBulkRequest** → lê grandes blocos. **SetRequest** → altera uma variável.",
            "**Response** → resposta do agente.",
            "**Trap** → notificação espontânea do agente, assíncrona (ex.: porta do switch caiu).",
            "**InformRequest** → notificação com confirmação entre gerentes.",
            "**Report** → sinaliza erros internos do SNMPv3."
          ]
        },
        // 30 - erros snmp
        {
          tipo: "topico",
          titulo: "Erros SNMP",
          lista: [
            "0 `noError`; 1 `tooBig`; 2 `noSuchName`.",
            "3 `badValue`; 4 `readOnly`; 5 `genErr`."
          ]
        },
        // 31 - mib smi
        {
          tipo: "topico",
          titulo: "SMI, MIB e OID",
          lista: [
            "**SMI** → regras para nomear objetos, definir tipos e codificar valores.",
            "**MIB** → coleção de objetos nomeados no agente; cada agente tem sua MIB-2.",
            "**OID** → identificador único em árvore; `iso.org.dod.internet.mgmt.mib-2` = `1.3.6.1.2.1`.",
            "**ASN.1** → tipos simples (`INTEGER`, `Counter32`, `Gauge32`) e estruturados.",
            "**BER** → codificação em rótulo, comprimento e valor (TLV).",
            "**Grupos MIB-2** → `sys`, `if`, `at`, `ip`, `icmp`, `tcp`, `udp`, `egp`, `trans`, `snmp`.",
            "**Ferramentas** → Zabbix, Nagios e Cacti."
          ]
        },
        // 32 - máquinas virtuais
        {
          tipo: "topico",
          titulo: "Máquinas virtuais",
          lista: [
            "Ambiente isolado para instalar e testar servidores; snapshots desfazem erros.",
            "Consome memória, CPU e disco do hospedeiro.",
            "Acesso à Internet depende da rede configurada (NAT, bridge, interna)."
          ]
        },
        // 33 - diretórios linux
        {
          tipo: "topico",
          titulo: "Diretórios Linux",
          lista: [
            "`/etc` → configurações do sistema e dos serviços.",
            "`/var` → dados variáveis; logs em `/var/log`.",
            "`/tmp` → arquivos temporários.",
            "`/home` → diretórios dos usuários."
          ]
        },
        // 34 - comandos básicos
        {
          tipo: "topico",
          titulo: "Comandos básicos",
          lista: [
            "`hostname` → nome da máquina. `ifconfig` → interfaces e IPs (`net-tools`); moderno: `ip addr`.",
            "`ping` → testa conectividade. `pwd` → diretório atual. `ls` → lista. `cat` → exibe arquivo.",
            "`mkdir` → cria diretório. `cd` → muda de diretório. `cp` → copia. `mv` → move ou renomeia.",
            "`rm` → remove arquivos. `rmdir` → remove diretórios vazios.",
            "`chmod` → altera permissões r, w, x; `chmod +x script.sh` libera execução.",
            "`chdir` → não existe no bash; é do CMD e PowerShell. No Linux use `cd`.",
            "`head` → primeiras linhas. `tail` → últimas (10 por padrão); `tail -f` acompanha logs.",
            "`cut` → colunas. `sort` → ordena. `grep` → busca texto. `find` → localiza arquivos.",
            "`nano` → editor. `date` → data e hora. `shutdown` e `reboot` → desligam e reiniciam."
          ]
        },
        // 35 - screen apt
        {
          tipo: "topico",
          titulo: "Screen e APT",
          lista: [
            "`screen` → sessão que sobrevive à queda do SSH; `Ctrl+A` e `D` desconecta; `screen -ls` lista; `screen -r` retoma.",
            "`apt-get update` → atualiza a lista de pacotes, sem instalar nada.",
            "`apt-get upgrade` → atualiza os programas instalados.",
            "`apt-get install` e `remove` → instala e desinstala pacotes.",
            "`apt-get autoremove` → tira dependências sobrando. `apt-get clean` → apaga `.deb` do cache."
          ]
        }
      ]
    }
  ]
}



],

  extra: {
  mapasMentais: [
    {
      titulo: "Mapa Mental Redes 2",
      pasta: "redes2/mapa_mental",
      src: "Mapa Mental de Redes de Computadores II.png"   // confirme que o arquivo existe exatamente aqui
    }
  ],
    videos: [
    {
      titulo: "Revisão de Redes 2",
      pasta: "redes2/videos",              // era "url", troque para "pasta"
      src: "revisao_redes_II.mp4"
    }
  ],
}

};