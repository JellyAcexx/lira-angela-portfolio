// Add another object here to add a project to the carousel and details page.
window.portfolioProjects = [{
  id: 'semcds',
  position:'Project Leader, Documentation and Quality Assurance',
  title: 'Smart Exam Management and Cheating Detection System (SEMCDS)',
  category: 'Web Application',
  description: 'An academic web-based examination management prototype that integrates online quiz administration, automated assessment, and AI-assisted examination monitoring.',
  technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQLite', 'OpenCV'],
  screenshots: [
    {label: 'Login', src: 'images/projects/semcds/login.png'},
    {label: 'Dashboard', src: 'images/projects/semcds/dashboard.png'},
    {label: 'Create Quiz', src: 'images/projects/semcds/create quiz.png'}
  ],
  information: [['Status','Prototype'], ['Duration','3 Months'], ['Project Type','Academic Group Project'], ['Subject','IT Project Management'], ['System Type','Web-Based Examination Management System']],
  overview: [
    'The Smart Exam Management and Cheating Detection System (SEMCDS) is a web-based prototype developed as an academic requirement for IT Project Management. It supports the creation, scheduling, administration, and monitoring of online quizzes through separate instructor and student interfaces.',
    'The system incorporates activity logging and camera-based monitoring to assist instructors in reviewing potentially suspicious examination activities. Flagged activities are intended for instructor review and do not automatically establish that a student has cheated.'
  ],
  roles: [
    {name:'Instructor / Administrator',icon:'clipboard-list',description:'Manages quizzes, schedules, student accounts, examination results, and flagged activities.'},
    {name:'Student',icon:'graduation-cap',description:'Joins scheduled quizzes using a quiz code, completes assessments, and views quiz results and feedback.'}
  ],
  technologyGroups: [
    {name:'Backend',items:['Python','Flask']},
    {name:'Frontend',items:['HTML','CSS','JavaScript','Jinja','Tailwind CSS']},
    {name:'Database',items:['SQLite']},
    {name:'Computer Vision',items:['OpenCV','NumPy','Ultralytics YOLO']}
  ],
  instructorFeatures:[
    {title:'Dashboard and Analytics',description:'View quizzes, schedules, results, and flagged activities.',icon:'chart-column'},
    {title:'Quiz Management',description:'Create, edit, schedule, publish, and manage quizzes.',icon:'clipboard-list'},
    {title:'AI-Assisted Question Generation',description:'Generate quiz questions from text or PDF documents when the AI service is configured.',icon:'file-text'},
    {title:'User Management',description:'Create and manage student accounts and invitations.',icon:'users'},
    {title:'Examination Monitoring',description:'Review logged activities and access camera-based monitoring when configured.',icon:'video'},
    {title:'Results and Reports',description:'Review scores and export examination results as CSV.',icon:'file-chart-column'}
  ],
  studentFeatures:[
    {title:'Quiz Access Using Quiz Code',description:'Join an assigned quiz using its quiz code.'},
    {title:'Scheduled Online Assessments',description:'Take online quizzes according to their scheduled availability.'},
    {title:'Examination Timer and Automatic Submission',description:'Follow the examination timer, with automatic submission when time expires.'},
    {title:'Monitoring Consent',description:'Review and provide consent for examination monitoring.'},
    {title:'Camera-Based Monitoring',description:'Participate in camera-based monitoring when it is configured.'},
    {title:'Quiz Results and Feedback',description:'View quiz results and feedback after an assessment.'}
  ],
  availability:'This project is an academic prototype and is not currently deployed online.'
}, {
  id:'bdas',
  position:'Quality Assurance',
  title:'Barangay Documents Appointment System (BDAS)',
  category:'Web Application',
  description:'A web-based document request and appointment scheduling system that allows barangay residents to request documents, book appointments, and track their request status online.',
  technologies:['React','Next.js','TypeScript','PostgreSQL','Prisma','Docker'],
  screenshots:[
    {label:'Login Page',src:'images/projects/bdas/login1.png'},
    {label:'Resident Dashboard',src:'images/projects/bdas/userside.png'},
    {label:'Secretary Dashboard',src:'images/projects/bdas/secretary.png'},
    {label:'Document Management',src:'images/projects/bdas/managedocuments.png'}
  ],
  information:[['Subject','System Quality Assurance (SQA)'],['Project Type','Academic Group Project'],['System Type','Web-Based Document Management and Appointment Scheduling System'],['Target Users','Barangay Residents and Barangay Secretary']],
  overview:[
    'The Barangay Documents Appointment System (BDAS) is a web-based document request and appointment scheduling system developed as an academic requirement for System Quality Assurance (SQA). It is designed for barangay residents and personnel, allowing residents to submit document requests, select available appointment schedules, and monitor request statuses online.',
    'Barangay secretaries can review and process requests, manage document types and appointment slots, generate reports, and print request slips and certificates. The system uses role-based access to provide different functionalities for residents and secretaries.'
  ],
  roles:[
    {name:'Resident',icon:'user-round',description:'Submits document requests, schedules appointments, tracks request statuses, and manages account information.'},
    {name:'Barangay Secretary',icon:'clipboard-list',description:'Processes document requests, manages appointment slots and document types, generates reports, and updates barangay information.'}
  ],
  technologyGroups:[
    {name:'Frontend',items:['React 19','Next.js 16','TypeScript','CSS Modules','CSS']},
    {name:'Backend',items:['Next.js API Routes']},
    {name:'Database',items:['PostgreSQL','Prisma ORM']},
    {name:'Authentication and Security',items:['Auth.js / NextAuth','bcryptjs','Zod']},
    {name:'UI Components',items:['Recharts','Lucide React']},
    {name:'Testing',items:['Jest','React Testing Library','Playwright']},
    {name:'Containerization',items:['Docker','Docker Compose']}
  ],
  integrations:['Neon PostgreSQL','Nodemailer / SMTP','Auth.js and Prisma','Docker and Playwright','Browser Printing and PDF Export'],
  featureGroups:[
    {name:'Resident features',items:[
      {title:'Account Registration and Authentication',icon:'user-round',description:"Create an account and sign in to access resident services."},
      {title:'Resident Dashboard',icon:'layout-dashboard',description:"View resident account information and document requests."},
      {title:'Online Document Requests',icon:'file-text',description:"Submit requests for available barangay documents online."},
      {title:'Appointment Booking',icon:'calendar-days',description:"Select an available appointment schedule for a document request."},
      {title:'Request Status Tracking',icon:'clipboard-check',description:"Monitor the current status of submitted requests."},
      {title:'Profile Management',icon:'user-cog',description:"Update resident account and profile information."},
      {title:'Password Reset',icon:'key-round',description:"Reset the password used to access the account."},
      {title:'Email Notifications (when configured)',icon:'mail',description:"Receive email notifications when the email service is configured."}
    ]},
    {name:'Secretary features',items:[
      {title:'Dashboard and Calendar Overview',icon:'layout-dashboard',description:"View the dashboard and appointment calendar."},
      {title:'Document Request Management',icon:'files',description:"Review and process residents' document requests."},
      {title:'Appointment Slot Management',icon:'calendar-days',description:"Manage available schedules for document appointments."},
      {title:'Document Type Management',icon:'file-cog',description:"Manage the types of documents residents can request."},
      {title:'Request Approval and Rejection',icon:'clipboard-check',description:"Approve or reject document requests after review."},
      {title:'Certificate and Request Slip Printing',icon:'printer',description:"Print certificates and request slips."},
      {title:'Reports and CSV Export',icon:'file-chart-column',description:"Generate reports and export information as CSV."},
      {title:'Barangay Settings Management',icon:'settings',description:"Update barangay information and settings."}
    ]}
  ]
}];

