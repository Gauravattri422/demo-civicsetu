import { motion } from 'framer-motion';

export default function LeaderboardRow({ user, index, BadgeIcon }) {
  return (
    <motion.tr
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="transform transition-all duration-300 hover:bg-muted/50 hover:scale-[1.01]"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-foreground font-bold">{user.rank}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <img className="h-10 w-10 rounded-full" src={user.imageUrl} alt={user.name} />
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-foreground">{user.name}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-foreground">{user.points}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-foreground">{user.problems}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
        <div className="flex gap-2">
          {user.badges.map((badge, badgeIndex) => (
            <BadgeIcon key={badgeIndex} badge={badge} />
          ))}
        </div>
      </td>
    </motion.tr>
  );
}
