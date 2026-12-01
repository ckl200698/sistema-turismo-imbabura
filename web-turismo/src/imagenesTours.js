export const IMAGENES_TOURS = {
  1: {
    src: "/img/cuicocha.jpg",
    alt: "Laguna de Cuicocha con sus islotes al fondo en el cantón Cotacachi"
  },
  2: {
    src: "/img/peguche.jpg",
    alt: "Caída de agua de la Cascada de Peguche rodeada de bosque en Otavalo"
  },
  3: {
    src: "/img/ponchos.jpg",
    alt: "Artesanías textiles coloridas en la Plaza de los Ponchos de Otavalo"
  },
  4: {
    src: "/img/yahuarcocha.jpg",
    alt: "Vista panorámica de la Laguna de Yahuarcocha en la ciudad de Ibarra"
  },
  5: {
    src: "/img/imbabura.jpg",
    alt: "Cumbre andina del Volcán Taita Imbabura vista desde el valle"
  },
  6: {
    src: "/img/cotacachi.jpg",
    alt: "Talleres y artículos tradicionales de cuero en el centro de Cotacachi"
  },
  7: {
    src: "/img/mojanda.jpg",
    alt: "Lagunas de páramo de Mojanda al pie del cerro Fuya Fuya"
  },
  8: {
    src: "/img/taxopamba.jpg",
    alt: "Cascada de Taxopamba en medio del bosque nublado de Intag"
  },
  9: {
    src: "/img/talleres.jpg",
    alt: "Talleres de artesanías y productos locales en la ciudad de Atuntaqui"
  }
};

export function obtenerImagenTour(tour) {
  if (IMAGENES_TOURS[tour.id]) {
    return IMAGENES_TOURS[tour.id];
  }

  const urlPersonalizada = tour.imagen_url || tour.imagen;
  if (urlPersonalizada && urlPersonalizada.trim() !== "") {
    return {
      src: urlPersonalizada,
      alt: `Paisaje turístico de ${tour.nombre} en ${tour.canton}`
    };
  }

  return {
    src: "/img/default.jpg",
    alt: `Paisaje turístico de ${tour.nombre} en ${tour.canton}`
  };
}