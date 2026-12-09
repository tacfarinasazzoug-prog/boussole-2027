// Boussole 2027 — Jean Lassalle (candidat déclaré en décembre 2026 ; programme 2022 en attendant celui de 2027)
(function(){
const LAS = "https://www.macommune.info/wp-content/uploads/2022/04/candidat-05-jean-lassalle-declaration.pdf";
const LAS_ST = "https://www.pleinchamp.com/actualite/jean-lassalle-agriculteurs-reprenez-vos-reves.-parce-que-les-reves-ca-permet-de-sortir-du-cauchemar";
const p6 = (s,fr,en) => [s,{fr:fr+" (programme 2022)",en:en+" (2022 programme)"},LAS];

window.PARTIES.res = {name:"Résistons !",items:[PENDING5]};

window.CANDIDATES.push(
{ id:"lassalle", name:"Jean Lassalle", party:"Résistons !", partyId:"res",
  status:{fr:"Candidat déclaré : il a officialisé sa candidature sur le plateau de « La Revue de presse » (Paris Première, décembre 2026), après une cagnotte lancée en juillet 2026. Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate: he made his candidacy official on Paris Première's \"La Revue de presse\" (December 2026), after a crowdfunding drive launched in July 2026. Sponsorships due by 12 March 2027.",url:"https://www.facebook.com/parispremiere/videos/2213667289500308/"},
  prog:{fr:"Profession de foi 2022, en attendant un programme 2027",en:"2022 manifesto, pending a 2027 programme",year:2022,url:LAS},
  parl:{fr:"Député des Pyrénées-Atlantiques de 2002 à 2022",en:"MP for Pyrénées-Atlantiques from 2002 to 2022",url:WK("Jean Lassalle")},
  conv:[], ongoing:[], fc:{count:null,links:FC5("Jean Lassalle")},
  pos:{
   institutions:p6(2,"Reconnaître le vote blanc, instaurer le RIC, référendum sur le quinquennat ou le septennat","Recognise blank votes, citizens' initiative referendum, referendum on a 5- or 7-year term"),
   partage:p6(2,"Rétablir l'ISF et lutter contre l'évasion fiscale","Restore the wealth tax and fight tax evasion"),
   sante:p6(2,"Un hôpital à moins de 40 minutes, 20 000 lits et 100 000 infirmiers et aides-soignants","A hospital within 40 minutes, 20,000 beds and 100,000 nurses and care assistants"),
   industrie:p6(2,"Plan de réindustrialisation ; zones franches dans les communes de moins de 15 000 habitants","Reindustrialisation plan; enterprise zones in towns under 15,000 people"),
   europe:p6(-1,"Débat et vote au Parlement de toute législation d'origine européenne ; contribution au budget européen revue","Parliament to debate and vote on all EU-origin legislation; EU budget contribution reviewed"),
   monde:p6(-2,"Préparer un désengagement de l'OTAN ; engagements de troupes soumis au Parlement ou au référendum","Prepare a disengagement from NATO; troop deployments put to Parliament or referendum"),
   energie:p6(0,"Investir à la fois dans les renouvelables et dans le nucléaire de 4e génération","Invest both in renewables and in 4th-generation nuclear"),
   ecole:p6(1,"Revaloriser les enseignants, limiter les effectifs par classe, valoriser l'alternance","Better pay for teachers, smaller classes, more work-study"),
   modestes:p6(1,"RSA étendu aux jeunes sous conditions ; SMIC à 1 400 € nets","Minimum income extended to young people under conditions; minimum wage at €1,400 net"),
   inclusion:p6(2,"AAH indépendante du conjoint, AESH revalorisés, fin des fermetures d'IME","Disability allowance independent of partner's income, better-paid school aides, no more closures of specialised institutes"),
   agriculture:p6(-1,"Réorienter la PAC vers les paysans qui respectent leur terre et leurs animaux ; « ticket paysan » pour les circuits courts","Redirect CAP towards farmers who respect their land and animals; 'farmer voucher' for short supply chains"),
   autorite:p6(1,"Recruter 6 000 gendarmes et policiers et ouvrir 2 000 bureaux de proximité","Recruit 6,000 gendarmes and police and open 2,000 local stations"),
   recherche:p6(1,"Développer la recherche, y compris spatiale","Expand research, including space research"),
   aines:p6(1,"Inscrire dans la Constitution le maintien du pouvoir d'achat des retraités","Enshrine pensioners' purchasing power in the Constitution"),
   tpe:p6(-1,"Rendre aux communes compétences et autonomie fiscale ; services publics maintenus dans les campagnes","Give councils back powers and tax autonomy; keep public services in rural areas")
  }}
);

Object.assign(window.IMPACT, {
 lassalle: p => [
  working(p) && p.st!=="etu" && ["fin",1,t("SMIC porté à 1 400 € nets (programme 2022).","Minimum wage raised to €1,400 net (2022 programme)."),LAS],
  p.st==="etu" && ["edu",1,t("Prêt à taux zéro de 20 000 € garanti par l'État pour les étudiants (programme 2022).","State-guaranteed €20,000 zero-interest student loan (2022 programme)."),LAS],
  p.st==="ret" && ["ret",1,t("Pouvoir d'achat des retraités garanti dans la Constitution (programme 2022).","Pensioners' purchasing power guaranteed in the Constitution (2022 programme)."),LAS],
  p.wea>=3 && ["fin",-1,t("Rétablissement de l'ISF (programme 2022).","Wealth tax restored (2022 programme)."),LAS],
  has(p,"hand") && ["min",1,t("AAH rendue indépendante des revenus du conjoint (programme 2022).","Disability allowance made independent of partner's income (2022 programme)."),LAS],
  ["fin",1,t("TVA sur les carburants ramenée de 20 % à 5,5 % (programme 2022).","VAT on fuel cut from 20% to 5.5% (2022 programme)."),LAS]
 ]
});
})();
