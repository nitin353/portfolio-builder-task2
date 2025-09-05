import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../api";
import type { Portfolio } from "../types";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const defaults: Portfolio = {
  template: "templateA",
  hero: { name: "", title: "", tagline: "", profileImage: "" },
  about: { bio: "", email: "", phone: "", location: "", socials: [] },
  skills: [],
  services: [
    { title: "", description: "" },
    { title: "", description: "" },
    { title: "", description: "" },
  ],
  portfolio: [
    { title: "", image: "", description: "" },
    { title: "", image: "", description: "" },
    { title: "", image: "", description: "" },
  ],
  testimonials: [{ quote: "", author: "" }],
  blog: [{ title: "", summary: "", url: "" }],
  contact: { message: "", email: "", phone: "" },
};

export default function Create() {
  const q = useQuery();
  const navigate = useNavigate();
  const id = q.get("id");
  const template = q.get("template") as "templateA" | "templateB" | null;

  const { register, handleSubmit, setValue, reset } = useForm<Portfolio>({
    defaultValues: defaults,
  });

  useEffect(() => {
    if (template) setValue("template", template);
  }, [template]);

  useEffect(() => {
    if (id) {
      api.get<{ data: Portfolio }>(`/api/portfolios/${id}`).then((r) =>
        reset(r.data)
      );
    }
  }, [id]);

  const onSubmit = async (data: Portfolio) => {
    data.skills = (data as any).skillsCSV
      ? (data as any).skillsCSV
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean)
      : data.skills;
    const socialsCSV = (data as any).socialsCSV || "";
    data.about.socials = socialsCSV
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean);

    if (id) {
      const updated = await api.put<{ data: Portfolio }>(
        `/api/portfolios/${id}`,
        data
      );
      navigate(`/portfolio/${updated.data.id}`);
    } else {
      await api.post<{ data: Portfolio }>(`/api/portfolios`, data);
      navigate(`/professionals`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-10 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-5xl mx-auto space-y-8"
      >
        {/* Template */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
            Template
          </h2>
          <select
            className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-purple-400"
            {...register("template")}
          >
            <option value="templateA">Template A</option>
            <option value="templateB">Template B</option>
          </select>
        </div>

        {/* Hero + About */}
        <div className="card grid md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <div>
            <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
              Hero
            </h2>
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Name"
              {...register("hero.name")}
            />
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Title (e.g., Frontend Developer)"
              {...register("hero.title")}
            />
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Tagline"
              {...register("hero.tagline")}
            />
            <input
              className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Profile Image URL"
              {...register("hero.profileImage")}
            />
          </div>

          <div>
            <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
              About Me
            </h2>
            <textarea
              className="textarea w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              rows={5}
              placeholder="Bio"
              {...register("about.bio")}
            />
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Email"
              {...register("about.email")}
            />
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Phone"
              {...register("about.phone")}
            />
            <input
              className="input w-full mb-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Location"
              {...register("about.location")}
            />
            <input
              className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Socials (comma separated URLs)"
              {...register("socialsCSV" as any)}
            />
          </div>
        </div>

        {/* Skills */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
            Skills
          </h2>
          <input
            className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
            placeholder="Skills (comma separated, e.g., React,Node,Tailwind)"
            {...register("skillsCSV" as any)}
          />
        </div>

        {/* Services */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-6">
            Services (3)
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <input
                  className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  placeholder={`Service ${i + 1} Title`}
                  {...register(`services.${i}.title` as const)}
                />
                <textarea
                  className="textarea w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  rows={3}
                  placeholder="Description"
                  {...register(`services.${i}.description` as const)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-6">
            Portfolio (3 Projects)
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <input
                  className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  placeholder={`Project ${i + 1} Title`}
                  {...register(`portfolio.${i}.title` as const)}
                />
                <input
                  className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  placeholder="Image URL"
                  {...register(`portfolio.${i}.image` as const)}
                />
                <textarea
                  className="textarea w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  rows={3}
                  placeholder="Description"
                  {...register(`portfolio.${i}.description` as const)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
            Testimonials (1–3)
          </h2>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="grid md:grid-cols-2 gap-4 mb-3"
            >
              <input
                className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                placeholder={`Testimonial ${i + 1} Quote`}
                {...register(`testimonials.${i}.quote` as const)}
              />
              <input
                className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                placeholder="Author"
                {...register(`testimonials.${i}.author` as const)}
              />
            </div>
          ))}
        </div>

        {/* Blog */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
            Blog (optional)
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <input
                  className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  placeholder={`Post ${i + 1} Title`}
                  {...register(`blog.${i}.title` as const)}
                />
                <textarea
                  className="textarea w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  rows={2}
                  placeholder="Summary"
                  {...register(`blog.${i}.summary` as const)}
                />
                <input
                  className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
                  placeholder="URL"
                  {...register(`blog.${i}.url` as const)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="card bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="section-title text-xl font-bold text-purple-600 mb-4">
            Contact
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <textarea
              className="textarea md:col-span-3 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              rows={2}
              placeholder="Message"
              {...register("contact.message")}
            />
            <input
              className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Email"
              {...register("contact.email")}
            />
            <input
              className="input w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              placeholder="Phone"
              {...register("contact.phone")}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-end">
          <button
            className="btn bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-lg shadow-md hover:opacity-90 transition"
            type="submit"
          >
            {id ? "Update Profile" : "Save & List"}
          </button>
          <button
            className="btn bg-gray-200 text-gray-700 px-6 py-2 rounded-lg shadow-md hover:bg-gray-300 transition"
            type="button"
            onClick={() => navigate("/professionals")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
