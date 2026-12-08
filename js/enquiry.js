/* Internetworking Solutions enquiry workflow: field names match both EmailJS templates. */
(() => {
"use strict";
const CONFIG={serviceId:"service_3gwhh2g",publicKey:"GnmCBmRqTNAZnYtY1",notificationTemplate:"template_5h3nvaj",confirmationTemplate:"template_88rjpqj",businessName:"Internetworking Solutions Ltd",inbox:"info@internetworkingsolutions.cc"};
document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("contact-form"); if(!form)return;
 const button=document.getElementById("contact-submit"),status=document.getElementById("contact-form-status");
 let sending=false;
 const field=n=>form.querySelector('[name="'+n+'"]');
 const value=n=>{const el=field(n);return el?String(el.value||"").trim():"";};
 const message=(text,state)=>{if(status){status.textContent=text;status.dataset.state=state;status.className="form-status "+state;}};
 const busy=flag=>{if(button){button.disabled=flag;button.textContent=flag?"Sending your request...":"Submit Project Request";}};
 if(!window.emailjs||typeof emailjs.sendForm!=="function"||typeof emailjs.send!=="function"||typeof emailjs.init!=="function"){
  message("The enquiry service is temporarily unavailable. Please email "+CONFIG.inbox+" or call +254 724 367535.","error");return;
 }
 form.addEventListener("submit",async event=>{
  event.preventDefault();if(sending)return;
  if(!form.checkValidity()){form.reportValidity();return;}
  if(value("website")){form.reset();message("Your request could not be processed. Please try again.","error");return;}
  if(!navigator.onLine){message("You appear to be offline. Check your connection and try again.","error");return;}
  const customerEmail=value("email");if(!customerEmail){field("email")?.focus();message("Please enter a valid email address for your confirmation.","error");return;}
  sending=true;busy(true);message("Sending your enquiry to "+CONFIG.businessName+"...","loading");
  const params={name:value("name"),company:value("company"),phone:value("phone"),email:customerEmail,service:value("service"),project_type:value("project_type"),project_size:value("project_size"),project_location:value("project_location"),budget:value("budget"),timeline:value("timeline"),message:value("message"),business_name:CONFIG.businessName,title:"New project enquiry - "+CONFIG.businessName,source_website:"Internetworking Solutions Website",user_email:customerEmail,to_email:customerEmail};
  try{
   window.emailjs.init({publicKey:CONFIG.publicKey});
   const notification=await window.emailjs.sendForm(CONFIG.serviceId,CONFIG.notificationTemplate,form);
   if(!notification||notification.status!==200)throw new Error("Business notification was not accepted by EmailJS.");
   let confirmationSent=false;
   try{
    await new Promise(resolve=>window.setTimeout(resolve,1100));
    window.emailjs.init({publicKey:CONFIG.publicKey});
    const confirmation=await window.emailjs.send(CONFIG.serviceId,CONFIG.confirmationTemplate,params);
    confirmationSent=!!confirmation&&confirmation.status===200;
   }catch(error){console.error("Customer confirmation failed:",{status:error.status||"Unavailable",text:error.text||"No additional details",message:error.message||"Unknown error"});}
   message(confirmationSent?"Thank you. Your enquiry has been sent successfully, and a confirmation email has been sent to "+customerEmail+".":"Your enquiry has been received by "+CONFIG.businessName+". The automatic confirmation email could not be sent; our team can still contact you using the details provided.",confirmationSent?"success":"warning");
   form.reset();
  }catch(error){console.error("Enquiry submission failed:",{status:error.status||"Unavailable",text:error.text||"No additional details",message:error.message||"Unknown error"});message("We could not submit your enquiry. Please try again or email "+CONFIG.inbox+" directly.","error");}
  finally{sending=false;busy(false);}
 });
});
})();