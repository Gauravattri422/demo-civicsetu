import { Heart, MessageCircle, Repeat2, Share } from "lucide-react";

export default function TrendingCard({ blog, onLike }) {
  return (
    <div
      className="bg-white rounded-3xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      {blog.ImgComponent ? (
        <blog.ImgComponent className="w-full h-48 object-cover rounded-2xl mb-4" />
      ) : (
        <img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover rounded-2xl mb-4" />
      )}
      <span className="bg-purple-200 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">{blog.category}</span>
      <h3 className="text-xl font-bold mt-3 mb-2">{blog.title}</h3>
      <p className="text-gray-600 text-sm mb-2">{blog.content}</p>
      <p className="text-gray-500 text-xs mb-4">Location: {blog.address}</p>
      <div className="flex items-center gap-4 text-gray-500">
        <button
          type="button"
          aria-pressed={blog.isLiked}
          className={`flex items-center gap-1 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 rounded-md ${blog.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
          onClick={(e) => { e.stopPropagation(); onLike(blog.id); }}
        >
          <Heart size={16} fill={blog.isLiked ? 'currentColor' : 'none'} /> {blog.upvotes}
        </button>
        <span className="flex items-center gap-1 text-blue-500 hover:text-blue-600 transition-colors cursor-pointer">
          <MessageCircle size={16} /> {blog.comments?.length ?? 0}
        </span>
        <span className="flex items-center gap-1 text-green-500">
          <Repeat2 size={16} /> {blog.reposts}
        </span>
        <span className="flex items-center gap-1 text-gray-500">
          <Share size={16} /> {blog.shares}
        </span>
      </div>
    </div>
  );
}
