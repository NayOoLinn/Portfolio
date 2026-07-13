import { WorkExperience, SkillGroup, Education, SimulatorType } from './types';

export const personalInfo = {
  name: "Nay Oo Linn",
  title: "Senior Mobile Application Developer",
  email: "alone.nol@gmail.com",
  phone: "+60 10 934 0636",
  linkedin: "https://www.linkedin.com/in/nayoolinn",
  github: "https://github.com", // standard placeholder
  location: "Kuala Lumpur, Malaysia",
  about: `With over a decade of experience as a mobile application developer, I possess deep expertise in building cutting-edge native iOS applications and SDKs using Swift. I specialize in extending this knowledge to cross-platform development using Flutter and Dart, delivering efficient and scalable solutions. My expertise covers the entire SDLC and includes architectural patterns like MVVM, Modular, RxSwift, Combine, and Bloc/Cubit. I also maintain a working knowledge of React Native (JavaScript/TypeScript), adding valuable versatility to my skill set. I am committed to writing clean, maintainable code and thrive in collaborative, innovation-driven environments.`,
};

export const experiences: WorkExperience[] = [
  {
    id: "encora",
    role: "Senior Software Engineer",
    company: "Encora Inc.",
    location: "Malaysia",
    period: "Jun 2025 – Present",
    technologies: ["Flutter", "Dart", "React Native", "TypeScript", "Bloc & Cubit"],
    projects: [
      {
        name: "HLB Connect Sole Prop",
        description: "A comprehensive mobile banking and credit card management application for merchants, supporting multiple business entities and user roles for transaction and account management.",
        simulatorType: "hlb",
        technologies: ["Dart", "Flutter", "Bloc & Cubit"],
        details: [
          "Managed a team of 4 developers, providing mentorship, conducting code reviews, estimating timelines, and managing app releases for iOS and Android.",
          "Implemented complex state management and multi-entity switching features.",
          "Optimized credit card activation and real-time ledger updates."
        ]
      },
      {
        name: "HLB Connect Sole Prop (Demo App)",
        description: "Initial prototype of the merchant banking app built using React Native to demonstrate feasibility before technical standardization.",
        technologies: ["React Native", "TypeScript", "JavaScript", "React JS"],
        notes: "Project development was subsequently discontinued on this stack following a corporate decision to standardize mobile efforts on Flutter.",
        details: [
          "Developed rapid prototype using React Native to pitch features to stakeholders.",
          "Implemented core authentication and dashboard interfaces with smooth native animations."
        ]
      }
    ]
  },
  {
    id: "sirius",
    role: "Senior iOS Developer",
    company: "Sirius Technologies Pte., Ltd.",
    location: "Thailand",
    period: "Dec 2022 – Feb 2025",
    technologies: ["Swift", "RxSwift", "Next.js", "React", "TypeScript", "Modular UI"],
    projects: [
      {
        name: "KTC Mobile",
        description: "A comprehensive banking and credit card management app that enables users to securely manage their accounts, track transactions, and make real-time payments.",
        technologies: ["Swift", "RxSwift", "MVVM & Modular", "SnapKit"],
        link: "https://apps.apple.com/th/app/ktc-mobile/id723657868",
        details: [
          "Managed a team of 2 iOS developers, providing mentorship, conducting code reviews, and managing App Store releases.",
          "Architected UI layouts programmatically using SnapKit in a highly modular workspace."
        ]
      },
      {
        name: "Pi Financial",
        description: "A modern stock trading platform designed for the Thai market, allowing users to trade, monitor market trends, and manage investments in real-time.",
        technologies: ["Swift", "RxSwift", "MVVM & Modular", "SnapKit"],
        link: "https://apps.apple.com/th/app/pi-financial-%E0%B9%80%E0%B8%97%E0%B8%A3%E0%B8%94%E0%B8%AB-%E0%B8%B8%E0%B9%82%E0%B8%B1%E0%B8%97%E0%B8%A2-%E0%B8%99%E0%B8%AD%E0%B8%81/id1621023462",
        details: [
          "Managed a team of 4 iOS developers, maintaining high code quality through active peer reviews.",
          "Integrated high-frequency live stock price feeds using WebSockets and RxSwift bindings."
        ]
      },
      {
        name: "Apollo Website",
        description: "An enterprise API management platform that enables corporate clients to track backend products, manage access tokens, and view detailed analytical statistics.",
        technologies: ["React", "TypeScript", "Next.js"],
        link: "https://apollo.siriustech.io",
        details: [
          "Collaborated as a core web developer in a team of 3, leading efforts on statistical dashboard widgets.",
          "Leveraged Next.js Server-Side Rendering (SSR) for robust search engine indexing."
        ]
      },
      {
        name: "APIM Website",
        description: "An open-banking and API management gateway featuring an integrated Developer Portal, security firewalls, and self-service credential generation.",
        technologies: ["React", "TypeScript", "Next.js"],
        details: [
          "Created interactive API Explorer components letting developers test endpoints live.",
          "Implemented complex access control guards and OAuth flow mockups."
        ]
      }
    ]
  },
  {
    id: "lomotif",
    role: "iOS Engineer",
    company: "Lomotif Pte., Ltd.",
    location: "Singapore",
    period: "Feb 2022 – Nov 2022",
    technologies: ["Swift", "MVVM", "UIKit", "AVFoundation"],
    projects: [
      {
        name: "Lomotif App",
        description: "A popular social video platform (similar to TikTok) allowing millions of worldwide creators to produce and share creative short-form videos with automatic audio sync.",
        technologies: ["Swift", "MVVM", "UIKit", "AVFoundation", "CoreMedia"],
        notes: "App has since been removed from the App Store as the parent company underwent liquidation.",
        details: [
          "Part of a high-velocity team of 6 iOS engineers maintaining global streaming experiences.",
          "Designed and built advanced media features: instant video cuts, video trimming, text title rendering, emojis, and visual filters.",
          "Tuned AVFoundation pipelines to achieve near-zero rendering latency for transitions."
        ]
      }
    ]
  },
  {
    id: "codigo",
    role: "Senior iOS Developer",
    company: "Codigo Pte., Ltd.",
    location: "Singapore",
    period: "Sep 2018 – Jan 2022",
    technologies: ["Swift", "RxSwift", "UIKit", "CoreLocation", "MapKit"],
    projects: [
      {
        name: "GetGo Carsharing",
        description: "The largest carsharing platform in Singapore, enabling users to find and book cars with no deposit or membership fees, available 24/7.",
        simulatorType: "getgo",
        technologies: ["Swift", "RxSwift", "MVVM & Modular", "UIKit", "CoreLocation", "MapKit"],
        link: "https://apps.apple.com/sg/app/getgo-carsharing/id1545316216",
        details: [
          "Managed a team of 2 iOS developers, providing architectural feedback and handling store submission pipelines.",
          "Integrated real-time GPS tracking and interactive maps allowing users to pinpoint available vehicles in parking lots.",
          "Developed Bluetooth-based in-app car unlocking and locking state machines."
        ]
      },
      {
        name: "FWD SG",
        description: "A comprehensive digital insurance solution for FWD Singapore, allowing policy management, claim tracking, and instant quotes.",
        technologies: ["Swift", "RxSwift", "MVVM & Modular", "UIKit"],
        link: "https://apps.apple.com/th/app/fwd-sg/id1538535682",
        details: [
          "Managed a team of 3 iOS developers to deliver polished claims reporting flows.",
          "Secured app credentials and sensitive policy paperwork using local Keychain storage."
        ]
      },
      {
        name: "ComfortDelGro (CDG Zig)",
        description: "A leading one-stop mobility and lifestyle platform in Singapore, supporting taxi bookings, private hires, food delivery, and EV charging points locator.",
        technologies: ["Swift", "RxSwift", "MVVM & Modular", "UIKit"],
        details: [
          "Contributed to the earliest foundation stages of the modernized CDG Zig architecture.",
          "Constructed core networking models and booking response dispatchers."
        ]
      }
    ]
  },
  {
    id: "whitemerak",
    role: "CTO & Co-Founder",
    company: "White Merak Comic Studio Pte., Ltd.",
    location: "Myanmar",
    period: "Mar 2016 – Apr 2018",
    technologies: ["Android", "Java", "PHP", "Laravel", "Photoshop", "After Effects"],
    projects: [
      {
        name: "White Merak Comics",
        description: "Myanmar's first original superhero comic reading application, providing an immersive bilingual (Myanmar & English) panel-by-panel reading experience with subtle ambient animations.",
        simulatorType: "merak",
        technologies: ["Android Studio", "Java", "MVC", "Laravel", "PHP", "After Effects"],
        details: [
          "Solely responsible for the end-to-end frontend/backend development, custom database, and deployment.",
          "Created custom panel transition algorithms using canvas render layers to support parallax comic reading.",
          "Led team to secure pre-seed and seed funding, featuring the app on Tech in Asia."
        ]
      }
    ]
  },
  {
    id: "zentasynq",
    role: "Full Stack Developer",
    company: "ZentaSynQ Solutions",
    location: "Myanmar",
    period: "Mar 2014 – Feb 2016",
    technologies: ["ActionScript 3", "Flash Builder", "PHP", "Laravel", "Photoshop"],
    projects: [
      {
        name: "Fashion Khit",
        description: "A mobile marketplace connecting boutique fashion shops across Yangon, Myanmar, letting shop owners showcase items and customers purchase products.",
        technologies: ["AS3", "Adobe Flash Builder", "Laravel", "PHP", "Photoshop"],
        details: [
          "Solely built the client app using Flash Air and backend endpoints with Laravel.",
          "Implemented photo upload compression and real-time shop owner notifications."
        ]
      },
      {
        name: "SatSatSuSu",
        description: "An educational mobile game designed for children aged 3 to 7, helping them learn colors, alphabets, basic math, and common animals in a friendly visual setting.",
        technologies: ["AS3", "Adobe Flash Builder", "Photoshop", "Illustrator"],
        details: [
          "Sole developer responsible for physics engine, sprite rendering, and game loops.",
          "Engineered lightweight assets to ensure high-performance execution on legacy mobile devices."
        ]
      }
    ]
  },
  {
    id: "chorus",
    role: "Game Developer",
    company: "Chorus Game Pte., Ltd.",
    location: "Singapore",
    period: "Nov 2011 – Jun 2012",
    technologies: ["ActionScript 3", "Adobe Flash Builder", "Game Loops"],
    projects: [
      {
        name: "Biggest Loser Asia",
        description: "An interactive Facebook social web game inspired by the hit reality TV show, featuring fitness training mini-games, meal planning, and global leaderboard rankings.",
        technologies: ["AS3", "Adobe Flash Builder"],
        details: [
          "Programmed the main dashboard interface, virtual training mini-games, and player attribute trackers.",
          "Integrated with Facebook Graph API to sync user scores and invite friends."
        ]
      }
    ]
  }
];

