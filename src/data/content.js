export const profile = {
  name: 'Perarivalan',
  role: 'Data Analyst',
  location: 'Krishnagiri, Tamil Nadu, India',
  email: 'perarivalan38@gmail.com',
  phone: '+91 70922 56193',
  linkedin: 'https://linkedin.com/in/perarivalan',
  github: 'https://github.com/perarivalan',
  resumeUrl: '/Perarivalan-Resume.pdf',
  headline:
    'Data Analyst specialising in SQL, Python, Power BI and Excel.',
  summary:
    'I work across data cleaning, exploratory analysis, dashboard development and KPI reporting. My focus is on producing analysis that leadership can act on — turning operational data into clear, defensible business decisions.',
}

// Headline metrics from delivered work. Shown as a quiet stat bar, not a marquee.
export const metrics = [
  { value: '₹1.29 Cr', label: 'Regional sales analysed' },
  { value: '55,000', label: 'Patient records modelled' },
  { value: '4', label: 'Dashboards delivered' },
  { value: '7', label: 'Product categories tracked' },
]

export const skills = [
  { group: 'Languages', items: ['SQL', 'Python'] },
  { group: 'Databases', items: ['MySQL'] },
  { group: 'Analysis', items: ['Excel (Advanced)', 'Pandas', 'NumPy'] },
  { group: 'Visualisation', items: ['Power BI', 'Tableau', 'Looker Studio'] },
  {
    group: 'Methods',
    items: [
      'Exploratory data analysis',
      'Data cleaning',
      'Data modeling',
      'KPI analysis',
      'Statistical analysis',
    ],
  },
  {
    group: 'Tools',
    items: ['Power Query', 'Pivot Tables', 'DAX', 'Git', 'GitHub'],
  },
]

export const experience = [
  {
    company: 'Elevate Academy',
    title: 'Data Analyst Intern',
    period: 'Sep 2025 — Mar 2026',
    stack: ['SQL', 'Excel', 'Power BI'],
    link: '#',
    points: [
      'Built an interactive sales dashboard tracking total sales, units sold and profit across seven product categories and four regions.',
      'Designed dynamic slicers for region, product and salesperson, enabling the sales team to run drill-down analysis independently.',
      'Identified the North region as the highest-performing at ₹38.78L, informing a reallocation of sales resources by leadership.',
    ],
  },
]

export const projects = [
  {
    id: '01',
    title: 'Regional Sales Performance Dashboard',
    context: 'Sales analytics',
    stack: ['Power BI', 'SQL', 'Excel'],
    link: '#',
    metric: { value: '₹1.29 Cr', label: 'Total sales tracked' },
    points: [
      'Tracked sales, profit and units sold across seven product categories and ten sales representatives.',
      'Implemented region, product and salesperson slicers to support drill-down analysis.',
      'Surfaced the North region as the leading contributor at ₹38.78L.',
    ],
  },
  {
    id: '02',
    title: 'Healthcare Analysis Dashboard',
    context: 'Hospital operations',
    stack: ['Power BI', 'Excel', 'DAX'],
    link: '#',
    metric: { value: '55,000', label: 'Patients analysed' },
    points: [
      'Monitors patient demographics, medical conditions, insurance coverage and hospital performance.',
      'Modelled ₹1.40 Billion in total revenue across the patient base.',
      'KPI cards covering total patients, total revenue, average billing amount and average length of stay.',
    ],
  },
  {
    id: '03',
    title: 'Blinkit Sales & Outlet Performance',
    context: 'Retail analytics',
    stack: ['Power BI', 'SQL', 'Excel'],
    link: '#',
    metric: { value: '1.20 M', label: 'Total sales' },
    points: [
      'KPI cards for 1.20M total sales, 140.99 average sales, 8.5K items sold and a 3.9 average rating.',
      'Dynamic dashboards built with DAX and Power Query, including slicers and drill-down.',
      'Outlet performance segmented by location, size, establishment year, item type and fat content.',
    ],
  },
  {
    id: '04',
    title: 'Employee Attrition Analysis',
    context: 'HR analytics',
    stack: ['SQL', 'MySQL', 'Excel'],
    link: '#',
    metric: { value: 'SQL', label: 'Query-led analysis' },
    points: [
      'Wrote SQL queries against HR attrition data to generate business insights.',
      'Calculated KPIs including total employees, attrition rate and average monthly income.',
      'Applied GROUP BY, CASE, aggregate and window functions for departmental analysis and salary ranking.',
    ],
  },
]

export const education = [
  {
    school: 'Arjun College of Technology, Coimbatore',
    qualification: 'B.Tech, Computer Science and Business Systems',
    period: 'Oct 2021 — Jul 2025',
  },
  {
    school: 'Government Higher Secondary School, Krishnagiri',
    qualification: 'Senior Secondary (XII)',
    period: 'Jun 2020 — May 2021',
  },
  {
    school: 'Government Higher Secondary School, Krishnagiri',
    qualification: 'Secondary (X)',
    period: 'Jun 2018 — May 2019',
  },
]

export const certifications = [
  'Data Analytics — AI/ML',
  'Google-certified Gemini University Student',
  'GenAI Powered Data Analytics',
]
