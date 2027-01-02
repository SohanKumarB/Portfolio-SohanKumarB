export const PROFILE = {
  fullName: 'Sohan Kumar B.',
  shortName: 'Sohan Kumar',
  brand: 'sohan_kumar.dev',
  title: 'Aspiring Software Engineer',
  location: 'Bengaluru, India',
  timeZone: 'Asia/Kolkata',
  defaultPhoto: 'images/sohan-photo.png',
  heroHeading: "Hi, I'm Sohan Kumar.",
  heroDescription:
    'Computer Science Engineering student passionate about software development, AI, and building meaningful digital experiences.',
  tagline: 'Curious about how things work. Inspired by what I can create.',
  aboutParagraphs: [
    'I am a Computer Science and Engineering student who is curious about technology and passionate about exploring how things work.',
    'I am interested in software development, artificial intelligence, machine learning, web development, and data science. I enjoy exploring new technologies, experimenting with ideas, and building practical projects that solve real-world problems.',
    'I am continuously learning and improving my technical skills while working towards becoming a software engineer.',
  ],
  careerGoal:
    'My primary career goal is to become a Java Developer and grow into a skilled software engineer. I am currently building my programming foundations and exploring different areas of computer science through academic projects and personal experimentation.',
  education: {
    institution: 'MVJ College of Engineering',
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    location: 'Bengaluru, Karnataka',
    period: '2024–2028',
    academicYear: '3rd Year',
  },
}

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@SohanKumarB',
    url: 'https://github.com/SohanKumarB',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'sohan-kumar-b',
    url: 'https://www.linkedin.com/in/sohan-kumar-b-b29873358/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@sokub_011',
    url: 'https://www.instagram.com/sokub_011/',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@SohankumarB12',
    url: 'https://x.com/SohankumarB12',
  },
]

export const SKILL_CATEGORIES = [
  {
    index: '01',
    title: 'Programming Languages',
    note: 'Core languages explored across coursework, problem-solving, and projects.',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    index: '02',
    title: 'Web Development',
    note: 'Building interactive interfaces and structured client-side data flows.',
    items: ['HTML', 'CSS', 'React', 'TypeScript', 'JSON'],
  },
  {
    index: '03',
    title: 'Tools and Platforms',
    note: 'Everyday editors, version control, and development environments.',
    items: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'PyCharm',
      'Ubuntu',
      'Antigravity IDE',
      'Google AI Studio',
    ],
  },
  {
    index: '04',
    title: 'Other Areas of Interest',
    note: 'Foundational computer science subjects and emerging domains I study.',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Microcontrollers',
    ],
  },
]

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'java', label: 'Java & Backend' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'web', label: 'Web & Frontend' },
]

