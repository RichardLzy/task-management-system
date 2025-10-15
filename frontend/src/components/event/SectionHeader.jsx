const SectionHeader = ({ title, icon }) => (
    <div className="flex items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {icon && <span className="ml-2">{icon}</span>}
    </div>
);

export default SectionHeader;