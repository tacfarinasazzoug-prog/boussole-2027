// Boussole 2027 — candidats déclarés supplémentaires (parrainages non encore validés) — données au 7 décembre 2026
// Mêmes règles que pour les autres : -2..+2 par axe, null = non précisé ; uniquement des positions sourcées.
const V5 = "https://votons-2027.fr/candidats/";
const LCP_LIST = "https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932";
const FC5 = n => [["AFP Factuel","https://www.google.com/search?q=site%3Afactuel.afp.com+%22"+encodeURIComponent(n)+"%22"],["Les Décodeurs (Le Monde)","https://www.google.com/search?q=site%3Alemonde.fr%2Fles-decodeurs+%22"+encodeURIComponent(n)+"%22"]];
const p5 = (s,fr,en,u) => [s,{fr,en},u];
const PENDING5 = {fr:"Affaires visant le parti : vérification en cours, ajoutée lors de la prochaine mise à jour hebdomadaire.",en:"Cases involving the party: check in progress, to be added at the next weekly update.",url:LCP_LIST};

Object.assign(window.PARTIES, {
 ren:{name:"Renaissance",items:[PENDING5]},
 rec:{name:"Reconquête",items:[PENDING5]},
 lfh:{name:"La France humaniste",items:[PENDING5]},
 pcf:{name:"Parti communiste français",items:[PENDING5]},
 dlf:{name:"Debout la France",items:[PENDING5]},
 lo:{name:"Lutte ouvrière",items:[PENDING5]}
});

const ATT = V5+"attal/programme", ZEM = V5+"zemmour/programme", VIL = V5+"villepin/programme", ROU = V5+"roussel/programme", NDA = V5+"dupont-aignan/programme", ART = V5+"arthaud/programme";

