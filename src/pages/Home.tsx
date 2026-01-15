const Home = () => {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      <div className="w-full md:w-1/3">
        <div className="rounded-lg overflow-hidden shadow-lg">
          <img
            src="https://via.placeholder.com/400x400"
            alt="Vsevolod Chebykin"
            className="w-full h-auto"
          />
          <div className="p-4 bg-white">
            <h1 className="text-2xl font-bold text-gray-800">
              Vsevolod Chebykin
            </h1>
            <p className="text-gray-600">Full Stack Developer</p>
          </div>
        </div>
      </div>

      <div className="w-full md:w-2/3">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">About Me</h2>
        <div className="prose max-w-none">
          <p className="mb-4">
            Experienced Full Stack Developer with a strong background in web
            development and a passion for creating efficient, scalable
            solutions. Skilled in both frontend and backend technologies, with
            expertise in:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>Frontend: React, TypeScript, JavaScript, HTML5, CSS3</li>
            <li>Backend: Node.js, Python, Java</li>
            <li>Databases: PostgreSQL, MongoDB</li>
            <li>DevOps: Docker, AWS, CI/CD</li>
          </ul>
          <p>
            Currently focused on developing innovative solutions and
            contributing to open-source projects. Always eager to learn new
            technologies and tackle challenging problems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
