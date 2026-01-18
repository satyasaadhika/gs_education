const IMAGES = {
  hero: 'assets/images/stock_images/group_of_diverse_hap_8ffd494f.jpg',
  lab: 'assets/images/stock_images/modern_computer_lab__e7fdb661.jpg',
  teachers: {
    john: 'assets/images/stock_images/professional_male_te_774c9260.jpg',
    sarah: 'assets/images/stock_images/professional_female__fd510160.jpg',
    robert: 'assets/images/stock_images/professional_male_te_774c9260.jpg',
    elena: 'assets/images/stock_images/senior_female_profes_82f15c66.jpg'
  }
};

const COURSES = [
  {
    id: 'c1',
    title: 'Advanced Mathematics',
    description: 'Master calculus, algebra, and trigonometry with our comprehensive module designed for competitive exams.',
    duration: '6 Months',
    level: 'Intermediate to Advanced',
    teacherId: 't1',
    image: 'assets/images/course11.jpeg',
  },
  {
    id: 'c2',
    title: 'Physics',
    description: 'Deep dive into mechanics, thermodynamics, and electromagnetism. Practical lab sessions included.',
    duration: '8 Months',
    level: 'Advanced',
    teacherId: 't2',
    image: 'assets/images/course2.jpeg',
  },
  {
    id: 'c3',
    title: 'General Studies',
    description: 'Learn General Studies with a focus on current affairs, history, and geography to excel in various competitive exams.',
    duration: '4 Months',
    level: 'Beginner',
    teacherId: 't3',
    image: IMAGES.lab,
  },
  {
    id: 'c4',
    title: 'English Literature & Grammar',
    description: 'Enhance your communication skills and literary analysis. Perfect for standardized tests.',
    duration: '3 Months',
    level: 'All Levels',
    teacherId: 't4',
    image: 'assets/images/course3.jpeg',
  }
];

const TEACHERS = [
  {
    id: 't1',
    name: 'Dr. John Anderson',
    subject: 'Mathematics',
    experience: '15+ Years',
    image: IMAGES.teachers.john,
    qualification: 'Ph.D. in Applied Mathematics',
    bio: 'Dr. Anderson has over a decade of experience preparing students for national level competitive exams. His unique problem-solving techniques make complex math look easy.',
    style: 'Concept-oriented and problem-solving focused.',
    courses: ['c1']
  },
  {
    id: 't2',
    name: 'Prof. Sarah Jenkins',
    subject: 'Physics',
    experience: '12 Years',
    image: IMAGES.teachers.sarah,
    qualification: 'M.Sc. Physics, B.Ed',
    bio: 'Sarah brings physics to life with real-world examples. She was voted "Teacher of the Year" three times in a row by our students.',
    style: 'Interactive and experimental.',
    courses: ['c2']
  },
  {
    id: 't3',
    name: 'Mr. Robert Chen',
    subject: 'General Studies',
    experience: '8 Years',
    image: IMAGES.teachers.robert,
    qualification: 'MA in Higher Education',
    bio: 'Robert specializes in making General Studies engaging and relevant. His students consistently achieve top ranks in their exams.',
    style: 'Practical-based learning.',
    courses: ['c3']
  },
  {
    id: 't4',
    name: 'Mrs. Elena Rodriguez',
    subject: 'English',
    experience: '20+ Years',
    image: IMAGES.teachers.elena,
    qualification: 'MA English Literature',
    bio: 'Elena has helped thousands of students achieve top scores in verbal sections. Her passion for literature is contagious.',
    style: 'Socratic method and discussion-based.',
    courses: ['c4']
  }
];

export { IMAGES, COURSES, TEACHERS };
