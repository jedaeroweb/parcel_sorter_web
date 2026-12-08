import type { PrivacyContent } from "./types";

const pt: PrivacyContent = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade do site e dos aplicativos móveis do Package Sorting Puzzle.",
  effective: "Data de vigência: 8 de dezembro de 2026",
  translationNote:
    "Esta é uma tradução do original em coreano. Em caso de divergência, prevalece a versão em coreano.",
  intro: [
    "A Jedaeroweb (doravante \"Operador\") valoriza as informações pessoais dos usuários do Package Sorting Puzzle (doravante \"Serviço\") e cumpre a legislação aplicável, incluindo a Lei de Proteção de Informações Pessoais da República da Coreia.",
    "Esta Política de Privacidade se aplica ao site do Serviço e aos seus aplicativos móveis para iOS e Android.",
  ],
  sections: [
    {
      heading: "Artigo 1. Finalidades do tratamento",
      blocks: [
        { type: "p", text: "O Operador trata informações pessoais para as seguintes finalidades:" },
        {
          type: "ol",
          items: [
            "Fornecer e operar o serviço de jogo",
            "Armazenar pontuações e fornecer o serviço de ranking",
            "Prevenir registros de pontuação anormais e uso fraudulento",
            "Analisar estatísticas de uso do Serviço e identificar erros",
            "Manter a segurança do Serviço e responder a falhas",
            "Exibir anúncios e operar serviços de publicidade (quando um SDK de anúncios for utilizado)",
          ],
        },
        { type: "p", text: "O Operador não utiliza informações pessoais para finalidades diferentes das indicadas acima." },
      ],
    },
    {
      heading: "Artigo 2. Informações pessoais tratadas",
      blocks: [
        { type: "p", text: "Em regra, o Serviço pode ser utilizado sem cadastro." },
        { type: "p", text: "Durante o uso do Serviço, as seguintes informações podem ser geradas ou coletadas:" },
        {
          type: "table",
          head: ["Categoria", "Itens coletados", "Finalidade"],
          rows: [
            ["Dados de jogo", "Identificador de partida, pontuação, histórico de jogo", "Fornecer o ranking e o serviço de jogo"],
            ["Identificador anônimo", "Identificador aleatório gerado para o uso do Serviço", "Distinguir usuários e gerenciar pontuações"],
            ["Dados de acesso", "Endereço IP, data e hora de acesso, registros de solicitações", "Segurança e resposta a falhas"],
            ["Dados do dispositivo e do ambiente", "Sistema operacional, tipo de dispositivo, informações do navegador", "Otimização do Serviço e análise de erros"],
            ["Dados de publicidade", "Identificador de publicidade e dados de interação com anúncios", "Exibição de anúncios (quando o SDK correspondente for utilizado)"],
          ],
        },
        { type: "p", text: "As informações geradas durante o uso do Serviço são tratadas para a prestação do Serviço e para fins de segurança." },
      ],
    },
    {
      heading: "Artigo 3. Prazo de retenção",
      blocks: [
        { type: "p", text: "O Operador elimina as informações pessoais sem demora assim que a finalidade do tratamento for atingida." },
        {
          type: "ol",
          items: [
            "Pontuações e dados de ranking: pelo período necessário para fornecer o serviço de ranking",
            "Identificadores anônimos: pelo período necessário para gerenciar o histórico de jogo e o ranking",
            "Registros de acesso ao servidor: pelo período necessário para segurança e resposta a falhas",
            "Dados de publicidade: pelo período previsto na política de privacidade do respectivo provedor de anúncios e na legislação aplicável",
          ],
        },
        { type: "p", text: "Entretanto, as informações que devam ser mantidas por determinado período por força de lei serão conservadas pelo prazo nela estabelecido." },
      ],
    },
    {
      heading: "Artigo 4. Compartilhamento com terceiros",
      blocks: [
        { type: "p", text: "Em regra, o Operador não fornece as informações pessoais dos usuários a terceiros." },
        { type: "p", text: "Excetuam-se os seguintes casos:" },
        {
          type: "ol",
          items: [
            "Quando o usuário tiver dado consentimento prévio",
            "Quando houver disposição legal específica",
            "Quando autoridades de investigação o solicitarem de acordo com os procedimentos e métodos previstos em lei",
          ],
        },
      ],
    },
    {
      heading: "Artigo 5. Terceirização e uso de serviços externos",
      blocks: [
        { type: "p", text: "O Operador pode utilizar serviços externos para operar o Serviço." },
        {
          type: "table",
          head: ["Provedor", "Finalidade", "Informações tratadas"],
          rows: [
            ["Google LLC (quando o AdMob for utilizado)", "Exibição de anúncios em dispositivos móveis e medição de desempenho", "Identificador de publicidade, informações do dispositivo, endereço IP, dados de interação com anúncios etc."],
            ["Provedores de servidor e hospedagem", "Armazenamento de dados do jogo e operação do serviço de API", "Dados de uso do Serviço, registros de acesso etc."],
          ],
        },
        { type: "p", text: "O tratamento de informações pessoais por serviços externos segue as políticas de cada provedor e a legislação aplicável." },
      ],
    },
    {
      heading: "Artigo 6. Transferência internacional",
      blocks: [
        { type: "p", text: "Ao utilizar serviços de empresas estrangeiras, como o Google AdMob, as informações pessoais podem ser tratadas ou transferidas para fora da República da Coreia." },
        { type: "p", text: "Caso esses serviços sejam efetivamente utilizados, o Operador informará separadamente os itens exigidos por lei, como destinatário, país de destino, dados transferidos, finalidade, momento e forma da transferência e prazo de retenção." },
      ],
    },
    {
      heading: "Artigo 7. Procedimentos e métodos de eliminação",
      blocks: [
        { type: "p", text: "O Operador elimina as informações pessoais quando o prazo de retenção expira ou a finalidade do tratamento é atingida." },
        {
          type: "ol",
          items: [
            "Arquivos eletrônicos: excluídos de forma irrecuperável",
            "Dados em banco de dados: os dados a serem excluídos são removidos do banco de dados",
            "Registros e demais dados: excluídos após o término do prazo de retenção estabelecido",
          ],
        },
      ],
    },
    {
      heading: "Artigo 8. Direitos dos usuários e como exercê-los",
      blocks: [
        { type: "p", text: "Você pode exercer a qualquer momento os seguintes direitos sobre suas informações pessoais:" },
        {
          type: "ol",
          items: [
            "Solicitar acesso às suas informações pessoais",
            "Solicitar a correção das suas informações pessoais",
            "Solicitar a exclusão das suas informações pessoais",
            "Solicitar a suspensão do tratamento das suas informações pessoais",
          ],
        },
        { type: "p", text: "As solicitações podem ser enviadas ao contato de privacidade indicado abaixo, e o Operador as tratará de acordo com a legislação aplicável." },
      ],
    },
    {
      heading: "Artigo 9. Medidas de segurança",
      blocks: [
        { type: "p", text: "O Operador adota as seguintes medidas para proteger as informações pessoais:" },
        {
          type: "ol",
          items: [
            "Gestão das permissões de acesso às informações pessoais",
            "Controle de acesso a servidores e bancos de dados",
            "Criptografia das comunicações de rede (HTTPS)",
            "Gestão de segurança contra acessos e usos anormais do Serviço",
            "Atualizações de segurança e manutenção dos sistemas que tratam informações pessoais",
          ],
        },
      ],
    },
    {
      heading: "Artigo 10. Cookies e mecanismos de coleta automática",
      blocks: [
        { type: "p", text: "O site pode utilizar cookies ou o armazenamento local do navegador para fornecer o Serviço e manter o seu ambiente de uso." },
        { type: "p", text: "Cookies e armazenamento local podem ser usados para finalidades como salvar configurações do jogo e manter o ambiente de uso." },
        { type: "p", text: "Você pode recusar ou excluir cookies nas configurações do seu navegador. No entanto, algumas funcionalidades do Serviço podem ficar limitadas." },
      ],
    },
    {
      heading: "Artigo 11. Proteção de informações de crianças",
      blocks: [
        { type: "p", text: "O Operador valoriza a proteção das informações pessoais de crianças." },
        { type: "p", text: "Quando a lei exigir o consentimento dos pais ou responsáveis, o Operador seguirá os procedimentos previstos na legislação aplicável." },
      ],
    },
    {
      heading: "Artigo 12. Responsável pela privacidade e contato",
      blocks: [
        { type: "p", text: "Dúvidas, reclamações e pedidos de reparação relacionados a informações pessoais podem ser enviados ao contato abaixo." },
        {
          type: "contact",
          items: [
            { label: "Operador", value: "Jedaeroweb" },
            { label: "Serviço", value: "Package Sorting Puzzle" },
            { label: "Site", value: "https://sorter.jedaeroweb.co.kr/", kind: "url" },
            { label: "E-mail de contato sobre privacidade", kind: "email" },
          ],
        },
      ],
    },
    {
      heading: "Artigo 13. Alterações desta política",
      blocks: [
        { type: "p", text: "Esta Política de Privacidade pode ser alterada em razão de mudanças na legislação, no Serviço ou nas políticas de operação." },
        { type: "p", text: "Quaisquer alterações serão comunicadas no site." },
      ],
    },
  ],
};

export default pt;