window.CANDIDATES.push(
{ id:"attal", name:"Gabriel Attal", party:"Renaissance", partyId:"ren",
  status:{fr:"Candidat déclaré (mai 2026). Une candidature unique du bloc central avec Édouard Philippe reste en discussion. Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate (May 2026). A single centrist candidacy with Édouard Philippe is still under discussion. Sponsorships due by 12 March 2027.",url:LCP_LIST},
  prog:{fr:"Programme présidentiel (137 mesures annoncées)",en:"Presidential programme (137 announced measures)",year:2026,url:ATT},
  parl:{fr:"Député des Hauts-de-Seine ; Premier ministre de janvier à septembre 2024",en:"MP for Hauts-de-Seine; Prime Minister January-September 2024",url:WK("Gabriel Attal")},
  conv:[], ongoing:[], fc:{count:null,links:FC5("Gabriel Attal")},
  pos:{
   aines:p5(0,"Supprimer l'âge légal au profit d'un système plus flexible, avec un pilier de capitalisation.","Replace the legal retirement age with a more flexible system, with a funded pillar.","https://placement.meilleurtaux.com/retraite/actualites/2026-mai/plan-de-gabriel-attal-retraites-supprimer-age-legal-instaurer-place-modele-hybride.html"),
   partage:p5(-1,"Pas de hausse d'impôts pendant le quinquennat ; baisse ciblée pour les classes moyennes.","No tax rises during the term; targeted cut for the middle classes.",ATT),
   armee:p5(1,"Nouveau Livre blanc de la défense ; bouclier antimissile européen ; réduire de moitié la dépendance militaire hors d'Europe.","New defence white paper; European missile shield; halve military dependence outside Europe.",ATT),
   ecole:p5(1,"Viser moins de 20 élèves par classe ; certificat d'études en fin de CM2 ; groupes de niveau.","Aim for fewer than 20 pupils per class; end-of-primary certificate; ability groups.",ATT),
   autorite:p5(1,"Comparution immédiate pour les mineurs récidivistes ; perpétuité réelle pour certains crimes sexuels.","Immediate trial for repeat juvenile offenders; whole-life terms for some sex crimes.",ATT),
   industrie:p5(1,"Barrières commerciales ciblées contre les produits chinois vendus à perte.","Targeted trade barriers against Chinese goods sold below cost.",ATT),
   liberal:p5(1,"150 Md€ d'économies ; 100 000 postes en moins dans l'État et les collectivités, sans licenciement.","€150bn of savings; 100,000 fewer posts in central and local government, without layoffs.",ATT),
   climat:p5(1,"Tripler le rythme de réduction des émissions ; plan eau avec un ministère dédié.","Triple the pace of emissions cuts; water plan with a dedicated ministry.",ATT),
   immigration:p5(1,"Immigration choisie à points, quotas votés par le Parlement, regroupement familial plus strict.","Points-based selective immigration, quotas voted by Parliament, stricter family reunification.",ATT),
   europe:p5(2,"« États-Unis d'Europe », avec un premier référendum européen.","\"United States of Europe\", with a first European referendum.",ATT),
   institutions:p5(1,"350 députés et 200 sénateurs ; un échelon territorial supprimé ; journée référendaire annuelle.","350 MPs and 200 senators; one tier of local government removed; annual referendum day.",ATT),
   numerique:p5(2,"Référendum sur l'interdiction des réseaux sociaux aux moins de 15 ans ; politique européenne commune de l'IA.","Referendum on banning social media for under-15s; common European AI policy.",ATT),
   energie:p5(2,"Plan « Messmer II » et sécurisation d'un programme de 14 EPR.","\"Messmer II\" plan and securing a 14-EPR programme.",ATT),
   chomage:p5(1,"Baisser les charges sur le travail grâce à des économies, notamment sur l'assurance chômage.","Cut labour charges through savings, notably on unemployment insurance.","https://www.ifrap.org/comparateurs/presidentielles-2027")
  }},
{ id:"zemmour", name:"Éric Zemmour", party:"Reconquête", partyId:"rec",
  status:{fr:"Candidat déclaré (Reconquête). Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate (Reconquête). Sponsorships due by 12 March 2027.",url:LCP_LIST},
  prog:{fr:"Pas encore de programme 2027 complet : positions tirées du programme Reconquête des européennes 2024",en:"No full 2027 programme yet: positions taken from Reconquête's 2024 European election programme",year:2024,url:ZEM},
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:WK("Éric Zemmour")},
  conv:[
   {fr:"2011 : condamné pour provocation à la haine (propos télévisés sur les trafiquants « noirs et arabes »).",en:"2011: convicted of incitement to hatred (TV remarks about \"Black and Arab\" drug dealers).",url:"https://www.ozap.com/actu/eric-zemmour-definitivement-condamne-a-3-000-euros-d-amende-pour-provocation-a-la-haine-religieuse/583655"},
   {fr:"2019 : 3 000 € d'amende pour provocation à la haine religieuse, définitive après rejet de son pourvoi.",en:"2019: €3,000 fine for incitement to religious hatred, final after his appeal was rejected.",url:"https://www.ozap.com/actu/eric-zemmour-definitivement-condamne-a-3-000-euros-d-amende-pour-provocation-a-la-haine-religieuse/583655"},
   {fr:"Septembre 2025 : 15 000 € d'amende pour injures et provocation à la haine raciale (discours de 2019), définitive.",en:"September 2025: €15,000 fine for racist insults and incitement to racial hatred (2019 speech), final.",url:"https://www.lalibre.be/international/europe/2025/09/17/zemmour-definitivement-condamne-pour-racisme-les-lois-nadmettent-pas-que-la-haine-puisse-servir-de-fondement-a-notre-societe-2UQ2WKE7W5HYXJ3SKA2BHBG4YQ/"},
   {fr:"Décembre 2025 : condamnations définitives pour complicité d'injure publique et provocation à la haine (propos de 2020 sur les mineurs isolés, 10 000 €) et pour diffamation (1 000 €).",en:"December 2025: final convictions for complicity in public insult and incitement to hatred (2020 remarks on unaccompanied minors, €10,000) and for defamation (€1,000).",url:"https://www.leclubdesjuristes.com/en-bref/la-cour-de-cassation-confirme-deux-condamnations-deric-zemmour-pour-complicite-dinjure-publique-provocation-a-la-haine-et-pour-diffamation-13229/"},
   {fr:"24 novembre 2026 : condamnation définitive pour contestation de crime contre l'humanité (propos de 2019 sur Pétain), 10 000 € d'amende.",en:"24 November 2026: final conviction for contesting a crime against humanity (2019 remarks on Pétain), €10,000 fine.",url:"https://www.i24news.tv/fr/actu/france/artc-affaire-petain-la-condamnation-definitive-d-eric-zemmour"}
  ], ongoing:[], fc:{count:null,links:FC5("Éric Zemmour")},
  pos:{
   immigration:p5(2,"Quitter la CEDH ; renvoyer les délinquants étrangers, incarcérés ou non (programme européennes 2024).","Leave the ECHR; deport foreign offenders, jailed or not (2024 European programme).",ZEM),
   ame:p5(2,"Supprimer l'AME, en ne gardant que l'aide d'urgence.","Abolish AME, keeping only emergency care.",ZEM),
   europe:p5(-2,"Supprimer la Commission européenne ; placer le droit national au-dessus du droit européen.","Abolish the European Commission; put national law above EU law.",ZEM),
   climat:p5(-2,"Supprimer l'interdiction des voitures thermiques en 2035 et la directive sur la performance énergétique des bâtiments.","Scrap the 2035 combustion-car ban and the building energy performance directive.",ZEM),
   energie:p5(2,"Plan européen de relance du nucléaire ; fin des financements de l'éolien.","European nuclear revival plan; end funding for wind power.",ZEM),
   industrie:p5(1,"Droits de douane relevés sur les produits chinois ; moratoire sur les accords de libre-échange.","Higher tariffs on Chinese goods; moratorium on free-trade agreements.",ZEM),
   tpe:p5(1,"« Sobriété normative » : deux normes supprimées pour chaque norme créée.","\"Regulatory sobriety\": two rules scrapped for every new one.",ZEM),
   sante:p5(1,"1 000 médecins salariés par l'État dans les déserts médicaux ; services hospitaliers de proximité.","1,000 state-salaried doctors in medical deserts; local hospital services.",ZEM),
   discrim:p5(-2,"Supprimer le financement des associations LGBT militantes et des programmes « intersectionnels ».","End funding for activist LGBT associations and \"intersectional\" programmes.",ZEM)
  }},
{ id:"villepin", name:"Dominique de Villepin", party:"La France humaniste", partyId:"lfh",
  status:{fr:"Candidat déclaré le 20 novembre 2026 ; son équipe revendique environ 300 promesses de parrainage sur 500 (non validées).",en:"Declared candidate on 20 November 2026; his team claims about 300 of the 500 sponsorship pledges (not validated).",url:V5+"villepin"},
  prog:{fr:"« Réussir à nouveau » (programme présenté le 20 novembre 2026)",en:"\"Succeed again\" (programme presented on 20 November 2026)",year:2026,url:VIL},
  parl:{fr:"Aucun mandat parlementaire ; Premier ministre de 2005 à 2007",en:"No parliamentary mandate; Prime Minister 2005-2007",url:WK("Dominique de Villepin")},
  conv:[], ongoing:[
   {fr:"Pour information : relaxé dans l'affaire Clearstream (2010, confirmé en appel en 2011) ; enquête sur l'« affaire des statuettes » classée sans suite (2026, faits prescrits).",en:"For information: acquitted in the Clearstream case (2010, upheld on appeal in 2011); \"statuettes\" inquiry closed with no further action (2026, time-barred).",url:"https://www.boursedirect.fr/fr/actualites/categorie/politique/affaire-des-statuettes-l-enquete-visant-dominique-de-villepin-classee-sans-suite-afp-2ee36263c23627b0b0fabb9ce9264d5e5a7a51e4"}
  ], fc:{count:null,links:FC5("Villepin")},
  pos:{
   europe:p5(1,"Conseil de sécurité européen ; pilier européen au sein de l'OTAN.","European security council; European pillar within NATO.",VIL),
   ecole:p5(2,"Sanctuariser le budget de l'éducation : environ +20 % de dépense par élève sur dix ans.","Ring-fence the education budget: about +20% spending per pupil over ten years.",VIL),
   inclusion:p5(1,"Renforcer l'école inclusive (enseignant référent, AESH).","Strengthen inclusive schooling (lead teacher, support staff).",VIL),
   oqtf:p5(1,"Accords de réadmission ; moitié des centres de rétention dédiés aux OQTF troublant l'ordre public.","Readmission agreements; half of detention centres for removal orders involving public-order threats.",VIL),
   immigration:p5(1,"Enregistrement biométrique obligatoire des étrangers sans titre ; loi de programmation pluriannuelle.","Mandatory biometric registration of undocumented foreigners; multi-year programming law.",VIL),
   climat:p5(1,"Neutralité carbone 2050 inscrite dans la Constitution ; prix du carbone encadré.","2050 carbon neutrality in the Constitution; regulated carbon price.",VIL),
   energie:p5(1,"Nucléaire et renouvelables ; six EPR2 après évaluation des coûts.","Nuclear and renewables; six EPR2 reactors after cost review.",VIL),
   sante:p5(1,"+50 % de dépenses de prévention ; parcours coordonnés pour les maladies chroniques.","+50% prevention spending; coordinated care pathways for chronic illness.",VIL),
   recherche:p5(1,"« DARPA européenne » pour l'innovation de rupture.","A \"European DARPA\" for breakthrough innovation.",VIL)
  }},
{ id:"roussel", name:"Fabien Roussel", party:"Parti communiste français", partyId:"pcf",
  status:{fr:"Candidat déclaré le 6 septembre 2026 (désigné par 72 % des militants communistes). Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate on 6 September 2026 (chosen by 72% of Communist members). Sponsorships due by 12 March 2027.",url:V5+"roussel"},
  prog:{fr:"Positions issues du programme « La France des jours heureux » (2022), en attendant le programme 2027",en:"Positions from the 2022 programme \"La France des jours heureux\", pending the 2027 programme",year:2022,url:ROU},
  parl:{fr:"Député du Nord de 2017 à 2024",en:"MP for the Nord, 2017-2024",url:WK("Fabien Roussel")},
  conv:[], ongoing:[
   {fr:"Enquête préliminaire du Parquet national financier ouverte en 2022 pour détournement de fonds publics (soupçons d'emploi d'assistant parlementaire fictif entre 2009 et 2014). Il conteste ; aucune poursuite connue à ce jour.",en:"Preliminary inquiry by the financial prosecutor opened in 2022 for misuse of public funds (suspected fictitious parliamentary assistant job, 2009-2014). He denies it; no charges known to date.",url:"https://www.europe1.fr/node/86931"}
  ], fc:{count:null,links:FC5("Fabien Roussel")},
  pos:{
   aines:p5(2,"Retour de la retraite à 60 ans à taux plein.","Back to retirement at 60 on a full pension.",ROU),
   travail:p5(-2,"Semaine de 32 heures sans baisse de salaire.","32-hour week with no pay cut.",ROU),
   liberal:p5(-2,"Pôle financier public par nationalisation de grandes banques et assurances.","Public financial hub by nationalising major banks and insurers.",ROU),
   partage:p5(2,"Rétablir un ISF renforcé et supprimer des niches fiscales.","Restore a stronger wealth tax and scrap tax loopholes.",ROU),
   sante:p5(2,"Plan de développement de l'hôpital public ; pôle public du médicament.","Public hospital development plan; public medicines hub.",ROU),
   ecole:p5(2,"18 000 postes par an et baisse des effectifs par classe.","18,000 posts a year and smaller classes.",ROU),
   climat:p5(2,"Politique climatique conforme au GIEC, dotée de 140 Md€ par an.","IPCC-aligned climate policy funded at €140bn a year.",ROU),
   europe:p5(-1,"Fin du pacte de stabilité ; BCE placée sous contrôle démocratique.","End of the stability pact; ECB under democratic control.",ROU),
   monde:p5(-2,"Sortie de l'OTAN et demande de sa dissolution.","Leave NATO and call for its dissolution.",ROU),
   armee:p5(-1,"Signature du traité d'interdiction des armes nucléaires ; retrait du Sahel.","Sign the nuclear weapons ban treaty; withdraw from the Sahel.",ROU),
   ivg:p5(2,"Droit à l'IVG dans la Constitution, avec les moyens associés.","Abortion right in the Constitution, with the means to deliver it.",ROU),
   immigration:p5(-1,"Accueil fondé sur l'humanité ; voies légales et sécurisées de migration.","Humane reception; legal and safe migration routes.",ROU),
   autorite:p5(-1,"Abroger les lois jugées « liberticides » du dernier quinquennat.","Repeal laws seen as \"freedom-curbing\" from the last term.",ROU)
  }},
{ id:"dupontaignan", name:"Nicolas Dupont-Aignan", party:"Debout la France", partyId:"dlf",
  status:{fr:"Candidat déclaré (Debout la France). Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate (Debout la France). Sponsorships due by 12 March 2027.",url:LCP_LIST},
  prog:{fr:"Projet de Debout la France (554 mesures)",en:"Debout la France project (554 measures)",year:2026,url:NDA},
  parl:{fr:"Longtemps député de l'Essonne (8e circonscription)",en:"Long-time MP for Essonne (8th constituency)",url:WK("Nicolas Dupont-Aignan")},
  conv:[], ongoing:[], fc:{count:null,links:FC5("Dupont-Aignan")},
  pos:{
   institutions:p5(2,"Référendum d'initiative citoyenne constituant ; retour au septennat avec référendum révocatoire.","Citizens' initiative referendum; back to a 7-year term with a recall referendum.",NDA),
   autorite:p5(2,"10 000 policiers et gendarmes de plus ; présomption de légitime défense ; majorité pénale à 16 ans.","10,000 more police; presumption of self-defence; criminal majority at 16.",NDA),
   immigration:p5(2,"Sortie de Schengen ; asile seulement aux frontières ; regroupement familial strictement limité.","Leave Schengen; asylum only at the border; strictly limited family reunification.",NDA),
   ame:p5(2,"Supprimer l'AME, avec des dispensaires d'urgence avant expulsion.","Abolish AME, with emergency clinics before removal.",NDA),
   europe:p5(-2,"Sortie de l'Union européenne.","Leave the European Union.",NDA),
   monde:p5(-2,"Paix en Ukraine et partenariat avec la Russie ; sortie du commandement intégré de l'OTAN.","Peace in Ukraine and partnership with Russia; leave NATO's integrated command.",NDA),
   energie:p5(2,"Au moins 70 % de nucléaire ; fin des aides à l'éolien et au solaire.","At least 70% nuclear; end subsidies for wind and solar.",NDA),
   industrie:p5(2,"75 % de la commande publique réservée aux produits fabriqués en France.","75% of public procurement reserved for French-made goods.",NDA),
   tpe:p5(-1,"Commande publique « made in France » en privilégiant les PME.","\"Made in France\" public procurement favouring SMEs.",NDA),
   ecole:p5(1,"+15 % de salaire net pour les professeurs en quatre ans ; uniforme obligatoire.","+15% net pay for teachers over four years; compulsory uniform.",NDA),
   ivg:p5(1,"Renforcer la santé des femmes, dont l'accès à l'IVG.","Strengthen women's health, including access to abortion.",NDA),
   inclusion:p5(1,"AAH relevée d'environ 300 € pour les handicaps lourds.","Disability allowance raised by about €300 for severe disabilities.",NDA)
  }},
{ id:"arthaud", name:"Nathalie Arthaud", party:"Lutte ouvrière", partyId:"lo",
  status:{fr:"Candidate déclarée (Lutte ouvrière, décembre 2025). Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate (Lutte ouvrière, December 2025). Sponsorships due by 12 March 2027.",url:LCP_LIST},
  prog:{fr:"Dépliant de campagne du 3 novembre 2026",en:"Campaign leaflet of 3 November 2026",year:2026,url:ART},
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:WK("Nathalie Arthaud")},
  conv:[], ongoing:[], fc:{count:null,links:FC5("Nathalie Arthaud")},
  pos:{
   liberal:p5(-2,"Exproprier les actionnaires sans indemnité ; collectiviser les grands moyens de production et les banques.","Expropriate shareholders without compensation; collectivise major means of production and banks.",ART),
   travail:p5(-2,"Interdire les licenciements ; répartir le travail sans perte de salaire.","Ban layoffs; share out work with no loss of pay.",ART),
   partage:p5(2,"Réquisitionner les profits pour financer hôpitaux, écoles et logements.","Requisition profits to fund hospitals, schools and housing.",ART),
   aines:p5(1,"Augmenter retraites et pensions et les indexer sur l'inflation.","Raise pensions and index them to inflation.",ART),
   armee:p5(-2,"Arrêter la course aux armements et réaffecter l'argent à la santé et aux salaires.","Stop the arms race and redirect money to health and wages.",ART),
   immigration:p5(-2,"Régulariser tous les sans-papiers ; liberté de circulation et d'installation.","Regularise all undocumented migrants; freedom of movement and settlement.",ART),
   industrie:p5(2,"Planifier l'économie après expropriation des grands groupes.","Plan the economy after expropriating major groups.",ART),
   climat:p5(1,"Transports en commun gratuits ; contrôle des rejets industriels par les riverains.","Free public transport; residents' control over industrial emissions.",ART),
   sante:p5(1,"Rouvrir les maternités et centres de santé de proximité fermés.","Reopen closed local maternity units and health centres.",ART),
   monde:p5(-1,"Retirer les troupes françaises d'Afrique.","Withdraw French troops from Africa.",ART)
  }}
);

