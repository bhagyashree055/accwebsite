import "./About.css";
const About = () => {
  return (
    <div>
  <div className="main flex items-center justify-between p-5">
    <div>
      {/* img */}
      <img
        className="imgabt w-auto md:w-[540px] h-auto md:h-[310px]"
        src="https://images.unsplash.com/photo-1758270704925-fa59d93119c1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331"
        alt="Coaching img"
      />
    </div>
    <div className="abtxt md:w-1/2">
      {/* Information */}
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                Best Programming Languages for Full Stack Development
            </h5>
      <p>
        Full-stack development involves building and maintaining both the front end
        (what the user sees and interacts with) and the back end (the server-side logic,
        databases, and infrastructure) of a complete software application. A full-stack
        developer possesses a versatile skill set, including proficiency in frontend
        technologies like HTML, CSS, and JavaScript, as well as backend languages such as
        Python, Java, or Node.js, and expertise in database management systems like MySQL
        or MongoDB. This broad knowledge allows them to design end-to-end solutions,
        troubleshoot issues across the entire system, and work independently on a wide
        range of project components, making them highly valuable to businesses, especially
        startups. They act as a bridge between different specialist teams and manage the
        entire development lifecycle from planning to deployment and maintenance.
      </p>
    </div>
  </div>
</div>

  );
};
export default About;
