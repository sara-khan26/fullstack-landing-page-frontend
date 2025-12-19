import Newsletter from "./Newsletter";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* ROW LAYOUT */}
        <div className="flex flex-col md:flex-row gap-12 justify-between items-start border-b border-gray-700 pb-10">

          {/* COMPANY INFO */}
          <div className="md:w-1/3">
            <h2 className="text-2xl font-bold mb-4">Company Name</h2>
            <p className="text-gray-400 text-sm">
              We build scalable, user-friendly and modern digital solutions.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="md:w-1/4">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Projects</li>
              <li className="hover:text-white cursor-pointer">Clients</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="md:w-1/3">
            <Newsletter />
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-gray-400 text-sm pt-6">
          © {new Date().getFullYear()} Company Name. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
