import { LOCATIONS } from "./constants";
import SkillSelector from "./SkillSelector";

export default function NeedForm({ form, update, skillSearch, setSkillSearch, toggleSkill, onSubmit, error }) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Organization */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-900">Organization</h2>
        <p className="text-sm text-slate-500 mt-0.5 mb-5">Who is posting this need?</p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="org_name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Organization name
            </label>
            <input
              id="org_name"
              required
              value={form.orgName}
              onChange={(e) => update("orgName", e.target.value)}
              placeholder="e.g. Klub mladých Košice"
              className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div>
            <label htmlFor="org_contact" className="block text-sm font-medium text-slate-700 mb-1.5">
              Contact email
            </label>
            <input
              id="org_contact"
              type="email"
              required
              value={form.contactEmail}
              onChange={(e) => update("contactEmail", e.target.value)}
              placeholder="info@yourorg.sk"
              className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
        </div>
      </section>

      {/* The need */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-900">The need</h2>
        <p className="text-sm text-slate-500 mt-0.5 mb-5">What do you need help with?</p>

        <div className="space-y-5">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1.5">
              Title
            </label>
            <input
              id="title"
              required
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Weekend English camp helpers"
              className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              id="description"
              required
              rows={4}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the task, who you're helping, and what volunteers will do."
              className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          <SkillSelector
            selected={form.skills}
            onToggle={toggleSkill}
            search={skillSearch}
            onSearchChange={setSkillSearch}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="people" className="block text-sm font-medium text-slate-700 mb-1.5">
                People needed
              </label>
              <input
                id="people"
                type="number"
                min={1}
                max={100}
                value={form.peopleNeeded}
                onChange={(e) => update("peopleNeeded", Number(e.target.value) || 1)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1.5">
                Location
              </label>
              <select
                id="location"
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1.5">
              Event date (optional)
            </label>
            <input
              id="date"
              type="date"
              value={form.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>
      </section>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <p className="text-sm text-slate-500">
        Posting is instant. Matching runs automatically.
      </p>

      <button
        type="submit"
        className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
      >
        Post & match
      </button>
    </form>
  );
}
