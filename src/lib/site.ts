// Central brand + content config for Olafem Concept landing page.

export const PHONE_DISPLAY = '0813 435 8161';
export const PHONE_RAW = '08134358161';
// Nigeria country code for WhatsApp/tel links: +234, dropping the leading 0.
export const PHONE_INTL = '2348134358161';
export const WHATSAPP_URL = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(
  "Hello Olafem Concept, I'd like to talk business about your printing & design services."
)}`;
export const TEL_URL = `tel:+${PHONE_INTL}`;

export const IMAGES = {
  hero: "/d84fc961-79ef-4e58-92a3-a3f1d5cd5e7f.jpg",
  mockups: "/882bd20d-8053-427e-9f69-9d680226b305.jpg",

  gifts: "/99fee4ba-341f-4bd4-bbd9-1b69d3fec9b4.jpg",

  cta: "/b9a89cf6-2864-416e-9587-d75679bf9aad.jpg"
} as const;

export type Service = {
  title: string;
  description: string;
  icon: string; // lucide icon name key handled in the component
};

export const SERVICES: Service[] = [
{
  title: 'Graphic Design',
  description:
  'Logos, brand identity, social media designs and creative concepts that make you stand out.',
  icon: 'palette'
},
{
  title: 'Printing',
  description:
  'Banners, stickers, posters, flyers and bill boards printed sharp on quality materials.',
  icon: 'printer'
},
{
  title: 'Business Stationery',
  description:
  'Business cards, invitation cards, jotters, exercise books and letterheads.',
  icon: 'creditcard'
},
{
  title: 'Gift Items',
  description:
  'Personalised mugs, frames, key holders and thoughtful custom gifts for any occasion.',
  icon: 'gift'
},
{
  title: 'Award Plaques',
  description:
  'Elegant award plaques and recognition pieces crafted to celebrate achievements.',
  icon: 'award'
},
{
  title: 'Branded Merch',
  description:
  'Vests, bags, throw pillows and towels printed with your brand or design.',
  icon: 'shirt'
}];


// Full service catalogue from the flyer, grouped for the detailed list.
export const SERVICE_CATALOGUE: {group: string;items: string[];}[] = [
{
  group: 'Design & Print',
  items: [
  'Graphic Design',
  'Banner & Sticker',
  'Poster',
  'Flyers',
  'Bill Board',
  'Invitation Card',
  'Business Card']

},
{
  group: 'Gift & Keepsakes',
  items: ['Gift Items', 'Frame', 'Mug', 'Award Plaque', 'Key Holder']
},
{
  group: 'Apparel & Textile',
  items: ['Vest', 'Bags', 'Throw Pillow', 'Towel']
},
{
  group: 'Stationery',
  items: ['Exercise Book', 'Jotter', 'and more…']
}];