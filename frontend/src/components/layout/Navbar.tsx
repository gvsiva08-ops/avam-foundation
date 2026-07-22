import logo from "../../assets/logo.png";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">

          <img
            src={logo}
            alt="AVAM Logo"
            className="h-12 w-12 object-contain"
          />

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              AVAM Foundation
            </h1>

            <p className="text-xs text-gray-500">
              Together for a Better Tomorrow
            </p>
          </div>

        </div>

        <ul className="hidden items-center gap-8 md:flex">

          <li><a href="#" className="hover:text-blue-700">Home</a></li>
          <li><a href="#" className="hover:text-blue-700">About</a></li>
          <li><a href="#" className="hover:text-blue-700">Programs</a></li>
          <li><a href="#" className="hover:text-blue-700">Events</a></li>
          <li><a href="#" className="hover:text-blue-700">Gallery</a></li>
          <li><a href="#" className="hover:text-blue-700">Contact</a></li>

          <button className="rounded-lg bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800">
            Join Now
          </button>

        </ul>

      </nav>
    </header>
  );
}

export default Navbar;