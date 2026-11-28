import { useState } from "react";
import NeedForm from "./NeedForm";

const emptyForm = {
  orgName: "",
  contactEmail: "",
  title: "",
  description: "",
  skills: [],
  peopleNeeded: 1,
  location: "Košice",
  eventDate: "",
};

export default function PostANeedPage() {
  const [form, setForm] = useState(emptyForm);
  const [skillSearch, setSkillSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const toggleSkill = (skill) => {
    setForm((prev) => {
      const has = prev.skills.includes(skill);
      if (has) return { ...prev, skills: prev.skills.filter((s) => s !== skill) };
      if (prev.skills.length >= 6) return prev;
      return { ...prev, skills: [...prev.skills, skill] };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.skills.length < 1) {
      setError("Please select at least 1 required skill.");
      return;
    }
    console.log("Need posted:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
          <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Need posted</h1>
          <p className="text-slate-600 mb-6">
            Matching is running automatically. You’ll see ranked volunteers based on skills, location, and availability.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                setSubmitted(false);
                setForm(emptyForm);
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-5 py-2.5 rounded-lg"
            >
              Post another need
            </button>
            <a href="/" className="border border-slate-300 text-slate-700 font-medium px-5 py-2.5 rounded-lg hover:bg-slate-50">
              Back home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="font-bold text-xl text-slate-900">
            Match<span className="text-teal-600">Košice</span>
          </a>
          <nav className="hidden sm:flex gap-6 text-sm text-slate-600">
            <a href="/" className="hover:text-slate-900">Home</a>
            <a href="/post-a-need" className="text-teal-600 font-medium">Post a Need</a>
            <a href="/find-volunteers" className="hover:text-slate-900">Find Volunteers</a>
            <a href="/browse-needs" className="hover:text-slate-900">Browse Needs</a>
            <a href="/impact" className="hover:text-slate-900">Impact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <a href="/" className="text-sm text-teal-600 hover:underline mb-4 inline-block">← Back home</a>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Post a need</h1>
        <p className="mt-2 text-slate-600">
          Tell us what your organization needs. Our AI will instantly match you with suitable volunteers.
        </p>

        <div className="mt-8">
          <NeedForm
            form={form}
            update={update}
            skillSearch={skillSearch}
            setSkillSearch={setSkillSearch}
            toggleSkill={toggleSkill}
            onSubmit={handleSubmit}
            error={error}
          />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-slate-500">
          <div className="font-semibold text-slate-900 mb-1">
            Match<span className="text-teal-600">Košice</span>
          </div>
          <p>AI-powered matching of volunteers and NGOs across Košice and Eastern Slovakia.</p>
          <p className="mt-4">© 2026 MatchKošice — a community prototype for Eastern Slovakia.</p>
        </div>
      </footer>
    </div>
  );
}
