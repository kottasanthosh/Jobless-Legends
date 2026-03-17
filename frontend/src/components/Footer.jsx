const Footer = () => {
  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00FFCC] to-[#FF00FF] mb-4">
              LocalWorker Connect
            </h3>
            <p className="text-gray-400 text-sm">
              Connecting people who need urgent services with nearby skilled workers. Reliable, fast, and transparent.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/jobs" className="hover:text-white transition-colors">Find a Job</a></li>
              <li><a href="/workers" className="hover:text-white transition-colors">Hire a Worker</a></li>
              <li><a href="/how-it-works" className="hover:text-white transition-colors">How it Works</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>support@localworker.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8 flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} LocalWorker Connect. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
