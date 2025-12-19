const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <h2 className="text-2xl font-bold text-gray-900 cursor-pointer">
          Company<span className="text-gray-500">Logo</span>
        </h2>

        {/* Navigation */}
        <ul className="flex gap-8 text-gray-700 font-medium">
          <li className="cursor-pointer hover:text-black transition duration-200">
            Projects
          </li>
          <li className="cursor-pointer hover:text-black transition duration-200">
            Clients
          </li>
          <li className="cursor-pointer hover:text-black transition duration-200">
            Contact
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
