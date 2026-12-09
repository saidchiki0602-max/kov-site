// Réglages du site Kōv. Un seul endroit à changer.
// SITE : adresse provisoire tant qu'aucun nom de domaine Kōv n'est acheté (à remplacer ici et dans astro.config.mjs, robots.txt, sitemap.xml, llms.txt).
export const SITE = 'https://kovapp.fr';
export const CONTACT = 'contact@kovapp.fr';
// Adresse de l'appli : provisoire, à remplacer par l'adresse définitive.
export const APP = 'https://kov-app-delta.vercel.app';
const body = `Bonjour,%0D%0A%0D%0AJe souhaite participer au pilote Kōv.%0D%0A%0D%0AMétier : %0D%0AVille : %0D%0ASeul ou avec une équipe : %0D%0AOutil utilisé aujourd'hui pour les devis et factures : %0D%0ATéléphone (facultatif) : %0D%0A`;
export const PILOTE_MAIL = `mailto:${CONTACT}?subject=${encodeURIComponent('Pilote Kōv')}&body=${body}`;
