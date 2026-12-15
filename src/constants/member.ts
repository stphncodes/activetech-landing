export interface MemberProps {
  name: string;
  /** Set this to give the member a profile page at /team/<slug>. */
  slug?: string;
  /** One-line summary shown under the name on the profile page. */
  tagline?: string;
  /** "About" paragraphs on the profile page. */
  bio?: string[];
  /** "What <name> does" cards on the profile page. */
  focusAreas?: { title: string; description: string }[];
  /** "Activities" list on the profile page. */
  activities?: string[];
  role: string;
  imageUrl: string;
  /** Zoom for photos that have their own transparent frame, so the face fills the circle. */
  imageScale?: number;
  linkedin?: string;
  github?: string;
  email?: string;
  skills: string[];
}

export const membersList: MemberProps[] = [
  {
    name: "David Emmanuel",
    slug: "david-emmanuel",
    role: "COO & Applied AI",
    imageUrl: "david.jpg",
    email: "operations@activetechconsult.com",
    tagline:
      "Keeps Active Technologies running smoothly and explores how AI can make the products we build smarter.",
    bio: [
      "David is the Chief Operating Officer at Active Technologies, responsible for how the company runs day to day: how teams work together, how projects move forward, and how we deliver for our clients.",
      "Alongside operations, David is deeply immersed in applied AI, exploring how it can be put to work across different areas, especially marketing, design and content creation.",
    ],
    focusAreas: [
      {
        title: "Operations",
        description:
          "Running the day-to-day of the company so teams have what they need to do their best work.",
      },
      {
        title: "Project delivery",
        description:
          "Keeping client projects on track from kickoff through to release.",
      },
      {
        title: "Applied AI",
        description:
          "Finding practical ways to put AI to work, especially in marketing, design and content creation.",
      },
      {
        title: "Data analysis",
        description:
          "Turning raw data into analysis and visualisations that support better decisions.",
      },
    ],
    activities: [
      "Overseeing day-to-day company operations",
      "Coordinating teams and delivery across client projects",
      "Exploring practical applications of AI in marketing, design and content creation",
      "Analysing data and building models with Python and SQL",
      "Presenting findings through clear data visualisations",
    ],
    skills: [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "Data Visualization",
      "SQL",
    ],
  },
  {
    name: "Joshua Madu",
    slug: "joshua-madu",
    role: "Lead Software Engineer & Full-Stack Developer",
    imageUrl: "joshua-madu.jpeg",
    tagline:
      "Leads the engineering behind the software Active Technologies builds for its clients.",
    bio: [
      "Joshua is the Lead Software Engineer at Active Technologies, guiding the engineering team and the technical direction of the software we build.",
      "Joshua is a full-stack developer who works across the frontend and backend, building interfaces with React and Next.js and designing APIs and services with Node.js, NestJS, Express, MongoDB and TypeScript.",
    ],
    focusAreas: [
      {
        title: "Technical leadership",
        description:
          "Setting the technical direction for projects and guiding the engineers who build them.",
      },
      {
        title: "Frontend engineering",
        description:
          "Building fast, responsive web interfaces with React and Next.js.",
      },
      {
        title: "Backend engineering",
        description:
          "Building reliable server-side applications with Node.js, NestJS and Express.",
      },
      {
        title: "APIs & data",
        description:
          "Designing clean APIs and data models, with MongoDB as the main database.",
      },
      {
        title: "Code quality",
        description:
          "Keeping codebases maintainable through TypeScript, reviews and shared standards.",
      },
    ],
    activities: [
      "Leading the engineering team on client projects",
      "Designing backend architecture and APIs",
      "Building web interfaces with React and Next.js",
      "Building services with Node.js, NestJS and Express",
      "Modelling and managing data in MongoDB",
      "Reviewing code and supporting other engineers",
    ],
    skills: [
      "React JS",
      "Next JS",
      "Node JS",
      "NestJs",
      "Express JS",
      "MongoDB",
      "TypeScript",
    ],
  },
  {
    name: "Debasish Sarkar",
    role: "DevOps engineer",
    imageUrl: "debasish.png",
    imageScale: 1.35,
    skills: ["AWS", "Docker", "Terraform", "Kubernetes", "Jenkins"],
    linkedin: "linkedin.com/in/debasish-sarkar-08465388",
    github: "",
    email: "debasishrocks27@gmail.com",
  },
  {
    name: "Antaro Hyedima Waha",
    role: "Senior backend engineer",
    imageUrl: "dm.jpg",
    skills: [".NET", "Azure cloud", "Docker", "Redis"],
    linkedin: "",
  },
  {
    name: "Jean Pratt",
    role: "Software Engineer",
    imageUrl: "jean.jpeg",
    skills: ["React", "Redux", "GraphQL", "AWS Amplify"],
  },
  {
    name: "Joshua Alex",
    role: "Sr. Fullstack Engineer",
    imageUrl: "joshua.jpg",
    skills: ["React", "Node JS", "MongoDB", "Express JS", "TypeScript"],
    linkedin: "",
  },
  {
    name: "Shehu-Fatiudeen Lawal",
    role: "DevOps Engineer",
    imageUrl: "shehu.jpg",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
  },


  //   {
  //     name: '',
  //     role: '',
  //     skills: ['', '', '', '', ''],
  //     linkedin: '',
  //     github: '',
  //     email: '',
  //   },
  //   {
  //     name: '',
  //     role: '',
  //     skills: ['', '', '', '', ''],
  //     linkedin: '',
  //     github: '',
  //     email: '',
  //   },
  //   {
  //     name: '',
  //     role: '',
  //     skills: ['', '', '', '', ''],
  //     linkedin: '',
  //     github: '',
  //     email: '',
  //   },
];

/** Members that have their own profile page. */
export const profiledMembers = membersList.filter(
  (member): member is MemberProps & { slug: string } => Boolean(member.slug)
);

export function getMemberBySlug(slug: string) {
  return profiledMembers.find((member) => member.slug === slug);
}
