import React, { useState, useEffect } from "react";
import { Share, MessageCircle, Heart, Repeat2, TrendingUp, X, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categoryThumbnails = {
  Potholes: [
    'https://imgs.search.brave.com/2xLXkUoGk8t_D2aAzezSUL-YExY_zvmz4KTEOmWjbuo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA1Lzg0LzMxLzM3/LzM2MF9GXzU4NDMx/MzcyNV96eVZZY0Fw/aUhDNVNjc3hFRHVC/VmlMb2w2V1BacjFv/Mi5qcGc',
    'https://imgs.search.brave.com/gW3IIuAfuC2kup5JgxBKl7oZXkG8VUhnO8kfhmPoCV4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTky/MTY5MzgwL3Bob3Rv/L211bWJhaS1pbmRp/YS10aGUtcmVjZW50/LWhlYXZ5LXNwZWxs/LW9mLXNob3dlcnMt/aGFzLWluY3JlYXNl/ZC10aGUtcHJvYmxl/bS1vZi1jb21tdXRl/cnMtYXMtaHVnZS5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/a0tRV3R4X0p4aWcw/Y2I3TW16RE1ZLWpW/dmVaSUZoV2luN1RP/eTREcmpCdz0',
    'https://imgs.search.brave.com/S6d77xKS-_-cWzNPdOWLBBXxI_8xVIJkORUBA-4IGZA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9wb3Ro/b2xlcy1yb2FkLXBv/dGhvbGVzLXJvYWQt/MzU1Mjk4NzAxLmpw/Zw'
  ],
  Streetlight: [
    'https://imgs.search.brave.com/98LfOc6f_cM8wW_o0LVPG4sxBCNTUqvEO2SMgfQ6zKc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/NjEwNzEyOS9waG90/by9sYW1wcG9zdC13/aXRoLWJyb2tlbi1i/YW5uZXIuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWJKU3Nw/WUg1aVRRaHR2LXVM/UWNNeEV0TzZQWm9v/U1V0aUFGeVB3aXVk/YWc9',
    'https://imgs.search.brave.com/t5pZQ1pJScT606AVqoboVPb7Wh8NuWLpMZvWW0ytuQ8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by9jb20vaWQvMTI5/Njk4ODExMi9waG90/by9jbG9zZS11cC1v/Zi1hLWJyb2tlbi1z/dHJlZXQtbGFtcC5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/ZURoXzFzZ1Ezckly/WTF5QVhzbDJ5NlpR/aGZ5Z05xSHM3T3NN/MzBaeGN0QT0',
    'https://imgs.search.brave.com/5D-An1OKgCLJYtrJ1AtUibOyfQc0lNJ5f0UBhqfexjw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by9kZXRhaWwt/c2hvdC1icm9rZW4t/c3RyZWV0LWxhbXAt/MjYwbnctMzM0MjM3/MDQ2LmpwZw'
  ],
  Sewage: [
    'https://imgs.search.brave.com/eHtff_t7-zuH4daUftw3KLZm_riTQ76t-EggN-UsDmQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTcz/MDE2NTAxL3Bob3Rv/L3BhcnRseS1ibG9j/a2VkLWRyYWluLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1K/R3VueVNqVG9nU29u/VDVhTUNvWEdGazZs/TmdCbjFWUTIzZklH/Y19sajNFPQ',
    'https://imgs.search.brave.com/ZR8FxcqLeEbX8yybMJzWbzcz5YTTSiyOq9bVI8rd4H4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM0/Mzc3MTE1Ny9waG90/by9nYXJiYWdlLWFu/ZC1mb3VsLXdhdGVy/cy1vcGVuLWFpci1z/YW5pdGFyeS1zZXdl/ci1mcmVldG93bi1z/aWVycmEtbGVvbmUu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PTBveFVXcGxUOWVN/LTFXQXM5Z1VTbTlZ/cFJybHpYVkI1ZHhq/UWVveGhESVU9',
    'https://imgs.search.brave.com/VguJ8A1N_ItOCaW69ijV3FqvYnQcGjeCAS8xVBEOYL8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTE5/MjE0ODIwL3Bob3Rv/L3N0cmVldC1odW1h/bml6aW5nLXBlZGVz/dHJpYW5pemluZy1p/dC5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9cmVncTk0dHFZ/RzFrV3VtMUdTVUZn/MzdfOWJkZTViMVlm/NmY5aGYzZHo4Yz0'
  ],
  Garbage: [
    'https://imgs.search.brave.com/aTaxTpkefYDAzQGbQ8DRafyG7R53LCDn-A8XEFGwHDk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTIx/NzAxNjE4Ni9waG90/by90cmFzaC1pbi10/aGUtc3RyZWV0LXNw/aWxsaW5nLW9uLXRv/LXRoZS1wYXZlbWVu/dC5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9S29OM3BLZi1X/Vl9JR3Bvd244a1VN/SW1ibEcyVlVwdl9B/WlYzLXdzM0ZxOD0',
    'https://imgs.search.brave.com/CYDihoEhSRSx_N591Cc5ZOjJtX-9mm9vJUjehHvvU7Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9nZW5l/cmF0aXZlLWFpLWlt/YWdlLXNjYXR0ZXJl/ZC10cmFzaC1ydWJi/aXNoLWdhcmJhZ2Ut/YWJhbmRvbmVkLWRp/cnR5LXN0cmVldC1y/b2Fkc2lkZS0zMzkw/NTg0MDcuanBn',
    'https://imgs.search.brave.com/1VJTQkIkrkWgo_-63idyHgap3p8qU0FxunnFP3BVwN0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9nYXJi/YWdlLWR1bXAtZGlz/Y2FyZGVkLWl0ZW1z/LWR1bXBlZC1sYXJn/ZS1waWxlLWx5aW5n/LXN0cmVldC1sYW5k/ZmlsbC1iYXNrZXQt/b3RoZXItdGhpbmdz/LXRocm93bi10cmFz/aC0xODI1NjkxMTku/anBn'
  ],
  Default: 'https://placehold.co/400x250/A0E7E5/000000?text=Civic+Issue',
};

const getThumbnail = (blog) => {
  const thumbnailList = categoryThumbnails[blog.category];
  return thumbnailList ? thumbnailList[blog.id % thumbnailList.length] : categoryThumbnails.Default;
};

const getStatusUI = (status) => {
  if (status.toLowerCase().includes("completed")) {
    return (
      <span className="flex items-center gap-2 text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full shadow-sm">
        <CheckCircle size={18} /> {status}
      </span>
    );
  }
  if (status.toLowerCase().includes("pending")) {
    return (
      <span className="flex items-center gap-2 text-yellow-600 font-semibold bg-yellow-100 px-3 py-1 rounded-full shadow-sm">
        <Clock size={18} /> {status}
      </span>
    );
  }
  return (
    <span className="flex items-center gap-2 text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full shadow-sm">
      <AlertCircle size={18} /> {status}
    </span>
  );
};

const initialBlogs = [
  {
    id: 1,
    title: "Potholes Filled in Sector 12",
    category: "Potholes",
    author: "Resident Reporter",
    date: "Oct 10, 2024",
    content: "After multiple complaints, potholes in Sector 12 were filled improving road safety. The civic body acted promptly based on the public reports.",
    address: 'Sector 12, Dwarka, New Delhi',
    upvotes: 75,
    comments: [],
    reposts: 3,
    shares: 8,
    isLiked: false,
    status: "Completed",
    trending: true,
  },
  {
    id: 2,
    title: "Dangerous Pothole Near School",
    category: "Potholes",
    author: "Local Citizen",
    date: "Oct 5, 2024",
    content: "Parents reported a deep pothole near City School, awaiting quick repair to prevent accidents. This issue has been escalated to the local authorities.",
    address: 'Near City School, Mumbai',
    upvotes: 90,
    comments: [],
    reposts: 5,
    shares: 12,
    isLiked: false,
    status: "Pending",
    trending: false,
  },
  {
    id: 3,
    title: "Highway Pothole Repairs Underway",
    category: "Potholes",
    author: "Highway Authority",
    date: "Sep 28, 2024",
    content: "Repairs are being carried out on a major highway connecting the city to reduce accidents and improve traffic flow. The project is expected to be completed next month.",
    address: 'Delhi-Jaipur Highway',
    upvotes: 110,
    comments: [],
    reposts: 7,
    shares: 15,
    isLiked: false,
    status: "Repairs Underway",
    trending: false,
  },
  {
    id: 4,
    title: "Streetlights Fixed in Market Area",
    category: "Streetlight",
    author: "Admin",
    date: "Oct 15, 2024",
    content: "Dark stretches in Market Road are now lit up, ensuring safe shopping at night. The new lights are energy-efficient and provide better visibility.",
    address: 'Market Road, Bangalore',
    upvotes: 65,
    comments: [],
    reposts: 2,
    shares: 6,
    isLiked: false,
    status: "Completed",
    trending: true,
  },
  {
    id: 5,
    title: "Broken Streetlights Reported",
    category: "Streetlight",
    author: "Local Resident",
    date: "Oct 1, 2024",
    content: "Residents reported broken poles and non-functioning lamps near the park, posing a security risk. The local body has been notified.",
    address: 'Near City Park, Chennai',
    upvotes: 85,
    comments: [],
    reposts: 4,
    shares: 11,
    isLiked: false,
    status: "Pending",
    trending: false,
  },
  {
    id: 6,
    title: "LED Lights Installation Ongoing",
    category: "Streetlight",
    author: "Civic Team",
    date: "Sep 22, 2024",
    content: "Energy-efficient LED streetlights are being installed in Green Colony to reduce power consumption and provide brighter light.",
    address: 'Green Colony, Hyderabad',
    upvotes: 102,
    comments: [],
    reposts: 6,
    shares: 14,
    isLiked: false,
    status: "Repairs Underway",
    trending: false,
  },
  {
    id: 7,
    title: "Garbage Cleared from Main Road",
    category: "Garbage",
    author: "Cleanliness Drive",
    date: "Oct 18, 2024",
    content: "A major garbage pile was cleared from Main Road after 40+ complaints from residents. The area is now clean and accessible.",
    address: 'Main Road, Jaipur',
    upvotes: 92,
    comments: [],
    reposts: 5,
    shares: 10,
    isLiked: false,
    status: "Completed",
    trending: true,
  },
  {
    id: 8,
    title: "Overflowing Dustbins in Sector 8",
    category: "Garbage",
    author: "Volunteer Reporter",
    date: "Oct 6, 2024",
    content: "Dustbins not being cleared regularly leading to bad odor and flies, creating an unhealthy environment for residents.",
    address: 'Sector 8, Chandigarh',
    upvotes: 55,
    comments: [],
    reposts: 2,
    shares: 5,
    isLiked: false,
    status: "Pending",
    trending: false,
  },
  {
    id: 9,
    title: "Weekly Garbage Collection Started",
    category: "Garbage",
    author: "Municipal Worker",
    date: "Sep 29, 2024",
    content: "Regular garbage pickup started in residential areas every Monday to ensure cleanliness and hygiene.",
    address: 'Residential Area, Lucknow',
    upvotes: 70,
    comments: [],
    reposts: 3,
    shares: 7,
    isLiked: false,
    status: "Repairs Underway",
    trending: false,
  },
  {
    id: 10,
    title: "Sewage Blockage Cleared in Lane 5",
    category: "Sewage",
    author: "Admin",
    date: "Oct 17, 2024",
    content: "Lane 5 sewage pipeline blockage was cleared after heavy complaints, resolving the issue of waterlogging and foul smell.",
    address: 'Lane 5, Kolkata',
    upvotes: 80,
    comments: [],
    reposts: 4,
    shares: 9,
    isLiked: false,
    status: "Completed",
    trending: true,
  },
  {
    id: 11,
    title: "Foul Smell from Sewage Drain",
    category: "Sewage",
    author: "Citizen Reporter",
    date: "Oct 3, 2024",
    content: "Residents of Sector 15 reported foul smell due to untreated sewage, which is a major health hazard. The local authorities are investigating.",
    address: 'Sector 15, Gurugram',
    upvotes: 95,
    comments: [],
    reposts: 5,
    shares: 13,
    isLiked: false,
    status: "Pending",
    trending: false,
  },
  {
    id: 12,
    title: "Sewage Treatment Plant Maintenance",
    category: "Sewage",
    author: "Civic Board",
    date: "Sep 25, 2024",
    content: "Ongoing maintenance at the sewage treatment plant to improve efficiency and reduce environmental pollution.",
    address: 'Near Main Water Body, Pune',
    upvotes: 120,
    comments: [],
    reposts: 8,
    shares: 18,
    isLiked: false,
    status: "Repairs Underway",
    trending: false,
  },
];

export default function Explore() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCreatePostModal, setShowCreatePostModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    category: '',
    content: '',
    address: '',
    author: 'New User',
  });

  const trendingBlogs = blogs.filter(blog => blog.trending);
  const filteredBlogs = selectedCategory === 'All'
    ? blogs
    : blogs.filter(blog => blog.category === selectedCategory);

  const handleLike = (id) => {
    setBlogs(prevBlogs => prevBlogs.map(blog => {
      if (blog.id === id) {
        return {
          ...blog,
          isLiked: !blog.isLiked,
          upvotes: blog.isLiked ? blog.upvotes - 1 : blog.upvotes + 1
        };
      }
      return blog;
    }));
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    const newId = blogs.length > 0 ? Math.max(...blogs.map(b => b.id)) + 1 : 1;
    const finalPost = {
      ...newPost,
      id: newId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      upvotes: 0,
      comments: [],
      reposts: 0,
      shares: 0,
      isLiked: false,
      trending: false,
      status: 'Pending',
    };
    setBlogs(prevBlogs => [finalPost, ...prevBlogs]);
    setShowCreatePostModal(false);
    setNewPost({
      title: '',
      category: '',
      content: '',
      address: '',
      author: 'New User',
    });
  };

  const categoriesWithBlogs = [...new Set(blogs.map(blog => blog.category))];

  const CreatePostModal = () => {
    if (!showCreatePostModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg relative my-8">
          <button onClick={() => setShowCreatePostModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Create New Post</h3>
            <form onSubmit={handlePostSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select a category</option>
                  {categoriesWithBlogs.filter(cat => cat !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Content</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  rows="4"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Address in India</label>
                <input
                  type="text"
                  value={newPost.address}
                  onChange={(e) => setNewPost({ ...newPost, address: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md shadow-lg hover:bg-indigo-700 transition-colors"
              >
                Create Post
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const ImgWithFallback = ({ src, ...props }) => {
    const [imgSrc, setImgSrc] = useState(src);
    const [hasError, setHasError] = useState(false);
  
    useEffect(() => {
      setImgSrc(src);
      setHasError(false);
    }, [src]);
  
    const handleError = () => {
      if (!hasError) {
        setImgSrc(categoryThumbnails.Default);
        setHasError(true);
      }
    };
  
    return <img src={imgSrc} onError={handleError} {...props} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-extrabold text-gray-900"
          >
            Trending Page
          </motion.h1>
          <button
            onClick={() => setShowCreatePostModal(true)}
            className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md shadow-lg hover:bg-indigo-700 transition-colors"
          >
            Create Post
          </button>
        </div>

        <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="text-orange-500 w-8 h-8" />
              Featured Blogs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingBlogs.map((blog) => (
              <div 
                key={blog.id} 
                className="bg-white rounded-3xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <ImgWithFallback 
                  src={getThumbnail(blog)} 
                  alt={blog.title} 
                  className="w-full h-48 object-cover rounded-2xl mb-4" 
                />
                <span className="bg-purple-200 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">{blog.category}</span>
                <h3 className="text-xl font-bold mt-3 mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{blog.content}</p>
                <p className="text-gray-500 text-xs mb-4">Location: {blog.address}</p>
                <div className="flex items-center gap-4 text-gray-500">
                  <span
                    className={`flex items-center gap-1 transition-colors cursor-pointer ${blog.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    onClick={(e) => { e.stopPropagation(); handleLike(blog.id); }}
                  >
                    <Heart size={16} fill={blog.isLiked ? 'currentColor' : 'none'} /> {blog.upvotes}
                  </span>
                  <span
                    className="flex items-center gap-1 text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
                    onClick={(e) => { e.stopPropagation(); }}
                  >
                    <MessageCircle size={16} /> {blog.comments.length}
                  </span>
                  <span className="flex items-center gap-1 text-green-500">
                    <Repeat2 size={16} /> {blog.reposts}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <Share size={16} /> {blog.shares}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {['All', ...categoriesWithBlogs].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 shadow-md transform hover:scale-105
                  ${selectedCategory === category ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800 hover:bg-gray-200'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredBlogs.map(blog => (
              <div 
                key={blog.id} 
                className="bg-white rounded-3xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <ImgWithFallback 
                  src={getThumbnail(blog)} 
                  alt={blog.title} 
                  className="w-full h-48 object-cover rounded-2xl mb-4" 
                />
                <span className="bg-purple-200 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">{blog.category}</span>
                <h3 className="text-xl font-bold mt-3 mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{blog.content}</p>
                <p className="text-gray-500 text-xs mb-4">Location: {blog.address}</p>
                <div className="flex items-center gap-4 text-gray-500">
                  <span
                    className={`flex items-center gap-1 transition-colors cursor-pointer ${blog.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    onClick={(e) => { e.stopPropagation(); handleLike(blog.id); }}
                  >
                    <Heart size={16} fill={blog.isLiked ? 'currentColor' : 'none'} /> {blog.upvotes}
                  </span>
                  <span
                    className="flex items-center gap-1 text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
                    onClick={(e) => { e.stopPropagation(); }}
                  >
                    <MessageCircle size={16} /> {blog.comments.length}
                  </span>
                  <span className="flex items-center gap-1 text-green-500">
                    <Repeat2 size={16} /> {blog.reposts}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <Share size={16} /> {blog.shares}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </section>
      </div>
      <AnimatePresence>
        {showCreatePostModal && <CreatePostModal />}
      </AnimatePresence>
    </div>
  );
}
