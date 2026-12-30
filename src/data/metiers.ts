import neufs from './metiers-nouveaux.json';
// Pages par métier : mêmes fonctions, exemples et vocabulaire du métier. Un contenu propre par page, jamais un copier-coller.
export interface Metier { slug: string; label: string; title: string; description: string; h1: string; lead: string; screen: string; jour: [string, string][]; besoins: [string, string, string][]; limites: string; faq: [string, string][]; guides: string[]; numDevis?: string; h3Devis?: string; pDevis?: string; situation?: boolean; h2jour?: string; h2besoins?: string; h2faq?: string }
export const metiers: Metier[] = [
  {
    slug: 'logiciel-plombier', label: 'Plombiers et chauffagistes',
    title: 'Logiciel plombier : devis, factures et chantiers — Kōv',
    description: "Logiciel plombier et chauffagiste : devis de salle de bain ou dépannage sur téléphone, factures, achats chez le grossiste contrôlés. Ouverture prochaine.",
    h1: 'Le logiciel du plombier qui chiffre sur place et facture sans ressaisir',
    lead: "Tu rentres le soir sans paperasse, et tu ne paies plus au grossiste ce qu'il ne t'a pas livré. Salle de bain complète le lundi, fuite sous un évier le mardi : le devis se fait chez le client, la facture part depuis le camion.",
    screen: `<div class="hd"><span>DEV-031 · Mme Lefèvre</span><small>exemple</small></div><table><thead><tr><th>Ligne</th><th>Qté</th><th>P.U. HT</th><th>Total HT</th></tr></thead><tbody><tr><td>Dépose baignoire et évacuation</td><td>1</td><td>180 €</td><td>180,00 €</td></tr><tr><td>Receveur 90×120 extra-plat</td><td>1</td><td>320 €</td><td>320,00 €</td></tr><tr><td>Mitigeur thermostatique</td><td>1</td><td>145 €</td><td>145,00 €</td></tr><tr><td>Pose, raccordements, essais</td><td>7 h</td><td>52 €</td><td>364,00 €</td></tr></tbody></table><div class="tot"><span>Total HT</span><b class="n">1 009,00 €</b></div><div class="oui"><button class="y" type="button">OUI, envoyer</button><button type="button">Modifier</button></div>`,
    jour: [['Le chantier de salle de bain', "Devis détaillé sur place, acompte à la commande, situation à mi-chantier, solde à la fin. Rien n'est ressaisi."], ['Le dépannage', "Une fuite, un chauffe-eau à remplacer : devis court depuis ta bibliothèque de prix, facture faite avant de repartir."], ['Le passage chez le grossiste', "La commande part du devis. Au retour, le bon de livraison et la facture sont comparés ligne par ligne."]],
    besoins: [['logiciel-devis-batiment', 'Le devis de plomberie', "Tes ouvrages courants en bibliothèque : remplacement de chauffe-eau, pose de receveur, création d'un point d'eau. L'IA rédige les lignes, les prix restent les tiens."], ['logiciel-facturation-batiment', 'La facturation', "Acompte, situation, solde sur les chantiers longs ; facture immédiate sur un dépannage."], ['controle-factures-fournisseurs', 'Les achats chez le grossiste', "Le mitigeur facturé plus cher que le prix négocié, le carton manquant à la livraison : l'écart ressort, la réclamation est prête."], ['relance-factures-impayees', 'Les impayés', "Les petites factures de dépannage sont celles qu'on oublie de relancer. Elles remontent toutes seules."]],
    limites: "Kōv ne gère pas les contrats d'entretien de chaudière ni les bons d'intervention signés sur place. Si c'est le cœur de ton activité, un logiciel d'intervention sera plus adapté.",
    faq: [
      ['Quel logiciel de devis pour un plombier ?', "Un plombier a besoin de chiffrer vite, sur place, des travaux très différents : un dépannage d'une heure comme une salle de bain complète. Cherche un logiciel de devis plombier qui marche sur téléphone, garde tes prix en bibliothèque et transforme le devis en facture. C'est ce que fait Kōv."],
      ['Existe-t-il un logiciel de facturation pour plombier ?', "Oui. Dans Kōv, la facture de plomberie part du devis accepté : acompte, situation de travaux et solde sur un chantier, facture directe sur un dépannage, avec les mentions obligatoires."],
      ['Kōv convient-il à un plombier chauffagiste ?', "Oui pour les devis, les factures, les chantiers et les achats. Non pour les contrats d'entretien de chaudière et les bons d'intervention : Kōv ne les gère pas."],
      ['Y a-t-il un logiciel gratuit pour plombier ?', "Plusieurs logiciels ont une formule gratuite, souvent limitée en nombre de devis. Kōv ouvre prochainement : les plombiers pilotes l'utilisent en avant-première."],
    ],
    guides: ['devis-travaux-mentions-obligatoires', 'facture-mentions-obligatoires', 'modele-lettre-relance-facture-impayee'],
  },
];
metiers.push(...(neufs as unknown as Metier[]));
