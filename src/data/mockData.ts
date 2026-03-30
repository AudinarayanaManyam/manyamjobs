import type { Candidate, Job, Application, Company, Recruiter, Quotation, Invoice, Notification, AIInsight, BillingPlan, User } from '../types';

// ── Users ────────────────────────────────────────────────────────────────────
export const USERS: User[] = [
  { id:'u1', name:'Arjun Sharma', email:'admin@ats.com', role:'admin', phone:'+91 9876543210', createdAt:'2024-01-01', isActive:true },
  { id:'u2', name:'Priya Nair', email:'recruiter@ats.com', role:'recruiter', phone:'+91 9876543211', createdAt:'2024-01-15', isActive:true },
  { id:'u3', name:'Rahul Mehta', email:'candidate@ats.com', role:'candidate', phone:'+91 9876543212', createdAt:'2024-02-01', isActive:true },
];

// ── Companies ────────────────────────────────────────────────────────────────
export const COMPANIES: Company[] = [
  { id:'c1', name:'TechCorp India', logo:'🏢', industry:'Technology', size:'1000-5000', location:'Bangalore', website:'techcorp.in', description:'Leading tech company', isActive:true, createdAt:'2024-01-01', totalJobs:24, totalHires:156, billingPlan:'enterprise' },
  { id:'c2', name:'Infosolutions Ltd', logo:'💡', industry:'IT Services', size:'5000+', location:'Hyderabad', website:'infosol.com', description:'IT consulting firm', isActive:true, createdAt:'2024-01-10', totalJobs:18, totalHires:89, billingPlan:'professional' },
  { id:'c3', name:'StartupXYZ', logo:'🚀', industry:'FinTech', size:'50-200', location:'Mumbai', website:'startupxyz.io', description:'Innovative fintech startup', isActive:true, createdAt:'2024-02-01', totalJobs:8, totalHires:32, billingPlan:'starter' },
  { id:'c4', name:'GlobalMart', logo:'🌐', industry:'E-Commerce', size:'10000+', location:'Noida', website:'globalmart.com', description:'E-commerce giant', isActive:true, createdAt:'2023-12-01', totalJobs:45, totalHires:312, billingPlan:'enterprise' },
  { id:'c5', name:'HealthPlus', logo:'🏥', industry:'Healthcare', size:'200-1000', location:'Chennai', website:'healthplus.in', description:'Digital healthcare', isActive:true, createdAt:'2024-01-20', totalJobs:12, totalHires:67, billingPlan:'professional' },
];

// ── Recruiters ───────────────────────────────────────────────────────────────
export const RECRUITERS: Recruiter[] = [
  { id:'r1', userId:'u2', name:'Priya Nair', email:'priya@techcorp.in', phone:'+91 9876543211', companyId:'c1', companyName:'TechCorp India', department:'HR', designation:'Senior HR Manager', jobsPosted:12, totalApplications:347, shortlistedCount:89, selectedCount:23, rejectedCount:254, performanceScore:87, hiringTarget:30, hiringAchieved:23, isActive:true, createdAt:'2024-01-15' },
  { id:'r2', userId:'u2', name:'Vikram Singh', email:'vikram@techcorp.in', phone:'+91 9876543213', companyId:'c1', companyName:'TechCorp India', department:'Engineering', designation:'Tech Recruiter', jobsPosted:8, totalApplications:214, shortlistedCount:54, selectedCount:15, rejectedCount:145, performanceScore:72, hiringTarget:20, hiringAchieved:15, isActive:true, createdAt:'2024-02-01' },
  { id:'r3', userId:'u2', name:'Meera Krishnan', email:'meera@infosol.com', phone:'+91 9876543214', companyId:'c2', companyName:'Infosolutions Ltd', department:'HR', designation:'HR Executive', jobsPosted:6, totalApplications:189, shortlistedCount:45, selectedCount:12, rejectedCount:132, performanceScore:65, hiringTarget:15, hiringAchieved:12, isActive:true, createdAt:'2024-02-10' },
  { id:'r4', userId:'u2', name:'Ankit Gupta', email:'ankit@startupxyz.io', phone:'+91 9876543215', companyId:'c3', companyName:'StartupXYZ', department:'Talent', designation:'Talent Acquisition Lead', jobsPosted:4, totalApplications:98, shortlistedCount:28, selectedCount:8, rejectedCount:62, performanceScore:91, hiringTarget:10, hiringAchieved:8, isActive:true, createdAt:'2024-03-01' },
  { id:'r5', userId:'u2', name:'Sunita Rao', email:'sunita@globalmart.com', phone:'+91 9876543216', companyId:'c4', companyName:'GlobalMart', department:'HR', designation:'HR Business Partner', jobsPosted:15, totalApplications:521, shortlistedCount:124, selectedCount:41, rejectedCount:356, performanceScore:79, hiringTarget:50, hiringAchieved:41, isActive:false, createdAt:'2023-12-15' },
];

