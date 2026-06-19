import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="bg-slate-900 text-white p-4 flex justify-between">
      <div className="font-bold">EnterpriseApp</div>
      <nav className="flex space-x-4">
        {/* NavLink automatically gets an 'active' class when the URL matches */}
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
          Home
        </NavLink>
        <NavLink 
          to="/settings" 
          className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
          Settings
        </NavLink>
        <NavLink
        to="/random"
        className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
        Random
        </NavLink>
        <NavLink
        to="/post"
        className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
        Post
        </NavLink>
        <NavLink
          to="/image-slider"
          className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
        Image Slider
        </NavLink>
        <NavLink
          to="/pagination"
          className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white"}
        >
        Pagination
        </NavLink>
      </nav>
    </header>
  );
}