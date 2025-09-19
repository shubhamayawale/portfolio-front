 import { Analytics } from "../components/Analytics";

export const Home = () => {
  return (
    <>
      <main>
        <section className="section-hero"> 
          <div className="container grid grid-two-cols">
            <div className="hero-content">
              <p></p>

              <h1>Welcome To Shubham Ayawale Portfolio</h1>
              <p>
              Welcome to my portfolio! I’m Shubham Ayawale, an aspiring IT professional 
              currently pursuing my MCA with a specialization in Cloud Computing. 
              I’m passionate about leveraging technology to solve real-world problems and thrive in environments that demand innovation and precision.
               With hands-on experience in web development and data analysis,
               I’m here to showcase my work and share how I can add value to your business or project.


              </p>
              <div className="btn btn-group">
                <a href="/contact">
                  <button className="btn">connect now</button>
                </a>
                <a href="/service">
                  <button className="btn secondary-btn">learn more</button>
                </a>
              </div>
            </div>

            {/* hero images  */}
            <div className="hero-image">
              <img
                src="/images/home.png"
                alt="coding together"
                width="400"
                height="500"
              />
            </div>
          </div>
        </section>
      </main>

      {/* 2nd section  */}
       <Analytics /> 

      {/* 3rd section  */}
      <section className="section-hero">
        <div className="container grid grid-two-cols">
          {/* hero images  */}
          <div className="hero-image">
            <img
              src="/images/design.png"
              alt="coding together"
              width="400"
              height="500"
            />
          </div>

          <div className="hero-content">
            <p>MONEY CAN GIVE YOU FREEDOM</p>
            <h1>Join and  Start Today</h1>
            <p>
             here we providing best trading claasses and matrial just stay connected with us 
            </p>
            <div className="btn btn-group">
              <a href="/contact">
                <button className="btn">connect now</button>
              </a>
              <a href="/services">
                <button className="btn secondary-btn">learn more</button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};