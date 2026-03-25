import { masodfoku_egynlet } from "../functions.js";

export function masodfokuTeszt() {
  const tesztEsetLista = [
    {
      a: 1,
      b: 2,
      c: 3,
      vart: { x1: "nincs megoldas", x2: "nincs megoldas" },
    },
    {
      a: 1,
      b: 1,
      c: -6,
      vart: { x1: 2, x2: -3 },
    },
    {
      a: 1,
      b: 4,
      c: 4,
      vart: { x1: -2, x2: 2 },
    },
    {
      a: 6,
      b: 3,
      c: 2,
      vart: { x1: "nincs megoldas", x2: "nincs megoldas" },
    },
  ];
  for (let i = 0; i < masodfokuTeszt.length; i++) {
    let eredemeny = masodfoku_egynlet(tesztEsetLista[i].a, tesztEsetLista[i].b, tesztEsetLista[i].c,);
    console.assert(eredemeny.x1 == masodfokuTeszt[i].vart.x1 && eredemeny.x2 == masodfokuTeszt[i].vart.x2)
  }
}