// Statut des candidats déjà présents
const STATUS_OLD = {
 melenchon:{fr:"Candidat déclaré (LFI). Un accord avec Les Écologistes est soumis au vote de leurs adhérents du 10 au 13 décembre 2026.",en:"Declared candidate (LFI). A deal with the Greens is put to their members' vote on 10-13 December 2026.",url:"https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-annonce-un-accord-avec-lfi-pour-faire-gagner-jean"},
 glucksmann:{fr:"Candidat déclaré, vainqueur de la primaire socialiste (octobre 2026).",en:"Declared candidate, winner of the Socialist primary (October 2026).",url:LCP_LIST},
 philippe:{fr:"Candidat déclaré (Horizons). Une candidature unique du bloc central reste en discussion.",en:"Declared candidate (Horizons). A single centrist candidacy is still under discussion.",url:LCP_LIST},
 retailleau:{fr:"Candidat déclaré (LR). Le mode de désignation à droite reste ouvert.",en:"Declared candidate (LR). How the right picks its candidate is still open.",url:LCP_LIST},
 lepen:{fr:"Candidate déclarée, en attente de la décision de la Cour de cassation (au plus tard début avril 2027). En cas d'empêchement, Jordan Bardella serait le candidat du RN.",en:"Declared candidate, awaiting the Court of Cassation's ruling (by early April 2027 at the latest). If she is barred, Jordan Bardella would be the RN candidate.",url:"https://lcp.fr/index%2ephp/actualites/pourvoi-de-marine-le-pen-la-cour-de-cassation-pourrait-etre-en-mesure-de-se-prononcer"}
};
for (const c of window.CANDIDATES) if (STATUS_OLD[c.id]) c.status = STATUS_OLD[c.id];