// ── Candidates ───────────────────────────────────────────────────────────────
export const CANDIDATES: Candidate[] = [
  {
    id:'can1', userId:'u3', name:'Arjun Mehta', email:'arjun@gmail.com', phone:'+91 9876500001',
    location:'Bangalore', headline:'Senior Full Stack Engineer', summary:'Passionate developer with 5+ years building scalable web applications.',
    skills:['React','Node.js','TypeScript','PostgreSQL','AWS','Docker','Redis','GraphQL'],
    experience:5, currentCTC:18, expectedCTC:28, noticePeriod:'30 days',
    resumeUrl:'#', resumeName:'Arjun_Resume_2024.pdf',
    education:[{id:'e1',degree:'B.Tech',institution:'IIT Bombay',field:'Computer Science',from:'2015',to:'2019',grade:'8.4 CGPA',current:false}],
    workHistory:[{id:'w1',title:'Senior Engineer',company:'TechStartup',location:'Bangalore',from:'Jan 2022',to:'Present',current:true,description:'Led development of core platform.',skills:['React','Node.js']}],
    certifications:[{id:'cert1',name:'AWS Solutions Architect',issuer:'Amazon',year:'2023'}],
    languages:['English','Hindi','Kannada'], linkedIn:'linkedin.com/in/arjun', github:'github.com/arjun',
    atsScore:92, profileScore:88, isAvailable:true, createdAt:'2024-01-15', updatedAt:'2024-03-10'
  },
  {
    id:'can2', userId:'u3', name:'Priya Sharma', email:'priya.s@gmail.com', phone:'+91 9876500002',
    location:'Hyderabad', headline:'Data Scientist & ML Engineer', summary:'ML specialist with expertise in NLP and computer vision.',
    skills:['Python','TensorFlow','PyTorch','SQL','Spark','Tableau','MLOps','Kubernetes'],
    experience:4, currentCTC:16, expectedCTC:24, noticePeriod:'60 days',
    resumeUrl:'#', resumeName:'Priya_Resume.pdf',
    education:[{id:'e2',degree:'M.Tech',institution:'IIT Hyderabad',field:'AI & ML',from:'2017',to:'2019',grade:'9.1 CGPA',current:false}],
    workHistory:[{id:'w2',title:'Data Scientist',company:'Analytics Corp',location:'Hyderabad',from:'Mar 2020',to:'Present',current:true,description:'Built ML models for customer churn prediction.',skills:['Python','TensorFlow']}],
    certifications:[{id:'cert2',name:'Google ML Professional',issuer:'Google',year:'2022'}],
    languages:['English','Telugu','Hindi'],
    atsScore:88, profileScore:92, isAvailable:true, createdAt:'2024-02-01', updatedAt:'2024-03-08'
  },
  {
    id:'can3', userId:'u3', name:'Rahul Kumar', email:'rahul.k@gmail.com', phone:'+91 9876500003',
    location:'Mumbai', headline:'DevOps & Cloud Infrastructure Engineer', summary:'Cloud infrastructure specialist with expertise in CI/CD and container orchestration.',
    skills:['Kubernetes','Docker','AWS','Terraform','Jenkins','Prometheus','Grafana','Ansible'],
    experience:6, currentCTC:22, expectedCTC:32, noticePeriod:'30 days',
    resumeUrl:'#', resumeName:'Rahul_Kumar_Resume.pdf',
    education:[{id:'e3',degree:'B.E.',institution:'BITS Pilani',field:'Electronics',from:'2013',to:'2017',grade:'7.8 CGPA',current:false}],
    workHistory:[{id:'w3',title:'DevOps Lead',company:'CloudFirst',location:'Mumbai',from:'Jun 2021',to:'Present',current:true,description:'Managed AWS infrastructure for 50+ microservices.',skills:['AWS','Kubernetes']}],
    certifications:[{id:'cert3',name:'CKA - Certified Kubernetes Admin',issuer:'CNCF',year:'2023'},{id:'cert4',name:'AWS DevOps Professional',issuer:'AWS',year:'2022'}],
    languages:['English','Hindi','Marathi'],
    atsScore:85, profileScore:79, isAvailable:true, createdAt:'2024-01-20', updatedAt:'2024-03-05'
  },
  {
    id:'can4', userId:'u3', name:'Sneha Patel', email:'sneha.p@gmail.com', phone:'+91 9876500004',
    location:'Pune', headline:'Product Manager - SaaS & Enterprise', summary:'Strategic PM with track record of shipping 0→1 products.',
    skills:['Product Strategy','Roadmapping','Agile','SQL','Figma','Jira','Analytics','A/B Testing'],
    experience:7, currentCTC:28, expectedCTC:40, noticePeriod:'90 days',
    resumeUrl:'#', resumeName:'Sneha_PM_Resume.pdf',
    education:[{id:'e4',degree:'MBA',institution:'IIM Ahmedabad',field:'Strategy',from:'2014',to:'2016',grade:'B',current:false}],
    workHistory:[{id:'w4',title:'Senior PM',company:'SaaS Giant',location:'Pune',from:'Apr 2020',to:'Present',current:true,description:'Led product for 100K+ user platform.',skills:['Product Strategy','Agile']}],
    certifications:[],
    languages:['English','Hindi','Gujarati'],
    atsScore:90, profileScore:85, isAvailable:false, createdAt:'2024-02-10', updatedAt:'2024-03-01'
  },
  {
    id:'can5', userId:'u3', name:'Vikash Gupta', email:'vikash.g@gmail.com', phone:'+91 9876500005',
    location:'Delhi/NCR', headline:'Android & Flutter Developer', summary:'Mobile engineer focused on building delightful user experiences.',
    skills:['Android','Kotlin','Flutter','Dart','Firebase','REST APIs','MVVM','Jetpack Compose'],
    experience:3, currentCTC:10, expectedCTC:16, noticePeriod:'15 days',
    resumeUrl:'#', resumeName:'Vikash_Mobile_Dev.pdf',
    education:[{id:'e5',degree:'B.Tech',institution:'DTU Delhi',field:'IT',from:'2017',to:'2021',grade:'7.5 CGPA',current:false}],
    workHistory:[{id:'w5',title:'Android Developer',company:'AppStudio',location:'Noida',from:'Aug 2021',to:'Present',current:true,description:'Built food delivery app with 500K+ downloads.',skills:['Android','Kotlin']}],
    certifications:[{id:'cert5',name:'Google Android Developer',issuer:'Google',year:'2022'}],
    languages:['English','Hindi'],
    atsScore:78, profileScore:74, isAvailable:true, createdAt:'2024-03-01', updatedAt:'2024-03-12'
  },
  {
    id:'can6', userId:'u3', name:'Kavya Reddy', email:'kavya.r@gmail.com', phone:'+91 9876500006',
    location:'Bangalore', headline:'UI/UX Designer & Design Systems Lead', summary:'User-centered designer with expertise in enterprise design systems.',
    skills:['Figma','Adobe XD','User Research','Prototyping','Design Systems','Framer','CSS','Accessibility'],
    experience:5, currentCTC:15, expectedCTC:22, noticePeriod:'30 days',
    resumeUrl:'#', resumeName:'Kavya_UX_Portfolio.pdf',
    education:[{id:'e6',degree:'B.Des',institution:'NID Bangalore',field:'Interaction Design',from:'2015',to:'2019',grade:'A',current:false}],
    workHistory:[{id:'w6',title:'Lead UX Designer',company:'DesignHub',location:'Bangalore',from:'Feb 2022',to:'Present',current:true,description:'Led design for B2B SaaS products.',skills:['Figma','Design Systems']}],
    certifications:[{id:'cert6',name:'Google UX Design Certificate',issuer:'Google',year:'2021'}],
    languages:['English','Telugu','Kannada'],
    atsScore:83, profileScore:90, isAvailable:true, createdAt:'2024-02-20', updatedAt:'2024-03-14'
  },
];

