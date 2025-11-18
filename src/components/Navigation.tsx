import { NavLink } from "react-router-dom";
import NavigationItems from "../utilities/NavigationItems";

function Navigation() {
  return (
    <nav className="p-2 bg-indigo-800 text-white">
      <ul className="flex items-center justify-center gap-4">
        {NavigationItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                [
                  "border-b-2 border-transparent hover:border-white pb-1",
                  isActive ? "border-b-white" : "",
                ].join(" ")
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
