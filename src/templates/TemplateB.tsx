// frontend/src/templates/TemplateB.tsx
import type { Portfolio } from "../types";

export default function TemplateB({ data }: { data: Portfolio }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-20 bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center py-20 rounded-3xl shadow-xl">
        <div className="relative inline-block mb-6">
          <img
            src={data.hero.profileImage || "/profile.png"}
            alt={data.hero.name}
            className="w-40 h-40 rounded-full mx-auto ring-4 ring-white shadow-lg"
          />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight">{data.hero.name}</h1>
        <p className="text-2xl font-light mt-2">{data.hero.title}</p>
        <p className="mt-4 max-w-2xl mx-auto text-lg opacity-90 italic">{data.hero.tagline}</p>
      </section>

      {/* About */}
      <section className="bg-white shadow-md rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-semibold text-purple-700 mb-4">About Me</h2>
        <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">{data.about.bio}</p>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {data.skills.map((s, i) => (
            <span
              key={i}
              className="px-5 py-2 rounded-full bg-pink-100 text-pink-700 font-medium text-sm shadow-sm hover:bg-pink-200"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      {data.services.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.services.map((s, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition text-center"
              >
                <h3 className="font-bold text-lg text-gray-900">{s.title}</h3>
                <p className="text-gray-600 mt-2">{s.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="font-bold text-lg text-gray-900">{exp.role}</h3>
                <p className="text-purple-600 font-medium">{exp.company}</p>
                <p className="text-gray-500 text-sm">{exp.duration}</p>
                <p className="text-gray-600 mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Education</h2>
          <div className="space-y-6">
            {data.education.map((edu, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="font-bold text-lg text-gray-900">{edu.degree}</h3>
                <p className="text-purple-600 font-medium">{edu.institution}</p>
                <p className="text-gray-500 text-sm">{edu.duration}</p>
                <p className="text-gray-600 mt-2">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Portfolio */}
      {data.portfolio.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.portfolio.map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={p.image || "/project.png"}
                  alt={p.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900">{p.title}</h3>
                  <p className="text-gray-600 mt-1 text-sm">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {data.testimonials.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white shadow-md rounded-2xl p-6 text-center"
              >
                <p className="italic text-gray-600">“{t.quote}”</p>
                <p className="mt-3 font-semibold text-gray-900">— {t.author}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Blog */}
      {data.blog.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-purple-700 mb-6 text-center">Blog</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {data.blog.map((b, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <h3 className="font-bold text-xl text-gray-900">{b.title}</h3>
                <p className="text-gray-600 mt-2">{b.summary}</p>
                {b.url && (
                  <a
                    href={b.url}
                    className="inline-block mt-3 text-pink-600 font-medium hover:underline"
                  >
                    Read more →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      {data.contact && (
        <section className="bg-purple-600 text-white rounded-3xl p-10 text-center shadow-xl">
          <h2 className="text-3xl font-semibold mb-6">Get in Touch</h2>
          <p className="text-lg">{data.contact.email}</p>
          {data.contact.phone && <p className="mt-2">{data.contact.phone}</p>}
          <div className="flex justify-center gap-6 mt-4">
            {data.contact.socials?.map((s, i) => (
              <a
                key={i}
                href={s.url}
                className="text-white hover:text-pink-200 font-medium underline"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