// ── Jobs ─────────────────────────────────────────────────────────────────────
export const JOBS: Job[] = [
  {
    id:'j1', title:'Senior React Developer', companyId:'c1', companyName:'TechCorp India',
    recruiterId:'r1', recruiterName:'Priya Nair', department:'Engineering',
    location:'Bangalore', type:'full_time', isRemote:false,
    description:'Build next-generation web applications for enterprise clients.',
    responsibilities:['Design and implement React applications','Lead code reviews','Mentor junior devs'],
    requirements:['5+ years React experience','TypeScript proficiency','System design knowledge'],
    niceToHave:['GraphQL experience','Micro-frontend architecture'],
    skillsRequired:['React','TypeScript','Node.js','AWS'],
    experienceMin:4, experienceMax:8, salaryMin:25, salaryMax:40,
    openings:3, filledCount:1, targetHires:3, status:'active', deadline:'2024-04-30',
    createdAt:'2024-03-01', updatedAt:'2024-03-15', applicantsCount:67, shortlistedCount:15,
    category:'Technology', priority:'high'
  },
  {
    id:'j2', title:'Data Scientist - ML/AI', companyId:'c1', companyName:'TechCorp India',
    recruiterId:'r2', recruiterName:'Vikram Singh', department:'Data Science',
    location:'Hyderabad', type:'full_time', isRemote:true,
    description:'Build ML models to power product recommendations and fraud detection.',
    responsibilities:['Develop ML pipelines','Analyze large datasets','Deploy models to production'],
    requirements:['4+ years ML experience','Python expertise','MLOps knowledge'],
    niceToHave:['PhD in related field','Published papers'],
    skillsRequired:['Python','TensorFlow','SQL','MLOps'],
    experienceMin:3, experienceMax:7, salaryMin:20, salaryMax:35,
    openings:2, filledCount:0, targetHires:2, status:'active', deadline:'2024-04-15',
    createdAt:'2024-03-05', updatedAt:'2024-03-15', applicantsCount:42, shortlistedCount:8,
    category:'Data Science', priority:'urgent'
  },
  {
    id:'j3', title:'DevOps Engineer', companyId:'c2', companyName:'Infosolutions Ltd',
    recruiterId:'r3', recruiterName:'Meera Krishnan', department:'Infrastructure',
    location:'Pune', type:'full_time', isRemote:false,
    description:'Manage and scale cloud infrastructure for enterprise clients.',
    responsibilities:['Design CI/CD pipelines','Manage Kubernetes clusters','Incident management'],
    requirements:['5+ years DevOps experience','AWS/GCP certification','Strong scripting skills'],
    niceToHave:['Site reliability engineering background'],
    skillsRequired:['Kubernetes','Docker','AWS','Terraform'],
    experienceMin:4, experienceMax:9, salaryMin:18, salaryMax:30,
    openings:2, filledCount:1, targetHires:2, status:'active', deadline:'2024-05-01',
    createdAt:'2024-03-08', updatedAt:'2024-03-12', applicantsCount:38, shortlistedCount:9,
    category:'Technology', priority:'medium'
  },
  {
    id:'j4', title:'Product Manager - Growth', companyId:'c3', companyName:'StartupXYZ',
    recruiterId:'r4', recruiterName:'Ankit Gupta', department:'Product',
    location:'Mumbai', type:'full_time', isRemote:false,
    description:'Drive product growth for our fintech platform serving 2M+ users.',
    responsibilities:['Define product roadmap','Run A/B tests','Collaborate with engineering'],
    requirements:['5+ years PM experience','Fintech background preferred','Data-driven mindset'],
    niceToHave:['MBA from top school','Experience with payments'],
    skillsRequired:['Product Strategy','SQL','Agile','Analytics'],
    experienceMin:5, experienceMax:10, salaryMin:30, salaryMax:50,
    openings:1, filledCount:0, targetHires:1, status:'active', deadline:'2024-04-20',
    createdAt:'2024-03-10', updatedAt:'2024-03-14', applicantsCount:54, shortlistedCount:12,
    category:'Product', priority:'high'
  },
  {
    id:'j5', title:'Android Developer (Senior)', companyId:'c4', companyName:'GlobalMart',
    recruiterId:'r5', recruiterName:'Sunita Rao', department:'Mobile',
    location:'Noida', type:'full_time', isRemote:false,
    description:'Build and maintain the GlobalMart Android app used by 50M+ shoppers.',
    responsibilities:['Develop new features','Optimize performance','Maintain code quality'],
    requirements:['3+ years Android experience','Kotlin proficiency','MVVM knowledge'],
    niceToHave:['Experience with large-scale apps','Flutter knowledge'],
    skillsRequired:['Android','Kotlin','MVVM','Firebase'],
    experienceMin:3, experienceMax:7, salaryMin:15, salaryMax:28,
    openings:4, filledCount:2, targetHires:4, status:'active', deadline:'2024-05-15',
    createdAt:'2024-02-28', updatedAt:'2024-03-10', applicantsCount:89, shortlistedCount:21,
    category:'Mobile', priority:'medium'
  },
  {
    id:'j6', title:'UX Designer - Enterprise Products', companyId:'c5', companyName:'HealthPlus',
    recruiterId:'r1', recruiterName:'Priya Nair', department:'Design',
    location:'Chennai', type:'full_time', isRemote:true,
    description:'Design intuitive healthcare management interfaces for clinical workflows.',
    responsibilities:['Conduct user research','Create wireframes and prototypes','Build design systems'],
    requirements:['4+ years UX experience','Healthcare domain knowledge preferred','Strong portfolio'],
    niceToHave:['Experience with accessibility standards','Motion design skills'],
    skillsRequired:['Figma','User Research','Prototyping','Design Systems'],
    experienceMin:4, experienceMax:8, salaryMin:18, salaryMax:30,
    openings:1, filledCount:0, targetHires:1, status:'active', deadline:'2024-04-25',
    createdAt:'2024-03-12', updatedAt:'2024-03-15', applicantsCount:31, shortlistedCount:7,
    category:'Design', priority:'low'
  },
  {
    id:'j7', title:'Backend Engineer - Go/Python', companyId:'c3', companyName:'StartupXYZ',
    recruiterId:'r4', recruiterName:'Ankit Gupta', department:'Engineering',
    location:'Bangalore', type:'full_time', isRemote:true,
    description:'Build high-performance payment infrastructure.',
    responsibilities:['Design microservices','Build payment APIs','Handle 10M+ transactions/day'],
    requirements:['4+ years backend experience','Go or Python expertise','Distributed systems knowledge'],
    niceToHave:['Payments domain experience','Open source contributions'],
    skillsRequired:['Go','Python','PostgreSQL','Kafka','Redis'],
    experienceMin:3, experienceMax:8, salaryMin:22, salaryMax:38,
    openings:3, filledCount:0, targetHires:3, status:'active', deadline:'2024-04-28',
    createdAt:'2024-03-14', updatedAt:'2024-03-14', applicantsCount:45, shortlistedCount:10,
    category:'Technology', priority:'urgent'
  },
  {
    id:'j8', title:'Business Analyst - Digital Transformation', companyId:'c2', companyName:'Infosolutions Ltd',
    recruiterId:'r3', recruiterName:'Meera Krishnan', department:'Consulting',
    location:'Hyderabad', type:'full_time', isRemote:false,
    description:'Drive digital transformation initiatives for Fortune 500 clients.',
    responsibilities:['Gather requirements','Create BRDs','Manage stakeholders'],
    requirements:['3+ years BA experience','Excellent communication','Strong analytical skills'],
    niceToHave:['MBA','Salesforce/SAP knowledge'],
    skillsRequired:['Business Analysis','SQL','Power BI','Agile'],
    experienceMin:3, experienceMax:7, salaryMin:10, salaryMax:20,
    openings:5, filledCount:2, targetHires:5, status:'paused', deadline:'2024-06-01',
    createdAt:'2024-02-20', updatedAt:'2024-03-01', applicantsCount:112, shortlistedCount:28,
    category:'Management', priority:'low'
  },
];

