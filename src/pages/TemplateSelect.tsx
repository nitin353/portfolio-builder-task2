import { Link, useNavigate } from "react-router-dom";

export default function TemplateSelect() {
  const navigate = useNavigate();
  const templates = [
    { 
      id: "templateA", 
      name: "Template A", 
      desc: "Clean with sidebar",
      preview: "https://s3-alpha.figma.com/hub/file/2756242010/e8c29b95-9de0-4ff3-9c17-e4fe681be50a-cover.png"
    },
    { 
      id: "templateB", 
      name: "Template B", 
      desc: "Bold centered hero",
      preview: "https://s3-alpha.figma.com/hub/file/1455794592/83534402-12ad-483b-9f80-2871da719747-cover.png" // replace with your own URL
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {templates.map((t) => (
        <div 
          className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition" 
          key={t.id}
        >
          {/* Preview Image */}
          <div className="h-40 mb-4 overflow-hidden rounded-xl border border-gray-200">
            <img
              src={t.preview}
              alt={`${t.name} preview`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Template Info */}
          <h3 className="font-semibold text-lg">{t.name}</h3>
          <p className="text-sm text-gray-600 mb-4">{t.desc}</p>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={() => navigate(`/create?template=${t.id}`)}
            >
              Use Template
            </button>
            <Link
              className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              to="/professionals"
            >
              View Examples
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
