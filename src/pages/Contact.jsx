import { useState } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";


const defaultContactFormData = {
username: "",
email: "",
message: "",
};

export const Contact = () => {
  const [contact, setContact] = useState(defaultContactFormData);
   

const [userData,setUserData] = useState(true);

  const { user } = useAuth();
  console.log(user);
  
  if(userData && user) {
    setContact({
      username:user.username,
      email:user.email,
      message:"",
    });
    setUserData(false);
  }

  // lets tackle our handleInput
  const handleInput = (e) => {
    const name = e.target.name;
    const email = e.target.email;
    const value = e.target.value;

    setContact({
      ...contact,
      [name]: value,
      [email]: value,
    });
  };

  // handle fomr getFormSubmissionInfo
  const handleSubmit = async(e) => {
    e.preventDefault();
   
    try{
      const response = await fetch("http://localhost:5000/api/form/contact", {
     method: "POST",
     headers:{ 
      "Content-Type": "application/json"
    },
    body: JSON.stringify(contact),
}); 

  if(response.ok){
     setContact(defaultContactFormData);
     const data = await response.json();
     console.log(data);
     toast.success(data.message);

  }
  else{
    console.error("API Error:", response.status, response.statusText);
  }

    
 } catch(error){
   toast.error("message not send");
      console.log(error);
    }
    

      };


  return (
    <>
      <section className="section-contact">
        <div className="contact-content container">
          <h1 className="main-heading">contact us</h1>
        </div>
        {/* contact page main  */}
        <div className="container grid grid-two-cols">
          <div className="contact-img">
            <img src="/images/support.png" alt="we are always ready to help" />
          </div>  

          {/* contact form content actual  */}
          <section className="section-form">
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username">username</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  autoComplete="off"
                  value={contact.username}
                  onChange={handleInput}
                  required
                />
              </div>

              <div>
                <label htmlFor="email">email</label>
                <input
                  type="email"
                  email="email"
                  id="email"
                  autoComplete="off"
                  value={contact.email}
                  onChange={handleInput}
                  required
                />
              </div>

              <div>
                <label htmlFor="message">message</label>
                <textarea
                  name="message"
                  id="message"
                  autoComplete="off"
                  value={contact.message}
                  onChange={handleInput}
                  required
                  cols="30"
                  rows="6"
                ></textarea>
              </div>

              <div>
                <button type="submit">submit</button>
              </div>
            </form>
          </section>
        </div>

        <section className="mb-3">
          <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.770043373559!2d74.01688327491726!3d18.494072569983658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfc4131296f1%3A0x38baf871874181fc!2sMIT%20College%20of%20Management!5e0!3m2!1sen!2sin!4v1727932812586!5m2!1sen!2sin" 
            width="100%"
            height="450"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
      </section>
    </>
  );
};