// ── Applications ─────────────────────────────────────────────────────────────
export const APPLICATIONS: Application[] = [
  {
    id:'app1', candidateId:'can1', candidateName:'Arjun Mehta', candidateEmail:'arjun@gmail.com', candidatePhone:'+91 9876500001',
    jobId:'j1', jobTitle:'Senior React Developer', companyId:'c1', companyName:'TechCorp India',
    recruiterId:'r1', recruiterName:'Priya Nair', status:'shortlisted',
    atsScore:92, matchScore:95, appliedAt:'2024-03-10T10:30:00', updatedAt:'2024-03-14T15:00:00',
    resumeUrl:'#', notes:[{id:'n1',authorId:'r1',authorName:'Priya Nair',content:'Excellent React skills. Strong candidate.',createdAt:'2024-03-12T11:00:00',isPrivate:false}],
    interviews:[{id:'int1',type:'phone',scheduledAt:'2024-03-20T11:00:00',duration:30,interviewerId:'r1',interviewerName:'Priya Nair',status:'scheduled'}],
    source:'portal', timeline:[
      {id:'t1',action:'Applied',description:'Candidate submitted application',performedBy:'Arjun Mehta',performedAt:'2024-03-10T10:30:00'},
      {id:'t2',action:'ATS Scored',description:'AI scored application: 92/100',performedBy:'AI Engine',performedAt:'2024-03-10T10:31:00'},
      {id:'t3',action:'Shortlisted',description:'Moved to shortlist by recruiter',performedBy:'Priya Nair',performedAt:'2024-03-14T15:00:00'},
    ],
    tags:['hot-candidate','senior','react-expert'], expectedCTC:28, currentCTC:18, noticePeriod:'30 days', experience:5,
    coverLetter:'I am passionate about building scalable applications and believe my React expertise aligns perfectly...',
  },
  {
    id:'app2', candidateId:'can2', candidateName:'Priya Sharma', candidateEmail:'priya.s@gmail.com', candidatePhone:'+91 9876500002',
    jobId:'j2', jobTitle:'Data Scientist - ML/AI', companyId:'c1', companyName:'TechCorp India',
    recruiterId:'r2', recruiterName:'Vikram Singh', status:'interview_scheduled',
    atsScore:88, matchScore:91, appliedAt:'2024-03-08T09:00:00', updatedAt:'2024-03-15T16:00:00',
    resumeUrl:'#', notes:[{id:'n2',authorId:'r2',authorName:'Vikram Singh',content:'Strong ML background. Great culture fit.',createdAt:'2024-03-10T14:00:00',isPrivate:false}],
    interviews:[{id:'int2',type:'technical',scheduledAt:'2024-03-22T14:00:00',duration:60,interviewerId:'r2',interviewerName:'Vikram Singh',status:'scheduled',meetingLink:'https://meet.google.com/abc'}],
    source:'portal', timeline:[
      {id:'t4',action:'Applied',description:'Application submitted',performedBy:'Priya Sharma',performedAt:'2024-03-08T09:00:00'},
      {id:'t5',action:'Shortlisted',description:'Shortlisted after ATS score review',performedBy:'Vikram Singh',performedAt:'2024-03-11T11:00:00'},
      {id:'t6',action:'Interview Scheduled',description:'Technical interview scheduled',performedBy:'Vikram Singh',performedAt:'2024-03-15T16:00:00'},
    ],
    tags:['ml-expert','phd-preferred'], expectedCTC:24, currentCTC:16, noticePeriod:'60 days', experience:4,
  },
  {
    id:'app3', candidateId:'can3', candidateName:'Rahul Kumar', candidateEmail:'rahul.k@gmail.com', candidatePhone:'+91 9876500003',
    jobId:'j3', jobTitle:'DevOps Engineer', companyId:'c2', companyName:'Infosolutions Ltd',
    recruiterId:'r3', recruiterName:'Meera Krishnan', status:'applied',
    atsScore:85, matchScore:88, appliedAt:'2024-03-14T14:00:00', updatedAt:'2024-03-14T14:01:00',
    resumeUrl:'#', notes:[], interviews:[],
    source:'portal', timeline:[{id:'t7',action:'Applied',description:'Application submitted',performedBy:'Rahul Kumar',performedAt:'2024-03-14T14:00:00'}],
    tags:['kubernetes-certified','devops-lead'], expectedCTC:32, currentCTC:22, noticePeriod:'30 days', experience:6,
  },
  {
    id:'app4', candidateId:'can4', candidateName:'Sneha Patel', candidateEmail:'sneha.p@gmail.com', candidatePhone:'+91 9876500004',
    jobId:'j4', jobTitle:'Product Manager - Growth', companyId:'c3', companyName:'StartupXYZ',
    recruiterId:'r4', recruiterName:'Ankit Gupta', status:'offer_extended',
    atsScore:90, matchScore:93, appliedAt:'2024-03-05T11:00:00', updatedAt:'2024-03-16T10:00:00',
    resumeUrl:'#', notes:[{id:'n3',authorId:'r4',authorName:'Ankit Gupta',content:'Outstanding candidate. Offer being prepared.',createdAt:'2024-03-15T14:00:00',isPrivate:true}],
    interviews:[
      {id:'int3',type:'hr',scheduledAt:'2024-03-10T10:00:00',duration:45,interviewerId:'r4',interviewerName:'Ankit Gupta',status:'completed',rating:5,feedback:'Excellent communication and product thinking.'},
      {id:'int4',type:'final',scheduledAt:'2024-03-14T14:00:00',duration:60,interviewerId:'r4',interviewerName:'Ankit Gupta',status:'completed',rating:5,feedback:'Strongly recommend for hire.'},
    ],
    source:'referral', offerAmount:42,
    timeline:[
      {id:'t8',action:'Applied',description:'Application submitted via referral',performedBy:'Sneha Patel',performedAt:'2024-03-05T11:00:00'},
      {id:'t9',action:'Shortlisted',description:'Candidate shortlisted',performedBy:'Ankit Gupta',performedAt:'2024-03-07T09:00:00'},
      {id:'t10',action:'HR Interview',description:'HR interview completed - Rating 5/5',performedBy:'Ankit Gupta',performedAt:'2024-03-10T11:00:00'},
      {id:'t11',action:'Final Interview',description:'Final round completed - Rating 5/5',performedBy:'Ankit Gupta',performedAt:'2024-03-14T15:30:00'},
      {id:'t12',action:'Offer Extended',description:'Offer of ₹42 LPA extended',performedBy:'Ankit Gupta',performedAt:'2024-03-16T10:00:00'},
    ],
    tags:['iim-alumni','offer-stage'], expectedCTC:40, currentCTC:28, noticePeriod:'90 days', experience:7,
  },
  {
    id:'app5', candidateId:'can5', candidateName:'Vikash Gupta', candidateEmail:'vikash.g@gmail.com', candidatePhone:'+91 9876500005',
    jobId:'j5', jobTitle:'Android Developer (Senior)', companyId:'c4', companyName:'GlobalMart',
    recruiterId:'r5', recruiterName:'Sunita Rao', status:'rejected',
    atsScore:78, matchScore:72, appliedAt:'2024-03-01T08:00:00', updatedAt:'2024-03-12T11:00:00',
    resumeUrl:'#', notes:[], interviews:[{id:'int5',type:'phone',scheduledAt:'2024-03-08T10:00:00',duration:30,interviewerId:'r5',interviewerName:'Sunita Rao',status:'completed',rating:2,feedback:'Does not meet senior level requirements.'}],
    source:'portal', rejectionReason:'Insufficient experience for senior role. Re-apply in 1 year.',
    timeline:[
      {id:'t13',action:'Applied',description:'Application submitted',performedBy:'Vikash Gupta',performedAt:'2024-03-01T08:00:00'},
      {id:'t14',action:'Phone Screen',description:'Phone screening completed',performedBy:'Sunita Rao',performedAt:'2024-03-08T10:30:00'},
      {id:'t15',action:'Rejected',description:'Does not meet senior experience requirements',performedBy:'Sunita Rao',performedAt:'2024-03-12T11:00:00'},
    ],
    tags:[], expectedCTC:16, currentCTC:10, noticePeriod:'15 days', experience:3,
  },
  {
    id:'app6', candidateId:'can6', candidateName:'Kavya Reddy', candidateEmail:'kavya.r@gmail.com', candidatePhone:'+91 9876500006',
    jobId:'j6', jobTitle:'UX Designer - Enterprise Products', companyId:'c5', companyName:'HealthPlus',
    recruiterId:'r1', recruiterName:'Priya Nair', status:'interviewed',
    atsScore:83, matchScore:89, appliedAt:'2024-03-12T13:00:00', updatedAt:'2024-03-18T16:00:00',
    resumeUrl:'#', notes:[{id:'n4',authorId:'r1',authorName:'Priya Nair',content:'Great portfolio. Design sense is excellent.',createdAt:'2024-03-16T14:00:00',isPrivate:false}],
    interviews:[{id:'int6',type:'video',scheduledAt:'2024-03-18T14:00:00',duration:60,interviewerId:'r1',interviewerName:'Priya Nair',status:'completed',rating:4,feedback:'Strong design skills. Cultural fit assessment pending.'}],
    source:'linkedin',
    timeline:[
      {id:'t16',action:'Applied',description:'Applied via LinkedIn',performedBy:'Kavya Reddy',performedAt:'2024-03-12T13:00:00'},
      {id:'t17',action:'Shortlisted',description:'Portfolio reviewed and shortlisted',performedBy:'Priya Nair',performedAt:'2024-03-14T10:00:00'},
      {id:'t18',action:'Video Interview',description:'Design review interview completed',performedBy:'Priya Nair',performedAt:'2024-03-18T15:30:00'},
    ],
    tags:['design-system-expert','healthcare-ux'], expectedCTC:22, currentCTC:15, noticePeriod:'30 days', experience:5,
  },
];

