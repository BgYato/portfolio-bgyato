// Temporada navideña: del 1 de diciembre al 6 de enero (Día de Reyes).
// Se puede forzar con ?navidad=1 (o desactivar con ?navidad=0) para probar.
export function isChristmasSeason(date = new Date()) {
  try {
    const param = new URLSearchParams(window.location.search).get("navidad");
    if (param === "1") return true;
    if (param === "0") return false;
  } catch {
    // window no disponible
  }

  const month = date.getMonth(); // 0 = enero, 11 = diciembre
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}