// « Impact pour moi » — mesures explicites seulement
Object.assign(window.IMPACT, {
 attal: p => [
  ["fin",0,t("Pas de hausse d'impôts ; 150 Md€ d'économies, pas toutes détaillées.","No tax rises; €150bn of savings, not all detailed."),ATT],
  p.st==="fonc" && ["fin",-1,t("100 000 postes en moins dans l'État et les collectivités, sans licenciement.","100,000 fewer public posts, without layoffs."),ATT],
  p.kids>0 && ["edu",1,t("Objectif de moins de 20 élèves par classe.","Aim of fewer than 20 pupils per class."),ATT],
  p.nat==="non" && ["min",-1,t("Immigration à points, quotas votés par le Parlement, regroupement familial plus strict.","Points-based immigration, parliamentary quotas, stricter family reunification."),ATT]
 ],
 zemmour: p => [
  p.nat==="non" && ["min",-1,t("Renvoi des étrangers délinquants ; AME supprimée sauf urgence ; sortie de la CEDH (programme européennes 2024).","Deportation of foreign offenders; AME abolished except emergencies; leaving the ECHR (2024 programme)."),ZEM],
  has(p,"lgbt") && ["min",-1,t("Fin du financement des associations LGBT militantes.","End of funding for activist LGBT associations."),ZEM]
 ],
 villepin: p => [
  p.kids>0 && ["edu",1,t("Budget de l'éducation sanctuarisé : environ +20 % par élève sur dix ans.","Education budget ring-fenced: about +20% per pupil over ten years."),VIL],
  has(p,"hand") && ["min",1,t("École inclusive renforcée (enseignant référent, AESH).","Stronger inclusive schooling (lead teacher, support staff)."),VIL],
  p.nat==="non" && ["min",-1,t("Enregistrement biométrique obligatoire des étrangers sans titre de séjour.","Mandatory biometric registration of foreigners without a residence permit."),VIL]
 ],
 roussel: p => [
  ["ret",1,t("Retraite à 60 ans à taux plein (programme 2022).","Retirement at 60 on a full pension (2022 programme)."),ROU],
  working(p) && p.st!=="etu" && ["fin",1,t("Semaine de 32 heures sans baisse de salaire.","32-hour week with no pay cut."),ROU],
  p.st==="etu" && ["edu",1,t("Revenu étudiant de 850 € par mois.","Student income of €850 a month."),ROU],
  p.wea>=3 && ["fin",-1,t("ISF rétabli et renforcé.","Wealth tax restored and strengthened."),ROU]
 ],
 dupontaignan: p => [
  p.kids>0 && ["fin",1,t("10 000 € versés à chaque nouveau-né, bloqués jusqu'à la retraite.","€10,000 for every newborn, locked until retirement."),NDA],
  has(p,"hand") && ["min",1,t("AAH relevée d'environ 300 € pour les handicaps lourds.","Disability allowance up about €300 for severe disabilities."),NDA],
  p.nat==="non" && ["min",-1,t("Suppression de l'AME ; regroupement familial strictement limité ; sortie de Schengen.","AME abolished; strictly limited family reunification; leaving Schengen."),NDA]
 ],
 arthaud: p => [
  working(p) && p.st!=="etu" && ["fin",1,t("SMIC à 2 200 € ; salaires indexés sur l'inflation ; licenciements interdits.","Minimum wage at €2,200; wages indexed to inflation; layoffs banned."),ART],
  p.nat==="non" && ["min",1,t("Régularisation de tous les sans-papiers ; droit de vote des travailleurs immigrés.","All undocumented migrants regularised; voting rights for immigrant workers."),ART]
 ]
});

