import {env} from "cloudflare:workers";
import {getChatGPTUser} from "../../chatgpt-auth";
import {sampleJobs,emptyProfile,stages,categories,jobTypes,workplaces} from "../../../lib/jobs";
export const dynamic="force-dynamic";
const json=(body:any,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}});
const fields="id, owner, title, company, location, type, workplace, category, salary, description, skills, created, status";
const appFields="id, user_id as userId, job_id as jobId, name, email, note, status, created";
async function state(user:Awaited<ReturnType<typeof getChatGPTUser>>){
 const db=env.DB!;
 const results=await db.prepare("SELECT "+fields+" FROM jobs ORDER BY created DESC").all();
 if(!user)return {user:null,profile:emptyProfile,jobs:[...results.results.filter((j:any)=>j.status==="Open"),...sampleJobs],saved:[],applications:[],received:[]};
 const id=user.userId;
 const [p,s,a,r]=await Promise.all([
 db.prepare("SELECT name,email,headline,location,skills,company,bio,resume_name AS resumeName FROM profiles WHERE user_id=?").bind(id).first(),
 db.prepare("SELECT job_id AS jobId FROM saved WHERE user_id=?").bind(id).all(),
 db.prepare("SELECT "+appFields+" FROM applications WHERE user_id=? ORDER BY created DESC").bind(id).all(),
 db.prepare("SELECT a.id,a.user_id AS userId,a.job_id AS jobId,a.name,a.email,a.note,a.status,a.created, COALESCE(p.resume_name,'') AS resumeName FROM applications a JOIN jobs j ON a.job_id=j.id LEFT JOIN profiles p ON a.user_id=p.user_id WHERE j.owner=? ORDER BY a.created DESC").bind(id).all()
 ]);
 const used=new Set(a.results.map((a:any)=>a.jobId));
 return {user:{id,name:user.displayName,email:user.email},profile:p||{...emptyProfile,name:user.displayName,email:user.email},jobs:[...results.results.filter((j:any)=>j.status==="Open"||j.owner===id||used.has(j.id)),...sampleJobs],saved:s.results.map((x:any)=>x.jobId),applications:a.results,received:r.results};
}
export async function GET(){try{return json(await state(await getChatGPTUser()))}catch(e){console.error(e);return json({error:"Could not load HireSync. Please retry."},500)}}
const str=(o:any,k:string,n=200)=>typeof o?.[k]==="string"?o[k].trim().slice(0,n):"";
export async function POST(req:Request){
 try{
 const user=await getChatGPTUser();if(!user)return json({error:"Sign in to continue."},401);
 const db=env.DB!,uid=user.userId;
 const body=await req.json() as any;
 const id=str(body,"jobId",100),action=str(body,"action");
 const job=()=>db.prepare("SELECT id, owner, status FROM jobs WHERE id=?").bind(id).first<any>();
 if(action==="save"){
  if(!sampleJobs.some(j=>j.id===id)&&!(await job()))return json({error:"Job not found."},404);
  if(body.value)await db.prepare("INSERT OR IGNORE INTO saved(user_id,job_id) VALUES(?,?)").bind(uid,id).run();
  else await db.prepare("DELETE FROM saved WHERE user_id=? AND job_id=?").bind(uid,id).run();
 }else if(action==="profile"){
  const p=body.profile||{},name=str(p,"name",100),email=str(p,"email",150);
  if(!name||!email.includes("@"))return json({error:"Enter your name and valid email."},400);
  await db.prepare("INSERT INTO profiles(user_id,name,email,headline,location,skills,company,bio) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET name=excluded.name,email=excluded.email,headline=excluded.headline,location=excluded.location,skills=excluded.skills,company=excluded.company,bio=excluded.bio").bind(uid,name,email,str(p,"headline"),str(p,"location"),str(p,"skills",500),str(p,"company"),str(p,"bio",2000)).run();
 }else if(action==="apply"){
  const real=await job(),example=sampleJobs.some(j=>j.id===id);
  if(!example&&(!real||real.status!=="Open"))return json({error:"This job is no longer available."},400);
  if(real?.owner===uid&&!body.practice)return json({error:"You cannot apply to your own listing."},400);
  const p=await db.prepare("SELECT name,email FROM profiles WHERE user_id=?").bind(uid).first<any>();
  const name=str(body,"name",100)||p?.name||user.displayName,email=str(body,"email",150)||p?.email||user.email;
  if(!name||!email.includes("@"))return json({error:"Enter valid application details."},400);
  const existing=await db.prepare("SELECT id FROM applications WHERE user_id=? AND job_id=?").bind(uid,id).first();
  if(existing)return json({error:"You already applied for this job."},409);
  await db.prepare("INSERT INTO applications(id,user_id,job_id,name,email,note,status,created) VALUES(?,?,?,?,?,?,?,?)").bind(crypto.randomUUID(),uid,id,name,email,str(body,"note",3000),"Applied",Date.now()).run();
 }else if(action==="withdraw"){
  await db.prepare("DELETE FROM applications WHERE id=? AND user_id=? AND status NOT IN ('Hired','Rejected')").bind(str(body,"applicationId",100),uid).run();
 }else if(action==="createJob"||action==="updateJob"){
  const j=body.job||{},title=str(j,"title"),company=str(j,"company"),location=str(j,"location"),type=str(j,"type"),workplace=str(j,"workplace"),category=str(j,"category"),salary=str(j,"salary"),description=str(j,"description",5000),skills=str(j,"skills",1000);
  if(!title||!company||!location||!description||!jobTypes.includes(type)||!workplaces.includes(workplace)||!categories.includes(category))return json({error:"Complete all required listing fields."},400);
  if(action==="createJob")await db.prepare("INSERT INTO jobs(id,owner,title,company,location,type,workplace,category,salary,description,skills,created,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(crypto.randomUUID(),uid,title,company,location,type,workplace,category,salary,description,skills,Date.now(),"Open").run();
  else {const owned=await job();if(!owned||owned.owner!==uid)return json({error:"Access denied."},403);await db.prepare("UPDATE jobs SET title=?,company=?,location=?,type=?,workplace=?,category=?,salary=?,description=?,skills=? WHERE id=? AND owner=?").bind(title,company,location,type,workplace,category,salary,description,skills,id,uid).run()}
 }else if(action==="toggleJob"){
 const owned=await job();if(!owned||owned.owner!==uid)return json({error:"Access denied."},403);
 await db.prepare("UPDATE jobs SET status=? WHERE id=? AND owner=?").bind(owned.status==="Open"?"Closed":"Open",id,uid).run();
 }else if(action==="deleteJob"){
  const owned=await job();if(!owned||owned.owner!==uid)return json({error:"Access denied."},403);
  if(await db.prepare("SELECT id FROM applications WHERE job_id=? LIMIT 1").bind(id).first())return json({error:"Close this listing instead; it has applications."},409);
  await db.batch([db.prepare("DELETE FROM saved WHERE job_id=?").bind(id),db.prepare("DELETE FROM jobs WHERE id=? AND owner=?").bind(id,uid)]);
 }else if(action==="status"){
  const status=str(body,"status");
  if(!stages.includes(status))return json({error:"Invalid status."},400);
  const appId=str(body,"applicationId",100);
  if(!await db.prepare("SELECT a.id FROM applications a JOIN jobs j ON a.job_id=j.id WHERE a.id=? AND j.owner=?").bind(appId,uid).first())return json({error:"Access denied."},403);
  await db.prepare("UPDATE applications SET status=? WHERE id=?").bind(status,appId).run();
 }else return json({error:"Unknown action."},400);
 return json(await state(user));
 }catch(e){console.error(e);return json({error:"Something went wrong. Please try again."},500)}
}
