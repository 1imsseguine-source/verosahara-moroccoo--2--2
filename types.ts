
export enum Page {
  Home = 'home',
  Tours = 'tours',
  About = 'about',
  Contact = 'contact',
  Article1 = '7-dias-ciudades-imperiales',
  Article2 = '5-dias-marrakech-a-fes',
  Article3 = '13-dias-desde-casablanca',
}

export interface NavigationProps {
  navigate: (page: Page) => void;
}
