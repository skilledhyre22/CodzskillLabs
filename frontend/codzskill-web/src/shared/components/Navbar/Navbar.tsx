import { ChevronDown, Code2, Search } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
            <Code2 size={16} />
          </div>

          <span className="text-sm font-extrabold tracking-tight text-slate-900">
            CodzSkill <span className="text-violet-600">Labs</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-6 md:flex">

          <Link to="/" className="text-xs font-medium text-slate-700 hover:text-violet-600">
            Home
          </Link>

          <Link to="/get-course" className="flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-violet-600">
            Learn <ChevronDown size={12} />
          </Link>

          <Link to="/trainer-apply" className="flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-violet-600">
            Train <ChevronDown size={12} />
          </Link>

          <Link to="/corporate-training" className="flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-violet-600">
            For Business <ChevronDown size={12} />
          </Link>

          <Link to="/labs" className="flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-violet-600">
            Labs <ChevronDown size={12} />
          </Link>

          <Link to="/community" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
            Community
          </Link>

        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          <button className="hidden text-slate-600 hover:text-violet-600 sm:block">
            <Search size={15} />
          </button>

          <Link
            to="/login"
            className="rounded-md border border-slate-300 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-md bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-violet-700"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;