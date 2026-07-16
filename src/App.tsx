import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  BriefcaseBusiness,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
} from 'lucide-react';

type Language = 'en' | 'pt-BR' | 'es';

const languageLabels: Record<Language, string> = {
  en: 'English',
  'pt-BR': 'Português',
  es: 'Español',
};

const fullName = 'João Antônio';

const socialLinks = [
  {
    href: 'https://www.linkedin.com/in/joaoanb/',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'https://github.com/Joaoanbp',
    icon: Github,
    label: 'GitHub',
  },
];

const resume = {
  en: {
    role: 'Software Engineer',
    location: 'Brasília, Brazil',
    summary:
      'Software Engineer with hands-on experience in IT infrastructure, technical support, and observability for production environments.',
    sections: {
      about: 'About',
      certifications: 'Certifications & Badges',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
    },
    about: [
      'Software Engineer with practical experience in IT infrastructure, technical support, and observability for production environments. I work in technology at Granja Faria, supporting proactive service monitoring, diagnosing failures in data pipelines, and maintaining corporate systems. I am especially interested in systems infrastructure, cloud computing, and Linux environments, with continuous study in virtualization, networking, and observability tools such as Grafana.',
      'Beyond professional experience, I have participated in technical robotics competitions (FLL, TBR, OBR), programming contests (ICPC Latin America), networking competitions (Huawei ICT Competition - Cloud Track), and hackathons. These experiences strengthened my problem-solving, analytical reasoning, and teamwork under pressure.',
    ],
    certifications: ['Cisco Networking Basics'],
    experience: [
      {
        title: 'IT - Internship',
        meta: 'Granja Faria - 2025 to Present',
        description:
          'Supports corporate technology operations with proactive service monitoring, troubleshooting for data pipelines, and maintenance of production systems.',
      },
      {
        title: 'Robotics Instructor',
        meta: 'Marista Champagnat - 2023 - 2024',
        description:
          'Taught educational robotics and programming to elementary students from 1st to 8th grade, using tools such as Matata, LudoBot, VinciBot, EV3, and SPIKE Prime. Adapted lessons from block-based programming to Python for students ready for more advanced challenges.',
      },
      {
        title: 'Robotics Instructor',
        meta: 'Zoom Education for Life - 2023 - 2024',
        description:
          'Led practical robotics classes with a focus on clear instruction, hands-on activities, and progressive learning paths for programming logic, robotics kits, and introductory Python.',
      },
    ],
    education: [
      {
        title: 'Software Engineering',
        meta: 'Instituto Brasileiro de Ensino, Desenvolvimento e Pesquisa (IDP) - 2024',
        description:
          'Participated in three hackathons, winning once. Research experience in computer vision with drones and IoT, with DevOps practice.',
      },
      {
        title: 'Systems Analysis and Development',
        meta: 'Universidade Católica de Brasília (UCB) - 2023',
        description: 'Focused on community-oriented IT work and practical software development foundations.',
      },
      {
        title: 'Graphic Design and Multimedia Technician',
        meta: 'SENAI - 2018 to 2019',
        description:
          'Focused on web design, game design, visual communication, and video production.',
      },
    ],
    skills: [
      'React',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'Power BI',
      'Office 365',
      'Azure Fabric',
      'Grafana',
      'Linux',
      'Graphic Design',
      'Python',
      'C',
      'C++',
      'Java',
    ],
  },
  'pt-BR': {
    role: 'Engenheiro de Software',
    location: 'Brasília, Brasil',
    summary:
      'Engenheiro de Software com experiência prática em infraestrutura de TI, suporte técnico e observabilidade de ambientes produtivos.',
    sections: {
      about: 'Sobre',
      certifications: 'Certificações e badges',
      experience: 'Experiência',
      education: 'Formação',
      skills: 'Competências',
    },
    about: [
      'Engenheiro de Software com experiência prática em infraestrutura de TI, suporte técnico e observabilidade de ambientes produtivos. Atuo na área de tecnologia da Granja Faria, com atividades envolvendo monitoramento proativo de serviços, diagnóstico de falhas em pipelines de dados e sustentação de sistemas corporativos. Tenho interesse em infraestrutura de sistemas, cloud computing e ambientes Linux, com estudo contínuo em virtualização, redes e ferramentas de observabilidade como Grafana.',
      'Além da experiência profissional, participei de competições técnicas de robótica (FLL, TBR, OBR), programação (ICPC Latin America), redes (Huawei ICT Competition - Cloud Track) e hackathons, experiências que fortaleceram minhas habilidades em resolução de problemas, raciocínio analítico e trabalho em equipe sob pressão.',
    ],
    certifications: ['Cisco Networking Basics'],
    experience: [
      {
        title: 'Estagiário de TI',
        meta: 'Granja Faria - 2025 até o presente',
        description:
          'Atuação em operações de tecnologia corporativa, com monitoramento proativo de serviços, diagnóstico de falhas em pipelines de dados e sustentação de sistemas produtivos.',
      },
      {
        title: 'Instrutor de Robótica',
        meta: 'Marista Champagnat - 2023 - 2024',
        description:
          'Ensinou robótica educacional e programação para estudantes do 1º ao 8º ano do ensino fundamental, usando ferramentas como Matata, LudoBot, VinciBot, EV3 e SPIKE Prime. Adaptou aulas de programação em blocos para Python para estudantes prontos para desafios mais avançados.',
      },
      {
        title: 'Instrutor de Robótica',
        meta: 'Zoom Education for Life - 2023 - 2024',
        description:
          'Conduziu aulas práticas de robótica com foco em instrução clara, atividades mão na massa e trilhas progressivas de aprendizagem em lógica de programação, kits de robótica e Python introdutório.',
      },
    ],
    education: [
      {
        title: 'Engenharia de Software',
        meta: 'Instituto Brasileiro de Ensino, Desenvolvimento e Pesquisa (IDP) - 2024',
        description:
          'Participou de três hackathons, com uma vitória. Experiência em pesquisa de visão computacional com drones e IoT, além de prática em DevOps.',
      },
      {
        title: 'Análise e Desenvolvimento de Sistemas',
        meta: 'Universidade Católica de Brasília (UCB) - 2023',
        description:
          'Foco em trabalho comunitário de TI e fundamentos práticos de desenvolvimento de software.',
      },
      {
        title: 'Técnico em Design Gráfico e Multimídia',
        meta: 'SENAI - 2018 a 2019',
        description:
          'Foco em web design, game design, comunicação visual e produção de vídeo.',
      },
    ],
    skills: [
      'React',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'Power BI',
      'Office 365',
      'Azure Fabric',
      'Grafana',
      'Linux',
      'Design gráfico',
      'Python',
      'C',
      'C++',
      'Java',
    ],
  },
  es: {
    role: 'Ingeniero de Software',
    location: 'Brasília, Brasil',
    summary:
      'Ingeniero de Software con experiencia práctica en infraestructura de TI, soporte técnico y observabilidad de entornos productivos.',
    sections: {
      about: 'Perfil',
      certifications: 'Certificaciones e insignias',
      experience: 'Experiencia',
      education: 'Educación',
      skills: 'Habilidades',
    },
    about: [
      'Ingeniero de Software con experiencia práctica en infraestructura de TI, soporte técnico y observabilidad de entornos productivos. Trabajo en el área de tecnología de Granja Faria, con actividades relacionadas con el monitoreo proactivo de servicios, diagnóstico de fallas en pipelines de datos y soporte de sistemas corporativos. Me interesan la infraestructura de sistemas, cloud computing y los entornos Linux, con estudio continuo en virtualización, redes y herramientas de observabilidad como Grafana.',
      'Además de la experiencia profesional, participé en competencias técnicas de robótica (FLL, TBR, OBR), programación (ICPC Latin America), redes (Huawei ICT Competition - Cloud Track) y hackathons. Estas experiencias fortalecieron mis habilidades de resolución de problemas, razonamiento analítico y trabajo en equipo bajo presión.',
    ],
    certifications: ['Cisco Networking Basics'],
    experience: [
      {
        title: 'Pasante de TI',
        meta: 'Granja Faria - 2025 hasta el presente',
        description:
          'Apoya operaciones tecnológicas corporativas con monitoreo proactivo de servicios, diagnóstico de fallas en pipelines de datos y mantenimiento de sistemas productivos.',
      },
      {
        title: 'Instructor de Robótica',
        meta: 'Marista Champagnat - 2023 - 2024',
        description:
          'Enseñó robótica educativa y programación a estudiantes de primaria del 1.º al 8.º grado, usando herramientas como Matata, LudoBot, VinciBot, EV3 y SPIKE Prime. Adaptó clases de programación por bloques a Python para estudiantes preparados para desafíos más avanzados.',
      },
      {
        title: 'Instructor de Robótica',
        meta: 'Zoom Education for Life - 2023 - 2024',
        description:
          'Dirigió clases prácticas de robótica con foco en instrucción clara, actividades prácticas y rutas progresivas de aprendizaje en lógica de programación, kits de robótica y Python introductorio.',
      },
    ],
    education: [
      {
        title: 'Análisis y Desarrollo de Sistemas',
        meta: 'Universidade Católica de Brasília (UCB) - 2023',
        description:
          'Enfoque en trabajo comunitario de TI y fundamentos prácticos de desarrollo de software.',
      },
      {
        title: 'Ingeniería de Software',
        meta: 'Instituto Brasileiro de Ensino, Desenvolvimento e Pesquisa (IDP) - 2024',
        description:
          'Participó en tres hackathons y ganó una vez. Experiencia de investigación en visión computacional con drones e IoT, además de práctica en DevOps.',
      },
      {
        title: 'Técnico en Diseño Gráfico y Multimedia',
        meta: 'SENAI - 2018 a 2019',
        description:
          'Enfoque en diseño web, diseño de juegos, comunicación visual y producción de video.',
      },
    ],
    skills: [
      'React',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'Power BI',
      'Office 365',
      'Azure Fabric',
      'Grafana',
      'Linux',
      'Diseño gráfico',
      'Python',
      'C',
      'C++',
      'Java',
    ],
  },
} satisfies Record<
  Language,
  {
    role: string;
    location: string;
    summary: string;
    sections: Record<
      'about' | 'certifications' | 'experience' | 'education' | 'skills',
      string
    >;
    about: string[];
    certifications: string[];
    experience: ResumeItem[];
    education: ResumeItem[];
    skills: string[];
  }