window.portfolioProjects.push({
  id:'eggsort',
  position:'Capstone Leader',
  title:'EGGSOR+: An IoT Based Prototype for Automated Egg Sorting',
  category:'Capstone / Thesis Project',
  description:'A smart egg sorting system that uses a camera, artificial intelligence, a weighing sensor, and automated hardware to inspect and sort eggs.',
  technologies:['Python','Flask','YOLO','OpenCV','ESP32','PostgreSQL'],
  screenshots:[
    {label:'Login',src:'images/projects/eggsort/login2.png'},
    {label:'Sorting Machine',src:'images/projects/eggsort/Machine.png'},
    {label:'Technofair Award Certificate',src:'images/projects/eggsort/cert4.jpg'},
    {label:'Cracked Egg',src:'images/projects/eggsort/crack.png'},
    {label:'Good Egg',src:'images/projects/eggsort/good.png'},
    {label:'Rotten Egg',src:'images/projects/eggsort/rotten.png'}
  ],
  information:[['Subject','Capstone 1 and 2'],['Project Type','Capstone / Thesis'],['System Type','Web-Based Automated Egg Sorting and Monitoring System'],['Inspection','AI-Based Egg Quality Detection'],['Hardware','Embedded and Hardware-Integrated System']],
  overview:[
    'EGGSOR+ is a smart egg sorting system that uses a camera, artificial intelligence, a weighing sensor, and automated hardware to inspect and sort eggs.',
    'A camera and AI model classify egg quality as good, cracked, or rotten. A load cell measures each egg for size classification, while an ESP32 controls the gates that direct eggs to the appropriate collection areas.',
    'An accompanying web dashboard lets authorized users monitor sorting activity, egg records, reports, and alerts. Camera processing, AI inspection, and hardware control run on the computer connected to the sorting machine. The online dashboard and local application can use a shared Supabase database to make recorded data available online.'
  ],
  roles:[
    {name:'Administrator',icon:'shield-check',description:'Accesses the main system features and User Management, including staff accounts and invitations.'},
    {name:'User / Staff',icon:'user-round',description:'An invited, authorized user who can access the dashboard, sorting controls, egg records, reports, and alerts. User Management is reserved for administrators.'}
  ],
  technologyGroups:[
    {name:'Backend',items:['Python','Flask']},
    {name:'Frontend',items:['HTML','CSS','JavaScript','Jinja2']},
    {name:'AI and Vision',items:['YOLO','OpenCV']},
    {name:'Hardware',items:['ESP32','Load Cell','HX711','PCA9685','Servo Motors']},
    {name:'Communication',items:['USB Serial','PySerial']},
    {name:'Database',items:['PostgreSQL','Supabase']}
  ],
  featureGroups:[
    {name:'Admin features',items:[
      {title:'Dashboard and Reports',icon:'layout-dashboard',description:'View the dashboard, sorting sessions, egg records, alerts, and reports.'},
      {title:'Sorting Session Control',icon:'play-circle',description:'Start and stop sorting sessions on the computer connected to the machine.'},
      {title:'Camera and Hardware Status',icon:'camera',description:'Monitor camera and hardware status.'},
      {title:'Egg Records Export',icon:'file-spreadsheet',description:'Export egg records to Excel.'},
      {title:'Staff Account Management',icon:'users',description:'Create, edit, and delete staff accounts.'},
      {title:'Invitations and Access',icon:'mail',description:'Send or recreate staff invitations and manage account access.'},
      {title:'Audit Logs',icon:'clipboard-list',description:'Clear dashboard audit logs.'}
    ]},
    {name:'User / Staff features',items:[
      {title:'Secure Sign-In',icon:'key-round',description:'Sign in using a verified Google account or password after receiving an invitation.'},
      {title:'Sorting Dashboard',icon:'layout-dashboard',description:'View sorting information on the dashboard.'},
      {title:'Sorting Session Control',icon:'play-circle',description:'Start and stop sorting sessions on the computer connected to the machine.'},
      {title:'Live Sorting Information',icon:'camera',description:'View the camera feed, hardware status, and sorting results.'},
      {title:'Egg Records',icon:'file-spreadsheet',description:'View and export egg records to Excel.'},
      {title:'Reports and Alerts',icon:'bell',description:'View reports and alerts and mark alerts as read.'},
      {title:'Password Reset',icon:'lock-keyhole',description:'Reset a password when needed.'}
    ]}
  ]
});