// ── Quotations ────────────────────────────────────────────────────────────────
export const QUOTATIONS: Quotation[] = [
  {
    id:'q1', quotationNumber:'QUO-2024-001', companyId:'c1', companyName:'TechCorp India',
    items:[
      {id:'qi1',description:'Enterprise ATS License - Annual',quantity:1,unitPrice:180000,total:180000,category:'Software'},
      {id:'qi2',description:'Premium Job Postings - 50 Jobs',quantity:50,unitPrice:3000,total:150000,category:'Services'},
      {id:'qi3',description:'Resume Database Access - 6 months',quantity:6,unitPrice:12000,total:72000,category:'Database'},
      {id:'qi4',description:'Dedicated Account Manager',quantity:1,unitPrice:30000,total:30000,category:'Support'},
    ],
    subtotal:432000, discount:43200, tax:70128, total:458928,
    validUntil:'2024-04-30', status:'sent', notes:'Enterprise deal. 10% loyalty discount applied.',
    createdAt:'2024-03-01', createdBy:'Arjun Sharma'
  },
  {
    id:'q2', quotationNumber:'QUO-2024-002', companyId:'c3', companyName:'StartupXYZ',
    items:[
      {id:'qi5',description:'Starter ATS License - Annual',quantity:1,unitPrice:36000,total:36000,category:'Software'},
      {id:'qi6',description:'Job Postings - 10 Jobs',quantity:10,unitPrice:2500,total:25000,category:'Services'},
    ],
    subtotal:61000, discount:0, tax:10980, total:71980,
    validUntil:'2024-04-15', status:'accepted', notes:'Startup pricing.',
    createdAt:'2024-03-05', createdBy:'Arjun Sharma'
  },
  {
    id:'q3', quotationNumber:'QUO-2024-003', companyId:'c2', companyName:'Infosolutions Ltd',
    items:[
      {id:'qi7',description:'Professional ATS License - Annual',quantity:1,unitPrice:96000,total:96000,category:'Software'},
      {id:'qi8',description:'Premium Job Postings - 25 Jobs',quantity:25,unitPrice:3000,total:75000,category:'Services'},
      {id:'qi9',description:'Bulk Resume Upload Module',quantity:1,unitPrice:24000,total:24000,category:'Feature'},
    ],
    subtotal:195000, discount:9750, tax:33345, total:218595,
    validUntil:'2024-05-01', status:'draft', notes:'5% discount for early renewal.',
    createdAt:'2024-03-10', createdBy:'Arjun Sharma'
  },
];