export const PROJECTS = [
  {
    id: 'chest-xray',
    title: 'Chest X-ray Abnormalities Detection',
    shortTitle: 'Chest X-ray AI',
    wordmark: 'X-RAY AI',
    categories: ['ai'],
    domain: 'AI & Medical Imaging',
    description:
      'An AI-based medical image analysis project designed to identify abnormalities in chest X-ray images, including Pneumonia, Tuberculosis, and Normal cases.',
    technologies: ['Python', 'Machine Learning', 'Deep Learning', 'EfficientNet-B0', 'Streamlit'],
    github: 'https://github.com/SohanKumarB/Chest-x-ray-Abnormalities-Detection',
    image: 'images/chest-xray.jpg',
    imageAlt:
      'Minimalist editorial chest radiograph artwork with subtle coral analytical lung contours on matte charcoal.',
    caption: 'EfficientNet-B0 classification and Streamlit view',
    statement: 'Deep learning built to screen chest X-ray scans.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'Explores applying convolutional neural networks (EfficientNet-B0) to classify chest X-ray scans across three categories: Pneumonia, Tuberculosis, and Normal.',
    highlights: [
      'Built an image classification workflow focused on medical radiography.',
      'Wrapped inference inside a Streamlit interface for direct image uploads.',
      'Practiced preprocessing, model evaluation, and presenting predictions clearly.',
    ],
  },
  {
    id: 'tcp-analyzer',
    title: 'TCP Client-Server Communication Monitoring and Analysis System',
    shortTitle: 'TCP Analyzer',
    wordmark: 'TCP/IP',
    categories: ['java'],
    domain: 'Java & Networking',
    description:
      'A Java-based networking project designed to monitor TCP client-server communication, track connections and disconnections, and analyze message counts and data transfer through a dashboard.',
    technologies: ['Java', 'TCP/IP', 'Socket Programming', 'Java Swing'],
    github: 'https://github.com/SohanKumarB/CN-AAT-TCP-Client-Server-Communication-Monitoring-and-Analysis-System-',
    image: 'images/tcp-analyzer.jpg',
    imageAlt:
      'Isometric editorial artwork depicting glowing amber data packet trajectories between matte steel server monoliths.',
    caption: 'Socket monitoring and live traffic dashboard',
    statement: 'Live TCP traffic tracked in one Java dashboard.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'Connects core computer networks concepts with Java socket programming to inspect live client-server traffic in one desktop dashboard.',
    highlights: [
      'Monitors active TCP connections and client disconnections in real time.',
      'Tracks message counts and data transfer volume across sessions.',
      'Built a structured desktop analysis view using Java Swing.',
    ],
  },
  {
    id: 'vybe',
    title: 'VYBE',
    shortTitle: 'VYBE',
    wordmark: 'VYBE',
    categories: ['web'],
    domain: 'Frontend Design',
    description:
      'A Spotify-inspired music streaming interface built to explore modern frontend development and interactive music application design.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
    github: 'https://github.com/SohanKumarB/VYBE',
    image: 'images/vybe.jpg',
    imageAlt:
      'Matte black vinyl record sleeve beside sculpted coral-red acoustic waveform ribs on dark basalt.',
    caption: 'Streaming interface and interactive library',
    statement: 'A rhythm-first interface for music listening.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'A focused frontend exploration recreating the rhythm, layout hierarchy, and interactive playback feel of a modern music streaming app.',
    highlights: [
      'Component-based interface structured with React and Vite.',
      'Designed responsive playlists, library views, and media controls.',
      'Focused on clean CSS styling, layout balance, and hover feedback.',
    ],
  },
  {
    id: 'movie-booking',
    title: '3D Movie Booking System',
    shortTitle: '3D Movie Booking',
    wordmark: '3D MOVIE',
    categories: ['web', 'java'],
    domain: 'Full-Stack & 3D Web',
    description:
      'An interactive movie booking application featuring a 3D-inspired user experience and modern frontend design.',
    technologies: ['React', 'Vite', 'Three.js', 'Spring Boot'],
    github: 'https://github.com/SohanKumarB/3D-Movie-Booking-System',
    image: 'images/movie-booking.jpg',
    imageAlt:
      'Symmetrical architectural photograph of a dark cinema auditorium with a crisp lime-white projector beam.',
    caption: 'Spatial auditorium view and booking workflow',
    statement: 'Cinema seat booking shaped in three dimensions.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'Combines an interactive Three.js frontend experience with a Spring Boot backend foundation to explore modern ticket booking flows.',
    highlights: [
      'Integrated 3D-inspired visual presentation using Three.js and React.',
      'Paired modern Vite frontend tooling with a Java Spring Boot backend.',
      'Explored spatial UI design for browsing screenings and booking seats.',
    ],
  },
  {
    id: 'student-mgmt',
    title: 'Student Management System',
    shortTitle: 'Student Management',
    wordmark: 'STUDENTS',
    categories: ['java'],
    domain: 'Java Full-Stack',
    description:
      'A student management application designed to manage student information and provide a structured management interface.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'Bootstrap',
      'Chart.js',
    ],
    github: 'https://github.com/SohanKumarB/StudentManagementSystem',
    image: 'images/student-mgmt.jpg',
    imageAlt:
      'Overhead editorial flat-lay of crisp cream grid ledger pages, graphite drafting cards, and a mustard divider.',
    caption: 'Structured records and secured dashboard views',
    statement: 'Organized student records with JWT security.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'A structured Java and Spring Boot application exploring authentication, relational persistence, and clean dashboard reporting.',
    highlights: [
      'Implemented backend data management with Spring Boot and MySQL.',
      'Added authentication exploration using Spring Security and JWT.',
      'Built management screens and data views with Bootstrap and Chart.js.',
    ],
  },
  {
    id: 'mytube',
    title: 'MyTube',
    shortTitle: 'MyTube',
    wordmark: 'MYTUBE',
    categories: ['web'],
    domain: 'Learning Application',
    description:
      'A YouTube-inspired playlist-based learning application designed to organize and manage video learning playlists.',
    technologies: [],
    github: 'https://github.com/SohanKumarB/MyTube',
    image: 'images/mytube.jpg',
    imageAlt:
      'Minimalist still life of overlapping cream index cards beside a dark reel frame and crimson bookmark ribbon.',
    caption: 'Curated study playlists and focused layout',
    statement: 'Focused playlists built for calm video learning.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'Built around a simple study problem: keeping educational videos organized into focused playlists instead of losing track across scattered tabs.',
    highlights: [
      'YouTube-inspired layout structured around learning playlists.',
      'Helps organize and group study videos into clear collections.',
      'Focused on practical usability and distraction-free navigation.',
    ],
  },
  {
    id: 'diabetes-risk',
    title: 'Diabetes Risk Intelligence',
    shortTitle: 'Diabetes Risk',
    wordmark: 'DIABETES',
    categories: ['ai', 'web'],
    domain: 'AI & Healthcare Analytics',
    description:
      'An end-to-end healthcare data analytics and machine learning web application built on the CDC BRFSS 2015 Diabetes Health Indicators dataset, featuring interactive Plotly charts, 21-feature risk assessment, model evaluation, and PDF reports.',
    technologies: ['Python', 'Flask', 'scikit-learn', 'Plotly', 'ReportLab', 'JavaScript'],
    github: 'https://github.com/SohanKumarB/DATATHON_project-Diabetes_Risk_Intelligence',
    liveUrl: 'https://diabetes-risk-intelligence.onrender.com',
    image: 'images/diabetes-risk.jpg',
    imageAlt:
      'Minimalist editorial artwork on matte charcoal showing fine coral and ivory logistic probability curves over a subtle biometric grid.',
    caption: 'BRFSS 2015 analytics, classification models, and Flask dashboard',
    statement: 'Healthcare data turned into interactive risk insights.',
    surface: '#f7f5ee',
    color: '#141311',
    overview:
      'Explores three variants of the CDC BRFSS 2015 Diabetes Health Indicators dataset (578,052 total records) and pairs trained scikit-learn Logistic Regression pipelines with an interactive Flask dashboard, locally bundled Plotly visualizations, and on-demand ReportLab PDF reports.',
    highlights: [
      'Analyzed three BRFSS 2015 dataset variants with class distributions, BMI comparisons, and missing/duplicate checks.',
      'Trained balanced StandardScaler and Logistic Regression pipelines across 21 health indicators with held-out macro metrics.',
      'Built a responsive single-page Flask dashboard with Plotly charts, interactive risk prediction, and downloadable PDF reports.',
    ],
  },
]

export const INTERESTS = [
  {
    index: '01',
    title: 'Java & Software Engineering',
    description:
      'Strengthening object-oriented programming, clean architecture, backend services with Spring Boot, and reliable problem-solving foundations.',
  },
  {
    index: '02',
    title: 'AI, Machine Learning & Data Science',
    description:
      'Learning how models analyze patterns in images and data—turning mathematical ideas into practical, testable tools.',
  },
  {
    index: '03',
    title: 'Web Development & Interfaces',
    description:
      'Designing responsive, readable web apps with React, TypeScript, and CSS that feel straightforward and pleasant to use.',
  },
  {
    index: '04',
    title: 'Systems, Networks & Hardware',
    description:
      'Understanding what happens under the hood across operating systems, databases, TCP/IP networking, and microcontrollers.',
  },
]
