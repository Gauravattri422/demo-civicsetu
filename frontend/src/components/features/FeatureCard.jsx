export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-xl border border-emerald-100 bg-white/90 shadow-sm hover:shadow-md transition p-4">
      <Icon className="text-emerald-600 w-6 h-6" />
      <h3 className="text-base font-semibold text-emerald-900 mt-2">{title}</h3>
      <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