// Mise en garde discrète : réponses « partagé » sur la plupart des questions
window.IMMOBILISME = {
 sum:{fr:"Vous êtes « partagé·e » sur la plupart des questions",en:"You are \"undecided\" on most questions"},
 intro:{fr:"C'est légitime : beaucoup de sujets sont difficiles. Mais l'histoire montre que ne pas trancher a aussi un coût, parfois aussi lourd que les excès :",en:"That's legitimate: many issues are hard. But history shows that not deciding also has a cost, sometimes as heavy as going to extremes:"},
 items:[
  [{fr:"IVe République (1946-1958) : 24 gouvernements en douze ans, incapables de trancher la question algérienne ; le régime s'effondre lors de la crise de mai 1958.",en:"Fourth Republic (1946-1958): 24 governments in twelve years, unable to settle the Algerian question; the regime collapsed in the May 1958 crisis."},WK("Crise de mai 1958")],
  [{fr:"Amiante : dangers connus depuis le début du XXe siècle, interdiction en France seulement en 1997 ; un rapport du Sénat (2005) parle d'un drame aux dizaines de milliers de victimes.",en:"Asbestos: dangers known since the early 20th century, banned in France only in 1997; a 2005 Senate report describes a tragedy with tens of thousands of victims."},WK("Affaire de l'amiante")],
  [{fr:"Japon, années 1990 : faute d'assainir rapidement ses banques, le pays connaît une « décennie perdue » de stagnation.",en:"Japan, 1990s: by failing to clean up its banks quickly, the country went through a \"lost decade\" of stagnation."},WK("Décennie perdue (Japon)")],
  [{fr:"Climat : selon le GIEC, chaque année de retard rend la baisse des émissions plus brutale et plus coûteuse.",en:"Climate: according to the IPCC, every year of delay makes cutting emissions sharper and costlier."},WK("Groupe d'experts intergouvernemental sur l'évolution du climat")]
 ],
 end:{fr:"Pour des résultats plus parlants, essayez de pencher, même « un peu », sur les sujets qui comptent le plus pour vous.",en:"For more telling results, try leaning, even \"slightly\", on the issues that matter most to you."}
};

