/**
 * Phase 1 Preview Dataset
 * Structured cleanly to mirror the planned Phase 2 Firestore collections:
 * departments, teachers, students, attendance, marks, assignments, quizzes,
 * leaveRequests, placements, grievances, and notifications.
 */

export const adminStats = {
  totalStudents: 2480,
  totalTeachers: 142,
  totalDepartments: 8,
  activePlacements: 19,
  pendingGrievances: 7,
};

export const departmentEnrollmentChart = [
  { department: 'CSE', students: 620, attendance: 88 },
  { department: 'ECE', students: 480, attendance: 84 },
  { department: 'IT', students: 390, attendance: 86 },
  { department: 'MECH', students: 340, attendance: 79 },
  { department: 'EEE', students: 290, attendance: 82 },
  { department: 'CIVIL', students: 210, attendance: 76 },
  { department: 'AIDS', students: 150, attendance: 91 },
];

export const adminTeachersList = [
  {
    id: 'TCH-104',
    name: 'Prof. Arvind Krishnan',
    email: 'arvind.cse@edutrack.edu',
    department: 'CSE',
    assignedClasses: 'Year 3 Sec A, Year 2 Sec B',
    status: 'Active',
  },
  {
    id: 'TCH-112',
    name: 'Dr. Shalini Venkat',
    email: 'shalini.ece@edutrack.edu',
    department: 'ECE',
    assignedClasses: 'Year 2 Sec A, Year 4 Sec A',
    status: 'Active',
  },
  {
    id: 'TCH-119',
    name: 'Prof. Rajesh Nair',
    email: 'rajesh.mech@edutrack.edu',
    department: 'MECH',
    assignedClasses: 'Year 3 Sec B',
    status: 'Active',
  },
  {
    id: 'TCH-125',
    name: 'Dr. Ananya Deshmukh',
    email: 'ananya.it@edutrack.edu',
    department: 'IT',
    assignedClasses: 'Year 1 Sec A, Year 3 Sec A',
    status: 'Active',
  },
  {
    id: 'TCH-131',
    name: 'Prof. Vikramaditya Rao',
    email: 'vikram.eee@edutrack.edu',
    department: 'EEE',
    assignedClasses: 'Year 2 Sec B',
    status: 'Inactive',
  },
];

export const adminGrievancesList = [
  {
    ticket: 'GRV-2026-041',
    student: 'Rohan Kulkarni (22CS019)',
    category: 'Laboratory Infrastructure',
    title: 'Network latency in Cloud Computing Lab B2',
    submittedOn: '2026-12-14',
    status: 'Pending',
  },
  {
    ticket: 'GRV-2026-039',
    student: 'Sneha Patel (23EC042)',
    category: 'Examination & Marks',
    title: 'Internal mark entry discrepancy in Signals & Systems',
    submittedOn: '2026-12-13',
    status: 'In Progress',
  },
  {
    ticket: 'GRV-2026-036',
    student: 'Karthik M (21ME088)',
    category: 'Campus Transport',
    title: 'Route 7 morning shuttle schedule adjustment',
    submittedOn: '2026-12-10',
    status: 'Resolved',
  },
  {
    ticket: 'GRV-2026-035',
    student: 'Divya Bharathi (22IT014)',
    category: 'Hostel & Amenities',
    title: 'Reading room extended hours during end-semester exams',
    submittedOn: '2026-12-09',
    status: 'Pending',
  },
];

export const teacherStats = {
  totalStudents: 124,
  presentToday: 112,
  absentToday: 12,
  averageAttendance: 86.4,
  pendingAssignments: 3,
  upcomingQuizzes: 2,
};

export const teacherAttendanceTrend = [
  { day: 'Mon', present: 116, absent: 8 },
  { day: 'Tue', present: 110, absent: 14 },
  { day: 'Wed', present: 118, absent: 6 },
  { day: 'Thu', present: 109, absent: 15 },
  { day: 'Fri', present: 112, absent: 12 },
];

export const teacherStudentsRoster = [
  {
    registerNumber: '22CS048',
    name: 'Meera Sundaram',
    department: 'CSE',
    year: 'Year 3',
    section: 'Section A',
    attendancePct: 92,
    internalAvg: 88,
    todayStatus: 'Present',
    warningFlag: 'Nominal',
  },
  {
    registerNumber: '22CS019',
    name: 'Rohan Kulkarni',
    department: 'CSE',
    year: 'Year 3',
    section: 'Section A',
    attendancePct: 71,
    internalAvg: 64,
    todayStatus: 'Present',
    warningFlag: 'Borderline Attendance',
  },
  {
    registerNumber: '22CS031',
    name: 'Nandini Iyer',
    department: 'CSE',
    year: 'Year 3',
    section: 'Section A',
    attendancePct: 61,
    internalAvg: 52,
    todayStatus: 'Absent',
    warningFlag: 'At Risk (<65%)',
  },
  {
    registerNumber: '22CS055',
    name: 'Siddharth Menon',
    department: 'CSE',
    year: 'Year 3',
    section: 'Section A',
    attendancePct: 84,
    internalAvg: 79,
    todayStatus: 'Present',
    warningFlag: 'Nominal',
  },
  {
    registerNumber: '22CS062',
    name: 'Harini Subramanian',
    department: 'CSE',
    year: 'Year 2',
    section: 'Section B',
    attendancePct: 77,
    internalAvg: 74,
    todayStatus: 'Approved Leave',
    warningFlag: 'Nominal',
  },
  {
    registerNumber: '22CS074',
    name: 'Aditya Verma',
    department: 'CSE',
    year: 'Year 2',
    section: 'Section B',
    attendancePct: 68,
    internalAvg: 58,
    todayStatus: 'Absent',
    warningFlag: 'Declining Marks',
  },
];