// ── Invoices ─────────────────────────────────────────────────────────────────
export const INVOICES: Invoice[] = [
  {
    id:'inv1', invoiceNumber:'INV-2024-001', quotationId:'q2', companyId:'c3', companyName:'StartupXYZ',
    items:[{id:'ii1',description:'Starter ATS License - Annual',quantity:1,unitPrice:36000,total:36000,category:'Software'},{id:'ii2',description:'Job Postings - 10 Jobs',quantity:10,unitPrice:2500,total:25000,category:'Services'}],
    subtotal:61000, discount:0, tax:10980, total:71980, amountPaid:71980, balanceDue:0,
    dueDate:'2024-04-05', status:'paid', paymentStatus:'paid',
    notes:'Payment received via bank transfer.', createdAt:'2024-03-06', paidAt:'2024-03-20', paymentMethod:'Bank Transfer', createdBy:'Arjun Sharma'
  },
  {
    id:'inv2', invoiceNumber:'INV-2024-002', companyId:'c4', companyName:'GlobalMart',
    items:[{id:'ii3',description:'Enterprise ATS License - Q1',quantity:1,unitPrice:55000,total:55000,category:'Software'},{id:'ii4',description:'Resume Search - 500 searches',quantity:500,unitPrice:50,total:25000,category:'Services'}],
    subtotal:80000, discount:4000, tax:13680, total:89680, amountPaid:44840, balanceDue:44840,
    dueDate:'2024-03-25', status:'overdue', paymentStatus:'partial',
    notes:'Partial payment received. Follow up required.', createdAt:'2024-02-25', createdBy:'Arjun Sharma'
  },
  {
    id:'inv3', invoiceNumber:'INV-2024-003', companyId:'c1', companyName:'TechCorp India',
    items:[{id:'ii5',description:'Enterprise ATS License - Annual',quantity:1,unitPrice:180000,total:180000,category:'Software'},{id:'ii6',description:'Premium Job Postings - 50 Jobs',quantity:50,unitPrice:3000,total:150000,category:'Services'},{id:'ii7',description:'Dedicated Account Manager',quantity:1,unitPrice:30000,total:30000,category:'Support'}],
    subtotal:360000, discount:36000, tax:58320, total:382320, amountPaid:0, balanceDue:382320,
    dueDate:'2024-04-15', status:'sent', paymentStatus:'pending',
    notes:'Net 30 payment terms.', createdAt:'2024-03-15', createdBy:'Arjun Sharma'
  },
];

