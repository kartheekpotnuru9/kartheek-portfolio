// Edit this file to update portfolio content.
export const profile = {
  name: 'Kartheek Potnuru',
  initials: 'KP',
  role: 'Python Developer',
  email: 'kartheekpotnuru9@gmail.com',
  location: 'Andhra Pradesh, India',
  github: 'https://github.com/kartheekpotnuru9',
  linkedin: 'https://www.linkedin.com/in/kartheek-potnuru/',
  leetcode: 'https://leetcode.com/u/kartheekpotnuru9/',
  resume: '/Kartheek_Potnuru_Resume.pdf',
  // To change the profile photo, replace public/profile.webp or update this path.
  photo: '/profile.webp',
}

export const internships = [
  {
    role: 'AWS Cloud Intern',
    organization: 'HashTek Solutions',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: 'Jun 2024 – Jul 2024',
    type: 'cloud',
    points: [
      'Configured AWS services including EC2, S3, IAM, VPN and Load Balancers to create cloud environments.',
      'Applied access control, secure connections and traffic distribution using IAM, VPN and Load Balancers.',
      'Worked with IaaS, PaaS and SaaS concepts to design scalable, cost-efficient cloud architectures.',
    ],
  },
  {
    role: 'Python Full Stack Intern',
    organization: 'GMR Institute of Technology',
    location: 'Rajam, Andhra Pradesh',
    period: 'Dec 2025 – Mar 2026',
    type: 'python',
    points: [
      'Developed full-stack web applications using Python, SQL, HTML, CSS and JavaScript.',
      'Performed SQL database operations and applied data structures and algorithms to programming problems.',
      'Debugged and improved both front-end and back-end components, strengthening full-stack development skills.',
    ],
  },
]

export const projects = [
  {
    name: 'AURA — Semantic Plagiarism Detection',
    category: 'NLP',
    subtitle: 'Semantic Plagiarism Detection Using GNN',
    description: 'An AI-powered system designed to detect copied and paraphrased research content beyond exact word matches.',
    points: [
      'Combined SentenceTransformer embeddings and Graph Neural Networks for hybrid similarity scoring.',
      'Analyzed a research-paper graph containing 2,541 papers.',
      'Achieved 88% detection accuracy, as reported in the project.',
    ],
    stack: ['PyTorch', 'SentenceTransformers', 'NLP', 'GNN', 'Neo4j', 'Cosine Similarity', 'LaTeX Parsing'],
    github: 'https://github.com/kartheekpotnuru9/aura-plagiarism-detection',
    accuracy: '88%',
    type: 'aura',
  },
  {
    name: 'Sign Language Recognition',
    category: 'Computer Vision',
    subtitle: 'Sign Language Recognition Using CNN',
    description: 'A sign language to text and speech system that helps make communication more accessible.',
    points: [
      'Used a CNN to classify sign language gestures captured from images.',
      'Implemented real-time gesture recognition with webcam input and text output.',
      'Integrated text-to-speech and achieved 91% classification accuracy in the project.',
    ],
    stack: ['Python', 'CNN', 'TensorFlow/Keras', 'OpenCV', 'NumPy', 'Google TTS'],
    github: 'https://github.com/kartheekpotnuru9/sign-language-to-text-and-speech',
    accuracy: '91%',
    type: 'sign',
  },
]

export const certificates = [
  {title:'Python Essentials', issuer:'Cisco Networking Academy', date:'Dec 2024', url:'https://drive.google.com/file/d/1ReInANajpHiQ1A7fEFLMtHG2ztss5byK/view?usp=drivesdk'},
  {title:'Generative AI Engineer', issuer:'L&T EduTech', date:'Jun 2025', url:'https://drive.google.com/file/d/1YKS3ptcVnyvAeqJP7_1KYEKUc0td6obE/view?usp=drivesdk'},
  {title:'Python (Basic)', issuer:'HackerRank', date:'Oct 2026', url:'https://www.hackerrank.com/certificates/0c0fb56da14e'},
  {title:'SQL (Basic)', issuer:'HackerRank', date:'Oct 2026', url:'https://www.hackerrank.com/certificates/c5e687b87dcf'},
]
