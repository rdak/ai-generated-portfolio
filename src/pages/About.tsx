const About = () => {
  return (
    <div className="prose max-w-none">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">About This Site</h2>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <p className="mb-4">
          This portfolio website was created with the assistance of Cursor's
          Claude agent, an advanced AI coding assistant powered by Anthropic's
          Claude 3.5 Sonnet model.
        </p>

        <p className="mb-4">
          The site was built using modern web technologies including:
        </p>

        <ul className="list-disc pl-5 mb-4">
          <li>React with TypeScript</li>
          <li>Vite for fast development and building</li>
          <li>Tailwind CSS for styling</li>
          <li>React Router for navigation</li>
        </ul>

        <p>
          This collaboration between human creativity and AI assistance
          demonstrates the potential of modern development tools to create
          professional and responsive web applications efficiently.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-2">Technical Details</h3>
        <p className="mb-4">
          The site features a responsive design that works seamlessly across all
          devices, implementing modern web development best practices including:
        </p>

        <ul className="list-disc pl-5">
          <li>Component-based architecture</li>
          <li>Responsive layout using Tailwind's utility classes</li>
          <li>Type-safe development with TypeScript</li>
          <li>Fast development experience with Vite</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
