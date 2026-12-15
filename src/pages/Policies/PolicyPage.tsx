import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FooterSection } from '../../sections/Footer/FooterSection'
type Kind='privacy'|'terms'|'refunds'
const policies={
 privacy:{title:'Privacy policy',sections:[
 ['Information you choose to share','The enquiry form asks for your name, email address and project details. Phone, company, budget, services and package selection are optional. The form prepares a message for your review. It does not send the enquiry automatically.'],
 ['Email and WhatsApp','If you choose to send your enquiry, your selected email application or WhatsApp opens with the information you have entered. Those services have their own privacy practices.'],
 ['Items to confirm before publication','Zync Socials must confirm its data retention, hosting and analytics practices, third-party processors, handling of access and deletion requests, and privacy contact. This preview is not a complete or approved privacy policy.']]},
 terms:{title:'Terms of service',sections:[
 ['Enquiries and scope','The website displays examples of creative services and packages. An enquiry is a request to discuss a project, not a completed purchase or a confirmed booking.'],
 ['Items to confirm before publication','The studio must approve the terms governing quotations, deliverables, revisions, timelines, intellectual property, payment arrangements, liability and dispute resolution. No unconfirmed commercial terms are stated here.']]},
 refunds:{title:'Cancellations and refunds',sections:[
 ['Project arrangements','This website offers enquiry and quotation requests, rather than a checkout or payment facility.'],
 ['Items to confirm before publication','Zync Socials must approve its cancellation, deposit, refund and rescheduling rules for individual projects and monthly retainers. No refund entitlement, deadline or charge is represented as agreed in this draft.']]}
}
export function PolicyPage({kind}:{kind:Kind}){
 const policy=policies[kind]
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[kind])
 return <><main id="main-content" className="zs-policy-page"><Link to="/">← Home</Link><br/><span className="zs-policy-draft">Preview draft / owner approval required</span><h1>{policy.title}</h1>{policy.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}<h2>Contact</h2><p>For questions, contact Zync Socials at <a href="mailto:zyncsocials@gmail.com">zyncsocials@gmail.com</a>, or visit the <Link to="/contact">contact page</Link>.</p></main><FooterSection/></>
}
