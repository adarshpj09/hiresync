export type Job={id:string;owner:string;title:string;company:string;location:string;type:string;workplace:string;category:string;salary:string;description:string;skills:string;created:number;status:string};
export const categories=["Engineering","Design","Data & AI","Marketing","Product","Business"];
export const jobTypes=["Full-time","Internship","Part-time","Contract"];
export const workplaces=["Remote","Hybrid","On-site"];
export const stages=["Applied","Reviewing","Shortlisted","Interview","Hired","Rejected"];
const now=1766620800000; 
const sample=(id:string,title:string,company:string,location:string,type:string,workplace:string,category:string,salary:string,description:string,skills:string,days:number):Job=>({id:'example-'+id,owner:'example',title,company,location,type,workplace,category,salary,description,skills,created:now-days*86400000,status:"Open"});
export const sampleJobs=[
 sample("1","Frontend Developer","Studio North","Bengaluru, India","Full-time","Hybrid","Engineering","₹8–14 LPA","Build thoughtful, accessible web experiences with a small product team. Collaborate with designers, contribute reusable components, and ship reliable features to production. We value curiosity, ownership and clear communication.","React, TypeScript, CSS",0),
 sample("2","Product Designer","Forma Labs","Mumbai, India","Full-time","Remote","Design","₹10–18 LPA","Help shape the next generation of digital products. Turn customer insights into intuitive experiences, prototype ideas, and work closely with engineering to bring them to life.","Figma, UI/UX, Prototyping",1),
 sample("3","Data Analyst Intern","Orbit Analytics","Pune, India","Internship","Hybrid","Data & AI","₹20–30k / mo","Explore datasets, build dashboards and communicate practical business insights. Join a mentoring-focused analytics team and develop your SQL and Python skills.","Python, SQL, Excel",1),
 sample("4","Backend Engineer","Nexa Cloud","Hyderabad, India","Full-time","Remote","Engineering","₹12–20 LPA","Design reliable APIs and data services. Work on scalable backend systems, write meaningful tests, and improve developer experience across the platform.","Node.js, PostgreSQL, REST APIs",2),
 sample("5","QA Engineer Intern","Clearpath Systems","Pune, India","Internship","On-site","Engineering","₹15–25k / mo","Create test plans, investigate defects, and automate key customer journeys. Partner with engineers to improve the quality of every release.","Testing, Playwright, Postman",3),
 sample("6","Growth Marketing Associate","Bloom Collective","Delhi, India","Full-time","Hybrid","Marketing","₹6–10 LPA","Plan experiments, analyse campaign performance and help our brand reach the right people. Learn from a cross-functional growth team.","SEO, Analytics, Content",4),
 sample("7","AI / ML Engineer","Vector Works","Bengaluru, India","Full-time","Remote","Data & AI","₹15–25 LPA","Build practical machine learning solutions, evaluate models, and help deploy data-driven features. Work closely with product and infrastructure teams.","Python, ML, PyTorch",5),
 sample("8","Associate Product Manager","Fieldwork","Mumbai, India","Full-time","Hybrid","Product","₹9–15 LPA","Turn research into product priorities, document requirements and coordinate feature delivery. Bring empathy, analytical thinking and a bias for action.","Product Strategy, Research, Analytics",6)
];
export type Profile={name:string;email:string;headline:string;location:string;skills:string;company:string;bio:string;resumeName:string};
export type Application={id:string;userId:string;jobId:string;name:string;email:string;note:string;status:string;created:number;resumeName?:string};
export type State={user:{id:string;name:string;email:string}|null;profile:Profile;jobs:Job[];saved:string[];applications:Application[];received:Application[]};
export const emptyProfile:Profile={name:"",email:"",headline:"",location:"",skills:"",company:"",bio:"",resumeName:""};