>;

type ResumeItem = {
  title: string;
  meta: string;
  description: string;
};

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const content = resume[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className="min-h-screen bg-[#f2eee6] px-5 py-6 text-[#243128] sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-6 border-b border-[#cfc4b3] pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold leading-tight text-[#1c2b22] sm:text-5xl">
              {fullName}
            </h1>
            <p className="mt-3 text-xl text-[#6f5539]">{content.role}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#5c6b5f]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {content.location}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  aria-label={`${label} profile`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#cfc4b3] bg-[#fffdf8] px-3 text-sm font-medium text-[#284635] shadow-sm transition hover:border-[#8b704f] hover:bg-[#efe6d8] focus:outline-none focus:ring-2 focus:ring-[#284635] focus:ring-offset-2"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div
            aria-label="Select language"
            className="grid grid-cols-3 rounded-lg border border-[#cfc4b3] bg-[#fffdf8] p-1 shadow-sm"
            role="group"
          >
            {(Object.keys(languageLabels) as Language[]).map((option) => (
              <button
                aria-pressed={language === option}
                className={`min-h-10 rounded-md px-3 text-sm font-medium transition ${
                  language === option
                    ? 'bg-[#284635] text-white shadow-sm'
                    : 'text-[#5c6b5f] hover:bg-[#efe6d8] hover:text-[#2f2418]'
                }`}
                key={option}
                lang={option}
                onClick={() => setLanguage(option)}
                type="button"
              >
                {languageLabels[option]}
              </button>
            ))}
          </div>
        </header>

        <section aria-labelledby="summary-title" lang={language}>
          <h2 className="sr-only" id="summary-title">
            Summary
          </h2>
          <p className="max-w-3xl text-lg leading-8 text-[#36473e]">
            {content.summary}
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="space-y-8">
            <section aria-labelledby="about-title" lang={language}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e4dccf] text-[#284635]">
                  <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-semibold text-[#1c2b22]" id="about-title">
                  {content.sections.about}
                </h2>
              </div>
              <div className="mt-5 space-y-4 border-l-2 border-[#8b704f] pl-5">
                {content.about.map((paragraph) => (
                  <p className="leading-7 text-[#35463b]" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
            <ResumeSection
              icon={<BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />}
              items={content.experience}
              title={content.sections.experience}
            />
            <ResumeSection
              icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
              items={content.education}
              title={content.sections.education}
            />
          </div>

          <aside className="space-y-7 border-t border-[#cfc4b3] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h2 className="text-base font-semibold text-[#1c2b22]">
                {content.sections.certifications}
              </h2>
              <div className="mt-4 space-y-3">
                {content.certifications.map((certification) => (
                  <div
                    className="flex items-start gap-3 rounded-md border border-[#cfc4b3] bg-[#fffdf8] p-3 text-sm text-[#35463b] shadow-sm"
                    key={certification}
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 flex-none text-[#6f5539]" aria-hidden="true" />
                    <span>{certification}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#1c2b22]">
                {content.sections.skills}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {content.skills.map((skill) => (
                  <span
                    className="rounded-md border border-[#cfc4b3] bg-[#fffdf8] px-3 py-2 text-sm text-[#35463b]"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

type ResumeSectionProps = {
  icon: React.ReactNode;
  items: ResumeItem[];
  title: string;
};

function ResumeSection({ icon, items, title }: ResumeSectionProps) {
  return (
    <section aria-labelledby={`${title}-title`}>
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e4dccf] text-[#284635]">
          {icon}
        </span>
        <h2 className="text-xl font-semibold text-[#1c2b22]" id={`${title}-title`}>
          {title}
        </h2>
      </div>
      <div className="mt-5 space-y-5">
        {items.map((item) => (
          <article className="border-l-2 border-[#8b704f] pl-5" key={item.title}>
            <h3 className="text-base font-semibold text-[#1c2b22]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-[#6f5539]">{item.meta}</p>
            <p className="mt-3 leading-7 text-[#35463b]">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default App;
