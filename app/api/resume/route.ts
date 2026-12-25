import {env} from "cloudflare:workers";
import {getChatGPTUser} from "../../chatgpt-auth";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 const user=await getChatGPTUser();if(!user)return Response.json({error:"Sign in first."},{status:401});
 try{
 const f=(await req.formData()).get("resume");
 if(!(f instanceof File)||f.size===0||f.size>5*1024*1024||!f.name.toLowerCase().endsWith(".pdf")||f.type!=="application/pdf")return Response.json({error:"Choose a PDF resume up to 5 MB."},{status:400});
 const b=await f.arrayBuffer();if(new TextDecoder().decode(b.slice(0,5))!=="%PDF-")return Response.json({error:"Invalid PDF file."},{status:400});
 const filename=f.name.replace(/[^a-zA-Z0-9._ -]/g,"_").slice(0,120);
 await env.BUCKET!.put("resume/"+user.userId,b,{httpMetadata:{contentType:"application/pdf"}});
 await env.DB!.prepare("INSERT INTO profiles(user_id,name,email,resume_name) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET resume_name=excluded.resume_name").bind(user.userId,user.displayName,user.email,filename).run();
 return Response.json({name:filename});
 }catch(e){console.error(e);return Response.json({error:"Upload failed. Please retry."},{status:500})}
}
export async function GET(req:Request){
 const user=await getChatGPTUser();if(!user)return new Response("Sign in required",{status:401});
 const applicant=new URL(req.url).searchParams.get("applicant")||user.userId;
 if(applicant!==user.userId&&!await env.DB!.prepare("SELECT a.id FROM applications a JOIN jobs j ON a.job_id=j.id WHERE a.user_id=? AND j.owner=? LIMIT 1").bind(applicant,user.userId).first())return new Response("Access denied",{status:403});
 const f=await env.BUCKET!.get("resume/"+applicant);
 if(!f)return new Response("Resume not found",{status:404});
 return new Response(f.body,{headers:{"Content-Type":"application/pdf","Content-Disposition":"attachment; filename=resume.pdf","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