// ── Notifications ─────────────────────────────────────────────────────────────
export const NOTIFICATIONS: Notification[] = [
  { id:'notif1', userId:'u1', type:'application', title:'New Application', message:'Arjun Mehta applied for Senior React Developer', isRead:false, createdAt:'2024-03-14T10:30:00', link:'application-detail', icon:'📋' },
  { id:'notif2', userId:'u1', type:'ai', title:'AI Match Found', message:'AI found 3 perfect candidates for Data Scientist role', isRead:false, createdAt:'2024-03-14T09:00:00', icon:'🤖' },
  { id:'notif3', userId:'u1', type:'billing', title:'Invoice Overdue', message:'Invoice INV-2024-002 for GlobalMart is overdue by 3 days', isRead:false, createdAt:'2024-03-13T12:00:00', icon:'💰' },
  { id:'notif4', userId:'u1', type:'interview', title:'Interview Tomorrow', message:'Priya Sharma has a technical interview scheduled', isRead:true, createdAt:'2024-03-13T08:00:00', icon:'📅' },
  { id:'notif5', userId:'u1', type:'system', title:'Bulk Upload Complete', message:'48 resumes processed. 45 new profiles created.', isRead:true, createdAt:'2024-03-12T16:00:00', icon:'📁' },
];

// ── AI Insights ───────────────────────────────────────────────────────────────
export const AI_INSIGHTS: AIInsight[] = [
  { id:'ai1', type:'opportunity', title:'High Demand: React Skills', description:'React developer applications increased 34% this month. Consider expanding hiring for this role.', metric:34, actionable:true, priority:'high' },
  { id:'ai2', type:'warning', title:'High Drop-off Rate', description:'45% of shortlisted candidates are dropping off before final interview. Review compensation packages.', metric:45, change:-12, actionable:true, priority:'high' },
  { id:'ai3', type:'recommendation', title:'Recruiter Performance Gap', description:'Meera Krishnan\'s performance score is 65% — below team average. Schedule coaching session.', metric:65, actionable:true, priority:'medium' },
  { id:'ai4', type:'trend', title:'Salary Expectations Rising', description:'Average expected CTC has increased by 22% YoY. Update salary bands to remain competitive.', metric:22, change:22, actionable:true, priority:'medium' },
  { id:'ai5', type:'opportunity', title:'Bulk Resume Processing Ready', description:'42 resumes from last night\'s upload are ready for AI scoring and matching.', metric:42, actionable:true, priority:'low' },
];

