export type JobCategoryId = 'day' | 'temp' | 'search' | 'career';

export type JobCategory = {
  id: JobCategoryId;
  label: string;
  shortLabel: string;
  blurb: string;
};

export type JobSource = {
  name: string;
  url: string;
  category: JobCategoryId;
  bestFor: string;
  notes: string;
  badge?: string;
  local?: boolean;
};

export const jobCategories: JobCategory[] = [
  {
    id: 'day',
    label: 'Day work & same-day shifts',
    shortLabel: 'Day work',
    blurb:
      'Same-day or short-notice work. Some sites let you accept a shift quickly; others require onboarding, a background check, or an office visit.',
  },
  {
    id: 'temp',
    label: 'Temp agencies & staffing',
    shortLabel: 'Temp agencies',
    blurb:
      'Temporary and temp-to-hire placements. Most staffing agencies are paid by the employer, but fees and services vary — ask before you commit.',
  },
  {
    id: 'search',
    label: 'Job boards & search',
    shortLabel: 'Job boards',
    blurb:
      'Search and apply for jobs. A big board is not a quick win; sort by date posted, read the full posting, and watch for duplicate or scam listings.',
  },
  {
    id: 'career',
    label: 'Career help & getting hired',
    shortLabel: 'Career help',
    blurb:
      'Free help with resumes, interviews, training, accommodations, and local services. Use these when you want a person or a structured process, not just a link.',
  },
];