export const studentStats = {
  overallAttendance: 88.5,
  cgpa: 8.72,
  pendingAssignments: 2,
  upcomingQuizzes: 1,
  approvedAchievements: 4,
};

export const studentSubjectPerformance = [
  {
    code: 'CS3501',
    subject: 'Compiler Design',
    presentDays: 38,
    totalDays: 42,
    attendancePct: 90.5,
    internalMarks: 37,
    externalMarks: 52,
    maxMarks: 100,
    nextTask: 'Lexical Analyzer Lab · Due Dec 19',
  },
  {
    code: 'CS3502',
    subject: 'Distributed Systems',
    presentDays: 34,
    totalDays: 40,
    attendancePct: 85.0,
    internalMarks: 35,
    externalMarks: 49,
    maxMarks: 100,
    nextTask: 'Raft Consensus Quiz · Dec 21',
  },
  {
    code: 'CS3503',
    subject: 'Database Management Systems',
    presentDays: 39,
    totalDays: 42,
    attendancePct: 92.9,
    internalMarks: 38,
    externalMarks: 54,
    maxMarks: 100,
    nextTask: 'Query Optimization Report · Reviewed',
  },
  {
    code: 'CS3504',
    subject: 'Computer Networks',
    presentDays: 29,
    totalDays: 40,
    attendancePct: 72.5,
    internalMarks: 30,
    externalMarks: 44,
    maxMarks: 100,
    nextTask: 'TCP Congestion Simulation · Pending',
  },
  {
    code: 'CS3505',
    subject: 'Software Engineering',
    presentDays: 25,
    totalDays: 40,
    attendancePct: 62.5,
    internalMarks: 28,
    externalMarks: 41,
    maxMarks: 100,
    nextTask: 'SRS Revision · Due Dec 22',
  },
];

export const studentSemesterChart = [
  { semester: 'Sem 1', gpa: 8.1, attendance: 84 },
  { semester: 'Sem 2', gpa: 8.4, attendance: 86 },
  { semester: 'Sem 3', gpa: 8.5, attendance: 87 },
  { semester: 'Sem 4', gpa: 8.6, attendance: 89 },
  { semester: 'Sem 5', gpa: 8.72, attendance: 88.5 },
];

export const roleNotifications = {
  admin: [
    {
      id: 'n-a1',
      title: '7 grievances awaiting review',
      detail: '2 new tickets filed in Laboratory Infrastructure and Hostels.',
      time: '18 mins ago',
      read: false,
    },
    {
      id: 'n-a2',
      title: 'Placement drive schedule updated',
      detail: 'Zoho Corp Campus Recruitment posted for Final Year CSE & IT.',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 'n-a3',
      title: 'Department audit report ready',
      detail: 'Odd Semester 2026 enrollment summary compiled.',
      time: 'Yesterday',
      read: true,
    },
  ],
  teacher: [
    {
      id: 'n-t1',
      title: 'Early Warning Alert: 2 students below 75%',
      detail: 'Nandini Iyer (61%) and Rohan Kulkarni (71%) in CSE Year 3 Sec A.',
      time: '25 mins ago',
      read: false,
    },
    {
      id: 'n-t2',
      title: 'Leave request submitted',
      detail: 'Harini Subramanian requested medical leave for Dec 16–17.',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 'n-t3',
      title: 'Achievement awaiting verification',
      detail: 'Meera Sundaram uploaded Smart India Hackathon certificate.',
      time: 'Yesterday',
      read: true,
    },
  ],
  student: [
    {
      id: 'n-s1',
      title: 'Attendance threshold alert in CS3505',
      detail: 'Software Engineering attendance is 62.5% (below 75% requirement).',
      time: '30 mins ago',
      read: false,
    },
    {
      id: 'n-s2',
      title: 'New assignment published',
      detail: 'Compiler Design: Lexical Analyzer Lab due Dec 19.',
      time: '3 hours ago',
      read: false,
    },
    {
      id: 'n-s3',
      title: 'Placement opportunity open',
      detail: 'Zoho Corp · Software Developer role · Deadline Dec 28.',
      time: 'Yesterday',
      read: true,
    },
  ],
};
