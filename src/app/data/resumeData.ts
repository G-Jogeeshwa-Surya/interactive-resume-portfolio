export const resumeData = {
  personal: {
    name: "Ganji Jogeeshwar Surya",
    title: "UI/UX Designer & Front-End Developer (Fresher)",
    email: "suryaock@gmail.com",
    phone: "+91 8010032812",
    location: "Hyderabad, Telangana",
    linkedin: "linkedin.com/in/surya-g-131b05259/",
    github: "github.com/G-Jogeeshwa-Surya",
    website: "",
    bio: "Motivated B.Tech Computer Science (AI & ML) student with a strong foundation in software development and basic web technologies. Familiar with HTML, CSS, and JavaScript and interested in UI/UX design and front-end development. Passionate about building user-friendly applications and continuously learning modern web and design practices. Strong interest in creating intuitive user interfaces and improving user experience through design and interaction."
  },
  
  experience: [
    {
      id: 1,
      company: "Automation Anywhere",
      position: "Automation Anywhere Certified",
      duration: "Certified",
      location: "Online",
      achievements: [
        "Certified in Automation Anywhere RPA platform",
        "Demonstrated proficiency in building software bots"
      ]
    },
    {
      id: 2,
      company: "Salesforce",
      position: "Agentforce Specialist",
      duration: "Certified",
      location: "Online",
      achievements: [
        "Certified as an Agentforce Specialist by Salesforce",
        "Trained in configuring and deploying AI agents"
      ]
    }
  ],
  
  education: [
    {
      id: 1,
      institution: "KLEF Deemed To Be University",
      degree: "B.Tech in Computer Science & Engineering (AI & ML)",
      duration: "2022 – 2026",
      gpa: "7.8 CGPA",
      achievements: [
        "Focused on AI and Machine Learning specializations",
        "Active participant in technical coding events"
      ]
    },
    {
      id: 2,
      institution: "Sri Aadya Junior College",
      degree: "Intermediate (MPC)",
      duration: "2020 – 2022",
      gpa: "77%",
      achievements: [
        "Specialized in Mathematics, Physics, and Chemistry",
        "Secured First Division"
      ]
    },
    {
      id: 3,
      institution: "Geetanjali Olympiad School",
      degree: "Secondary Education",
      duration: "2020",
      gpa: "98%",
      achievements: [
        "Top performer in the school batch",
        "Participated in various science Olympiads"
      ]
    }
  ],
  
  skills: {
    technical: [
      "Python",
      "Java",
      "C",
      "SQL",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    tools: [
      "Figma",
      "MySQL",
      "DBMS",
      "Basic AWS",
      "MS Office",
      "Excel"
    ],
    soft: [
      "Analytical Thinking",
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Adaptability",
      "Wireframing",
      "Prototyping",
      "User Research"
    ]
  },
  
  projects: [
    {
      id: 1,
      name: "Smart Assistant-Driven Online Learning Platform (LMS)",
      description: "Designed and developed a scalable LMS with role-based authentication. Automated attendance and grading, and used data analysis for performance insights.",
      technologies: ["Python", "SQL", "HTML"],
      link: "https://github.com/G-Jogeeshwa-Surya"
    },
    {
      id: 2,
      name: "Interactive Resume Website with Animated UI",
      description: "Built an interactive resume website with multiple sections, smooth animated transitions, navigation-based direction control, and responsive design.",
      technologies: ["HTML", "CSS", "JavaScript", "Flask"],
      link: "https://github.com/G-Jogeeshwa-Surya"
    }
  ]
};

export type Section = "about" | "experience" | "education" | "skills" | "projects" | "contact";
