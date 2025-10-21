// Selected 18 admins with good geographic diversity and realistic data
// Transformed to match Admin model schema requirements

const selectedAdmins = [
  {
    corporationName: "Vasai-Virar Municipal Corporation",
    location: "Gwalior, Madhya Pradesh",
    headName: "Reyansh Mander",
    headAadhar: "675541044556",
    workers: {
      sanitation: 10,
      roads: 44,
      water: 14
    },
    email: "reyansh.mander@vasai-virar.gov.in",
    phone: "+919876543210",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[72.8, 19.4], [72.9, 19.4], [72.9, 19.5], [72.8, 19.5], [72.8, 19.4]]]
    },
    role: "admin"
  },
  {
    corporationName: "Solapur Municipal Corporation",
    location: "Solapur, Maharashtra",
    headName: "Jiya Talwar",
    headAadhar: "849397452948",
    workers: {
      sanitation: 42,
      roads: 29,
      water: 16
    },
    email: "jiya.talwar@solapur.gov.in",
    phone: "+919876543211",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[75.9, 17.6], [76.0, 17.6], [76.0, 17.7], [75.9, 17.7], [75.9, 17.6]]]
    },
    role: "admin"
  },
  {
    corporationName: "Saharanpur Municipal Corporation",
    location: "Saharanpur, Uttar Pradesh",
    headName: "Mehul Varma",
    headAadhar: "117113501300",
    workers: {
      sanitation: 36,
      roads: 41,
      water: 13
    },
    email: "mehul.varma@saharanpur.gov.in",
    phone: "+919876543212",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[77.5, 29.9], [77.6, 29.9], [77.6, 30.0], [77.5, 30.0], [77.5, 29.9]]]
    },
    role: "admin"
  },
  {
    corporationName: "Greater Mumbai Municipal Corporation",
    location: "Mumbai, Maharashtra",
    headName: "Arjun Sharma",
    headAadhar: "123456789012",
    workers: {
      sanitation: 150,
      roads: 200,
      water: 120
    },
    email: "arjun.sharma@mumbai.gov.in",
    phone: "+919876543213",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[72.8, 18.9], [72.9, 18.9], [72.9, 19.3], [72.8, 19.3], [72.8, 18.9]]]
    },
    role: "admin"
  },
  {
    corporationName: "Delhi Municipal Corporation",
    location: "New Delhi, Delhi",
    headName: "Priya Patel",
    headAadhar: "234567890123",
    workers: {
      sanitation: 180,
      roads: 160,
      water: 140
    },
    email: "priya.patel@delhi.gov.in",
    phone: "+919876543214",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[77.1, 28.5], [77.3, 28.5], [77.3, 28.7], [77.1, 28.7], [77.1, 28.5]]]
    },
    role: "admin"
  },
  {
    corporationName: "Bangalore Municipal Corporation",
    location: "Bangalore, Karnataka",
    headName: "Rajesh Kumar",
    headAadhar: "345678901234",
    workers: {
      sanitation: 95,
      roads: 110,
      water: 85
    },
    email: "rajesh.kumar@bangalore.gov.in",
    phone: "+919876543215",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[77.5, 12.9], [77.7, 12.9], [77.7, 13.1], [77.5, 13.1], [77.5, 12.9]]]
    },
    role: "admin"
  },
  {
    corporationName: "Chennai Municipal Corporation",
    location: "Chennai, Tamil Nadu",
    headName: "Lakshmi Iyer",
    headAadhar: "456789012345",
    workers: {
      sanitation: 88,
      roads: 95,
      water: 72
    },
    email: "lakshmi.iyer@chennai.gov.in",
    phone: "+919876543216",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[80.2, 13.0], [80.3, 13.0], [80.3, 13.2], [80.2, 13.2], [80.2, 13.0]]]
    },
    role: "admin"
  },
  {
    corporationName: "Kolkata Municipal Corporation",
    location: "Kolkata, West Bengal",
    headName: "Amit Ghosh",
    headAadhar: "567890123456",
    workers: {
      sanitation: 75,
      roads: 90,
      water: 65
    },
    email: "amit.ghosh@kolkata.gov.in",
    phone: "+919876543217",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[88.3, 22.5], [88.4, 22.5], [88.4, 22.6], [88.3, 22.6], [88.3, 22.5]]]
    },
    role: "admin"
  },
  {
    corporationName: "Hyderabad Municipal Corporation",
    location: "Hyderabad, Telangana",
    headName: "Srinivas Reddy",
    headAadhar: "678901234567",
    workers: {
      sanitation: 82,
      roads: 88,
      water: 70
    },
    email: "srinivas.reddy@hyderabad.gov.in",
    phone: "+919876543218",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[78.4, 17.3], [78.5, 17.3], [78.5, 17.5], [78.4, 17.5], [78.4, 17.3]]]
    },
    role: "admin"
  },
  {
    corporationName: "Pune Municipal Corporation",
    location: "Pune, Maharashtra",
    headName: "Neha Deshmukh",
    headAadhar: "789012345678",
    workers: {
      sanitation: 65,
      roads: 75,
      water: 55
    },
    email: "neha.deshmukh@pune.gov.in",
    phone: "+919876543219",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[73.8, 18.4], [73.9, 18.4], [73.9, 18.6], [73.8, 18.6], [73.8, 18.4]]]
    },
    role: "admin"
  },
  {
    corporationName: "Ahmedabad Municipal Corporation",
    location: "Ahmedabad, Gujarat",
    headName: "Kiran Patel",
    headAadhar: "890123456789",
    workers: {
      sanitation: 78,
      roads: 85,
      water: 62
    },
    email: "kiran.patel@ahmedabad.gov.in",
    phone: "+919876543220",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[72.5, 23.0], [72.6, 23.0], [72.6, 23.1], [72.5, 23.1], [72.5, 23.0]]]
    },
    role: "admin"
  },
  {
    corporationName: "Jaipur Municipal Corporation",
    location: "Jaipur, Rajasthan",
    headName: "Vikram Singh",
    headAadhar: "901234567890",
    workers: {
      sanitation: 55,
      roads: 68,
      water: 48
    },
    email: "vikram.singh@jaipur.gov.in",
    phone: "+919876543221",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[75.8, 26.9], [75.9, 26.9], [75.9, 27.0], [75.8, 27.0], [75.8, 26.9]]]
    },
    role: "admin"
  },
  {
    corporationName: "Lucknow Municipal Corporation",
    location: "Lucknow, Uttar Pradesh",
    headName: "Anjali Srivastava",
    headAadhar: "012345678901",
    workers: {
      sanitation: 48,
      roads: 60,
      water: 42
    },
    email: "anjali.srivastava@lucknow.gov.in",
    phone: "+919876543222",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[80.9, 26.8], [81.0, 26.8], [81.0, 26.9], [80.9, 26.9], [80.9, 26.8]]]
    },
    role: "admin"
  },
  {
    corporationName: "Bhopal Municipal Corporation",
    location: "Bhopal, Madhya Pradesh",
    headName: "Rahul Tiwari",
    headAadhar: "123450987654",
    workers: {
      sanitation: 45,
      roads: 52,
      water: 38
    },
    email: "rahul.tiwari@bhopal.gov.in",
    phone: "+919876543223",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[77.4, 23.2], [77.5, 23.2], [77.5, 23.3], [77.4, 23.3], [77.4, 23.2]]]
    },
    role: "admin"
  },
  {
    corporationName: "Coimbatore Municipal Corporation",
    location: "Coimbatore, Tamil Nadu",
    headName: "Meera Krishnan",
    headAadhar: "234561098765",
    workers: {
      sanitation: 38,
      roads: 45,
      water: 32
    },
    email: "meera.krishnan@coimbatore.gov.in",
    phone: "+919876543224",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[76.9, 11.0], [77.0, 11.0], [77.0, 11.1], [76.9, 11.1], [76.9, 11.0]]]
    },
    role: "admin"
  },
  {
    corporationName: "Indore Municipal Corporation",
    location: "Indore, Madhya Pradesh",
    headName: "Suresh Malhotra",
    headAadhar: "345672109876",
    workers: {
      sanitation: 58,
      roads: 65,
      water: 45
    },
    email: "suresh.malhotra@indore.gov.in",
    phone: "+919876543225",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[75.8, 22.7], [75.9, 22.7], [75.9, 22.8], [75.8, 22.8], [75.8, 22.7]]]
    },
    role: "admin"
  },
  {
    corporationName: "Kochi Municipal Corporation",
    location: "Kochi, Kerala",
    headName: "Deepa Nair",
    headAadhar: "456783210987",
    workers: {
      sanitation: 32,
      roads: 38,
      water: 28
    },
    email: "deepa.nair@kochi.gov.in",
    phone: "+919876543226",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[76.2, 9.9], [76.3, 9.9], [76.3, 10.0], [76.2, 10.0], [76.2, 9.9]]]
    },
    role: "admin"
  },
  {
    corporationName: "Chandigarh Municipal Corporation",
    location: "Chandigarh, Punjab",
    headName: "Harpreet Kaur",
    headAadhar: "567894321098",
    workers: {
      sanitation: 28,
      roads: 35,
      water: 25
    },
    email: "harpreet.kaur@chandigarh.gov.in",
    phone: "+919876543227",
    password: "admin123",
    isVerified: true,
    coverageArea: {
      type: "Polygon",
      coordinates: [[[76.7, 30.7], [76.8, 30.7], [76.8, 30.8], [76.7, 30.8], [76.7, 30.7]]]
    },
    role: "admin"
  }
];

export default selectedAdmins;