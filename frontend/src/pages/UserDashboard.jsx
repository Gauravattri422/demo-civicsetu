import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, FileText, TrendingUp, Users, Settings, X, ChevronRight, Check, Clock, AlertCircle, MapPin, Heart, MessageCircle } from "lucide-react";

// Hardcoded sample data with Indian names
const userProfile = {
  name: "Rajesh Kumar",
  email: "rajesh.kumar@example.com",
  location: "Mumbai, Maharashtra",
  phone: "+91 98765 43210",
  memberSince: "Jan 15, 2024",
};

const myReports = [
  { id: 1, title: "Pothole near school", date: "Oct 10, 2025", status: "Pending", location: "Bandra, Mumbai" },
  { id: 2, title: "Streetlight not working", date: "Oct 12, 2025", status: "Completed", location: "Andheri, Mumbai" },
  { id: 3, title: "Overflowing garbage bin", date: "Oct 15, 2025", status: "In Progress", location: "Dadar, Mumbai" },
];

const issueTracking = [
  { id: 1, title: "Pothole near school", updates: ["Reported", "Under Review", "Assigned to Team", "In Progress"] },
  { id: 2, title: "Streetlight not working", updates: ["Reported", "Fixed"] },
  { id: 3, title: "Illegal Construction", updates: ["Reported"] }
];

const initialCommunityPosts = [
  { id: 1, user: "Priya Singh", content: "Water leakage in Sector 8. Please fix soon!", date: "Oct 20, 2025", likes: 5, comments: 2, isLiked: false },
  { id: 2, user: "Amit Patel", content: "Clean-up drive this Sunday at Central Park.", date: "Oct 18, 2025", likes: 12, comments: 0, isLiked: false },
  { id: 3, user: "Sara Khan", content: "New LED streetlights installed in Sector 5!", date: "Oct 17, 2025", likes: 20, comments: 4, isLiked: false },
];

