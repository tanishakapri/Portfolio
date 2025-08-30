import HeroImg from "../../assets/images/hero.jpg";


export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32  text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            About me
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-[76/59] relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block w-[340px] h-[262px] md:w-[780px] md:h-[400px]"
                  alt="payments illustration"
                />
              </div>
            </div>


            <div className="relative space-y-4">


              <p className="text-white">
                Hi there! I'm <span className="font-bold text-white">Tanisha Kapri</span>,  an enthusiastic Software Engineer passionate about building seamless web applications and engaging user experiences. I'm dedicated to learning new technologies and creating projects that simplify and solve real problems.
              </p>

              <p className="text-white mt-4">
                As a fresher, my goal is to grow as a full-stack developer by exploring both front-end and back-end technologies. I strive to create seamless, robust, and impactful web applications.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I’m a lifelong learner driven by curiosity and passion for coding. My focus is on building meaningful projects, improving my skills continuously, and contributing to the developer community.
                  </p>
                </blockquote>
              </div>



            </div>
          </div>
        </div>
      </section>
    </>
  );
}
