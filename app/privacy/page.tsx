import type { Metadata } from "next";
import { LegalPage, ProjectContact } from "../../components/legal-page";
export const metadata:Metadata={title:"Privacy Policy | HireSync",description:"How HireSync uses and protects information."};
export default function Privacy(){return <LegalPage title="Privacy Policy">
 <p>HireSync is a portfolio recruitment platform for discovering jobs, saving opportunities, tracking applications, and managing job postings. This notice describes the information processed by the current service.</p>
 <h2>Information we collect</h2>
 <ul><li><strong>Account information:</strong> when you sign in through ChatGPT, HireSync receives an account identifier, email address and, if available, your display name.</li><li><strong>Profile information:</strong> the name, contact email, headline, location, skills, company and bio you choose to provide.</li><li><strong>Recruitment information:</strong> saved jobs, job postings, applications, cover notes, submission times and application statuses.</li><li><strong>Resume:</strong> a PDF you choose to upload, including its contents and file name.</li><li><strong>Local preferences:</strong> your light or dark theme preference is saved in your browser.</li></ul>
 <h2>How your information is used</h2>
 <p>We use this information to sign you in, maintain your personal workspace, display job postings, save job preferences, submit and track applications, and allow recruiters to manage applications to their own postings.</p>
 <h2>When information is visible to others</h2>
 <p>Open job postings are publicly visible. When you apply to a recruiter’s posting, that recruiter can view your application name, contact email, cover note, submission date and status. If you upload a resume, recruiters whose listings you have applied to can download it. Practice applications to clearly marked fictional listings are not sent to a real employer.</p>
 <h2>Storage and service providers</h2>
 <p>The service uses ChatGPT Sites for authentication and hosting, Cloudflare D1 for structured records, and Cloudflare R2 for resume files. Application access is checked on the server. These providers process data as needed to operate the service; their own privacy notices may also apply. HireSync does not currently offer an external job-board integration or an AI resume-analysis service.</p>
 <h2>Data retention and your choices</h2>
 <p>Records remain stored while they are used to provide the service or until removed. You may edit your profile, remove saved jobs, replace your resume and withdraw eligible applications. Recruiters can close or delete eligible postings. HireSync does not yet provide a self-service account deletion control or a fixed automatic retention period. Please contact the maintainer to request access, correction or deletion of information. Copies previously downloaded by a recruiter may remain with that recruiter.</p>
 <h2>Security and responsible use</h2>
 <p>Access checks are intended to limit private records and resumes to the account holder and authorized recruiters. No online service can guarantee absolute security. As this is a portfolio project, avoid uploading sensitive information or documents that are not necessary for recruitment.</p>
 <h2>Contact</h2><ProjectContact/>
 </LegalPage>}
