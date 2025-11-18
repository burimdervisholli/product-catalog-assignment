interface NavigationItem {
  name: string;
  to: string;
}

const NavigationItems: NavigationItem[] = [
  {
    name: "Products",
    to: "/",
  },
  {
    name: "About",
    to: "/about",
  },
];

export default NavigationItems;
