"use client";
import {useEffect, type ReactNode} from "react";
import {ArrowLeft, BriefcaseBusiness} from "lucide-react";
export function LegalPage({title, children}:{title:string;children:ReactNode}){
 useEffect(()=>{try{document.documentElement.dataset.theme=localStorage.getItem("hiresync-theme")==="dark"?"dark":"light"}catch{}},[]);
 return <div className="legalShell"><header className="legalHeader"><a href="/" className="legalBrand"><BriefcaseBusiness size={23}/> HireSync</a><a href="/" className="secondary compact"><ArrowLeft size={16}/> Back to HireSync</a></header><main className="legalMain"><h1>{title}</h1><p className="legalDate">Last updated 25 December 2026</p><article>{children}</article></main><footer className="siteFooter"><span>© {new Date().getFullYear()} HireSync</span><nav aria-label="Legal links"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Use</a></nav></footer></div>
}
export function ProjectContact(){return <p>For privacy requests, questions or reports about HireSync, email <a href="mailto:adxrsh09@gmail.com">adxrsh09@gmail.com</a>. Please avoid sending unnecessary sensitive information. You can also find the project at <a href="https://github.com/adarshpj09/hiresync" target="_blank" rel="noreferrer">github.com/adarshpj09/hiresync</a>; do not include personal information in public issues.</p>}
