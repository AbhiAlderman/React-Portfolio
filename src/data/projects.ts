import type { Project, ProjectGroup } from '../types/project';

// Card clips and the still shown before each one plays
import animatronicEyesImg from '../assets/clips/animatronic-eyes.jpg';
import animatronicEyesClip from '../assets/clips/animatronic-eyes.mp4';
import bubbleBouncerImg from '../assets/clips/bubble-bouncer.jpg';
import bubbleBouncerClip from '../assets/clips/bubble-bouncer.mp4';
import firstRoboticsImg from '../assets/clips/first-robotics.jpg';
import firstRoboticsClip from '../assets/clips/first-robotics.mp4';
import kukaArmImg from '../assets/clips/kuka-arm.jpg';
import kukaArmClip from '../assets/clips/kuka-arm.mp4';
import lightsCameraDungeonImg from '../assets/clips/lights-camera-dungeon.jpg';
import lightsCameraDungeonClip from '../assets/clips/lights-camera-dungeon.mp4';
import platmorferImg from '../assets/clips/platmorfer.jpg';
import platmorferClip from '../assets/clips/platmorfer.mp4';
import powerLeapImg from '../assets/clips/power-leap.jpg';
import powerLeapClip from '../assets/clips/power-leap.mp4';
import ribbonRobotImg from '../assets/clips/ribbon-robot.jpg';
import ribbonRobotClip from '../assets/clips/ribbon-robot.mp4';
import robotBlockStackerImg from '../assets/clips/robot-block-stacker.jpg';
import robotBlockStackerClip from '../assets/clips/robot-block-stacker.mp4';
import secureDoorImg from '../assets/clips/secure-door.jpg';
import secureDoorClip from '../assets/clips/secure-door.mp4';
import discordBotImg from '../assets/clips/discord-bot.jpg';
import personalPortfolioImg from '../assets/clips/personal-portfolio.jpg';

// Home page groups, in display order. `columns` is the desktop width out of 4.
export const projectGroups: ProjectGroup[] = [
  { category: 'games', heading: 'PLACEHOLDER: Games', columns: 4 },
  { category: 'robotics', heading: 'PLACEHOLDER: Robotics', columns: 3 },
  { category: 'software', heading: 'PLACEHOLDER: Software', columns: 1 },
];

