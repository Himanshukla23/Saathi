/* Mock seed data for SAATHI prototype */
window.SAATHI_DATA = (function () {
  var ISSUE_CATEGORIES = [
    { id: 'Salary / Payment', label: 'Salary / Payment', icon: 'wallet', hint: 'Salary, advance, PF, or deductions' },
    { id: 'Shift / Working Hours', label: 'Shift / Working Hours', icon: 'clock', hint: 'Shift timings, overtime, or weekly off' },
    { id: 'Accommodation', label: 'Accommodation', icon: 'bed', hint: 'Hostel room, water, electricity, or food' },
    { id: 'Supervisor / Workplace Behaviour', label: 'Supervisor / Workplace Behaviour', icon: 'users', hint: 'Respect, treatment, or guidance at site' },
    { id: 'Other', label: 'Other', icon: 'tag', hint: 'Uniform, ID card, safety gear, or anything else' }
  ];

  var TEAMS = ['Unassigned', 'HR', 'Operations', 'Payroll'];
  var STATUSES = ['Submitted', 'In Progress', 'Resolved'];

  function createInitialState() {
    return {
      role: 'worker', // 'worker' | 'hr'
      language: 'en', // 'en' | 'hi' | 'ta' | 'bn' | 'te' | 'mr'
      workerTab: 'home', // 'home' | 'checkin' | 'issues' | 'profile' | 'raise' | 'issue-detail'
      hrTab: 'dashboard', // 'dashboard' | 'issues' | 'workers' | 'issue-detail'
      selectedIssueId: null,
      workerIssueFilter: 'all', // 'all' | 'active' | 'resolved'
      hrStatusFilter: 'all', // 'all' | 'open' | 'in_progress' | 'resolved'
      hrSearchQuery: '',
      nextIssueNumber: 107,
      currentWorkerId: 'W-101',

      workers: [
        {
          id: 'W-101',
          name: 'Ramesh Kumar',
          firstName: 'Ramesh',
          role: 'Warehouse Helper',
          site: 'Gurugram Warehouse',
          joiningDate: '1 December 2026',
          dayNumber: 14,
          phone: '+91 98112 45601',
          buddy: {
            name: 'Amit Kumar',
            role: 'Site Supervisor / Support Buddy',
            phone: '+91 98710 22340',
            initials: 'AK'
          },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '3 Dec 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'completed', response: 'Everything is good', completedDate: '7 Dec 2026' },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'upcoming', response: null, completedDate: null },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        },
        {
          id: 'W-102',
          name: 'Sunita Devi',
          firstName: 'Sunita',
          role: 'Housekeeping Staff',
          site: 'Noida Sector 62 Tech Park',
          joiningDate: '3 December 2026',
          dayNumber: 12,
          phone: '+91 98114 78219',
          buddy: { name: 'Kavita Verma', role: 'Facility Lead / Support Buddy', phone: '+91 98100 11220', initials: 'KV' },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '5 Dec 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'completed', response: 'I need some help', completedDate: '10 Dec 2026' },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'upcoming', response: null, completedDate: null },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        },
        {
          id: 'W-103',
          name: 'Vikram Singh',
          firstName: 'Vikram',
          role: 'Security Guard',
          site: 'Manesar Logistics Hub',
          joiningDate: '28 November 2026',
          dayNumber: 17,
          phone: '+91 99105 33410',
          buddy: { name: 'Rajesh Chauhan', role: 'Security Officer / Support Buddy', phone: '+91 98111 66789', initials: 'RC' },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '1 Dec 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'completed', response: 'Everything is good', completedDate: '5 Dec 2026' },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'completed', response: 'I need some help', completedDate: '12 Dec 2026' },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        },
        {
          id: 'W-104',
          name: 'Pooja Kumari',
          firstName: 'Pooja',
          role: 'Housekeeping Staff',
          site: 'Gurugram Cyber City',
          joiningDate: '25 November 2026',
          dayNumber: 20,
          phone: '+91 97170 44123',
          buddy: { name: 'Meena Nair', role: 'Floor Supervisor / Support Buddy', phone: '+91 98990 55432', initials: 'MN' },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '28 Nov 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'completed', response: 'Everything is good', completedDate: '2 Dec 2026' },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'completed', response: 'I want to report a problem', completedDate: '9 Dec 2026' },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        },
        {
          id: 'W-105',
          name: 'Mohammed Irfan',
          firstName: 'Irfan',
          role: 'Warehouse Helper',
          site: 'Bhiwandi Fulfillment Center',
          joiningDate: '20 November 2026',
          dayNumber: 25,
          phone: '+91 98204 61209',
          buddy: { name: 'Suresh Patil', role: 'Shift Lead / Support Buddy', phone: '+91 98201 77410', initials: 'SP' },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '23 Nov 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'completed', response: 'I need some help', completedDate: '27 Nov 2026' },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'completed', response: 'Everything is good', completedDate: '5 Dec 2026' },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        },
        {
          id: 'W-106',
          name: 'Deepak Yadav',
          firstName: 'Deepak',
          role: 'Security Guard',
          site: 'Gurugram Warehouse',
          joiningDate: '9 December 2026',
          dayNumber: 6,
          phone: '+91 98912 31045',
          buddy: { name: 'Amit Kumar', role: 'Site Supervisor / Support Buddy', phone: '+91 98710 22340', initials: 'AK' },
          checkins: [
            { day: 3, title: 'Day 3 – First check-in', status: 'completed', response: 'Everything is good', completedDate: '12 Dec 2026' },
            { day: 7, title: 'Day 7 – How is your work going?', status: 'upcoming', response: null, completedDate: null },
            { day: 15, title: 'Day 15 – Any concerns?', status: 'upcoming', response: null, completedDate: null },
            { day: 30, title: 'Day 30 – Overall experience', status: 'upcoming', response: null, completedDate: null }
          ]
        }
      ],

      issues: [
        {
          id: 'STH-101',
          workerId: 'W-101',
          workerName: 'Ramesh Kumar',
          workerRole: 'Warehouse Helper',
          site: 'Gurugram Warehouse',
          joiningDate: '1 December 2026',
          buddyName: 'Amit Kumar',
          category: 'Salary / Payment',
          summary: 'Salary deduction clarification',
          description: 'Rs. 850 was deducted from my first week advance without explanation. Please share why this deduction happened.',
          reportedDate: '10 Dec 2026',
          preferredContact: 'Phone Call',
          source: 'Direct Report',
          assignedTeam: 'Payroll',
          ownerName: 'Priya Sharma (Payroll)',
          status: 'In Progress',
          workerConfirmation: 'none', // 'none' | 'pending' | 'confirmed' | 'reopened'
          reopenedCount: 0,
          updates: [
            {
              id: 'u-101-1',
              date: '10 Dec 2026, 10:15 AM',
              author: 'Ramesh Kumar (Worker)',
              type: 'worker',
              message: 'Submitted issue: Salary deduction clarification.'
            },
            {
              id: 'u-101-2',
              date: '10 Dec 2026, 02:30 PM',
              author: 'HR Desk',
              type: 'hr',
              message: 'Assigned to Payroll team for verification.'
            },
            {
              id: 'u-101-3',
              date: '11 Dec 2026, 11:00 AM',
              author: 'Payroll Team',
              type: 'hr',
              message: 'We are checking biometric attendance records for 1–7 Dec and will update your payslip breakdown soon.'
            }
          ]
        },
        {
          id: 'STH-106',
          workerId: 'W-106',
          workerName: 'Deepak Yadav',
          workerRole: 'Security Guard',
          site: 'Gurugram Warehouse',
          joiningDate: '9 December 2026',
          buddyName: 'Amit Kumar',
          category: 'Other',
          summary: 'Winter jacket and safety shoes pending',
          description: 'Received ID card and cap, but winter jacket and safety shoes from the joining kit have not been issued yet.',
          reportedDate: '13 Dec 2026',
          preferredContact: 'In-Person (Buddy)',
          source: 'Direct Report',
          assignedTeam: 'Unassigned',
          ownerName: '',
          status: 'Submitted',
          workerConfirmation: 'none',
          reopenedCount: 0,
          updates: [
            {
              id: 'u-106-1',
              date: '13 Dec 2026, 04:40 PM',
              author: 'Deepak Yadav (Worker)',
              type: 'worker',
              message: 'Issue reported for missing winter uniform kit.'
            }
          ]
        },
        {
          id: 'STH-102',
          workerId: 'W-102',
          workerName: 'Sunita Devi',
          workerRole: 'Housekeeping Staff',
          site: 'Noida Sector 62 Tech Park',
          joiningDate: '3 December 2026',
          buddyName: 'Kavita Verma',
          category: 'Shift / Working Hours',
          summary: 'Morning shift bus timing mismatch',
          description: 'My shift starts at 6:00 AM but the first bus from my sector reaches at 6:20 AM. Requesting 7:00 AM shift slot.',
          reportedDate: '12 Dec 2026',
          preferredContact: 'Phone Call',
          source: 'Day 7 Check-in',
          assignedTeam: 'Operations',
          ownerName: 'Rohan Mehta (Ops)',
          status: 'Submitted',
          workerConfirmation: 'none',
          reopenedCount: 0,
          updates: [
            {
              id: 'u-102-1',
              date: '12 Dec 2026, 09:20 AM',
              author: 'Sunita Devi (Worker)',
              type: 'worker',
              message: 'Concern raised during Day 7 check-in.'
            },
            {
              id: 'u-102-2',
              date: '12 Dec 2026, 12:10 PM',
              author: 'HR Desk',
              type: 'hr',
              message: 'Assigned to Operations team to review shift roster.'
            }
          ]
        },
        {
          id: 'STH-103',
          workerId: 'W-103',
          workerName: 'Vikram Singh',
          workerRole: 'Security Guard',
          site: 'Manesar Logistics Hub',
          joiningDate: '28 November 2026',
          buddyName: 'Rajesh Chauhan',
          category: 'Accommodation',
          summary: 'Hostel water heater not working',
          description: 'Water heater in Room 204 at Manesar hostel is broken and morning water supply is very cold.',
          reportedDate: '11 Dec 2026',
          preferredContact: 'WhatsApp Message',
          source: 'Day 15 Check-in',
          assignedTeam: 'Operations',
          ownerName: 'Facility Maintenance',
          status: 'In Progress',
          workerConfirmation: 'none',
          reopenedCount: 0,
          updates: [
            {
              id: 'u-103-1',
              date: '11 Dec 2026, 08:05 AM',
              author: 'Vikram Singh (Worker)',
              type: 'worker',
              message: 'Submitted accommodation repair request.'
            },
            {
              id: 'u-103-2',
              date: '11 Dec 2026, 03:45 PM',
              author: 'Operations Team',
              type: 'hr',
              message: 'Electrician scheduled for tomorrow 11:00 AM to replace heating coil.'
            }
          ]
        },
        {
          id: 'STH-104',
          workerId: 'W-104',
          workerName: 'Pooja Kumari',
          workerRole: 'Housekeeping Staff',
          site: 'Gurugram Cyber City',
          joiningDate: '25 November 2026',
          buddyName: 'Meena Nair',
          category: 'Supervisor / Workplace Behaviour',
          summary: 'Scheduled break denied on night shift',
          description: 'Supervisor denied 20-minute tea break during 8-hour shift and spoke harshly in front of team.',
          reportedDate: '09 Dec 2026',
          preferredContact: 'Phone Call',
          source: 'Day 15 Check-in',
          assignedTeam: 'HR',
          ownerName: 'Ananya Gupta (HR)',
          status: 'In Progress',
          workerConfirmation: 'none',
          reopenedCount: 0,
          updates: [
            {
              id: 'u-104-1',
              date: '09 Dec 2026, 07:30 PM',
              author: 'Pooja Kumari (Worker)',
              type: 'worker',
              message: 'Reported workplace treatment concern.'
            },
            {
              id: 'u-104-2',
              date: '10 Dec 2026, 10:00 AM',
              author: 'HR Team',
              type: 'hr',
              message: 'HR representative spoke with Pooja and scheduled a confidential site review with the area manager.'
            }
          ]
        },
        {
          id: 'STH-105',
          workerId: 'W-105',
          workerName: 'Mohammed Irfan',
          workerRole: 'Warehouse Helper',
          site: 'Bhiwandi Fulfillment Center',
          joiningDate: '20 November 2026',
          buddyName: 'Suresh Patil',
          category: 'Salary / Payment',
          summary: 'Bank IFSC mismatch delayed joining bonus',
          description: 'My bank IFSC code was entered wrongly during onboarding so joining bonus did not credit.',
          reportedDate: '06 Dec 2026',
          preferredContact: 'WhatsApp Message',
          source: 'Day 7 Check-in',
          assignedTeam: 'Payroll',
          ownerName: 'Priya Sharma (Payroll)',
          status: 'Resolved',
          workerConfirmation: 'confirmed',
          reopenedCount: 0,
          updates: [
            {
              id: 'u-105-1',
              date: '06 Dec 2026, 11:10 AM',
              author: 'Mohammed Irfan (Worker)',
              type: 'worker',
              message: 'Reported IFSC bank detail correction needed.'
            },
            {
              id: 'u-105-2',
              date: '07 Dec 2026, 05:20 PM',
              author: 'Payroll Team',
              type: 'hr',
              message: 'Bank IFSC updated and Rs. 1,500 joining bonus processed via NEFT.'
            },
            {
              id: 'u-105-3',
              date: '08 Dec 2026, 09:45 AM',
              author: 'Mohammed Irfan (Worker)',
              type: 'worker',
              message: 'Confirmed: Problem solved. Amount received in account.'
            }
          ]
        }
      ]
    };
  }

  return {
    ISSUE_CATEGORIES: ISSUE_CATEGORIES,
    TEAMS: TEAMS,
    STATUSES: STATUSES,
    createInitialState: createInitialState
  };
})();
