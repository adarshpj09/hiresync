import type { Metadata } from "next";
import { LegalPage, ProjectContact } from "../../components/legal-page";
export const metadata:Metadata={title:"Terms of Use | HireSync",description:"Terms for using the HireSync recruitment platform."};
export default function Terms(){return <LegalPage title="Terms of Use">
 <p>These terms describe the permitted use of HireSync, a portfolio recruitment platform that allows candidates and recruiters to explore jobs and manage applications.</p>
 <h2>1. Use of the platform</h2>
 <p>You may browse available listings, create a profile, save opportunities, submit applications and, when acting as a recruiter, publish and manage job postings. HireSync requires sign-in for actions that store account information or modify records.</p>
 <h2>2. Candidate responsibilities</h2>
 <p>Provide accurate information, upload only materials you have permission to share, and apply only to opportunities that you are interested in or to clearly identified sample opportunities for testing. Do not upload unrelated confidential or sensitive information.</p>
 <h2>3. Recruiter responsibilities</h2>
 <p>Only publish legitimate, accurate postings that you are authorized to advertise. Use applicant information only for the relevant hiring process and handle downloaded resumes responsibly. Do not publish discriminatory, misleading, fraudulent or unlawful listings, request payment for jobs, or use the platform to harvest personal information or send spam.</p>
 <h2>4. Sample listings and hiring outcomes</h2>
 <p>Listings marked as samples are fictional and intended for demonstration. Applications to sample listings are not sent to real employers. HireSync does not verify every recruiter, guarantee that a listing is genuine, act as an employment agency, guarantee interviews or offers, or make hiring decisions. Independently verify real employers and job offers before sharing information.</p>
 <h2>5. Availability and safety</h2>
 <p>HireSync is provided as a portfolio project and may be changed, interrupted or discontinued. Do not attempt to access another person's account or records, interfere with the service, upload harmful files, or circumvent access controls.</p>
 <h2>6. Your information</h2>
 <p>For details on what is collected, how it is used, who may see it, and your choices, read the <a href="/privacy">Privacy Policy</a>.</p>
 <h2>7. Contact and reports</h2><ProjectContact/>
 </LegalPage>}
