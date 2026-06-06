// ─────────────────────────────────────────────────────────────────────────────
//  📸  PHOTO CONFIG — Nails by Nay
// ─────────────────────────────────────────────────────────────────────────────
//
//  Luxury nail photography lives in /public/photos/
//  Set a value to null to fall back to a luxe gradient placeholder.
//
//  To swap a photo:  drop the new file into /public/photos/ (any name)
//                    and update the path here.
// ─────────────────────────────────────────────────────────────────────────────

export const PHOTOS: {
  hero:      string | null;
  signature: string | null;
  look: {
    boho:     string | null;
    stitched: string | null;
    knotless: string | null;
    goddess:  string | null;
    tribal:   string | null;
    feedin:   string | null;
  };
} = {
  hero:      "/photos/hero.jpg",      // Hero — faded behind title
  signature: "/photos/signature.jpg", // Framed portrait next to "Patience. Precision."

  look: {
    boho:     "/photos/look-boho.jpg",     // BIAB · Builder Gel Almond
    stitched: "/photos/look-stitched.jpg", // Gel Manicure · Glazed Mirror
    knotless: "/photos/look-knotless.jpg", // Acrylic Set · Sculpted Coffin
    goddess:  "/photos/look-goddess.jpg",  // Nail Art · Hand-Painted Chrome
    tribal:   "/photos/look-tribal.jpg",   // French Tips · Hairline Edge
    feedin:   "/photos/look-feedin.jpg",   // Luxury Set · Couture Bespoke
  },
};
