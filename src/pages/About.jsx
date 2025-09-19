import { NavLink } from "react-router-dom";
import { Analytics } from "../components/Analytics";
import { useAuth } from "../store/auth";

export const About = () => {
  
const  { user } = useAuth();

  return (

    <>
      <main>
        <section className="section-hero">
          <div className="container grid grid-two-cols">
            <div className="hero-content">
              
           <p>  WELCOME,{ user ? ` ${user.username} to our website` : `to our website`
                              
            } 

                 
</p>
              <h1>About Myself </h1>
              <p>
              Academic Background
              I'm in my final year of an MCA program with a focus on Cloud Computing.
               My coursework has covered a broad range of IT topics, with particular emphasis on cloud technologies,
                data handling, and systems architecture. This academic foundation, paired with practical experience, 
                has equipped me with a strong understanding of both software development and data processing
              </p>
              <p>
              Internships & Professional Experience

CodeSoft Web Development Intern
During my web development internship at CodeSoft,
 I gained hands-on experience with front-end and back-end web technologies.
  My responsibilities included creating responsive web designs, 
  implementing JavaScript frameworks, and working with databases to ensure data persistence. 
  This internship refined my skills in building functional, user-friendly websites.
              </p>
              <p>
              IBM Data Analysis Intern
              At IBM, I completed an internship focused on data analysis,
               where I worked with large datasets and used analytical tools to derive actionable insights.
                This experience taught me the importance of data-driven decision-making and helped me gain proficiency in data visualization tools,
                 statistical analysis, and Python.
              </p>
              <h2>SKILLS</h2>
              <p>
              Technical Skills

Web Development: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB (MERN stack)
Data Analysis: Python, Pandas, SQL, data visualization tools (e.g., Matplotlib, Seaborn)
Cloud Computing: AWS (EC2), knowledge of Nginx server setup, Amazon Linux
Other Tools: Git, GitHub, Chocolatey (Windows package manager)
              </p>
              <p>
                Reliability: Count on us to be there when you need us. We're
                committed to ensuring your IT environment is reliable and
                available 24/7.
              </p>
              <div className="btn btn-group">
                <NavLink to="/contact">
                  <button className="btn"> Connect Now</button>
                </NavLink>
                <a href="/service">
                  <button className="btn secondary-btn">learn more</button>
                </a>
              </div>
            </div>
            <div className="hero-image">
              <img
                src="/images/about.png"
                alt="coding buddies "
                width="400"
                height="500"
              />
            </div>
          </div>
        </section>
      </main>

      <Analytics />
    </>
  );
};