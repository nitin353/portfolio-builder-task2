// frontend/src/templates/TemplateA.tsx
import type { Portfolio } from "../types";

export default function TemplateA({ data }: { data: Portfolio }) {
  return (
    <div className="space-y-20 max-w-6xl mx-auto px-6 py-12 bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      {/* Hero */}
      <section className="text-center">
        <div className="relative inline-block">
          <img
            src={data.hero.profileImage || "/profile.png"}
            alt={data.hero.name}
            className="w-40 h-40 rounded-full mx-auto ring-4 ring-indigo-500 shadow-2xl object-cover transform hover:scale-105 transition duration-300"
          />
        </div>
        <h1 className="text-5xl font-extrabold mt-6 text-gray-900 tracking-tight">
          {data.hero.name}
        </h1>
        <p className="text-2xl text-indigo-600 font-semibold mt-2">
          {data.hero.title}
        </p>
        <p className="text-gray-700 mt-3 italic">{data.hero.tagline}</p>
      </section>

      {/* About */}
      <section className="bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl p-8 border border-indigo-100">
        <h2 className="text-3xl font-bold mb-4 text-indigo-700">About Me</h2>
        <p className="text-gray-700 leading-relaxed">{data.about.bio}</p>
        <div className="mt-6 text-sm text-gray-600 space-y-2">
          <p>
            <strong>Email:</strong> {data.about.email}
          </p>
          <p>
            <strong>Phone:</strong> {data.about.phone}
          </p>
          <p>
            <strong>Location:</strong> {data.about.location}
          </p>
          {data.about.socials?.length > 0 && (
            <div className="flex gap-3 mt-3">
              {data.about.socials.map((url, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-medium hover:bg-indigo-200 transition"
                >
                  Social {i + 1}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Skills */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-xl">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {data.skills.map((s, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full bg-white/20 text-white font-medium text-sm shadow-sm hover:bg-white/30 transition"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-indigo-700">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {data.services.map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transform transition"
            >
              <h3 className="font-bold text-xl text-gray-900">{s.title}</h3>
              <p className="text-gray-600 mt-3">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-indigo-700">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {data.portfolio.map((p, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-1 transform transition overflow-hidden"
            >
              <img
                src={p.image || "/project.png"}
                alt={p.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900">{p.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {data.testimonials?.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-6 text-indigo-700">
            Testimonials
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.testimonials.map((t, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white shadow-lg italic hover:shadow-2xl transition border border-gray-100"
              >
                <p className="text-gray-700">“{t.quote}”</p>
                <p className="mt-4 font-semibold text-indigo-700">- {t.author}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Blog */}
      {data.blog?.length > 0 && (
        <section className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <h2 className="text-3xl font-bold mb-6 text-indigo-700">Blog</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.blog.map((b, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 shadow-md hover:shadow-2xl transition"
              >
                <h3 className="font-bold text-xl text-gray-900">{b.title}</h3>
                <p className="text-gray-600 mt-2">{b.summary}</p>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 font-semibold mt-4 block hover:underline"
                >
                  Read More →
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-indigo-100">{data.contact.message}</p>
        <div className="mt-5 text-sm space-y-2">
          <p>
            <strong>Email:</strong> {data.contact.email}
          </p>
          <p>
            <strong>Phone:</strong> {data.contact.phone}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-12">
        © 2025 Portfolio Builder
      </footer>
    </div>
  );
}