export const projects: Project[] = [
  {
    id: 'animatronic-eyes',
    title: 'Animatronic Eyes',
    description: '3D printed eyes that detects and follows faces using an ESP32 microcontroller equipped with a camera and a live webserver.',
    category: 'robotics',
    image: animatronicEyesImg,
    clip: animatronicEyesClip,
    tags: ['ESP32', 'KiCAD', 'TinkerCAD', 'Robotics'],
    githubUrl: 'https://github.com/AbhiAlderman/Animatronic-Eyes',
    displayDate: 'Spring 2022',
    institution: 'UC Berkeley',
    slidesUrl: 'https://docs.google.com/presentation/d/1FW59XkIs3ZGVX3t927tC5mJX9hl6XicPWnYyxPDcV-w/edit',
    effectiveDate: '2022-05-15',
  },
  {
    id: 'platmorfer',
    title: 'Platmorfer',
    description: 'Game I made in 2 weeks for a game jam. Difficult Platformer with power-up mechanics.',
    category: 'games',
    image: platmorferImg,
    clip: platmorferClip,
    tags: ['GameDev', 'Godot', 'GDScript', 'Game Jam'],
    githubUrl: 'https://github.com/AbhiAlderman/Platformer-Board-Game',
    demoUrl: 'https://toastyfraud.itch.io/platmorfer',
    demoButtonText: 'Play Demo',
    displayDate: 'July 2024',
    institution: 'Personal Project',
    effectiveDate: '2024-07-20',
  },
  {
    id: 'robot-block-stacker',
    title: 'Robot Block Stacker',
    description: 'Robotic arm that autonomously stacked wooden blocks using computer vision.',
    category: 'robotics',
    image: robotBlockStackerImg,
    clip: robotBlockStackerClip,
    tags: ['ROS', 'Python', 'Vision', 'Robotics'],
    githubUrl: 'https://github.com/AbhiAlderman/106a_Project',
    displayDate: 'December 2023',
    institution: 'UC Berkeley',
    slidesUrl: 'https://docs.google.com/presentation/d/1WTsfqbbt7CjBxMZEsQlyO-3TQf2Ovqs2yy4cxfOyZC0/',
    effectiveDate: '2023-12-15',
    demoUrl: 'https://sites.google.com/berkeley.edu/106a-project/home',
    demoButtonText: 'View Project Page'
  },
  {
    id: 'bubble-bouncer',
    title: 'Bubble Bouncer',
    description: 'Game I made in 3 days for a game jam. Bounce on bubbles while avoiding obstacles to get a high score.',
    category: 'games',
    image: bubbleBouncerImg,
    clip: bubbleBouncerClip,
    tags: ['GameDev', 'Godot', 'GDScript', 'Game Jam'],
    githubUrl: 'https://github.com/AbhiAlderman/Bubble-Arcade-Game',
    demoUrl: 'https://toastyfraud.itch.io/bubble-bouncer',
    demoButtonText: 'Play Demo',
    displayDate: 'June 2024',
    institution: 'Personal Project',
    effectiveDate: '2024-06-15',
  },
  {
    id: 'benchmark-electronics-kuka-robot-arm',
    title: 'Benchmark Electronics KUKA Robot Arm',
    description: 'KUKA Robotic Arm that autonomously switches tools, picks up brushes, deburrs product surfaces and holes, and picks / racks products.',
    category: 'robotics',
    image: kukaArmImg,
    clip: kukaArmClip,
    tags: ['KUKA', 'Automation', 'Robotics'],
    displayDate: 'Summer 2021',
    institution: 'Benchmark Electronics',
    effectiveDate: '2021-08-15',
  },
  {
    id: 'power-leap',
    title: 'Power Leap',
    description: 'Game Jam submission for the Kenny Game Jam. Heavily inspired by Jump King. Leap to the top!',
    category: 'games',
    image: powerLeapImg,
    clip: powerLeapClip,
    tags: ['GameDev', 'Godot', 'GDScript', 'Game Jam'],
    githubUrl: 'https://github.com/dangjase/kenney-jam-2025',
    demoUrl: 'https://toastyfraud.itch.io/power-leap',
    demoButtonText: 'Play Demo',
    displayDate: 'July 2025',
    institution: 'Personal Project',
    effectiveDate: '2025-07-20',
  },
  {
    id: 'lights-camera-dungeon',
    title: 'Lights, Camera, Dungeon!',
    description: 'Game I made with 3 other students for the Computer Graphics class at UC Berkeley. Top down roguelike with power ups, enemies, and a final boss',
    category: 'games',
    image: lightsCameraDungeonImg,
    clip: lightsCameraDungeonClip,
    tags: ['Graphics', 'Godot', 'GameDev', 'GDScript'],
    githubUrl: 'https://github.com/draynr/Lights_Camera_Dungeon',
    demoUrl: 'https://toastyfraud.itch.io/lights-camera-dungeon',
    demoButtonText: 'Play Demo',
    displayDate: 'April 2024',
    institution: 'UC Berkeley',
    effectiveDate: '2024-04-15',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    description: 'Online Portfolio to view my past projects and experience. I\'ve made quite a few!',
    category: 'software',
    image: personalPortfolioImg,
    tags: ['Javascript', 'HTML', 'CSS', 'React', 'Astro'],
    githubUrl: 'https://github.com/AbhiAlderman/Portfolio',
    displayDate: '2023 - Present',
    institution: 'Personal Project',
    effectiveDate: '2023-01-01',
  },
  {
    id: 'automatic-secure-door',
    title: 'Automatic Secure Door',
    description: 'Automated Door that could be opened using a Berkeley student ID card for verified members living at Cloyne Court.',
    category: 'robotics',
    image: secureDoorImg,
    clip: secureDoorClip,
    tags: ['Arduino', 'Automation'],
    githubUrl: 'https://github.com/AbhiAlderman/RFID_Access_Controller',
    displayDate: 'December 2022',
    institution: 'Berkeley Student Cooperative',
    effectiveDate: '2022-12-15',
  },
  {
    id: 'discord-music-bot',
    title: 'Discord Music Bot',
    description: 'Discord Bot capable of searching Youtube and SoundCloud to play requesting music onto the user\'s voice channel.',
    category: 'software',
    image: discordBotImg,
    tags: ['Python', 'AWS', 'Linux'],
    githubUrl: 'https://github.com/AbhiAlderman/Discord-Music-Bot',
    displayDate: 'July 2022',
    institution: 'Personal Project',
    effectiveDate: '2022-07-15',
  },
  {
    id: 'ribbon-cutting-robot',
    title: 'Ribbon-Cutting Robot',
    description: 'Small four-wheeled robot used to cut the ribbon for the Bay Area Science Festival in 2019.',
    category: 'robotics',
    image: ribbonRobotImg,
    clip: ribbonRobotClip,
    tags: ['Java', 'Automation', 'Robotics'],
    displayDate: '2019',
    institution: 'Ygnacio Valley High School',
    effectiveDate: '2019-05-15',
  },
  {
    id: 'first-robotics-competition',
    title: 'FIRST Robotics Competition',
    description: 'Competed in the FIRST Robotics Competition in High School from 2018 - 2020.',
    category: 'robotics',
    image: firstRoboticsImg,
    clip: firstRoboticsClip,
    tags: ['Java', 'Vision', 'Automation', 'Robotics'],
    githubUrl: 'https://github.com/AbhiAlderman/Ygnacio-Valley-High-School-FRC-2018-Code',
    displayDate: '2017-2020',
    institution: 'Ygnacio Valley High School',
    effectiveDate: '2018-05-15',
  },
];
