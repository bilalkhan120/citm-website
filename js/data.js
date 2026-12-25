const SITE_DATA = {
  brand: {
    name: "Coastal Institute of Technology & Management",
    shortName: "CITM",
    email: "coastalinstitute@gmail.com",
    whatsappNumber: "918105819025",
    tagline: "Practical, hands-on technical and vocational training across coastal Karnataka for over 10 years."
  },
  campuses: [
    {
      id: "mangalore",
      city: "Mangalore",
      address: "3rd Floor, Salyani Arcade, Pumpwell, Mangalore",
      phones: ["+91 81058 19025", "+91 99029 81902"],
      whatsapp: "918105819025"
    },
    {
      id: "moodubidri",
      city: "Moodubidri",
      address: "2nd Floor, Raghavendra Prasad Building, Moodubidri",
      phones: ["+91 88616 88134", "+91 96326 61722"],
      whatsapp: "918861688134"
    },
    {
      id: "udupi",
      city: "Udupi",
      address: "1st Floor, U.H Heights, Santhekatte, Udupi",
      phones: ["+91 91484 08116", "+91 83108 14811"],
      whatsapp: "919148408116"
    }
  ],
  courses: [
    {
      id: 1,
      title: "A/C, Refrigerator, HVAC, Electricals & Electronics",
      category: "Technology",
      summary: "Hands-on training in air conditioning, refrigeration, HVAC systems, electrical installation, and electronics maintenance."
    },
    {
      id: 2,
      title: "Automobile Engineering & Auto Electricals",
      category: "Technology",
      summary: "Vehicle diagnostics, auto electrical systems, engine fundamentals, and modern automotive electronics."
    },
    {
      id: 3,
      title: "Electronics, Computer Hardware, Networking & CCTV",
      category: "Technology",
      summary: "Core electronics servicing, PC hardware assembly, network administration, and CCTV installation."
    },
    {
      id: 4,
      title: "Instrumentation & Industrial Automation (PLC, VFD, HMI, SCADA & DCS)",
      category: "Technology",
      summary: "Industrial control systems, PLC programming, VFD drives, HMI screens, SCADA, and DCS operations."
    },
    {
      id: 5,
      title: "Industrial Instrumentation",
      category: "Technology",
      summary: "Measurement, sensors, calibration, transmitters, and process control instrumentation for industrial plants."
    },
    {
      id: 6,
      title: "Building Management & Automation Systems (BMS)",
      category: "Technology",
      summary: "Access control, fire alarm systems, public addressing, CCTV integration, and HVAC automation."
    },
    {
      id: 7,
      title: "CCTV & Surveillance Systems",
      category: "Technology",
      summary: "Dedicated training in analog/IP cameras, DVR/NVR configuration, cabling, and remote monitoring."
    },
    {
      id: 8,
      title: "Embedded Systems Training",
      category: "Technology",
      summary: "Microcontrollers, interfacing, firmware logic, and practical circuit prototyping."
    },
    {
      id: 9,
      title: "Internet of Things (IoT)",
      category: "Technology",
      summary: "Connected sensors, wireless communication, cloud dashboards, and real-world IoT project builds."
    },
    {
      id: 10,
      title: "Robotics, STEM, IoT & AI Training",
      category: "Technology",
      summary: "Practical robotics kits, STEM concepts, sensor automation, and introductory AI applications."
    },
    {
      id: 11,
      title: "Digital Marketing",
      category: "Technology",
      summary: "SEO, social media marketing, online advertising, content planning, and analytics fundamentals."
    },
    {
      id: 12,
      title: "Basic Tailoring & Fashion Designing",
      category: "Design",
      summary: "Essential tailoring techniques, pattern making, garment construction, and fashion design basics."
    },
    {
      id: 13,
      title: "Diploma in Fashion Designing",
      category: "Design",
      summary: "Professional garment construction, textile studies, fashion illustration, and styling fundamentals."
    },
    {
      id: 14,
      title: "Diploma in Fire & Safety",
      category: "Safety",
      summary: "Industrial safety, construction safety, fire prevention, and health & environment safety (HSE)."
    },
    {
      id: 15,
      title: "Diploma in Montessori / Nursery Teacher's Training (NTT)",
      category: "Education",
      summary: "Child psychology, early childhood care, classroom management, and Montessori teaching methodology."
    },
    {
      id: 16,
      title: "Aviation: Cabin Crew / Air Hostess",
      category: "Aviation",
      summary: "Cabin crew operations, passenger safety protocols, grooming, and in-flight service training."
    },
    {
      id: 17,
      title: "Aviation: Ground Staff & Airport Management",
      category: "Aviation",
      summary: "Airport operations, ground handling, passenger services, and ticketing procedures."
    },
    {
      id: 18,
      title: "Aviation & Hospitality Management",
      category: "Hospitality",
      summary: "Customer service excellence, guest relations, and travel/hospitality operations."
    },
    {
      id: 19,
      title: "Logistics & Supply Chain Management",
      category: "Hospitality",
      summary: "Warehousing, inventory control, transportation, procurement, and global supply chain workflows."
    },
    {
      id: 20,
      title: "B.Voc (Bachelor of Vocation)",
      category: "Degree",
      summary: "Vocational degree pathway combining hands-on skill training with recognized academic progression."
    },
    {
      id: 21,
      title: "Distance Education (BA, B.Com, MA, M.Com, BBA, MBA)",
      category: "Degree",
      summary: "Flexible undergraduate and postgraduate degree support alongside work or technical training."
    },
    {
      id: 22,
      title: "Daily Evening Coaching (Pragathi Educational Academy)",
      category: "Education",
      summary: "1st to 10th Standard (State & CBSE) coaching at Pumpwell, Moodubidri & Santhekatte. Mon–Sat, 4:00 PM – 6:30 PM."
    }
  ],
  placements: [
    { name: "Kool Zone", sector: "HVAC & Refrigeration" },
    { name: "EM Bengaluru", sector: "Engineering & Technical" },
    { name: "Evolv Motors (Toyota)", sector: "Automotive" },
    { name: "Kanchana Automotive", sector: "Automotive" },
    { name: "Advaith Motors (JCB)", sector: "Heavy Machinery & Auto" },
    { name: "Matrix Honda", sector: "Automotive" }
  ],
  testimonials: [
    {
      name: "Shah Rukh",
      role: "IoT Graduate",
      quote: "The IoT course gave a solid mix of theory and hands-on practice. Professor Nicolas made complex concepts easy to understand and support was strong."
    },
    {
      name: "Kamal",
      role: "CITM Student",
      quote: "Great experience learning embedded systems here. Sir has huge practical knowledge and explains everything with real-world examples."
    },
    {
      name: "Dhanush Devadiga",
      role: "CITM Alumni",
      quote: "Nicolas Sir genuinely puts effort into students' futures. Even years later, I am grateful for the teaching level and practical guidance."
    },
    {
      name: "Shrihari K",
      role: "Diploma Student",
      quote: "Coastal Institute of Technology is an amazing place for practical training. The hands-on lab experience directly helps you excel at work."
    }
  ],
  // Add real YouTube Video IDs here (the part after "v=" in a YouTube link)
  videos: [
    {
      id: "vid-1",
      title: "CITM Campus Tour & Practical Labs",
      category: "Campus",
      youtubeId: "", // e.g., "dQw4w9WgXcQ"
      description: "Walk through our Electronics, Automation, and HVAC training spaces."
    },
    {
      id: "vid-2",
      title: "Hands-On PLC & Industrial Automation Workshop",
      category: "Workshops",
      youtubeId: "",
      description: "Students wiring and testing live PLC, VFD, and sensor panels."
    },
    {
      id: "vid-3",
      title: "Student Success Story & Placement Review",
      category: "Student Stories",
      youtubeId: "",
      description: "Hear how practical lab training helped graduates land industry roles."
    }
  ]
};