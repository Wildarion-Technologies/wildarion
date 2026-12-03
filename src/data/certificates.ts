export interface InternCertificate {
  id: string;
  name: string;
  email: string;
  domain: string;
  projectTitle: string;
  college: string;
  startDate: string;
  endDate: string;
  duration: string;
  issueDate: string;
  signatory: string;
  skills: string[];
  workDone: string[];
}

export const INTERN_CERTIFICATES: InternCertificate[] = [
  {
    id: 'WA/INT/2026/0147',
    name: 'Priya Ramanathan',
    email: 'priya.ramanathan@student.tce.edu',
    domain: 'Full Stack Web Development',
    projectTitle: 'Smart Attendance Management System',
    college: 'Thiagarajar College of Engineering, Madurai',
    startDate: '01 June 2026',
    endDate: '31 July 2026',
    duration: '2 Months (8 Weeks)',
    issueDate: '03 December 2026',
    signatory: 'M Kaushal Maran · Founder & Director',
    skills: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Database Design'],
    workDone: [
      'Designed and built the responsive faculty & student attendance dashboard in React and TypeScript.',
      'Implemented RESTful API endpoints for real-time attendance marking, filtering, and CSV/PDF reporting.',
      'Integrated role-based access views and automated parent notification triggers.',
      'Optimized frontend bundle performance and mobile responsiveness across campus devices.',
    ],
  },
  {
    id: 'WA/INT/2026/0148',
    name: 'Arjun Karthik S.',
    email: 'arjun.karthik@vitstudent.ac.in',
    domain: 'AI & Computer Vision',
    projectTitle: 'Exam Hall Anomaly Detection Pipeline',
    college: 'Vellore Institute of Technology (VIT), Vellore',
    startDate: '15 May 2026',
    endDate: '15 July 2026',
    duration: '2 Months (8 Weeks)',
    issueDate: '03 December 2026',
    signatory: 'M Kaushal Maran · Founder & Director',
    skills: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'RTSP Streams'],
    workDone: [
      'Built multi-stream frame sampling and inference pipelines for real-time classroom monitoring.',
      'Fine-tuned pose and gaze estimation thresholds to reduce false-positive alerts.',
      'Exposed low-latency FastAPI health and alert endpoints for the CEPTRON command center.',
    ],
  },
  {
    id: 'WA/INT/2026/0149',
    name: 'Divya Bharathi M.',
    email: 'divya.bharathi@simats.edu.in',
    domain: 'UI/UX & Frontend Engineering',
    projectTitle: 'Community Volunteer & NGO Portal UI',
    college: 'SIMATS School of Engineering, Chennai',
    startDate: '01 July 2026',
    endDate: '31 August 2026',
    duration: '2 Months (8 Weeks)',
    issueDate: '03 December 2026',
    signatory: 'M Kaushal Maran · Founder & Director',
    skills: ['Figma', 'React', 'Framer Motion', 'Design Systems', 'Accessibility'],
    workDone: [
      'Created high-fidelity wireframes, component tokens, and interactive prototypes in Figma.',
      'Developed accessible volunteer discovery cards and one-click registration flows.',
      'Conducted cross-device mobile testing and refined micro-interactions for fast load times.',
    ],
  },
];

export const findCertificate = (query: string): InternCertificate | undefined => {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return INTERN_CERTIFICATES.find(
    (c) =>
      c.id.toLowerCase() === q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase() === q
  );
};