export const jobSources: JobSource[] = [
  // Day work
  {
    name: 'PeopleReady',
    url: 'https://www.peopleready.com/',
    category: 'day',
    bestFor: 'Industrial, warehouse, maintenance, and labor-ready work',
    notes:
      'Create a free account, check local job listings, and confirm the shift, pay, and what to bring. Many assignments require onboarding or a background check. A local Melbourne office is listed below.',
    badge: 'Day labor / temp',
  },
  {
    name: 'Labor Finders',
    url: 'https://www.laborfinders.com/',
    category: 'day',
    bestFor: 'Temporary and temp-to-hire work, including light industrial and clerical',
    notes:
      'Use the office or job-search page for your area. Temp agencies are usually paid by the employer, not the worker. Ask what the assignment, duration, and pay will be before starting.',
    badge: 'Temp / day labor',
  },
  {
    name: 'Instawork',
    url: 'https://www.instawork.com/',
    category: 'day',
    bestFor: 'Same-day and shift-based work in hospitality, retail, events, and facilities',
    notes:
      'Availability varies by city. Read the shift details, pay, and cancellation policy before accepting. Some shifts may have a quick onboarding step.',
  },
  {
    name: 'Wonolo',
    url: 'https://www.wonolo.com/',
    category: 'day',
    bestFor: 'Shift-based work in hospitality, retail, events, and healthcare',
    notes:
      'Check pay, travel time, and what to bring. Some shifts may have onboarding requirements. Availability changes quickly, so check the app before planning the rest of your day.',
  },
  {
    name: 'ShiftKey',
    url: 'https://shiftkey.com/',
    category: 'day',
    bestFor: 'Hourly healthcare and non-healthcare shift work',
    notes:
      'Available roles and pay vary by location. Verify the employer and facility before sharing personal information. Healthcare roles may have additional requirements.',
  },
  {
    name: 'Bluecrew',
    url: 'https://www.bluecrewjobs.com/',
    category: 'day',
    bestFor: 'Shift-based hospitality and service work',
    notes:
      "Good for short-term or temporary shifts. Read the app's fees and cancellation rules carefully. Some shifts may require a skills check or onboarding.",
  },
  {
    name: 'Qwick',
    url: 'https://www.qwick.com/',
    category: 'day',
    bestFor: 'Hourly hospitality and service shifts',
    notes:
      'Check current availability in your area and understand how pay, scheduling, and cancellation work before you accept a shift.',
  },
  {
    name: 'HireAHelper',
    url: 'https://www.hireahelper.com/',
    category: 'day',
    bestFor: 'Handyman, assembly, moving, and small repair jobs',
    notes:
      'You browse jobs and request them; payment usually comes after the work is completed. Confirm the scope, price, and what happens if the job changes.',
  },
  {
    name: 'TaskRabbit',
    url: 'https://www.taskrabbit.com/',
    category: 'day',
    bestFor: 'Local tasks, furniture assembly, moving help, and errands',
    notes:
      'Freelance-style work; taxes and expenses are generally yours. Agree on the scope and payment up front, and keep records. Some tasks may require a background check.',
  },

  // Temp agencies
  {
    name: 'Kelly Services',
    url: 'https://www.kellyservices.com/',
    category: 'temp',
    bestFor: 'Office, healthcare, industrial, and skilled trades',
    notes:
      'Temporary and permanent roles. Check the local office and create a profile. Ask which office covers Brevard County and what documents they need.',
  },
  {
    name: 'Robert Half',
    url: 'https://www.roberthalf.com/',
    category: 'temp',
    bestFor: 'Office, finance, technology, and healthcare',
    notes:
      'Many roles start as temp or temp-to-hire. Verify the job posting and office, and ask about the assignment length and whether the role can become permanent.',
  },
  {
    name: 'Adecco',
    url: 'https://www.adeccousa.com/',
    category: 'temp',
    bestFor: 'Many industries, including office, industrial, and customer service',
    notes:
      'Local branches place candidates. Use the official site to find a location and check what services the office offers.',
  },
  {
    name: 'Randstad',
    url: 'https://www.randstadusa.com/',
    category: 'temp',
    bestFor: 'Office, healthcare, industrial, and logistics',
    notes:
      'Temporary and permanent work. Check which office serves Brevard County and ask about assignment length, pay, and benefits where applicable.',
  },
  {
    name: 'Manpower',
    url: 'https://www.manpower.us/',
    category: 'temp',
    bestFor: 'Industrial, technical, and professional roles',
    notes:
      'Temporary and full-time placement. Apply online or visit a local office. Ask about onboarding documents and any mandatory background check.',
  },
  {
    name: 'Aerotek',
    url: 'https://www.aerotek.com/',
    category: 'temp',
    bestFor: 'Industrial, technical, engineering, and healthcare',
    notes:
      'Often project-based and competitive. Verify the role and location, and ask about the project length and any required certifications.',
  },
  {
    name: 'Express Employment Professionals',
    url: 'https://www.expresspros.com/',
    category: 'temp',
    bestFor: 'Temporary and full-time work with local branches',
    notes:
      'Many community-based offices. Ask about training, referrals, and whether the office can help with interview practice.',
  },
  {
    name: 'Spherion',
    url: 'https://www.spherion.com/',
    category: 'temp',
    bestFor: 'Office, industrial, and healthcare',
    notes:
      'Temporary and full-time placement. Check local office availability and ask what documents are required to start.',
  },
  {
    name: 'PeopleReady Melbourne',
    url: 'https://locations.peopleready.com/melbourne-fl-1378',
    category: 'temp',
    bestFor: 'Local day labor and warehouse shifts in Melbourne',
    notes:
      "Confirm current hours and requirements with the office; listings can change. Bring photo ID and follow the office's check-in instructions.",
    local: true,
  },
  {
    name: 'Labor Finders Melbourne',
    url: 'https://www.laborfinders.com/locations/fl/melbourne/37-113/',
    category: 'temp',
    bestFor: 'Local temp and light industrial work',
    notes:
      'Check the office page for hours and job categories. Ask about current openings and whether the assignment is day work or a longer temporary assignment.',
    local: true,
  },
  {
    name: 'Insight Global Palm Bay',
    url: 'https://insightglobal.com/locations/florida/staffing-agency-palm-bay-fl/',
    category: 'temp',
    bestFor: 'Local professional, IT, and industrial staffing',
    notes:
      'Good for contract and direct-hire roles; verify the specific position and ask about assignment length and pay.',
    local: true,
  },
  {
    name: 'HireQuest Direct Melbourne',
    url: 'https://hirequestdirect.com/melbourne/',
    category: 'temp',
    bestFor: 'Local skilled trade and staffing help',
    notes:
      'Contact the Melbourne office for current availability. Ask what documents are needed and whether the work is day labor, temporary, or direct hire.',
    local: true,
  },

  // Job boards
  {
    name: 'Indeed',
    url: 'https://www.indeed.com/',
    category: 'search',
    bestFor: 'A large job board with many local and hourly listings',
    notes:
      'Filter by date posted, location, and job type. Read the full posting and apply through the official company page when possible. Be cautious of duplicate listings and unusual requests for money.',
  },
  {
    name: 'LinkedIn Jobs',
    url: 'https://www.linkedin.com/jobs/',
    category: 'search',
    bestFor: 'Professional roles and networking',
    notes:
      'Many employers post before other boards. A profile and a clean, current resume help. Some features may require an account; check what is free.',
  },
  {
    name: 'ZipRecruiter',
    url: 'https://www.ziprecruiter.com/',
    category: 'search',
    bestFor: 'Job matching and search',
    notes:
      'Free to search and apply on most listings. Reviews and matching can be mixed; always read the employer and job details before applying.',
  },
  {
    name: 'Snagajob',
    url: 'https://www.snagajob.com/',
    category: 'search',
    bestFor: 'Hourly, part-time, and shift-based jobs',
    notes:
      'Good for retail, food service, and hospitality. Check the schedule, pay, and whether the role is part-time or seasonal.',
  },
  {
    name: 'CareerOneStop',
    url: 'https://www.careeronestop.org/',
    category: 'search',
    bestFor: 'Job search tools, skills assessment, and career research',
    notes:
      'U.S. Department of Labor resources. Useful for understanding occupations, resume help, and local training options.',
  },
  {
    name: 'Employ Florida',
    url: 'https://www.employflorida.com/',
    category: 'search',
    bestFor: 'Florida job search and local career centers',
    notes:
      "Florida's official job center network. Search jobs, find a local career center, and learn about free services. A local center can help with more than a computer search.",
  },
  {
    name: 'Florida Jobs / Reemployment Assistance',
    url: 'https://floridajobs.org/',
    category: 'search',
    bestFor: 'Unemployment benefits and reemployment rules',
    notes:
      'Register, file claims, and learn work-search requirements. If you are receiving benefits, follow the reporting rules and keep copies of applications. Rules can change; use the official site.',
  },
  {
    name: 'USAJOBS',
    url: 'https://www.usajobs.gov/',
    category: 'search',
    bestFor: 'Federal government jobs',
    notes:
      'Create a profile, search by agency and location, and learn the application process. Federal applications can be detailed; start early and use the USAJOBS resume builder if offered.',
  },

  // Career help
  {
    name: 'CareerSource Brevard Flagler Volusia',
    url: 'https://careersourcebfv.com/job-seekers/',
    category: 'career',
    bestFor: 'Local career coaching, job search help, training, and career centers',
    notes:
      'Free American Job Center services for job seekers. Call or visit a local center for help with resumes, applications, training, and job fairs. Services and locations can change; check the official site.',
    local: true,
  },
  {
    name: 'Brevard County Employment Information',
    url: 'https://www.brevardflorida.com/HumanResources/EmploymentInformation',
    category: 'career',
    bestFor: 'Brevard County government jobs',
    notes:
      'Search county openings and learn the application process. Government jobs may have different requirements and timelines.',
    local: true,
  },
  {
    name: 'My Next Move',
    url: 'https://www.mynextmove.org/',
    category: 'career',
    bestFor: 'Exploring occupations, skills, and local pay',
    notes:
      'A simple way to think about what you want to do next. Use it to compare roles before spending money on training.',
  },
  {
    name: 'CareerOneStop Resume Builder',
    url: 'https://www.careeronestop.org/Toolkit/Careers/Resumes/resume-builder.aspx',
    category: 'career',
    bestFor: 'Building a basic resume',
    notes:
      'A free resume builder and templates. Export a version you can edit, and keep a plain-text copy for online applications.',
  },
  {
    name: 'Job Accommodation Network (JAN)',
    url: 'https://askjan.org/',
    category: 'career',
    bestFor:
      'Free guidance on workplace accommodations and disability-related employment questions',
    notes:
      'Offers free, confidential information. You do not have to disclose a diagnosis to everyone. If you need an accommodation, ask the employer what process they use.',
  },
  {
    name: "U.S. Department of Labor — Veterans' Employment and Training Service",
    url: 'https://www.dol.gov/agencies/vets',
    category: 'career',
    bestFor: "Veterans' employment tools and help",
    notes:
      "Learn about veterans' preference, employment resources, and how to find local help. Keep your DD-214 and employment verification documents ready when applying.",
  },
  {
    name: 'National Reentry Resource Center',
    url: 'https://www.nationalreentryresourcecenter.org/',
    category: 'career',
    bestFor: 'Returning citizens and reentry planning',
    notes:
      'Tools and resources for people returning home after incarceration and for employers. Local reentry programs can help with documents, housing, and job readiness; eligibility varies.',
  },
  {
    name: 'BLS Occupational Outlook Handbook',
    url: 'https://www.bls.gov/ooh/',
    category: 'career',
    bestFor: 'Career research: pay, outlook, and education',
    notes:
      'Use it to compare occupations before choosing training. Pay and outlook are estimates, not promises.',
  },
  {
    name: 'ADA National Network',
    url: 'https://adata.org/',
    category: 'career',
    bestFor: 'Understanding disability rights and workplace accommodations',
    notes:
      "Free information and referral help. If you need accommodations, ask for the employer's process and keep copies of what you request.",
  },
  {
    name: 'CareerOneStop Interview Practice',
    url: 'https://www.careeronestop.org/Toolkit/Careers/Interviewing/interview-practice.aspx',
    category: 'career',
    bestFor: 'Practicing interview questions',
    notes:
      'Use practice questions and record yourself if comfortable. Prepare a few short stories about what you did, how you did it, and what you learned.',
  },
];
