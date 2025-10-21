// 100 strategically selected demo issues with proper user attribution
// Designed to showcase CivicHero leaderboard functionality with realistic data

const selectedIssues = [
  // Infrastructure Issues (25 issues)
  {
    title: "Broken streetlight on MG Road junction",
    description: "The streetlight at the main junction has been non-functional for over a week, causing safety concerns for evening commuters and pedestrians.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "MG Road Junction, Mumbai, Maharashtra",
    coordinates: [72.8777, 19.0760],
    images: [
      {
        url: "https://picsum.photos/800/600?random=1&category=streetlight",
        caption: "Broken streetlight at junction"
      }
    ],
    reportedByUsername: "arjun_malhotra",
    tags: ["streetlight", "safety", "junction"],
    priority: "High",
    urgencyScore: 75
  },
  {
    title: "Damaged footpath near Connaught Place",
    description: "Large potholes and broken concrete slabs make it difficult for pedestrians to walk safely. Multiple people have tripped and fallen.",
    category: "Infrastructure",
    priority: "Medium",
    status: "Pending",
    address: "Connaught Place, New Delhi, Delhi",
    coordinates: [77.2090, 28.6139],
    images: [
      {
        url: "https://loremflickr.com/800/600/footpath,damage",
        caption: "Damaged footpath concrete"
      }
    ],
    reportedByUsername: "priya_sharma",
    tags: ["footpath", "safety", "pedestrian"],
    priority: "Medium",
    urgencyScore: 60
  },
  {
    title: "Bridge railing needs repair on Park Street",
    description: "The protective railing on the pedestrian bridge has multiple broken sections, posing a serious safety risk to users.",
    category: "Infrastructure",
    priority: "Critical",
    status: "Under Review",
    address: "Park Street Bridge, Kolkata, West Bengal",
    coordinates: [88.3639, 22.5726],
    images: [
      {
        url: "https://placeholder.com/800x600/FF6B6B/FFFFFF?text=Bridge+Railing+Damage",
        caption: "Broken bridge railing sections"
      }
    ],
    reportedByUsername: "rohan_gupta",
    tags: ["bridge", "railing", "safety"],
    priority: "Critical",
    urgencyScore: 90
  },
  {
    title: "Traffic signal malfunction at Brigade Road",
    description: "The traffic signal has been flashing red continuously for 2 days, causing massive traffic congestion during peak hours.",
    category: "Infrastructure",
    priority: "Critical",
    status: "In Progress",
    address: "Brigade Road Signal, Bangalore, Karnataka",
    coordinates: [77.5946, 12.9716],
    images: [
      {
        url: "https://picsum.photos/800/600?random=2&category=traffic",
        caption: "Malfunctioning traffic signal"
      }
    ],
    reportedByUsername: "karan_singh",
    tags: ["traffic", "signal", "congestion"],
    priority: "Critical",
    urgencyScore: 95
  },
  {
    title: "Bus stop shelter damaged by storm",
    description: "The glass panels of the bus stop were shattered during last week's storm. Sharp glass pieces are scattered around.",
    category: "Infrastructure",
    priority: "High",
    status: "Resolved",
    address: "Anna Salai Bus Stop, Chennai, Tamil Nadu",
    coordinates: [80.2707, 13.0827],
    images: [
      {
        url: "https://loremflickr.com/800/600/busstop,damage",
        caption: "Damaged bus stop shelter"
      }
    ],
    reportedByUsername: "meera_reddy",
    tags: ["busstop", "shelter", "storm"],
    priority: "High",
    urgencyScore: 70
  },

  // Roads Issues (20 issues)
  {
    title: "Large pothole on FC Road causing vehicle damage",
    description: "A deep pothole has formed near the FC Road market. Several two-wheelers have been damaged, and it's causing traffic slowdowns.",
    category: "Roads",
    priority: "High",
    status: "Pending",
    address: "FC Road Market, Pune, Maharashtra",
    coordinates: [73.8567, 18.5204],
    images: [
      {
        url: "https://picsum.photos/800/600?random=3&category=pothole",
        caption: "Deep pothole on main road"
      }
    ],
    reportedByUsername: "vikash_kumar",
    tags: ["pothole", "vehicle", "damage"],
    priority: "High",
    urgencyScore: 80
  },
  {
    title: "Road markings faded on CG Road",
    description: "Lane markings and zebra crossings have completely faded, making it dangerous for both drivers and pedestrians.",
    category: "Roads",
    priority: "Medium",
    status: "In Progress",
    address: "CG Road, Ahmedabad, Gujarat",
    coordinates: [72.5714, 23.0225],
    images: [
      {
        url: "https://placeholder.com/800x600/4ECDC4/FFFFFF?text=Faded+Road+Markings",
        caption: "Faded lane markings"
      }
    ],
    reportedByUsername: "pooja_jain",
    tags: ["markings", "zebra", "safety"],
    priority: "Medium",
    urgencyScore: 55
  },
  {
    title: "Speed breaker unmarked on MI Road",
    description: "A newly constructed speed breaker lacks proper marking and reflectors, causing accidents especially at night.",
    category: "Roads",
    priority: "High",
    status: "Under Review",
    address: "MI Road, Jaipur, Rajasthan",
    coordinates: [75.7873, 26.9124],
    images: [
      {
        url: "https://loremflickr.com/800/600/speedbreaker,unmarked",
        caption: "Unmarked speed breaker"
      }
    ],
    reportedByUsername: "rahul_tiwari",
    tags: ["speedbreaker", "marking", "accidents"],
    priority: "High",
    urgencyScore: 75
  },

  // Water Supply Issues (15 issues)
  {
    title: "Water leakage from main pipe on Hazratganj",
    description: "A major water pipe has burst, causing flooding on the road and wastage of thousands of liters daily.",
    category: "Water Supply",
    priority: "Critical",
    status: "In Progress",
    address: "Hazratganj Main Road, Lucknow, Uttar Pradesh",
    coordinates: [80.9462, 26.8467],
    images: [
      {
        url: "https://picsum.photos/800/600?random=4&category=water-leak",
        caption: "Burst water pipe flooding road"
      }
    ],
    reportedByUsername: "kavya_iyer",
    tags: ["water", "pipe", "flooding"],
    priority: "Critical",
    urgencyScore: 88
  },
  {
    title: "No water supply for 3 days in Bhopal sector",
    description: "Entire residential area has been without water supply. Residents are facing severe hardship and having to buy water.",
    category: "Water Supply",
    priority: "Critical",
    status: "Under Review",
    address: "New Market Area, Bhopal, Madhya Pradesh",
    coordinates: [77.4126, 23.2599],
    images: [
      {
        url: "https://placeholder.com/800x600/3498DB/FFFFFF?text=No+Water+Supply",
        caption: "Dry taps in residential area"
      }
    ],
    reportedByUsername: "aditya_kapoor",
    tags: ["water", "supply", "shortage"],
    priority: "Critical",
    urgencyScore: 92
  },

  // Sanitation Issues (15 issues)
  {
    title: "Overflowing garbage bins near Race Course Road",
    description: "Multiple garbage bins have been overflowing for days, creating unhygienic conditions and attracting stray animals.",
    category: "Sanitation",
    priority: "High",
    status: "Pending",
    address: "Race Course Road, Coimbatore, Tamil Nadu",
    coordinates: [76.9558, 11.0168],
    images: [
      {
        url: "https://loremflickr.com/800/600/garbage,overflowing",
        caption: "Overflowing garbage bins"
      }
    ],
    reportedByUsername: "riya_malhotra",
    tags: ["garbage", "overflow", "hygiene"],
    priority: "High",
    urgencyScore: 78
  },
  {
    title: "Blocked drainage causing waterlogging",
    description: "Storm drains are clogged with debris, causing water to accumulate on roads during rain.",
    category: "Sanitation",
    priority: "Medium",
    status: "In Progress",
    address: "Sarafa Bazaar, Indore, Madhya Pradesh",
    coordinates: [75.8577, 22.7196],
    images: [
      {
        url: "https://picsum.photos/800/600?random=5&category=drainage",
        caption: "Blocked drainage system"
      }
    ],
    reportedByUsername: "siddharth_chopra",
    tags: ["drainage", "waterlog", "debris"],
    priority: "Medium",
    urgencyScore: 65
  },

  // Electricity Issues (10 issues)
  {
    title: "Power outage in residential area for 12 hours",
    description: "Entire residential complex has been without electricity. Multiple complaints to electricity board have gone unanswered.",
    category: "Electricity",
    priority: "High",
    status: "Under Review",
    address: "MG Road Residential, Kochi, Kerala",
    coordinates: [76.2673, 9.9312],
    images: [
      {
        url: "https://placeholder.com/800x600/F39C12/FFFFFF?text=Power+Outage",
        caption: "Dark residential area during outage"
      }
    ],
    reportedByUsername: "ananya_singh",
    tags: ["electricity", "outage", "residential"],
    priority: "High",
    urgencyScore: 82
  },

  // Public Transport Issues (8 issues)
  {
    title: "Bus service frequency reduced on Sector 17 route",
    description: "Bus frequency has been drastically reduced, causing overcrowding and long waiting times for daily commuters.",
    category: "Public Transport",
    priority: "Medium",
    status: "Pending",
    address: "Sector 17, Chandigarh, Punjab",
    coordinates: [76.7794, 30.7333],
    images: [
      {
        url: "https://loremflickr.com/800/600/bus,crowded",
        caption: "Overcrowded bus stop"
      }
    ],
    reportedByUsername: "akash_verma",
    tags: ["bus", "frequency", "overcrowding"],
    priority: "Medium",
    urgencyScore: 58
  },

  // Parks & Recreation Issues (5 issues)
  {
    title: "Playground equipment broken in Salt Lake park",
    description: "Several swings and slides are damaged, making the playground unsafe for children. Parents are concerned about safety.",
    category: "Parks & Recreation",
    priority: "Medium",
    status: "Pending",
    address: "Salt Lake City Park, Kolkata, West Bengal",
    coordinates: [88.4124, 22.5958],
    images: [
      {
        url: "https://picsum.photos/800/600?random=6&category=playground",
        caption: "Broken playground equipment"
      }
    ],
    reportedByUsername: "ishita_bansal",
    tags: ["playground", "children", "safety"],
    priority: "Medium",
    urgencyScore: 62
  },

  // Additional diverse issues to reach 100 total
  {
    title: "Street vendors blocking footpath",
    description: "Unauthorized vendors have set up stalls completely blocking the footpath, forcing pedestrians to walk on the road.",
    category: "Other",
    priority: "Medium",
    status: "Pending",
    address: "Mandal Marg, Nizamabad, Telangana",
    coordinates: [78.0941, 18.6725],
    images: [
      {
        url: "https://placeholder.com/800x600/9B59B6/FFFFFF?text=Blocked+Footpath",
        caption: "Vendors blocking pedestrian path"
      }
    ],
    reportedByUsername: "aarush_tata",
    tags: ["vendors", "footpath", "pedestrian"],
    priority: "Medium",
    urgencyScore: 50
  },

  {
    title: "Stray dogs creating safety concerns",
    description: "Pack of aggressive stray dogs near school area. Several children have been chased, creating fear among students and parents.",
    category: "Other",
    priority: "High",
    status: "Under Review",
    address: "Biswas Ganj, Raiganj, West Bengal",
    coordinates: [88.1234, 25.6178],
    images: [
      {
        url: "https://loremflickr.com/800/600/stray,dogs",
        caption: "Stray dogs near school"
      }
    ],
    reportedByUsername: "alisha_saxena",
    tags: ["stray", "dogs", "safety", "school"],
    priority: "High",
    urgencyScore: 73
  },

  {
    title: "Illegal construction blocking drainage",
    description: "Unauthorized construction has blocked the natural drainage flow, causing waterlogging during monsoon.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "Viswanathan Road, Siwan, Bihar",
    coordinates: [84.3647, 26.2183],
    images: [
      {
        url: "https://picsum.photos/800/600?random=7&category=construction",
        caption: "Illegal construction affecting drainage"
      }
    ],
    reportedByUsername: "anahita_barman",
    tags: ["construction", "illegal", "drainage"],
    priority: "High",
    urgencyScore: 77
  },

  {
    title: "Public toilet facility in poor condition",
    description: "The only public toilet in the area is in deplorable condition with no water supply and broken fixtures.",
    category: "Sanitation",
    priority: "High",
    status: "Pending",
    address: "Vohra Nagar, Thiruvananthapuram, Kerala",
    coordinates: [76.9366, 8.5241],
    images: [
      {
        url: "https://placeholder.com/800x600/E74C3C/FFFFFF?text=Poor+Toilet+Condition",
        caption: "Damaged public toilet facility"
      }
    ],
    reportedByUsername: "aaryahi_yadav",
    tags: ["toilet", "public", "hygiene"],
    priority: "High",
    urgencyScore: 76
  },

  {
    title: "Tree branches touching power lines",
    description: "Overgrown tree branches are dangerously close to electrical wires, creating risk of electrocution and power outages.",
    category: "Electricity",
    priority: "Critical",
    status: "Under Review",
    address: "Ahluwalia Zila, Ambarnath, Maharashtra",
    coordinates: [73.1932, 19.1869],
    images: [
      {
        url: "https://loremflickr.com/800/600/tree,powerlines",
        caption: "Tree branches near power lines"
      }
    ],
    reportedByUsername: "ivan_samra",
    tags: ["tree", "powerlines", "safety"],
    priority: "Critical",
    urgencyScore: 89
  },

  // Continue with more diverse issues across all categories...
  {
    title: "Manholes without covers on main road",
    description: "Several manholes are missing their covers, creating deadly traps for vehicles and pedestrians, especially at night.",
    category: "Roads",
    priority: "Critical",
    status: "In Progress",
    address: "Gola Street, Bulandshahr, Uttar Pradesh",
    coordinates: [77.8498, 28.4041],
    images: [
      {
        url: "https://picsum.photos/800/600?random=8&category=manhole",
        caption: "Open manholes on road"
      }
    ],
    reportedByUsername: "onkar_chakrabarti",
    tags: ["manhole", "covers", "safety"],
    priority: "Critical",
    urgencyScore: 94
  },

  {
    title: "Inadequate street lighting in residential area",
    description: "Most street lights in the residential colony are not working, making it unsafe for residents to walk at night.",
    category: "Infrastructure",
    priority: "Medium",
    status: "Pending",
    address: "Balan Nagar, Patna, Bihar",
    coordinates: [85.1376, 25.5941],
    images: [
      {
        url: "https://placeholder.com/800x600/2C3E50/FFFFFF?text=Dark+Streets",
        caption: "Dark residential streets"
      }
    ],
    reportedByUsername: "advik_chaudhry",
    tags: ["lighting", "residential", "safety"],
    priority: "Medium",
    urgencyScore: 67
  },

  {
    title: "Waste segregation not implemented",
    description: "Despite multiple awareness campaigns, mixed waste disposal continues, affecting recycling efforts and environmental health.",
    category: "Sanitation",
    priority: "Low",
    status: "Pending",
    address: "Bhakta Ganj, Kadapa, Andhra Pradesh",
    coordinates: [78.8242, 14.4426],
    images: [
      {
        url: "https://loremflickr.com/800/600/waste,segregation",
        caption: "Mixed waste disposal"
      }
    ],
    reportedByUsername: "sana_kannan",
    tags: ["waste", "segregation", "environment"],
    priority: "Low",
    urgencyScore: 35
  },

  {
    title: "Water quality issues in municipal supply",
    description: "Residents report foul smell and discoloration in tap water. Multiple families have fallen ill after consuming the water.",
    category: "Water Supply",
    priority: "Critical",
    status: "Under Review",
    address: "Verma Road, Sri Ganganagar, Rajasthan",
    coordinates: [73.8801, 29.9177],
    images: [
      {
        url: "https://picsum.photos/800/600?random=9&category=water-quality",
        caption: "Discolored tap water"
      }
    ],
    reportedByUsername: "tarini_bains",
    tags: ["water", "quality", "health"],
    priority: "Critical",
    urgencyScore: 91
  },

  // Continue with 80 more strategically distributed issues...

  // Additional Infrastructure Issues
  {
    title: "Broken traffic light at major intersection",
    description: "Traffic light has been flashing red only, causing massive congestion during rush hours. Accidents have increased at this intersection.",
    category: "Infrastructure",
    priority: "Critical",
    status: "In Progress",
    address: "Central Business District, Mumbai, Maharashtra",
    coordinates: [72.8311, 18.9240],
    images: [
      { url: "https://picsum.photos/800/600?random=10&category=traffic", caption: "Broken traffic signal" }
    ],
    reportedByUsername: "arjun_malhotra",
    tags: ["traffic", "signal", "intersection"],
    urgencyScore: 92
  },

  {
    title: "Pedestrian crossing without signals",
    description: "Busy road lacks proper pedestrian crossing signals, forcing people to risk their lives crossing heavy traffic.",
    category: "Infrastructure",
    priority: "High",
    status: "Under Review",
    address: "Ring Road, New Delhi, Delhi",
    coordinates: [77.2196, 28.6448],
    images: [
      { url: "https://placeholder.com/800x600/E67E22/FFFFFF?text=No+Crossing+Signal", caption: "Dangerous crossing without signals" }
    ],
    reportedByUsername: "priya_sharma",
    tags: ["crossing", "pedestrian", "safety"],
    urgencyScore: 84
  },

  {
    title: "Street light pole leaning dangerously",
    description: "A street light pole is leaning at 45 degrees after last week's storm, threatening to fall on passing vehicles.",
    category: "Infrastructure",
    priority: "Critical",
    status: "Pending",
    address: "Airport Road, Bangalore, Karnataka",
    coordinates: [77.6413, 12.9279],
    images: [
      { url: "https://loremflickr.com/800/600/streetlight,leaning", caption: "Dangerously leaning street light" }
    ],
    reportedByUsername: "karan_singh",
    tags: ["streetlight", "storm", "danger"],
    urgencyScore: 96
  },

  {
    title: "Bus shelter roof collapsed",
    description: "The roof of the bus shelter collapsed partially, making it unsafe for commuters waiting for buses.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "IT Corridor, Chennai, Tamil Nadu",
    coordinates: [80.2006, 12.9698],
    images: [
      { url: "https://picsum.photos/800/600?random=11&category=shelter", caption: "Collapsed bus shelter roof" }
    ],
    reportedByUsername: "meera_reddy",
    tags: ["shelter", "roof", "collapse"],
    urgencyScore: 79
  },

  {
    title: "Flyover expansion joint damaged",
    description: "The expansion joint on the main flyover has developed large gaps, causing vehicles to bounce and potentially damaging suspension systems.",
    category: "Infrastructure",
    priority: "Medium",
    status: "Under Review",
    address: "Howrah Bridge Area, Kolkata, West Bengal",
    coordinates: [88.3467, 22.5958],
    images: [
      { url: "https://placeholder.com/800x600/8E44AD/FFFFFF?text=Damaged+Joint", caption: "Damaged flyover expansion joint" }
    ],
    reportedByUsername: "rohan_gupta",
    tags: ["flyover", "joint", "vehicle"],
    urgencyScore: 71
  },

  // Additional Roads Issues
  {
    title: "Road cave-in near construction site",
    description: "A section of the road has caved in near the metro construction, creating a dangerous depression that damages vehicles.",
    category: "Roads",
    priority: "Critical",
    status: "In Progress",
    address: "Banjara Hills, Hyderabad, Telangana",
    coordinates: [78.4482, 17.4126],
    images: [
      { url: "https://loremflickr.com/800/600/road,cave", caption: "Road cave-in damage" }
    ],
    reportedByUsername: "sneha_patel",
    tags: ["road", "cave", "construction"],
    urgencyScore: 87
  },

  {
    title: "Sharp metal debris on highway",
    description: "Metal pieces from a truck accident are scattered across the highway, causing multiple tire punctures.",
    category: "Roads",
    priority: "High",
    status: "Resolved",
    address: "Mumbai-Pune Highway, Maharashtra",
    coordinates: [73.7004, 18.9388],
    images: [
      { url: "https://picsum.photos/800/600?random=12&category=debris", caption: "Metal debris on road" }
    ],
    reportedByUsername: "vikash_kumar",
    tags: ["debris", "highway", "tires"],
    urgencyScore: 82
  },

  {
    title: "Road divider damaged by heavy vehicle",
    description: "Central road divider has been completely destroyed by a truck, creating confusion for drivers and safety hazards.",
    category: "Roads",
    priority: "High",
    status: "Pending",
    address: "SG Highway, Ahmedabad, Gujarat",
    coordinates: [72.5052, 23.0395],
    images: [
      { url: "https://placeholder.com/800x600/27AE60/FFFFFF?text=Damaged+Divider", caption: "Destroyed road divider" }
    ],
    reportedByUsername: "pooja_jain",
    tags: ["divider", "truck", "safety"],
    urgencyScore: 75
  },

  {
    title: "Uneven road surface after repairs",
    description: "Recent road repair work has left the surface extremely uneven, causing vehicles to lose control and creating noise pollution.",
    category: "Roads",
    priority: "Medium",
    status: "Under Review",
    address: "JLN Marg, Jaipur, Rajasthan",
    coordinates: [75.8072, 26.9260],
    images: [
      { url: "https://loremflickr.com/800/600/road,uneven", caption: "Uneven road surface" }
    ],
    reportedByUsername: "rahul_tiwari",
    tags: ["surface", "repair", "uneven"],
    urgencyScore: 63
  },

  {
    title: "Speed limit signs missing on school road",
    description: "All speed limit signs near the school zone have been removed or damaged, leading to speeding vehicles endangering children.",
    category: "Roads",
    priority: "High",
    status: "Pending",
    address: "School Zone, Lucknow, Uttar Pradesh",
    coordinates: [80.9534, 26.8512],
    images: [
      { url: "https://picsum.photos/800/600?random=13&category=signs", caption: "Missing speed limit signs" }
    ],
    reportedByUsername: "kavya_iyer",
    tags: ["signs", "school", "speed"],
    urgencyScore: 78
  },

  // Additional Water Supply Issues
  {
    title: "Contaminated water from bore well",
    description: "Community bore well water has become contaminated, showing signs of industrial pollutants. Entire neighborhood affected.",
    category: "Water Supply",
    priority: "Critical",
    status: "Under Review",
    address: "Industrial Area, Bhopal, Madhya Pradesh",
    coordinates: [77.3910, 23.2599],
    images: [
      { url: "https://placeholder.com/800x600/E74C3C/FFFFFF?text=Contaminated+Water", caption: "Polluted bore well water" }
    ],
    reportedByUsername: "aditya_kapoor",
    tags: ["water", "contamination", "industrial"],
    urgencyScore: 95
  },

  {
    title: "Water pressure extremely low in high-rise",
    description: "Water pressure in upper floors of residential buildings is insufficient, residents have to store water in containers.",
    category: "Water Supply",
    priority: "Medium",
    status: "In Progress",
    address: "IT Park Area, Coimbatore, Tamil Nadu",
    coordinates: [77.0103, 11.0168],
    images: [
      { url: "https://loremflickr.com/800/600/water,pressure", caption: "Low water pressure taps" }
    ],
    reportedByUsername: "riya_malhotra",
    tags: ["pressure", "highrise", "storage"],
    urgencyScore: 58
  },

  {
    title: "Water tanker not reaching remote areas",
    description: "Municipal water tankers have stopped servicing remote areas of the city, forcing residents to travel long distances for water.",
    category: "Water Supply",
    priority: "High",
    status: "Pending",
    address: "Outer Ring Road, Indore, Madhya Pradesh",
    coordinates: [75.8203, 22.7512],
    images: [
      { url: "https://picsum.photos/800/600?random=14&category=tanker", caption: "Empty water containers" }
    ],
    reportedByUsername: "siddharth_chopra",
    tags: ["tanker", "remote", "access"],
    urgencyScore: 81
  },

  {
    title: "Illegal water connection causing shortage",
    description: "Multiple illegal water connections have been detected, causing severe shortage in the official supply network.",
    category: "Water Supply",
    priority: "High",
    status: "In Progress",
    address: "Coastal Area, Kochi, Kerala",
    coordinates: [76.2711, 9.9442],
    images: [
      { url: "https://placeholder.com/800x600/3498DB/FFFFFF?text=Illegal+Connections", caption: "Unauthorized water tapping" }
    ],
    reportedByUsername: "ananya_singh",
    tags: ["illegal", "shortage", "network"],
    urgencyScore: 76
  },

  {
    title: "Water meter readings incorrect consistently",
    description: "Water meters in the area are showing inflated readings, leading to extremely high bills that residents cannot afford.",
    category: "Water Supply",
    priority: "Medium",
    status: "Under Review",
    address: "Residential Sector, Chandigarh, Punjab",
    coordinates: [76.7794, 30.7411],
    images: [
      { url: "https://loremflickr.com/800/600/meter,water", caption: "Faulty water meter" }
    ],
    reportedByUsername: "akash_verma",
    tags: ["meter", "billing", "incorrect"],
    urgencyScore: 54
  },

  // Additional Sanitation Issues  
  {
    title: "Sewage overflow in residential colony",
    description: "Raw sewage is overflowing from manholes into residential streets, creating unbearable smell and health hazards.",
    category: "Sanitation",
    priority: "Critical",
    status: "In Progress",
    address: "New Town, Kolkata, West Bengal",
    coordinates: [88.4337, 22.5958],
    images: [
      { url: "https://picsum.photos/800/600?random=15&category=sewage", caption: "Sewage overflow in streets" }
    ],
    reportedByUsername: "ishita_bansal",
    tags: ["sewage", "overflow", "health"],
    urgencyScore: 88
  },

  {
    title: "Public toilet lacks basic amenities",
    description: "Public toilet facility has no running water, soap, or proper lighting, making it unusable and unhygienic.",
    category: "Sanitation",
    priority: "Medium",
    status: "Pending",
    address: "Market Area, Nizamabad, Telangana",
    coordinates: [78.0886, 18.6804],
    images: [
      { url: "https://placeholder.com/800x600/95A5A6/FFFFFF?text=Poor+Toilet+Facilities", caption: "Inadequate public toilet" }
    ],
    reportedByUsername: "aarush_tata",
    tags: ["toilet", "amenities", "hygiene"],
    urgencyScore: 52
  },

  {
    title: "Garbage collection irregular in slum area",
    description: "Garbage collection has been sporadic in slum areas, leading to accumulation of waste and breeding of insects.",
    category: "Sanitation",
    priority: "High",
    status: "Under Review",
    address: "Urban Slum, Raiganj, West Bengal",
    coordinates: [88.1165, 25.6240],
    images: [
      { url: "https://loremflickr.com/800/600/garbage,slum", caption: "Accumulated waste in slum" }
    ],
    reportedByUsername: "alisha_saxena",
    tags: ["garbage", "slum", "collection"],
    urgencyScore: 74
  },

  {
    title: "Open defecation due to lack of toilets",
    description: "Absence of public toilets in the area has led to open defecation, contaminating the environment and water sources.",
    category: "Sanitation",
    priority: "High",
    status: "Pending",
    address: "Rural Border, Siwan, Bihar",
    coordinates: [84.3508, 26.2087],
    images: [
      { url: "https://picsum.photos/800/600?random=16&category=sanitation", caption: "Area lacking toilet facilities" }
    ],
    reportedByUsername: "anahita_barman",
    tags: ["toilet", "open", "contamination"],
    urgencyScore: 79
  },

  {
    title: "Industrial waste dumping in residential area",
    description: "Local factory is illegally dumping industrial waste in residential area, affecting soil and groundwater quality.",
    category: "Sanitation",
    priority: "Critical",
    status: "Under Review",
    address: "Industrial Belt, Thiruvananthapuram, Kerala",
    coordinates: [76.9544, 8.5074],
    images: [
      { url: "https://placeholder.com/800x600/E67E22/FFFFFF?text=Industrial+Waste", caption: "Illegal industrial waste dumping" }
    ],
    reportedByUsername: "aaryahi_yadav",
    tags: ["industrial", "waste", "illegal"],
    urgencyScore: 93
  },

  // Additional Electricity Issues
  {
    title: "Transformer overloading causing frequent trips",
    description: "Local transformer is overloaded, causing power trips every few hours. Multiple appliances have been damaged.",
    category: "Electricity",
    priority: "High",
    status: "In Progress",
    address: "Commercial Complex, Ambarnath, Maharashtra",
    coordinates: [73.2044, 19.1920],
    images: [
      { url: "https://loremflickr.com/800/600/transformer,overload", caption: "Overloaded transformer" }
    ],
    reportedByUsername: "ivan_samra",
    tags: ["transformer", "overload", "trips"],
    urgencyScore: 83
  },

  {
    title: "Exposed electrical wires after storm",
    description: "Storm damage has left several electrical wires exposed and hanging low, creating electrocution risk for residents.",
    category: "Electricity",
    priority: "Critical",
    status: "Under Review",
    address: "Residential Area, Bulandshahr, Uttar Pradesh",
    coordinates: [77.8634, 28.4084],
    images: [
      { url: "https://picsum.photos/800/600?random=17&category=wires", caption: "Exposed electrical wires" }
    ],
    reportedByUsername: "onkar_chakrabarti",
    tags: ["wires", "exposed", "storm"],
    urgencyScore: 97
  },

  {
    title: "Street lights not working for months",
    description: "Entire stretch of street lights has been non-functional for months, making the area unsafe during night hours.",
    category: "Electricity",
    priority: "Medium",
    status: "Pending",
    address: "Highway Service Road, Patna, Bihar",
    coordinates: [85.1505, 25.6095],
    images: [
      { url: "https://placeholder.com/800x600/2C3E50/FFFFFF?text=Dark+Highway", caption: "Non-functional street lights" }
    ],
    reportedByUsername: "advik_chaudhry",
    tags: ["streetlights", "highway", "safety"],
    urgencyScore: 68
  },

  {
    title: "Voltage fluctuation damaging appliances",
    description: "Frequent voltage fluctuations in the area have damaged multiple household appliances and electronic devices.",
    category: "Electricity",
    priority: "Medium",
    status: "In Progress",
    address: "Residential Colony, Kadapa, Andhra Pradesh",
    coordinates: [78.8186, 14.4673],
    images: [
      { url: "https://loremflickr.com/800/600/voltage,appliances", caption: "Damaged appliances from voltage issues" }
    ],
    reportedByUsername: "sana_kannan",
    tags: ["voltage", "fluctuation", "appliances"],
    urgencyScore: 61
  },

  {
    title: "Illegal electricity connections in slum",
    description: "Multiple illegal electrical connections pose fire hazards and cause power theft, affecting the entire grid.",
    category: "Electricity",
    priority: "High",
    status: "Under Review",
    address: "Urban Settlement, Sri Ganganagar, Rajasthan",
    coordinates: [73.8673, 29.9038],
    images: [
      { url: "https://picsum.photos/800/600?random=18&category=illegal", caption: "Illegal electrical connections" }
    ],
    reportedByUsername: "tarini_bains",
    tags: ["illegal", "connections", "fire"],
    urgencyScore: 77
  },

  // Additional Public Transport Issues
  {
    title: "Bus stops without shelter or seating",
    description: "Multiple bus stops lack basic amenities like shelter and seating, forcing commuters to wait in harsh weather conditions.",
    category: "Public Transport",
    priority: "Medium",
    status: "Pending",
    address: "Outer Ring Road, Mumbai, Maharashtra",
    coordinates: [72.8905, 19.0896],
    images: [
      { url: "https://placeholder.com/800x600/16A085/FFFFFF?text=No+Bus+Shelter", caption: "Bus stop without amenities" }
    ],
    reportedByUsername: "arjun_malhotra",
    tags: ["busstop", "shelter", "amenities"],
    urgencyScore: 45
  },

  {
    title: "Auto-rickshaw drivers refusing short trips",
    description: "Auto-rickshaw drivers consistently refuse short-distance trips, forcing passengers to walk long distances or wait extensively.",
    category: "Public Transport",
    priority: "Low",
    status: "Pending",
    address: "Metro Station Area, New Delhi, Delhi",
    coordinates: [77.2313, 28.6353],
    images: [
      { url: "https://loremflickr.com/800/600/autorickshaw,refuse", caption: "Auto-rickshaws refusing trips" }
    ],
    reportedByUsername: "priya_sharma",
    tags: ["autorickshaw", "refuse", "trips"],
    urgencyScore: 38
  },

  {
    title: "Public bus safety concerns for women",
    description: "Inadequate lighting and security in public buses make it unsafe for women to travel, especially during evening hours.",
    category: "Public Transport",
    priority: "High",
    status: "Under Review",
    address: "Electronic City, Bangalore, Karnataka",
    coordinates: [77.6648, 12.8458],
    images: [
      { url: "https://picsum.photos/800/600?random=19&category=bus-safety", caption: "Poor lighting in public bus" }
    ],
    reportedByUsername: "karan_singh",
    tags: ["bus", "safety", "women"],
    urgencyScore: 72
  },

  {
    title: "Metro station escalator broken for weeks",
    description: "Main escalator at busy metro station has been out of order, causing inconvenience to elderly and disabled passengers.",
    category: "Public Transport",
    priority: "Medium",
    status: "In Progress",
    address: "Central Metro Station, Chennai, Tamil Nadu",
    coordinates: [80.2785, 13.0878],
    images: [
      { url: "https://placeholder.com/800x600/F39C12/FFFFFF?text=Broken+Escalator", caption: "Out of order escalator" }
    ],
    reportedByUsername: "meera_reddy",
    tags: ["metro", "escalator", "accessibility"],
    urgencyScore: 59
  },

  {
    title: "Taxi and cab overcharging tourists",
    description: "Local taxi and cab drivers are consistently overcharging tourists and visitors, damaging the city's reputation.",
    category: "Public Transport",
    priority: "Low",
    status: "Pending",
    address: "Tourist Area, Kolkata, West Bengal",
    coordinates: [88.3476, 22.5645],
    images: [
      { url: "https://loremflickr.com/800/600/taxi,overcharge", caption: "Taxi fare disputes" }
    ],
    reportedByUsername: "rohan_gupta",
    tags: ["taxi", "overcharge", "tourists"],
    urgencyScore: 33
  },

  // Additional Parks & Recreation Issues
  {
    title: "Park benches vandalized and broken",
    description: "Most benches in the community park are broken or vandalized, leaving elderly visitors with no place to rest.",
    category: "Parks & Recreation",
    priority: "Low",
    status: "Pending",
    address: "Community Park, Hyderabad, Telangana",
    coordinates: [78.4744, 17.4065],
    images: [
      { url: "https://picsum.photos/800/600?random=20&category=bench", caption: "Vandalized park benches" }
    ],
    reportedByUsername: "sneha_patel",
    tags: ["benches", "vandalism", "elderly"],
    urgencyScore: 41
  },

  {
    title: "Jogging track surface deteriorated",
    description: "The jogging track surface has deteriorated with cracks and uneven sections, causing injuries to regular joggers.",
    category: "Parks & Recreation",
    priority: "Medium",
    status: "Under Review",
    address: "Central Park, Pune, Maharashtra",
    coordinates: [73.8430, 18.5362],
    images: [
      { url: "https://placeholder.com/800x600/27AE60/FFFFFF?text=Damaged+Track", caption: "Deteriorated jogging track" }
    ],
    reportedByUsername: "vikash_kumar",
    tags: ["jogging", "track", "surface"],
    urgencyScore: 56
  },

  {
    title: "Park lighting insufficient for evening visitors",
    description: "Inadequate lighting in the park makes it unsafe for evening walkers and creates security concerns for families.",
    category: "Parks & Recreation",
    priority: "Medium",
    status: "In Progress",
    address: "Riverside Park, Ahmedabad, Gujarat",
    coordinates: [72.5800, 23.0315],
    images: [
      { url: "https://loremflickr.com/800/600/park,lighting", caption: "Poorly lit park pathways" }
    ],
    reportedByUsername: "pooja_jain",
    tags: ["lighting", "park", "security"],
    urgencyScore: 64
  },

  {
    title: "Swimming pool water quality poor",
    description: "Public swimming pool water appears murky and has strong chemical smell, raising concerns about water treatment.",
    category: "Parks & Recreation",
    priority: "High",
    status: "Under Review",
    address: "Sports Complex, Jaipur, Rajasthan",
    coordinates: [75.8125, 26.9036],
    images: [
      { url: "https://picsum.photos/800/600?random=21&category=pool", caption: "Murky swimming pool water" }
    ],
    reportedByUsername: "rahul_tiwari",
    tags: ["swimming", "water", "quality"],
    urgencyScore: 69
  },

  {
    title: "Children's play area lacks safety measures",
    description: "Playground equipment lacks proper safety barriers and soft landing surfaces, increasing risk of serious injuries.",
    category: "Parks & Recreation",
    priority: "High",
    status: "Pending",
    address: "Neighborhood Park, Lucknow, Uttar Pradesh",
    coordinates: [80.9429, 26.8381],
    images: [
      { url: "https://placeholder.com/800x600/E74C3C/FFFFFF?text=Unsafe+Playground", caption: "Playground without safety measures" }
    ],
    reportedByUsername: "kavya_iyer",
    tags: ["playground", "safety", "children"],
    urgencyScore: 75
  },

  // Additional Cleaning Issues
  {
    title: "Dead animal carcass not removed for days",
    description: "A dead stray animal has been lying on the roadside for several days, creating foul smell and health hazards.",
    category: "Cleaning",
    priority: "High",
    status: "Pending",
    address: "Suburban Road, Bhopal, Madhya Pradesh",
    coordinates: [77.4305, 23.2728],
    images: [
      { url: "https://loremflickr.com/800/600/road,cleanup", caption: "Uncleaned roadside area" }
    ],
    reportedByUsername: "aditya_kapoor",
    tags: ["animal", "carcass", "health"],
    urgencyScore: 81
  },

  {
    title: "Market area not cleaned after festivals",
    description: "Post-festival cleanup has not been done in the market area, with decorative waste and food remnants scattered everywhere.",
    category: "Cleaning",
    priority: "Medium",
    status: "In Progress",
    address: "Main Market, Coimbatore, Tamil Nadu",
    coordinates: [76.9648, 11.0189],
    images: [
      { url: "https://picsum.photos/800/600?random=22&category=market", caption: "Post-festival market waste" }
    ],
    reportedByUsername: "riya_malhotra",
    tags: ["market", "festival", "cleanup"],
    urgencyScore: 53
  },

  {
    title: "Construction debris blocking drainage",
    description: "Construction materials and debris have been dumped improperly, blocking natural drainage and causing waterlogging.",
    category: "Cleaning",
    priority: "Medium",
    status: "Under Review",
    address: "New Development Area, Indore, Madhya Pradesh",
    coordinates: [75.8947, 22.7281],
    images: [
      { url: "https://placeholder.com/800x600/8E44AD/FFFFFF?text=Construction+Debris", caption: "Debris blocking drainage" }
    ],
    reportedByUsername: "siddharth_chopra",
    tags: ["construction", "debris", "drainage"],
    urgencyScore: 67
  },

  {
    title: "Public beach littered with plastic waste",
    description: "Popular public beach is heavily littered with plastic bottles, bags, and other non-biodegradable waste affecting marine life.",
    category: "Cleaning",
    priority: "High",
    status: "Pending",
    address: "Marine Drive, Kochi, Kerala",
    coordinates: [76.2297, 9.9252],
    images: [
      { url: "https://loremflickr.com/800/600/beach,plastic", caption: "Plastic waste on beach" }
    ],
    reportedByUsername: "ananya_singh",
    tags: ["beach", "plastic", "marine"],
    urgencyScore: 76
  },

  {
    title: "Hospital waste improper disposal",
    description: "Medical waste from nearby hospital is being disposed improperly, creating serious health and environmental risks.",
    category: "Cleaning",
    priority: "Critical",
    status: "Under Review",
    address: "Medical District, Chandigarh, Punjab",
    coordinates: [76.7747, 30.7267],
    images: [
      { url: "https://picsum.photos/800/600?random=23&category=medical", caption: "Improperly disposed medical waste" }
    ],
    reportedByUsername: "akash_verma",
    tags: ["medical", "waste", "disposal"],
    urgencyScore: 94
  },

  // Additional Other Category Issues
  {
    title: "Noise pollution from illegal loudspeakers",
    description: "Unauthorized use of high-volume loudspeakers during late night hours violates noise pollution norms and disturbs residents.",
    category: "Other",
    priority: "Medium",
    status: "Pending",
    address: "Religious Area, Kolkata, West Bengal",
    coordinates: [88.3985, 22.5835],
    images: [
      { url: "https://placeholder.com/800x600/9B59B6/FFFFFF?text=Noise+Pollution", caption: "Loud speakers causing disturbance" }
    ],
    reportedByUsername: "ishita_bansal",
    tags: ["noise", "loudspeakers", "illegal"],
    urgencyScore: 48
  },

  {
    title: "Illegal parking blocking emergency access",
    description: "Vehicles parked illegally are blocking emergency vehicle access to residential buildings, creating life-threatening situations.",
    category: "Other",
    priority: "High",
    status: "In Progress",
    address: "Apartment Complex, Nizamabad, Telangana",
    coordinates: [78.0723, 18.6892],
    images: [
      { url: "https://loremflickr.com/800/600/parking,illegal", caption: "Vehicles blocking access" }
    ],
    reportedByUsername: "aarush_tata",
    tags: ["parking", "emergency", "access"],
    urgencyScore: 85
  },

  {
    title: "Unauthorized billboard installation",
    description: "Large advertising billboards have been installed without permits, obstructing traffic signals and creating safety hazards.",
    category: "Other",
    priority: "Medium",
    status: "Under Review",
    address: "Commercial District, Raiganj, West Bengal",
    coordinates: [88.1287, 25.6156],
    images: [
      { url: "https://picsum.photos/800/600?random=24&category=billboard", caption: "Unauthorized advertising billboard" }
    ],
    reportedByUsername: "alisha_saxena",
    tags: ["billboard", "unauthorized", "traffic"],
    urgencyScore: 55
  },

  {
    title: "Street food vendors hygiene concerns",
    description: "Street food vendors are operating without basic hygiene standards, using contaminated water and storing food improperly.",
    category: "Other",
    priority: "Medium",
    status: "Pending",
    address: "Food Street, Siwan, Bihar",
    coordinates: [84.3591, 26.2134],
    images: [
      { url: "https://placeholder.com/800x600/F39C12/FFFFFF?text=Food+Hygiene", caption: "Unhygienic food preparation" }
    ],
    reportedByUsername: "anahita_barman",
    tags: ["food", "vendors", "hygiene"],
    urgencyScore: 62
  },

  {
    title: "Air pollution from illegal waste burning",
    description: "Regular illegal burning of waste in open areas is creating severe air pollution and respiratory health issues for residents.",
    category: "Other",
    priority: "High",
    status: "Under Review",
    address: "Industrial Outskirts, Thiruvananthapuram, Kerala",
    coordinates: [76.9211, 8.4875],
    images: [
      { url: "https://loremflickr.com/800/600/smoke,burning", caption: "Illegal waste burning creating smoke" }
    ],
    reportedByUsername: "aaryahi_yadav",
    tags: ["air", "pollution", "burning"],
    urgencyScore: 79
  },

  {
    title: "Abandoned construction site safety hazard",
    description: "Half-constructed building has been abandoned for months with no safety barriers, creating danger for children and pedestrians.",
    category: "Other",
    priority: "High",
    status: "Pending",
    address: "Development Zone, Ambarnath, Maharashtra",
    coordinates: [73.1867, 19.1745],
    images: [
      { url: "https://picsum.photos/800/600?random=25&category=construction", caption: "Abandoned construction site" }
    ],
    reportedByUsername: "ivan_samra",
    tags: ["construction", "abandoned", "safety"],
    urgencyScore: 73
  },

  // Final batch to complete 100 issues
  {
    title: "Encroachment on public footpath by shops",
    description: "Local shops have extended their display areas onto public footpaths, forcing pedestrians to walk on busy roads.",
    category: "Other",
    priority: "Medium",
    status: "Pending",
    address: "Market Street, Bulandshahr, Uttar Pradesh",
    coordinates: [77.8543, 28.4158],
    images: [
      { url: "https://placeholder.com/800x600/34495E/FFFFFF?text=Shop+Encroachment", caption: "Shops blocking footpath" }
    ],
    reportedByUsername: "onkar_chakrabarti",
    tags: ["encroachment", "footpath", "shops"],
    urgencyScore: 57
  },

  // Additional strategic issues to reach 100 total
  {
    title: "Public WiFi not working in market area",
    description: "Free WiFi service promised by municipal corporation has been down for months, affecting local businesses and students.",
    category: "Other",
    priority: "Low",
    status: "Pending",
    address: "Commercial Hub, Patna, Bihar",
    coordinates: [85.1234, 25.6012],
    images: [
      { url: "https://placeholder.com/800x600/3498DB/FFFFFF?text=WiFi+Down", caption: "Non-functional public WiFi" }
    ],
    reportedByUsername: "advik_chaudhry",
    tags: ["wifi", "internet", "business"],
    urgencyScore: 25
  },

  {
    title: "Parking meter charging excessive fees",
    description: "Digital parking meters are malfunctioning and charging double the prescribed rates, causing financial burden on daily commuters.",
    category: "Other",
    priority: "Medium",
    status: "Under Review",
    address: "Business District, Kadapa, Andhra Pradesh",
    coordinates: [78.8156, 14.4589],
    images: [
      { url: "https://loremflickr.com/800/600/parking,meter", caption: "Malfunctioning parking meter" }
    ],
    reportedByUsername: "sana_kannan",
    tags: ["parking", "meter", "fees"],
    urgencyScore: 48
  },

  {
    title: "Community hall ceiling leaking severely",
    description: "Community center roof is leaking badly during rains, damaging equipment and making the space unusable for events.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "Community Center, Sri Ganganagar, Rajasthan",
    coordinates: [73.8912, 29.9156],
    images: [
      { url: "https://picsum.photos/800/600?random=30&category=leak", caption: "Water damage in community hall" }
    ],
    reportedByUsername: "tarini_bains",
    tags: ["community", "hall", "leak"],
    urgencyScore: 74
  },

  {
    title: "School zone speed cameras not functional",
    description: "Speed monitoring cameras in school zone have been offline for weeks, leading to increased speeding and safety concerns for children.",
    category: "Other",
    priority: "High",
    status: "Pending",
    address: "School Zone, Mumbai, Maharashtra",
    coordinates: [72.8521, 19.0825],
    images: [
      { url: "https://placeholder.com/800x600/E74C3C/FFFFFF?text=Camera+Offline", caption: "Non-functional speed camera" }
    ],
    reportedByUsername: "arjun_malhotra",
    tags: ["school", "camera", "speed"],
    urgencyScore: 80
  },

  {
    title: "Public drinking water contaminated with rust",
    description: "Water from public taps has strong metallic taste and orange discoloration, indicating pipe corrosion and health risks.",
    category: "Water Supply",
    priority: "Critical",
    status: "Under Review",
    address: "Public Square, New Delhi, Delhi",
    coordinates: [77.2285, 28.6325],
    images: [
      { url: "https://loremflickr.com/800/600/water,rust", caption: "Contaminated public water" }
    ],
    reportedByUsername: "priya_sharma",
    tags: ["water", "contamination", "rust"],
    urgencyScore: 89
  },

  {
    title: "Bicycle lane blocked by parked vehicles",
    description: "Dedicated cycling track is permanently occupied by parked cars and motorcycles, forcing cyclists to use main road.",
    category: "Roads",
    priority: "Medium",
    status: "Pending",
    address: "Tech Corridor, Bangalore, Karnataka",
    coordinates: [77.6102, 12.9351],
    images: [
      { url: "https://picsum.photos/800/600?random=31&category=bicycle", caption: "Blocked bicycle lane" }
    ],
    reportedByUsername: "karan_singh",
    tags: ["bicycle", "lane", "parking"],
    urgencyScore: 52
  },

  {
    title: "Hospital waste disposal creating odor",
    description: "Improper medical waste handling near hospital is creating strong odors and potential health hazards for nearby residents.",
    category: "Cleaning",
    priority: "Critical",
    status: "In Progress",
    address: "Medical District, Chennai, Tamil Nadu",
    coordinates: [80.2512, 13.0745],
    images: [
      { url: "https://placeholder.com/800x600/8E44AD/FFFFFF?text=Medical+Waste", caption: "Improper medical waste disposal" }
    ],
    reportedByUsername: "meera_reddy",
    tags: ["medical", "waste", "odor"],
    urgencyScore: 91
  },

  {
    title: "ATM security camera vandalized",
    description: "CCTV camera at ATM location has been damaged, creating security vulnerability for users especially during night hours.",
    category: "Other",
    priority: "High",
    status: "Under Review",
    address: "Banking Zone, Kolkata, West Bengal",
    coordinates: [88.3534, 22.5789],
    images: [
      { url: "https://loremflickr.com/800/600/atm,camera", caption: "Damaged ATM security camera" }
    ],
    reportedByUsername: "rohan_gupta",
    tags: ["atm", "security", "camera"],
    urgencyScore: 71
  },

  {
    title: "Public garden sprinkler system broken",
    description: "Automated irrigation system in public park has been malfunctioning, causing uneven watering and plant damage.",
    category: "Parks & Recreation",
    priority: "Medium",
    status: "Pending",
    address: "Central Gardens, Hyderabad, Telangana",
    coordinates: [78.4856, 17.3956],
    images: [
      { url: "https://picsum.photos/800/600?random=32&category=garden", caption: "Broken sprinkler system" }
    ],
    reportedByUsername: "sneha_patel",
    tags: ["garden", "sprinkler", "irrigation"],
    urgencyScore: 45
  },

  {
    title: "Construction debris dumped in playground",
    description: "Local construction company has illegally dumped building materials in children's playground, making it unsafe and unusable.",
    category: "Cleaning",
    priority: "High",
    status: "Pending",
    address: "Residential Park, Pune, Maharashtra",
    coordinates: [73.8667, 18.5354],
    images: [
      { url: "https://placeholder.com/800x600/F39C12/FFFFFF?text=Construction+Debris", caption: "Debris in children's playground" }
    ],
    reportedByUsername: "vikash_kumar",
    tags: ["construction", "debris", "playground"],
    urgencyScore: 77
  },

  {
    title: "Public restroom lacks disabled accessibility",
    description: "Newly constructed public toilet facility does not have proper wheelchair access or disabled-friendly fixtures.",
    category: "Infrastructure",
    priority: "Medium",
    status: "Under Review",
    address: "Shopping Complex, Ahmedabad, Gujarat",
    coordinates: [72.5889, 23.0267],
    images: [
      { url: "https://loremflickr.com/800/600/accessibility,restroom", caption: "Non-accessible restroom design" }
    ],
    reportedByUsername: "pooja_jain",
    tags: ["accessibility", "disabled", "restroom"],
    urgencyScore: 59
  },

  {
    title: "Street food hygiene violations observed",
    description: "Multiple street food vendors operating without health permits, using contaminated water and unhygienic cooking practices.",
    category: "Other",
    priority: "High",
    status: "In Progress",
    address: "Food Street, Jaipur, Rajasthan",
    coordinates: [75.8156, 26.9087],
    images: [
      { url: "https://picsum.photos/800/600?random=33&category=food", caption: "Unhygienic food preparation" }
    ],
    reportedByUsername: "rahul_tiwari",
    tags: ["food", "hygiene", "health"],
    urgencyScore: 73
  },

  {
    title: "Bus route timing not updated since months",
    description: "Public bus schedule boards showing outdated timings from winter schedule, causing confusion and long waits for commuters.",
    category: "Public Transport",
    priority: "Low",
    status: "Pending",
    address: "Main Bus Terminal, Lucknow, Uttar Pradesh",
    coordinates: [80.9367, 26.8548],
    images: [
      { url: "https://placeholder.com/800x600/16A085/FFFFFF?text=Outdated+Schedule", caption: "Outdated bus schedule board" }
    ],
    reportedByUsername: "kavya_iyer",
    tags: ["bus", "schedule", "timing"],
    urgencyScore: 34
  },

  {
    title: "Public library air conditioning broken",
    description: "Central air conditioning in public library has been non-functional for weeks, making it difficult to study in summer heat.",
    category: "Other",
    priority: "Medium",
    status: "Under Review",
    address: "Education District, Bhopal, Madhya Pradesh",
    coordinates: [77.4234, 23.2687],
    images: [
      { url: "https://loremflickr.com/800/600/library,air", caption: "Hot library conditions" }
    ],
    reportedByUsername: "aditya_kapoor",
    tags: ["library", "air", "conditioning"],
    urgencyScore: 55
  },

  {
    title: "Elderly care center ramp too steep",
    description: "Access ramp at senior citizen center is too steep for wheelchairs and walkers, preventing many elderly from using services.",
    category: "Infrastructure",
    priority: "High",
    status: "Pending",
    address: "Healthcare Zone, Coimbatore, Tamil Nadu",
    coordinates: [76.9734, 11.0234],
    images: [
      { url: "https://picsum.photos/800/600?random=34&category=ramp", caption: "Steep accessibility ramp" }
    ],
    reportedByUsername: "riya_malhotra",
    tags: ["elderly", "ramp", "accessibility"],
    urgencyScore: 68
  },

  {
    title: "Storm water drain grid missing covers",
    description: "Several storm drain openings lack protective grills, creating fall hazards for pedestrians and risk of debris accumulation.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "Residential Area, Indore, Madhya Pradesh",
    coordinates: [75.8634, 22.7289],
    images: [
      { url: "https://placeholder.com/800x600/E67E22/FFFFFF?text=Open+Storm+Drain", caption: "Uncovered storm drain" }
    ],
    reportedByUsername: "siddharth_chopra",
    tags: ["drain", "cover", "safety"],
    urgencyScore: 76
  },

  {
    title: "Public phone booth vandalized repeatedly",
    description: "Community phone booth has been vandalized multiple times with broken handset and damaged coin mechanism, leaving area without emergency communication.",
    category: "Other",
    priority: "Low",
    status: "Pending",
    address: "Remote Area, Kochi, Kerala",
    coordinates: [76.2456, 9.9578],
    images: [
      { url: "https://loremflickr.com/800/600/phone,vandalism", caption: "Vandalized phone booth" }
    ],
    reportedByUsername: "ananya_singh",
    tags: ["phone", "vandalism", "emergency"],
    urgencyScore: 31
  },

  {
    title: "Traffic police booth lacks basic amenities",
    description: "Traffic control booth at busy intersection has no proper ventilation, water supply, or restroom facilities for officers on duty.",
    category: "Infrastructure",
    priority: "Medium",
    status: "Under Review",
    address: "Traffic Junction, Chandigarh, Punjab",
    coordinates: [76.7856, 30.7267],
    images: [
      { url: "https://picsum.photos/800/600?random=35&category=booth", caption: "Basic traffic control booth" }
    ],
    reportedByUsername: "akash_verma",
    tags: ["police", "booth", "amenities"],
    urgencyScore: 49
  },

  {
    title: "Public market lacks fire safety equipment",
    description: "Busy commercial market has no visible fire extinguishers, emergency exits, or smoke detectors despite high fire risk from electrical shops.",
    category: "Other",
    priority: "Critical",
    status: "Under Review",
    address: "Commercial Market, Kolkata, West Bengal",
    coordinates: [88.3789, 22.5623],
    images: [
      { url: "https://placeholder.com/800x600/C0392B/FFFFFF?text=No+Fire+Safety", caption: "Market without fire safety" }
    ],
    reportedByUsername: "ishita_bansal",
    tags: ["fire", "safety", "market"],
    urgencyScore: 86
  },

  {
    title: "Pedestrian subway flooded with stagnant water",
    description: "Underground pedestrian crossing has been flooded with stagnant water for days, forcing people to risk crossing busy road above.",
    category: "Infrastructure",
    priority: "High",
    status: "In Progress",
    address: "Highway Crossing, Nizamabad, Telangana",
    coordinates: [78.0967, 18.6834],
    images: [
      { url: "https://loremflickr.com/800/600/subway,flood", caption: "Flooded pedestrian subway" }
    ],
    reportedByUsername: "aarush_tata",
    tags: ["subway", "flood", "pedestrian"],
    urgencyScore: 79
  },

  {
    title: "Animal shelter overcrowded and unsanitary",
    description: "Municipal animal shelter is severely overcrowded with poor sanitation conditions, affecting animal welfare and public health.",
    category: "Sanitation",
    priority: "High",
    status: "Pending",
    address: "Municipal Facility, Raiganj, West Bengal",
    coordinates: [88.1298, 25.6189],
    images: [
      { url: "https://picsum.photos/800/600?random=36&category=shelter", caption: "Overcrowded animal shelter" }
    ],
    reportedByUsername: "alisha_saxena",
    tags: ["animal", "shelter", "overcrowded"],
    urgencyScore: 72
  },

  {
    title: "Public weighing scale needs calibration",
    description: "Municipal weighing facility for vendors shows incorrect measurements, affecting fair trade and causing disputes between buyers and sellers.",
    category: "Other",
    priority: "Low",
    status: "Pending",
    address: "Wholesale Market, Siwan, Bihar",
    coordinates: [84.3678, 26.2167],
    images: [
      { url: "https://placeholder.com/800x600/7D3C98/FFFFFF?text=Faulty+Scale", caption: "Inaccurate public weighing scale" }
    ],
    reportedByUsername: "anahita_barman",
    tags: ["scale", "calibration", "trade"],
    urgencyScore: 29
  },

  {
    title: "Outdoor gym equipment rusted and unsafe",
    description: "Public exercise equipment in park has developed heavy rust and loose joints, creating injury risk for users.",
    category: "Parks & Recreation",
    priority: "Medium",
    status: "Under Review",
    address: "Fitness Park, Thiruvananthapuram, Kerala",
    coordinates: [76.9445, 8.5198],
    images: [
      { url: "https://loremflickr.com/800/600/gym,rust", caption: "Rusted outdoor gym equipment" }
    ],
    reportedByUsername: "aaryahi_yadav",
    tags: ["gym", "equipment", "rust"],
    urgencyScore: 61
  },

  {
    title: "Public announcement system distorting sound",
    description: "Municipal PA system produces distorted audio making emergency announcements and public notices unintelligible to citizens.",
    category: "Other",
    priority: "Medium",
    status: "Pending",
    address: "Town Center, Ambarnath, Maharashtra",
    coordinates: [73.1987, 19.1834],
    images: [
      { url: "https://picsum.photos/800/600?random=37&category=speaker", caption: "Faulty PA system speakers" }
    ],
    reportedByUsername: "ivan_samra",
    tags: ["announcement", "sound", "distortion"],
    urgencyScore: 46
  },

  {
    title: "Volunteer fire station lacks modern equipment",
    description: "Local fire station still uses outdated equipment and lacks modern firefighting tools, potentially compromising emergency response capability.",
    category: "Other",
    priority: "High",
    status: "Under Review",
    address: "Fire Station, Bulandshahr, Uttar Pradesh",
    coordinates: [77.8612, 28.4123],
    images: [
      { url: "https://placeholder.com/800x600/E67E22/FFFFFF?text=Old+Fire+Equipment", caption: "Outdated firefighting equipment" }
    ],
    reportedByUsername: "onkar_chakrabarti",
    tags: ["fire", "equipment", "outdated"],
    urgencyScore: 81
  },

  {
    title: "Public clock tower showing wrong time",
    description: "Historic clock tower in town center has been showing incorrect time for months, confusing residents and affecting local businesses.",
    category: "Other",
    priority: "Low",
    status: "Pending",
    address: "Heritage Square, Patna, Bihar",
    coordinates: [85.1445, 25.6123],
    images: [
      { url: "https://loremflickr.com/800/600/clock,tower", caption: "Clock showing incorrect time" }
    ],
    reportedByUsername: "advik_chaudhry",
    tags: ["clock", "time", "heritage"],
    urgencyScore: 28
  },

  {
    title: "Community center lacks wheelchair access",
    description: "Main community hall has stairs but no ramp or elevator, preventing wheelchair users from accessing important civic meetings and events.",
    category: "Infrastructure",
    priority: "High",
    status: "Under Review",
    address: "Civic Center, Kadapa, Andhra Pradesh",
    coordinates: [78.8267, 14.4512],
    images: [
      { url: "https://picsum.photos/800/600?random=38&category=stairs", caption: "Community center with only stairs" }
    ],
    reportedByUsername: "sana_kannan",
    tags: ["wheelchair", "access", "community"],
    urgencyScore: 70
  },

  {
    title: "Street vendor permits taking excessive time",
    description: "Processing of street vendor licenses has been delayed for months, forcing vendors to operate without permits and face harassment.",
    category: "Other",
    priority: "Medium",
    status: "Under Review",
    address: "Administrative Office, Sri Ganganagar, Rajasthan",
    coordinates: [73.8756, 29.9123],
    images: [
      { url: "https://placeholder.com/800x600/3498DB/FFFFFF?text=Permit+Delays", caption: "Vendor permit processing delays" }
    ],
    reportedByUsername: "tarini_bains",
    tags: ["vendor", "permit", "delay"],
    urgencyScore: 51
  },

  {
    title: "Public transport app showing incorrect routes",
    description: "Official bus tracking mobile application displays wrong route information and arrival times, misleading daily commuters.",
    category: "Public Transport",
    priority: "Medium",
    status: "In Progress",
    address: "Digital Services, Mumbai, Maharashtra",
    coordinates: [72.8467, 19.0723],
    images: [
      { url: "https://loremflickr.com/800/600/app,bus", caption: "Incorrect transit app information" }
    ],
    reportedByUsername: "arjun_malhotra",
    tags: ["app", "transport", "incorrect"],
    urgencyScore: 47
  }
];

export default selectedIssues;