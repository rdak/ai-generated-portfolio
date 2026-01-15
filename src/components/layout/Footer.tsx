const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-2">
          <a
            href="https://www.linkedin.com/in/vsevolod-chebykin/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Vsevolod Chebykin. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
