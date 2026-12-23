/**
 * All user-facing strings. `en` and `pt` must mirror each other exactly.
 *
 * Text rendered through `<SplitText>` supports `*accent*` markers: the words
 * between asterisks are painted with the accent green.
 */
export const translations = {
  en: {
    header: {
      aboutMe: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      navLabel: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLanguage: 'Mudar para português',
      skipToContent: 'Skip to content',
      home: 'ejunior95, back to top'
    },
    hero: {
      eyebrow: 'Senior Fullstack Developer · Sorocaba, Brazil',
      name: 'Edvaldo Ramos *Junior*',
      lead: 'I build scalable products with TypeScript end to end, from APIs and microservices to interfaces and AI integrations.',
      ctaPrimary: "Let's talk",
      ctaSecondary: 'See projects',
      statsLabel: 'Site visitors',
      statsVisitor: 'visitor',
      statsVisitors: 'visitors',
      statsPeriod: '7 days',
      statsPeriodLong: 'in the last 7 days',
      statsCountries: 'Top countries',
      statsUnknownCountry: 'Unknown'
    },
    techMarquee: {
      title: 'Technologies I work with every day'
    },
    about: {
      eyebrow: 'About me',
      statement: 'Over a decade turning complex problems into *reliable* software, with TypeScript across the whole stack, clean architecture and a growing focus on *AI.*',
      bio: 'With a career dedicated to developing technological solutions, I serve as a Senior Fullstack Developer at CAST, specializing in TypeScript frameworks across the full technology stack. My contributions span critical infrastructure improvements and strategic projects where I enhance test management and automation processes, significantly improving operational efficiency and code quality for enterprise clients.',
      codeFile: 'developer.config.ts',
      codeName: 'Edvaldo Junior',
      codeLocation: 'Sorocaba, SP - Brazil',
      codeExperience: '+10 years',
      codeStatus: 'working',
      copy: 'Copy',
      copied: 'Copied!',
      photoAlt: 'Portrait of Edvaldo Ramos Junior',
      photoName: 'Edvaldo Junior',
      photoRole: 'Senior Fullstack Developer'
    },
    skills: {
      eyebrow: 'Skills',
      title: 'From the interface to the infrastructure.',
      hint: 'Hover a card to reveal the stack',
      technologies: 'technologies',
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Database',
      devops: 'DevOps',
      aiml: 'AI/ML',
      microservices: 'Microservices'
    },
    interlude: {
      line1: 'Ideas become code.',
      line2: 'Code becomes *product.*',
      caption: 'Projects I designed, built and shipped, from AI widgets to open-source npm packages.'
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work',
      website: 'Website',
      github: 'GitHub',
      npm: 'npm',
      screenshotAlt: 'Screenshot of',
      easyChatDescription: 'The secure, plug-and-play AI Chat Widget for ANY framework (including accessible via CDN <script> tag in HTML pages). Add a Chat assistant, with AI embedded, to your application in seconds, without exposing your API Keys.',
      discordiaDescription: 'A contentious chat between the leading AIs on the market, competing for the best answer to your questions! A digital arena where multiple AIs compete in real time.',
      formaiDescription: 'Generate form fields and validations (React, Vue, Angular) from natural language prompts. Stop wasting time hunting for validation regex or manually building complex validation logic.',
      estudaiDescription: 'An AI-powered learning platform that personalizes education and provides adaptive assessments, with study materials attached.',
      comingSoon: 'Screenshot coming soon'
    },
    githubProjects: {
      eyebrow: 'Open source',
      title: 'More on GitHub',
      loading: 'Fetching repositories…',
      error: 'Could not load the repositories right now.',
      viewAll: 'View all on GitHub'
    },
    experience: {
      eyebrow: 'Experience',
      title: "Where I've worked",
      current: 'Current',
      castRole: 'Senior Fullstack Developer (Angular and NodeJS)',
      castPeriod: 'May 2022 - Present',
      castLocation: 'Home office',
      castDescription: 'Contributed across two strategic engineering initiatives. Developed comprehensive solutions for test automation and evidence generation on internal platforms, implementing robust testing frameworks and CI/CD enhancements. Simultaneously, led technical debt assessment and remediation efforts across multiple enterprise projects, identifying optimization opportunities and implementing sustainable architectural improvements that elevated code quality and system performance.',

      revaloRole: 'AI Trainer',
      revaloPeriod: 'May 2025 - June 2025',
      revaloLocation: 'Home office',
      revaloDescription: 'Supported human-generated data infrastructure projects with focus on language model optimization. Evaluated and improved AI-generated solutions by solving complex programming challenges, assessing prompt engineering effectiveness, and providing qualitative feedback to enhance model performance and output quality.',

      infosysRole: 'Senior Backend Developer (NodeJS)',
      infosysPeriod: 'May 2021 - May 2022',
      infosysLocation: 'Home office',
      infosysDescription: 'Developed backend services and API solutions for enterprise logistics platform, implementing scalable microservices architecture and optimizing database operations for high-throughput environments.',

      farmaPonteRole: 'Senior Fullstack Developer (ReactJS)',
      farmaPontePeriod: 'November 2020 - May 2021',
      farmaPonteLocation: 'Sorocaba, SP',
      farmaPonteDescription: 'Maintained and modernized legacy systems while implementing optimized database query routines and complex data management solutions using SQL Server, ensuring system stability and performance.',

      grupoSolucoesRole: 'Junior Frontend Developer',
      grupoSolucoesPeriod: 'May 2020 - November 2020',
      grupoSolucoesLocation: 'Sorocaba, SP',
      grupoSolucoesDescription: 'Developed responsive landing pages and digital marketing materials, creating engaging user experiences for promotional campaigns and special initiatives.',

      greenoneRole: 'Junior Frontend Developer',
      greenonePeriod: 'January 2019 - April 2020',
      greenoneLocation: 'Votorantim, SP',
      greenoneDescription: 'Maintained client-facing web applications and systems, providing ongoing development support and implementing feature enhancements across diverse client portfolios.',

      capgeminiRole: 'Junior Infrastructure Technician',
      capgeminiPeriod: 'April 2013 - January 2015',
      capgeminiLocation: 'Votorantim, SP',
      capgeminiDescription: 'Managed IT infrastructure operations including configuration, maintenance, and technical support for computing devices and network systems across the organization.',

      year: 'year',
      years: 'years',
      month: 'month',
      months: 'months'
    },
    numbers: {
      titleLine1: 'A decade of code.',
      titleLine2: 'Real impact.',
      yearsLabel: 'Years of experience',
      projectsLabel: 'Projects delivered',
      companiesLabel: 'Companies',
      packagesLabel: 'npm packages published'
    },
    education: {
      eyebrow: 'Education',
      title: 'Education & certifications',
      degree: 'Degree',
      technical: 'Technical course',
      certification: 'Certification',
      inProgress: 'In progress',
      unip: 'UNIP - Paulista University',
      unipDegree: 'Bachelor\'s Degree in Computer Systems Analysis',
      unipPeriod: 'January 2026 - January 2028',
      etec: 'ETEC - State Technical School of São Paulo',
      etecDegree: 'Technical Education in Information Technology/Software',
      etecPeriod: '2010 - 2011',
      certGoogle: 'Google Coding Fundamentals',
      certGoogleIssuer: 'Google',
      certEfset: 'EF SET English',
      certEfsetIssuer: 'EF Education First',
      certEfsetScore: '65/100 · C1 Effective Proficiency'
    },
    achievements: {
      title: 'Achievements unlocked',
      items: [
        { title: 'First Commit', description: '+10 years in tech' },
        { title: 'Open Source Hero', description: '3+ public projects' },
        { title: 'Polyglot', description: 'Bilingual EN/PT' },
        { title: 'Container Master', description: 'Docker + Kubernetes' },
        { title: 'AI Explorer', description: 'AI/LLM projects' },
        { title: 'Scholar', description: 'CS degree' },
        { title: 'Published Author', description: 'NPM packages' },
        { title: 'Security First', description: 'Security-focused projects' },
      ]
    },
    contact: {
      eyebrow: 'Contact',
      headline: "Let's build something *together.*",
      lead: "Have a project, an idea or an opportunity? Let's talk.",
      emailCta: 'Send an email',
      whatsappCta: 'WhatsApp',
      copyLabel: 'Copy email address',
      copyHint: 'Click to copy',
      copied: 'Email copied!',
      email: 'Email',
      phone: 'WhatsApp',
      linkedin: 'LinkedIn',
      location: 'Location',
      locationValue: 'Sorocaba, São Paulo, Brazil',
      whatsappMessage: 'Hi Edvaldo! I found your portfolio and would like to get in touch.'
    },
    footer: {
      tagline: 'Senior Fullstack Developer building products with TypeScript and AI.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      socialTitle: 'Social',
      rights: 'All rights reserved.',
      builtWith: 'Built with React, Vite and GSAP.'
    }
  },
  pt: {
    header: {
      aboutMe: 'Sobre',
      skills: 'Skills',
      projects: 'Projetos',
      experience: 'Experiência',
      education: 'Formação',
      contact: 'Contato',
      linkedin: 'LinkedIn',
      navLabel: 'Navegação principal',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      switchLanguage: 'Switch to English',
      skipToContent: 'Pular para o conteúdo',
      home: 'ejunior95, voltar ao topo'
    },
    hero: {
      eyebrow: 'Desenvolvedor Fullstack Sênior · Sorocaba, Brasil',
      name: 'Edvaldo Ramos *Junior*',
      lead: 'Construo produtos escaláveis com TypeScript de ponta a ponta, de APIs e microsserviços a interfaces e integrações com IA.',
      ctaPrimary: 'Fale comigo',
      ctaSecondary: 'Ver projetos',
      statsLabel: 'Visitantes do site',
      statsVisitor: 'visitante',
      statsVisitors: 'visitantes',
      statsPeriod: '7 dias',
      statsPeriodLong: 'nos últimos 7 dias',
      statsCountries: 'Principais países',
      statsUnknownCountry: 'Desconhecido'
    },
    techMarquee: {
      title: 'Tecnologias do meu dia a dia'
    },
    about: {
      eyebrow: 'Sobre mim',
      statement: 'Há mais de uma década transformando problemas complexos em software *confiável*, com TypeScript em toda a stack, arquitetura limpa e um foco cada vez maior em *IA.*',
      bio: 'Com uma carreira dedicada ao desenvolvimento de soluções tecnológicas, atuo como Desenvolvedor Fullstack Sênior na CAST, especializado em frameworks TypeScript em todas as tecnologias relacionadas. Minhas contribuições abrangem melhorias críticas de infraestrutura e projetos estratégicos onde otimizo processos de gestão e automação de testes, melhorando significativamente a eficiência operacional e qualidade do código para clientes corporativos.',
      codeFile: 'desenvolvedor.config.ts',
      codeName: 'Edvaldo Junior',
      codeLocation: 'Sorocaba, SP - Brasil',
      codeExperience: '+10 anos',
      codeStatus: 'trabalhando',
      copy: 'Copiar',
      copied: 'Copiado!',
      photoAlt: 'Retrato de Edvaldo Ramos Junior',
      photoName: 'Edvaldo Junior',
      photoRole: 'Desenvolvedor Fullstack Sênior'
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Da interface à infraestrutura.',
      hint: 'Passe o mouse sobre um card para ver a stack',
      technologies: 'tecnologias',
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Banco de Dados',
      devops: 'DevOps',
      aiml: 'IA/ML',
      microservices: 'Microsserviços'
    },
    interlude: {
      line1: 'Ideias viram código.',
      line2: 'Código vira *produto.*',
      caption: 'Projetos que desenhei, construí e publiquei, de widgets de IA a pacotes npm open source.'
    },
    projects: {
      eyebrow: 'Projetos',
      title: 'Projetos em destaque',
      website: 'Site',
      github: 'GitHub',
      npm: 'npm',
      screenshotAlt: 'Captura de tela do',
      easyChatDescription: 'O Widget de Chat IA seguro e plug-and-play para QUALQUER framework (inclusive acessível também via CDN tag <script> em páginas HTML). Adicione um assistente, com IA embarcada, à sua aplicação em segundos, sem expor suas chaves de API.',
      discordiaDescription: 'Um chat contencioso entre as principais IAs do mercado, competindo pela melhor resposta às suas perguntas! Uma arena digital onde múltiplas IAs competem em tempo real.',
      formaiDescription: 'Gere campos de formulário e validações (React, Vue, Angular) a partir de prompts em linguagem natural. Pare de perder tempo procurando regex de validação ou construindo manualmente lógica de validação complexa.',
      estudaiDescription: 'Uma plataforma de aprendizado com IA que personaliza a educação e fornece avaliações adaptativas, de acordo com o material de estudo anexado.',
      comingSoon: 'Captura de tela em breve'
    },
    githubProjects: {
      eyebrow: 'Open source',
      title: 'Mais no GitHub',
      loading: 'Buscando repositórios…',
      error: 'Não foi possível carregar os repositórios agora.',
      viewAll: 'Ver todos no GitHub'
    },
    experience: {
      eyebrow: 'Experiência',
      title: 'Por onde passei',
      current: 'Atual',
      castRole: 'Desenvolvedor Fullstack Sênior (Angular e NodeJS)',
      castPeriod: 'Mai 2022 - Presente',
      castLocation: 'Home office',
      castDescription: 'Atuei em duas frentes estratégicas de engenharia de software. Desenvolvi soluções abrangentes para automação de testes e geração de evidências em plataformas internas, implementando frameworks robustos de testes e melhorias de CI/CD. Simultaneamente, liderei avaliação e remediação de débitos técnicos em múltiplos projetos corporativos, identificando oportunidades de otimização e implementando melhorias arquiteturais sustentáveis que elevaram a qualidade do código e o desempenho dos sistemas.',

      revaloRole: 'Treinador de IA',
      revaloPeriod: 'Mai 2025 - Jun 2025',
      revaloLocation: 'Home office',
      revaloDescription: 'Apoiei projetos de infraestrutura de dados gerados por humanos com foco em otimização de modelos de linguagem. Avaliei e melhorei soluções geradas por IA resolvendo desafios complexos de programação, avaliando efetividade de engenharia de prompts e fornecendo feedback qualitativo para aprimorar o desempenho e qualidade das respostas do modelo.',

      infosysRole: 'Desenvolvedor Backend Sênior (NodeJS)',
      infosysPeriod: 'Mai 2021 - Mai 2022',
      infosysLocation: 'Home office',
      infosysDescription: 'Desenvolvi serviços backend e soluções de API para plataforma logística corporativa, implementando arquitetura de microsserviços escalável e otimizando operações de banco de dados para ambientes de alto desempenho.',

      farmaPonteRole: 'Desenvolvedor Fullstack Sênior (ReactJS)',
      farmaPontePeriod: 'Nov 2020 - Mai 2021',
      farmaPonteLocation: 'Sorocaba, SP',
      farmaPonteDescription: 'Mantive e modernizei sistemas legados enquanto implementava rotinas otimizadas de consultas de banco de dados e soluções complexas de gestão de dados usando SQL Server, garantindo estabilidade e desempenho do sistema.',

      grupoSolucoesRole: 'Desenvolvedor Frontend Júnior',
      grupoSolucoesPeriod: 'Mai 2020 - Nov 2020',
      grupoSolucoesLocation: 'Sorocaba, SP',
      grupoSolucoesDescription: 'Desenvolvi landing pages responsivas e materiais de marketing digital, criando experiências de usuário envolventes para campanhas promocionais e iniciativas especiais.',

      greenoneRole: 'Desenvolvedor Frontend Júnior',
      greenonePeriod: 'Jan 2019 - Abr 2020',
      greenoneLocation: 'Votorantim, SP',
      greenoneDescription: 'Mantive aplicações web e sistemas clientes em produção, fornecendo suporte contínuo de desenvolvimento e implementando melhorias de funcionalidades em portfólios diversos de clientes.',

      capgeminiRole: 'Técnico de Infraestrutura Júnior',
      capgeminiPeriod: 'Abr 2013 - Jan 2015',
      capgeminiLocation: 'Votorantim, SP',
      capgeminiDescription: 'Gerenciei operações de infraestrutura de TI incluindo configuração, manutenção e suporte técnico para dispositivos de computação e sistemas de rede em toda a organização.',

      year: 'ano',
      years: 'anos',
      month: 'mês',
      months: 'meses'
    },
    numbers: {
      titleLine1: 'Uma década de código.',
      titleLine2: 'Impacto real.',
      yearsLabel: 'Anos de experiência',
      projectsLabel: 'Projetos entregues',
      companiesLabel: 'Empresas',
      packagesLabel: 'Pacotes npm publicados'
    },
    education: {
      eyebrow: 'Formação',
      title: 'Formação e certificações',
      degree: 'Graduação',
      technical: 'Curso técnico',
      certification: 'Certificação',
      inProgress: 'Em andamento',
      unip: 'UNIP - Universidade Paulista',
      unipDegree: 'Bacharelado em Análise de Sistemas de Computador',
      unipPeriod: 'Janeiro 2026 - Janeiro 2028',
      etec: 'ETEC - Escola Técnica Estadual de São Paulo',
      etecDegree: 'Educação Técnica em Tecnologia da Informação/Software',
      etecPeriod: '2010 - 2011',
      certGoogle: 'Google Fundamentos de Codificação',
      certGoogleIssuer: 'Google',
      certEfset: 'EF SET Inglês',
      certEfsetIssuer: 'EF Education First',
      certEfsetScore: '65/100 · C1 Proficiência Efetiva'
    },
    achievements: {
      title: 'Conquistas desbloqueadas',
      items: [
        { title: 'First Commit', description: '+10 anos em tech' },
        { title: 'Open Source Hero', description: '3+ projetos públicos' },
        { title: 'Polyglot', description: 'Bilíngue EN/PT' },
        { title: 'Container Master', description: 'Docker + Kubernetes' },
        { title: 'AI Explorer', description: 'Projetos de IA/LLM' },
        { title: 'Scholar', description: 'Graduação em Computação' },
        { title: 'Published Author', description: 'Pacotes NPM' },
        { title: 'Security First', description: 'Projetos focados em segurança' },
      ]
    },
    contact: {
      eyebrow: 'Contato',
      headline: 'Vamos construir algo *juntos?*',
      lead: 'Tem um projeto, uma ideia ou uma oportunidade? Vamos conversar.',
      emailCta: 'Enviar e-mail',
      whatsappCta: 'WhatsApp',
      copyLabel: 'Copiar endereço de e-mail',
      copyHint: 'Clique para copiar',
      copied: 'E-mail copiado!',
      email: 'E-mail',
      phone: 'WhatsApp',
      linkedin: 'LinkedIn',
      location: 'Localização',
      locationValue: 'Sorocaba, São Paulo, Brasil',
      whatsappMessage: 'Olá Edvaldo! Encontrei seu portfólio e gostaria de entrar em contato.'
    },
    footer: {
      tagline: 'Desenvolvedor Fullstack Sênior criando produtos com TypeScript e IA.',
      navTitle: 'Navegação',
      contactTitle: 'Contato',
      socialTitle: 'Redes',
      rights: 'Todos os direitos reservados.',
      builtWith: 'Feito com React, Vite e GSAP.'
    }
  }
}