export const personalProject = {
  name: "BomBom Fun",
  description: "An educational mobile application for kids to learn animal names, colors, and alphabets through immersive voice feedback and offline speech recognition.",
  simulatorType: "bombom" as SimulatorType,
  technologies: ["Swift", "SwiftUI", "Combine", "MVVM", "AVFoundation", "Speech Framework"],
  link: "https://apps.apple.com/th/app/bombom-fun/id6744265785",
  details: [
    "Designed and developed the application completely independently, including character illustrations, UI/UX structure, and sound assets.",
    "Integrated iOS Speech recognition and Text-to-Speech synthesis with zero cloud dependencies to protect child privacy.",
    "Engineered kid-proof navigation gestures and responsive animations."
  ]
};

export const skillsData: SkillGroup[] = [
  {
    category: "Languages & Frameworks",
    skills: ["Swift", "Dart", "Flutter", "RxSwift", "SwiftUI", "TypeScript", "React", "Next.js", "React Native", "Objective-C", "ActionScript 3"]
  },
  {
    category: "Architectures & Design Patterns",
    skills: ["MVVM", "Modular Architecture", "Bloc & Cubit (Flutter)", "Combine", "Clean Swift (VIP)", "MVC", "Observer Pattern", "Dependency Injection"]
  },
  {
    category: "Tools & Ecosystems",
    skills: ["Xcode", "Android Studio", "VS Code", "GitLab CI/CD", "GitHub Actions", "Firebase Suite", "App Store Connect", "Google Play Console", "Figma", "Sketch"]
  },
  {
    category: "Other Expertise",
    skills: ["UI/UX Prototyping", "Speech Synthesis", "Video Editing (After Effects)", "Graphic Design (Photoshop/Illustrator)", "Sound Editing (Audacity)"]
  }
];

export const educationData: Education[] = [
  {
    degree: "Degree of Bachelor of Arts with English",
    institution: "East Yangon University, Yangon",
    year: "2016"
  },
  {
    degree: "Certified Game Engineer (Higher National ITE)",
    institution: "Institute of Technical Education, Singapore",
    year: "2012"
  },
  {
    degree: "Certified Electrician (National ITE)",
    institution: "Institute of Technical Education, Singapore",
    year: "2009"
  }
];

export const spokenLanguages = [
  { language: "English", proficiency: "Professional Full Proficiency" },
  { language: "Myanmar (Burmese)", proficiency: "Native" },
  { language: "Mandarin", proficiency: "Basic Communicational" }
];

export const competitions = [
  {
    title: "First Runner Up - Games Against Drug Abuse Competition (2011)",
    details: "A nationwide flash games development competition in Singapore. Organized by the National Council Against Drug Abuse (NCADA) and Central Narcotics Bureau (CNB), in collaboration with MDA and DigiPen Institute of Technology."
  }
];
