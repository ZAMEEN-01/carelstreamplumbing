"use client";
import {useState} from "react";
const services=[
 "Sump Pump Repair",
 "Sump Pump Replacement",
 "Sump Pump Installation",
 "Sewage Ejector Pump Repair",
 "Sewage Ejector Pump Replacement",
 "Sewage Ejector Pump Installation",
 "Basement Bathroom Plumbing",
 "Basement Backwater Valve Installation",
 "Other Basement Plumbing Issue"
];
export default function ContactForm(){
 const [status,setStatus]=useState("");
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  const email=process.env.NEXT_PUBLIC_LEAD_EMAIL;
  if(!email){setStatus("Your form is ready, but email delivery has not been connected yet. Please call (309) 505-8068 for now.");return;}
  const data=new FormData(e.currentTarget);
  const subject=encodeURIComponent("New plumbing service enquiry - Carol Stream Sump Pump");
  const body=encodeURIComponent(
   "Name: "+data.get("name")+"\nPhone: "+data.get("phone")+"\nEmail: "+data.get("email")+"\nService: "+data.get("service")+"\nZIP Code: "+data.get("zip")+"\nIssue details: "+data.get("message")
  );
  window.location.href="mailto:"+email+"?subject="+subject+"&body="+body;
  setStatus("Your email app should open with the enquiry details ready to send.");
 }
 return <section className="lead-form-section" id="service-enquiry"><div className="lead-form-heading"><p className="eyebrow dark">REQUEST SERVICE INFORMATION</p><h2>Tell us what you need help with.</h2><p>Share a few details about your plumbing issue. Select the service you are interested in and provide a number where you can be reached.</p></div><form className="lead-form" onSubmit={submit}><div className="form-grid"><label>Full Name <span>*</span><input name="name" type="text" autoComplete="name" placeholder="Your full name" required/></label><label>Phone Number <span>*</span><input name="phone" type="tel" autoComplete="tel" placeholder="e.g. (630) 555-0123" required/></label><label>Email Address<input name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label><label>ZIP Code <span>*</span><input name="zip" inputMode="numeric" autoComplete="postal-code" placeholder="Carol Stream ZIP code" required/></label><label className="form-full">Service Required <span>*</span><select name="service" defaultValue="" required><option value="" disabled>Select a plumbing service</option>{services.map(service=><option key={service} value={service}>{service}</option>)}</select></label><label className="form-full">Describe Your Plumbing Issue <span>*</span><textarea name="message" rows={5} placeholder="Tell us what is happening, when it started, and whether water or wastewater is backing up." required/></label></div><div className="form-submit-row"><button className="btn btn-orange" type="submit">Submit Service Enquiry <span>→</span></button><p>By submitting, you agree that your enquiry may be used to respond to your request.</p></div>{status&&<p className="form-status" role="status">{status}</p>}</form></section>
}
