import { routes } from "../routes/index";

export const itemsNavigation = {
  home: { 
    label: "Inicio", 
    href: routes.home },
  about: { 
    label: "Sobre mi",
    href: routes.about},
  Proyects: { 
    label: "Proyects", 
    href: routes.proyects},
  contact: { 
    label: "Contacto", 
    href: routes.contact },
}

export const navItemsArray = [
  itemsNavigation.home,
  itemsNavigation.about,
  itemsNavigation.Proyects,
  itemsNavigation.contact,
]