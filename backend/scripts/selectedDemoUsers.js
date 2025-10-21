// Selected 25 users from the provided dataset with geographic diversity
// Transformed to match User model schema

const selectedUsers = [
  {
    name: "Aarush Tata",
    username: "aarush_tata",
    phone: "+916327452482",
    password: "user123",
    age: 18,
    gender: "female",
    address: {
      street: "Mandal Marg",
      city: "Nizamabad",
      state: "Telangana",
      pincode: "475409",
      coordinates: [78.0941, 18.6725]
    },
    isVerified: true,
    reputation: 25,
    role: "user"
  },
  {
    name: "Alisha Saxena",
    username: "alisha_saxena",
    phone: "+918425013924",
    password: "user123",
    age: 49,
    gender: "female",
    address: {
      street: "Biswas Ganj",
      city: "Raiganj",
      state: "West Bengal",
      pincode: "547620",
      coordinates: [88.1234, 25.6178]
    },
    isVerified: true,
    reputation: 180,
    role: "user"
  },
  {
    name: "Anahita Barman",
    username: "anahita_barman",
    phone: "+913208957545",
    password: "user123",
    age: 26,
    gender: "other",
    address: {
      street: "Viswanathan Road",
      city: "Siwan",
      state: "Bihar",
      pincode: "323738",
      coordinates: [84.3647, 26.2183]
    },
    isVerified: true,
    reputation: 95,
    role: "user"
  },
  {
    name: "Aaryahi Yadav",
    username: "aaryahi_yadav",
    phone: "+912552980242",
    password: "user123",
    age: 23,
    gender: "female",
    address: {
      street: "Vohra Nagar",
      city: "Thiruvananthapuram",
      state: "Kerala",
      pincode: "533734",
      coordinates: [76.9366, 8.5241]
    },
    isVerified: true,
    reputation: 68,
    role: "user"
  },
  {
    name: "Ivan Samra",
    username: "ivan_samra",
    phone: "+911606989020",
    password: "user123",
    age: 33,
    gender: "male",
    address: {
      street: "Ahluwalia Zila",
      city: "Ambarnath",
      state: "Maharashtra",
      pincode: "567001",
      coordinates: [73.1932, 19.1869]
    },
    isVerified: true,
    reputation: 142,
    role: "user"
  },
  {
    name: "Onkar Chakrabarti",
    username: "onkar_chakrabarti",
    phone: "+916611453466",
    password: "user123",
    age: 56,
    gender: "male",
    address: {
      street: "Gola Street",
      city: "Bulandshahr",
      state: "Uttar Pradesh",
      pincode: "999922",
      coordinates: [77.8498, 28.4041]
    },
    isVerified: true,
    reputation: 210,
    role: "user"
  },
  {
    name: "Advik Chaudhry",
    username: "advik_chaudhry",
    phone: "+912475800676",
    password: "user123",
    age: 26,
    gender: "male",
    address: {
      street: "Balan Nagar",
      city: "Patna",
      state: "Bihar",
      pincode: "238432",
      coordinates: [85.1376, 25.5941]
    },
    isVerified: true,
    reputation: 89,
    role: "user"
  },
  {
    name: "Sana Kannan",
    username: "sana_kannan",
    phone: "+913454824659",
    password: "user123",
    age: 55,
    gender: "female",
    address: {
      street: "Bhakta Ganj",
      city: "Kadapa",
      state: "Andhra Pradesh",
      pincode: "402810",
      coordinates: [78.8242, 14.4426]
    },
    isVerified: true,
    reputation: 198,
    role: "user"
  },
  {
    name: "Tarini Bains",
    username: "tarini_bains",
    phone: "+915630900231",
    password: "user123",
    age: 38,
    gender: "female",
    address: {
      street: "Verma Road",
      city: "Sri Ganganagar",
      state: "Rajasthan",
      pincode: "742860",
      coordinates: [73.8801, 29.9177]
    },
    isVerified: true,
    reputation: 156,
    role: "user"
  },
  {
    name: "Arjun Malhotra",
    username: "arjun_malhotra",
    phone: "+919123456780",
    password: "user123",
    age: 29,
    gender: "male",
    address: {
      street: "MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      coordinates: [72.8777, 19.0760]
    },
    isVerified: true,
    reputation: 124,
    role: "user"
  },
  {
    name: "Priya Sharma",
    username: "priya_sharma",
    phone: "+919876543111",
    password: "user123",
    age: 24,
    gender: "female",
    address: {
      street: "Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      coordinates: [77.2090, 28.6139]
    },
    isVerified: true,
    reputation: 78,
    role: "user"
  },
  {
    name: "Karan Singh",
    username: "karan_singh",
    phone: "+919234567812",
    password: "user123",
    age: 31,
    gender: "male",
    address: {
      street: "Brigade Road",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      coordinates: [77.5946, 12.9716]
    },
    isVerified: true,
    reputation: 145,
    role: "user"
  },
  {
    name: "Meera Reddy",
    username: "meera_reddy",
    phone: "+919345678123",
    password: "user123",
    age: 27,
    gender: "female",
    address: {
      street: "Anna Salai",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600002",
      coordinates: [80.2707, 13.0827]
    },
    isVerified: true,
    reputation: 102,
    role: "user"
  },
  {
    name: "Rohan Gupta",
    username: "rohan_gupta",
    phone: "+919456789234",
    password: "user123",
    age: 30,
    gender: "male",
    address: {
      street: "Park Street",
      city: "Kolkata",
      state: "West Bengal",
      pincode: "700016",
      coordinates: [88.3639, 22.5726]
    },
    isVerified: true,
    reputation: 133,
    role: "user"
  },
  {
    name: "Sneha Patel",
    username: "sneha_patel",
    phone: "+919567890345",
    password: "user123",
    age: 25,
    gender: "female",
    address: {
      street: "Banjara Hills",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500034",
      coordinates: [78.4867, 17.3850]
    },
    isVerified: true,
    reputation: 87,
    role: "user"
  },
  {
    name: "Vikash Kumar",
    username: "vikash_kumar",
    phone: "+919678901456",
    password: "user123",
    age: 28,
    gender: "male",
    address: {
      street: "FC Road",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411004",
      coordinates: [73.8567, 18.5204]
    },
    isVerified: true,
    reputation: 116,
    role: "user"
  },
  {
    name: "Pooja Jain",
    username: "pooja_jain",
    phone: "+919789012567",
    password: "user123",
    age: 26,
    gender: "female",
    address: {
      street: "CG Road",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380009",
      coordinates: [72.5714, 23.0225]
    },
    isVerified: true,
    reputation: 94,
    role: "user"
  },
  {
    name: "Rahul Tiwari",
    username: "rahul_tiwari",
    phone: "+919890123678",
    password: "user123",
    age: 32,
    gender: "male",
    address: {
      street: "MI Road",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302001",
      coordinates: [75.7873, 26.9124]
    },
    isVerified: true,
    reputation: 158,
    role: "user"
  },
  {
    name: "Kavya Iyer",
    username: "kavya_iyer",
    phone: "+919901234789",
    password: "user123",
    age: 23,
    gender: "female",
    address: {
      street: "Hazratganj",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226001",
      coordinates: [80.9462, 26.8467]
    },
    isVerified: true,
    reputation: 65,
    role: "user"
  },
  {
    name: "Aditya Kapoor",
    username: "aditya_kapoor",
    phone: "+919012345890",
    password: "user123",
    age: 34,
    gender: "male",
    address: {
      street: "New Market",
      city: "Bhopal",
      state: "Madhya Pradesh",
      pincode: "462001",
      coordinates: [77.4126, 23.2599]
    },
    isVerified: true,
    reputation: 172,
    role: "user"
  },
  {
    name: "Riya Malhotra",
    username: "riya_malhotra",
    phone: "+919123450901",
    password: "user123",
    age: 27,
    gender: "female",
    address: {
      street: "Race Course Road",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641018",
      coordinates: [76.9558, 11.0168]
    },
    isVerified: true,
    reputation: 98,
    role: "user"
  },
  {
    name: "Siddharth Chopra",
    username: "siddharth_chopra",
    phone: "+919234561012",
    password: "user123",
    age: 29,
    gender: "male",
    address: {
      street: "Sarafa Bazaar",
      city: "Indore",
      state: "Madhya Pradesh",
      pincode: "452001",
      coordinates: [75.8577, 22.7196]
    },
    isVerified: true,
    reputation: 119,
    role: "user"
  },
  {
    name: "Ananya Singh",
    username: "ananya_singh",
    phone: "+919345672123",
    password: "user123",
    age: 22,
    gender: "female",
    address: {
      street: "MG Road",
      city: "Kochi",
      state: "Kerala",
      pincode: "682016",
      coordinates: [76.2673, 9.9312]
    },
    isVerified: true,
    reputation: 56,
    role: "user"
  },
  {
    name: "Akash Verma",
    username: "akash_verma",
    phone: "+919456783234",
    password: "user123",
    age: 35,
    gender: "male",
    address: {
      street: "Sector 17",
      city: "Chandigarh",
      state: "Punjab",
      pincode: "160017",
      coordinates: [76.7794, 30.7333]
    },
    isVerified: true,
    reputation: 185,
    role: "user"
  },
  {
    name: "Ishita Bansal",
    username: "ishita_bansal",
    phone: "+919567894345",
    password: "user123",
    age: 24,
    gender: "female",
    address: {
      street: "Salt Lake",
      city: "Kolkata",
      state: "West Bengal",
      pincode: "700064",
      coordinates: [88.4124, 22.5958]
    },
    isVerified: true,
    reputation: 71,
    role: "user"
  }
];

export default selectedUsers;