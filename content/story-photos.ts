/**
 * Photos for the Fabrik + FiBr case studies. Sources live in public/images/stories;
 * `npm run grade-images` produces the renditions listed in `widths`.
 */
type Art = "manufacturing" | "logistics" | "trading" | "dealership" | "ecommerce" | "retail";

const photo = (name: Art, alt: string) => ({ base: `/images/stories/${name}`, widths: [800, 1344], alt });

export const storyPhotos: Record<Art, { base: string; widths: number[]; alt: string }> = {
  manufacturing: photo("manufacturing", "Extrusion lines and bulk bags on a polymer plant floor"),
  logistics: photo("logistics", "A container ship under gantry cranes at a port at dusk"),
  trading: photo("trading", "High pallet racking in a distribution warehouse"),
  dealership: photo("dealership", "Cars on display in a bright dealership showroom"),
  ecommerce: photo("ecommerce", "Packing stations and conveyors on a fulfilment floor"),
  retail: photo("retail", "A clothing store interior with timber shelving"),
};
