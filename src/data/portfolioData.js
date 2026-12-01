export const navigationLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Contato', href: '#contato' },
];

export const profileData = {
  name: 'Maria Luiza Bassi',
  editorialTag: '[ PORTFÓLIO — 2026 ]',
  aboutText:
    'Sou Maria Luiza Bassi, estudante de Desenvolvimento de Sistemas no SENAI de Osvaldo Cruz. Gosto de construir interfaces web bem estruturadas e também tenho experiência com lógica e back-end. No curso, já coloquei no ar uma landing page responsiva com PWA para um evento de corrida noturna e colaborei durante quase um ano no desenvolvimento e nos testes de uma API de notificações em grupo.',
  highlightCaption: 'Desenvolvimento de Sistemas · SENAI Osvaldo Cruz',
};

export const projectsData = [
  {
    number: '01.',
    title: 'Landing page de evento',
    whatIsLabel: 'O que é',
    whatIs:
      'Página de divulgação e inscrições da "Corrida Noturna OC", um evento esportivo noturno.',
    roleLabel: 'O que eu fiz',
    role:
      'Desenvolvi toda a interface da página do zero, estruturei as seções com as informações da corrida, criei o layout responsivo para celular e configurei o projeto como PWA para que possa ser instalado no dispositivo.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://lp-evento-marialuizabassi.vercel.app/',
    codeUrl: 'https://github.com/MaluBassi/lp-evento-marialuizabassi',
  },
  {
    number: '02.',
    title: 'Sistema de Notificações (projeto em grupo)',
    whatIsLabel: 'O que é',
    whatIs:
      'API para gerenciamento e envio de notificações, desenvolvida em equipe ao longo de quase um ano.',
    roleLabel: 'A minha parte',
    role:
      'Colaborei no desenvolvimento de partes do código em sessões conjuntas via Live Share, realizei testes das rotas da API utilizando o Insomnia e participei da elaboração das documentações do projeto.',
    technologies: ['Node.js', 'JSON', 'MySQL', 'Insomnia', 'Live Share', 'GitHub'],
    liveUrl: null,
    codeUrl: 'https://github.com/MaluBassi/notificacoes-api-',
  },
];

export const skillsData = [
  {
    category: 'Front-end e Design',
    items: ['React', 'Vite', 'Tailwind CSS', 'Figma', 'Canva'],
  },
  {
    category: 'Back-end e Banco de Dados',
    items: ['Node.js', 'C#', 'C++', 'MySQL', 'JSON'],
  },
  {
    category: 'Ferramentas e Ambiente',
    items: ['GitHub', 'Visual Studio Code', 'VirtualBox'],
  },
  {
    category: 'IA no fluxo de trabalho',
    items: ['ChatGPT', 'Google Gemini'],
  },
];

export const contactData = {
  email: 'maria.bassi@aluno.senai.br',
  githubUrl: 'https://github.com/MaluBassi',
  githubDisplay: 'github.com/MaluBassi',
};