// ── Billing Plans ─────────────────────────────────────────────────────────────
export const BILLING_PLANS: BillingPlan[] = [
  { id:'bp1', name:'Starter', price:2999, billingCycle:'monthly', features:['5 Active Job Postings','100 Resume Searches/mo','2 Recruiters','Basic ATS','Email Support'], jobPostLimit:5, resumeSearchLimit:100, recruiterLimit:2 },
  { id:'bp2', name:'Professional', price:7999, billingCycle:'monthly', features:['25 Active Job Postings','500 Resume Searches/mo','10 Recruiters','Advanced ATS + AI Scoring','Bulk Resume Upload','Priority Support','Analytics Dashboard'], jobPostLimit:25, resumeSearchLimit:500, recruiterLimit:10 },
  { id:'bp3', name:'Enterprise', price:24999, billingCycle:'monthly', features:['Unlimited Job Postings','Unlimited Resume Searches','Unlimited Recruiters','Full AI Suite','Bulk Upload + Parsing','Dedicated Account Manager','Custom Integrations','24/7 Support','Custom Analytics'], jobPostLimit:-1, resumeSearchLimit:-1, recruiterLimit:-1 },
];

// ── Skill options ─────────────────────────────────────────────────────────────
export const ALL_SKILLS = ['React','Node.js','TypeScript','Python','Java','Go','Kotlin','Swift','Flutter','Vue.js','Angular','Next.js','AWS','GCP','Azure','Docker','Kubernetes','Terraform','Jenkins','CI/CD','MongoDB','PostgreSQL','MySQL','Redis','Elasticsearch','GraphQL','REST APIs','Machine Learning','Deep Learning','TensorFlow','PyTorch','NLP','Computer Vision','Data Science','SQL','Power BI','Tableau','Product Management','Agile','Scrum','Figma','Adobe XD','UX Research','iOS','Android','React Native','DevOps','Microservices','System Design','Data Structures','Algorithms'];

export const JOB_CATEGORIES = ['Technology','Data Science','Product','Design','Management','Marketing','Finance','Operations','Sales','Healthcare'];
export const LOCATIONS_LIST = ['Bangalore','Hyderabad','Mumbai','Delhi/NCR','Pune','Chennai','Kolkata','Noida','Gurgaon','Remote'];
export const DEPARTMENTS = ['Engineering','Data Science','Product','Design','HR','Finance','Marketing','Operations','Sales','Leadership'];
