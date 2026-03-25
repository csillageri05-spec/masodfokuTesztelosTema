export function masodfoku_egynlet(a, b, c) {
  const diszkriminans = Math.sqrt(b * b - 4 * a * c);

  if (diszkriminans > 0) {
    const x1 = (-b + diszkriminans) / (2 * a);
    const x2 = (-b - diszkriminans) / (2 * a);
    return {
      x1: x1,
      x2: x2,
    };
  } else if (diszkriminans === 0) {
    const x = -b / (2 * a);
    return {
      x1: x,
      x2: x2,
    };
  } else {
    return { 
        x1: "Nincs valos megoldas", 
        x2: "Nincs valos megoldas" };
  }
}
