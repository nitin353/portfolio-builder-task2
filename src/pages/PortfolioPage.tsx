import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";
import type { Portfolio } from "../types";
import TemplateA from "../templates/TemplateA.tsx";
import TemplateB from "../templates/TemplateB.tsx";

export default function PortfolioPage(){
  const { id } = useParams();
  const [data, setData] = useState<Portfolio|null>(null);

  useEffect(()=>{
    api.get<{data:Portfolio}>(`/api/portfolios/${id}`).then(r=> setData(r.data));
  },[id]);

  if(!data) return <div>Loading...</div>;
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{data.hero.name}</h1>
        <Link className="btn" to={`/create?id=${data.id}`}>Edit Profile</Link>
      </div>
      {data.template === "templateA" ? <TemplateA data={data} /> : <TemplateB data={data} />}
    </div>
  );
}