// Compteur public et mention « répondre plusieurs fois »
const CNT_T = {
 fr:["{n} personnes ont déjà répondu à ce questionnaire","Vous pouvez répondre autant de fois que vous le souhaitez : vos résultats peuvent évoluer, car les programmes et les nouveaux candidats sont ajoutés au fil de la campagne, dès qu'ils sont annoncés."],
 en:["{n} people have already taken this questionnaire","You can take it as many times as you like: your results may change, because programmes and new candidates are added throughout the campaign as soon as they are announced."],
 es:["{n} personas ya han respondido a este cuestionario","Puede responder tantas veces como quiera: sus resultados pueden cambiar, porque los programas y los nuevos candidatos se añaden a lo largo de la campaña en cuanto se anuncian."],
 de:["{n} Personen haben diesen Fragebogen bereits ausgefüllt","Sie können so oft antworten, wie Sie möchten: Ihre Ergebnisse können sich ändern, da Programme und neue Kandidaten im Laufe des Wahlkampfs ergänzt werden, sobald sie bekannt sind."],
 pt:["{n} pessoas já responderam a este questionário","Pode responder quantas vezes quiser: os seus resultados podem mudar, porque os programas e os novos candidatos são acrescentados ao longo da campanha assim que são anunciados."],
 pl:["Na ten kwestionariusz odpowiedziało już {n} osób","Możesz odpowiadać dowolnie wiele razy: wyniki mogą się zmieniać, bo programy i nowi kandydaci są dodawani w trakcie kampanii, gdy tylko zostaną ogłoszeni."],
 it:["{n} persone hanno già risposto a questo questionario","Puoi rispondere tutte le volte che vuoi: i risultati possono cambiare, perché programmi e nuovi candidati vengono aggiunti durante la campagna appena vengono annunciati."],
 el:["{n} άτομα έχουν ήδη απαντήσει σε αυτό το ερωτηματολόγιο","Μπορείτε να απαντήσετε όσες φορές θέλετε: τα αποτελέσματα μπορεί να αλλάξουν, καθώς προγράμματα και νέοι υποψήφιοι προστίθενται κατά τη διάρκεια της εκστρατείας μόλις ανακοινωθούν."],
 ar:["أجاب {n} شخصًا على هذا الاستبيان حتى الآن","يمكنك الإجابة عدة مرات كما تشاء: قد تتغير نتائجك لأن البرامج والمرشحين الجدد يُضافون طوال الحملة فور الإعلان عنهم."],
 sv:["{n} personer har redan svarat på enkäten","Du kan svara hur många gånger du vill: resultaten kan ändras, eftersom program och nya kandidater läggs till under kampanjen så snart de presenteras."],
 fi:["{n} henkilöä on jo vastannut tähän kyselyyn","Voit vastata niin monta kertaa kuin haluat: tulokset voivat muuttua, koska ohjelmia ja uusia ehdokkaita lisätään kampanjan aikana heti kun ne julkistetaan."],
 nl:["{n} mensen hebben deze vragenlijst al ingevuld","U kunt zo vaak antwoorden als u wilt: uw resultaten kunnen veranderen, omdat programma's en nieuwe kandidaten tijdens de campagne worden toegevoegd zodra ze bekend zijn."],
 da:["{n} personer har allerede besvaret spørgeskemaet","Du kan svare så mange gange, du vil: dine resultater kan ændre sig, fordi programmer og nye kandidater tilføjes i løbet af kampagnen, så snart de offentliggøres."],
 vls:["{n} mensen hebben deze vragenlijst al ingevuld","Ge kunt zo vaak antwoorden als ge wilt: uw resultaten kunnen veranderen, omdat programma's en nieuwe kandidaten tijdens de campagne worden toegevoegd zodra ze bekend zijn."]
};
for (const [l,[a,b]] of Object.entries(CNT_T)) if (window.UI[l]) { window.UI[l].cnt=a; window.UI[l].again=b; }
const PRIV_T = {
 fr:"Statistiques anonymes uniquement : ni adresse IP, ni cookie, ni réponse individuelle conservés.",
 en:"Anonymous statistics only: no IP address, cookie or individual answer is kept.",
 es:"Solo estadísticas anónimas: no se guarda ninguna dirección IP, cookie ni respuesta individual.",
 de:"Nur anonyme Statistiken: keine IP-Adresse, keine Cookies, keine Einzelantworten werden gespeichert.",
 pt:"Apenas estatísticas anónimas: não se guarda endereço IP, cookie nem resposta individual.",
 pl:"Tylko anonimowe statystyki: nie zapisujemy adresu IP, plików cookie ani pojedynczych odpowiedzi.",
 it:"Solo statistiche anonime: nessun indirizzo IP, cookie o risposta individuale viene conservato.",
 el:"Μόνο ανώνυμα στατιστικά: δεν αποθηκεύεται διεύθυνση IP, cookie ή μεμονωμένη απάντηση.",
 ar:"إحصاءات مجهولة فقط: لا يُحفظ أي عنوان IP أو ملف تعريف ارتباط أو إجابة فردية.",
 sv:"Endast anonym statistik: ingen IP-adress, cookie eller enskilt svar sparas.",
 fi:"Vain nimetöntä tilastointia: IP-osoitetta, evästeitä tai yksittäisiä vastauksia ei tallenneta.",
 nl:"Alleen anonieme statistieken: geen IP-adres, cookie of individueel antwoord wordt bewaard.",
 da:"Kun anonyme statistikker: ingen IP-adresse, cookie eller individuelle svar gemmes.",
 vls:"Alleen anonieme statistieken: geen IP-adres, cookie of individueel antwoord wordt bewaard."
};
for (const [l,v] of Object.entries(PRIV_T)) if (window.UI[l]) window.UI[l].priv=v;