const Dashboard = () => {
  const [activePage, setActivePage] = useState("overview");
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [communityPosts, setCommunityPosts] = useState(initialCommunityPosts);
  const [newPostContent, setNewPostContent] = useState('');
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newComment, setNewComment] = useState("");

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-600 bg-green-100";
      case "In Progress":
        return "text-yellow-600 bg-yellow-100";
      case "Pending":
      default:
        return "text-blue-600 bg-blue-100";
    }
  };

  const StatusIcon = ({ status }) => {
    switch (status) {
      case "Completed":
        return <Check size={16} />;
      case "In Progress":
        return <Clock size={16} />;
      case "Pending":
      default:
        return <AlertCircle size={16} />;
    }
  };

  const IssueTracker = ({ updates }) => {
    const steps = ["Reported", "Under Review", "Assigned to Team", "In Progress", "Fixed"];

    return (
      <div className="flex items-center justify-between mt-4">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300
              ${updates.includes(step) ? 'bg-[#00695c] text-white' : 'bg-gray-200 text-gray-500'}`}>
              {updates.includes(step) ? <Check size={16} /> : <div className="w-2 h-2 rounded-full bg-current"></div>}
            </div>
            <span className={`text-xs mt-2 text-center transition-colors duration-300
              ${updates.includes(step) ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
              {step}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const handleLike = (id) => {
    setCommunityPosts(posts => posts.map(post =>
      post.id === id ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 } : post
    ));
  };

  const handleComment = (id, comment) => {
    setCommunityPosts(posts => posts.map(post =>
      post.id === id ? { ...post, comments: post.comments + 1 } : post
    ));
    // Here you would typically handle the comment submission
    console.log(`Comment for post ${id}: ${comment}`);
    setShowCommentModal(false);
    setNewComment("");
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: communityPosts.length + 1,
      user: userProfile.name,
      content: newPostContent,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      likes: 0,
      comments: 0,
      isLiked: false,
    };
    setCommunityPosts(prevPosts => [newPost, ...prevPosts]);
    setNewPostContent("");
  };

  const Modal = ({ children, title, onClose }) => (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="bg-white rounded-3xl p-6 w-full max-w-xl relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-[#00695c]">{title}</h2>
        {children}
      </div>
    </motion.div>
  );

  const ProfileDetailsModal = () => (
    <Modal title="Change Profile Details" onClose={() => setShowProfileModal(false)}>
      <p className="text-sm text-gray-500 mb-4">View and edit your personal information.</p>
      <ul className="space-y-3">
        <li><strong>Name:</strong> {userProfile.name}</li>
        <li><strong>Email:</strong> {userProfile.email}</li>
        <li><strong>Location:</strong> {userProfile.location}</li>
        <li><strong>Phone:</strong> {userProfile.phone}</li>
      </ul>
    </Modal>
  );

  const PrivacyModal = () => (
    <Modal title="Manage Privacy" onClose={() => setShowPrivacyModal(false)}>
      <p className="text-sm text-gray-500 mb-4">Control who can see your reports and activity.</p>
      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-800">Public Profile</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" value="" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>
    </Modal>
  );

  const NotificationsModal = () => (
    <Modal title="Notification Preferences" onClose={() => setShowNotificationsModal(false)}>
      <p className="text-sm text-gray-500 mb-4">Choose how you get notified.</p>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-800">Email Notifications</span>
          <input type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-800">Push Notifications</span>
          <input type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" />
        </div>
      </div>
    </Modal>
  );

  const CommentModal = () => (
    <Modal title="Add a Comment" onClose={() => setShowCommentModal(false)}>
      <textarea
        className="w-full p-2 border rounded-md resize-none"
        rows="4"
        placeholder="Write your comment here..."
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
      ></textarea>
      <button
        onClick={() => handleComment(selectedPost.id, newComment)}
        className="mt-4 w-full bg-[#00695c] text-white py-2 rounded-lg font-bold hover:bg-[#3d9970] transition-colors"
      >
        Post Comment
      </button>
    </Modal>
  );

  const renderContent = () => {
    if (activePage === "overview") {
      return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold mb-4 text-[#00695c]">Overview</h2>
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <h3 className="text-xl font-bold mb-4 text-[#00695c]">My Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg shadow-inner">
                <p className="font-semibold text-gray-700">Full Name: <span className="text-gray-900 font-normal">{userProfile.name}</span></p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg shadow-inner">
                <p className="font-semibold text-gray-700">Email: <span className="text-gray-900 font-normal">{userProfile.email}</span></p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg shadow-inner md:col-span-2">
                <p className="font-semibold text-gray-700">Member Since: <span className="text-gray-900 font-normal">{userProfile.memberSince}</span></p>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSettingsModal(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-[#3d9970] text-white shadow-lg transition-all duration-300 hover:bg-[#327a5d]"
              >
                <Settings size={20} /> Change Settings
              </motion.button>
            </div>
          </div>
        </motion.div>
      );
    } else if (activePage === "issues") {
      return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold mb-4 text-[#00695c]">My Reports</h2>
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left rounded-lg overflow-hidden shadow-md">
                <thead className="bg-[#e0f2f1] text-[#00695c]">
                  <tr>
                    <th className="p-4 font-semibold">Title</th>
                    <th className="p-4 font-semibold">Location</th>
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {myReports.map(report => (
                    <motion.tr
                      key={report.id}
                      className="bg-white hover:bg-gray-50 transition-colors"
                      whileHover={{ scale: 1.01 }}
                    >
                      <td className="p-4">{report.title}</td>
                      <td className="p-4 flex items-center gap-2">
                        <MapPin size={16} className="text-gray-500" /> {report.location}
                      </td>
                      <td className="p-4">{report.date}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full flex items-center gap-1 ${getStatusColor(report.status)}`}>
                          <StatusIcon status={report.status} /> {report.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-[#00695c]">Issue Tracking</h2>
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <div className="space-y-6">
              {issueTracking.map(issue => (
                <motion.div
                  key={issue.id}
                  className="p-5 border-l-4 border-purple-500 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  whileHover={{ scale: 1.01 }}
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{issue.title}</h3>
                  <IssueTracker updates={issue.updates} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      );
    } else if (activePage === "corporations") {
      return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h2 className="text-2xl font-bold mb-4 text-[#00695c]">Community Posts</h2>
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <motion.form
              onSubmit={handlePostSubmit}
              className="bg-gray-100 p-4 rounded-xl shadow-inner mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <textarea
                className="w-full p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3d9970] resize-none"
                rows="3"
                placeholder="Share a new community update..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                required
              ></textarea>
              <div className="flex justify-end mt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#3d9970] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#327a5d] transition-colors"
                >
                  Post Update
                </motion.button>
              </div>
            </motion.form>
            <div className="space-y-6">
              {communityPosts.map(post => (
                <motion.div
                  key={post.id}
                  className="p-5 bg-gray-100 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-bold text-lg text-[#00695c]">{post.user}</div>
                    <div className="text-sm text-gray-500">{post.date}</div>
                  </div>
                  <p className="text-gray-800 leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-4 mt-4 text-gray-500">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 transition-colors ${post.isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
                    >
                      <Heart size={20} fill={post.isLiked ? 'currentColor' : 'none'} /> {post.likes}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => { setSelectedPost(post); setShowCommentModal(true); }}
                      className="flex items-center gap-1 transition-colors hover:text-blue-500"
                    >
                      <MessageCircle size={20} /> {post.comments}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 bg-[#00695c] text-white p-6 flex-shrink-0">
        <h1 className="text-3xl font-bold mb-10">Profile</h1>
        <nav className="flex flex-col gap-4">
          <motion.button
            onClick={() => setActivePage("overview")}
            className={`text-left flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 ${activePage === "overview" ? "bg-[#3d9970] text-white" : "hover:bg-[#3d9970]/50"}`}
            whileHover={{ scale: 1.02 }}
          >
            <User size={20} /> Overview
          </motion.button>
          <motion.button
            onClick={() => setActivePage("issues")}
            className={`text-left flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 ${activePage === "issues" ? "bg-[#3d9970] text-white" : "hover:bg-[#3d9970]/50"}`}
            whileHover={{ scale: 1.02 }}
          >
            <FileText size={20} /> Issues
          </motion.button>
          <motion.button
            onClick={() => setActivePage("corporations")}
            className={`text-left flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-colors duration-200 ${activePage === "corporations" ? "bg-[#3d9970] text-white" : "hover:bg-[#3d9970]/50"}`}
            whileHover={{ scale: 1.02 }}
          >
            <Users size={20} /> Corporations
          </motion.button>
        </nav>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10">
        {renderContent()}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showSettingsModal && (
          <Modal title="Account Settings" onClose={() => setShowSettingsModal(false)}>
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setShowSettingsModal(false); setShowProfileModal(true); }}
                className="w-full text-left p-4 bg-gray-50 rounded-lg shadow-inner flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div>
                  <h4 className="font-semibold text-gray-800">Change Profile Details</h4>
                  <p className="text-sm text-gray-500">Update your name, email, and phone number.</p>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setShowSettingsModal(false); setShowPrivacyModal(true); }}
                className="w-full text-left p-4 bg-gray-50 rounded-lg shadow-inner flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div>
                  <h4 className="font-semibold text-gray-800">Manage Privacy</h4>
                  <p className="text-sm text-gray-500">Control who can see your information.</p>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { setShowSettingsModal(false); setShowNotificationsModal(true); }}
                className="w-full text-left p-4 bg-gray-50 rounded-lg shadow-inner flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div>
                  <h4 className="font-semibold text-gray-800">Notification Preferences</h4>
                  <p className="text-sm text-gray-500">Set how you receive alerts and updates.</p>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </motion.button>
            </div>
          </Modal>
        )}
        {showProfileModal && <ProfileDetailsModal />}
        {showPrivacyModal && <PrivacyModal />}
        {showNotificationsModal && <NotificationsModal />}
        {showCommentModal && <CommentModal />}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;