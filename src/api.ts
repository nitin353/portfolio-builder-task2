export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function http(method:string, path:string, body?:any){
  const res = await fetch(`${API_URL}${path}`, {
    method, headers:{ "Content-Type":"application/json" },
    body: body? JSON.stringify(body): undefined
  });
  if(!res.ok) throw new Error(await res.text());
  return res.json();
}
export const api = {
  get: <T>(p:string)=> http("GET", p) as Promise<T>,
  post: <T>(p:string,b:any)=> http("POST", p, b) as Promise<T>,
  put:  <T>(p:string,b:any)=> http("PUT", p, b) as Promise<T>,
};
