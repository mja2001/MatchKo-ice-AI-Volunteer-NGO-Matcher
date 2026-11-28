import { SKILLS } from "./constants";

export default function SkillSelector({ selected, onToggle, search, onSearchChange }) {
  const filtered = SKILLS.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        Required skills
      </label>
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Type to search skills..."
        className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
      <div className="flex flex-wrap gap-2">
        {filtered.map((skill) => {
          const isSelected = selected.includes(skill);
          return (
            <button
              type="button"
              key={skill}
              onClick={() => onToggle(skill)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                isSelected
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-white text-slate-700 border-slate-300 hover:border-teal-400"
              }`}
            >
              {skill}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-slate-500 mt-2">
        The matcher uses these to rank volunteers. Add 1–6. ({selected.length}/6 selected)
      </p>
    </div>
  );
}
