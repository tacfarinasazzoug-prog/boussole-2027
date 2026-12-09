// Boussole 2027 — candidatures déclarées ajoutées le 9 décembre 2026
// Source de recensement : candidatspresidentielles2027.fr (fiches sourcées) ; positions limitées à ce qui est publié.
(function(){
const F = s => "https://www.candidatspresidentielles2027.fr/candidats/"+s;
const q = (s,fr,en,u) => [s,{fr,en},u];
const P = (id,name) => { if(!window.PARTIES[id]) window.PARTIES[id] = {name,items:[PENDING5]}; };
const C = o => { P(o.partyId,o.party); o.conv=o.conv||[]; o.ongoing=o.ongoing||[]; o.fc={count:null,links:FC5(o.name)}; window.CANDIDATES.push(o); };
const ST = (d,dEn,u) => ({fr:"Candidat(e) déclaré(e) ("+d+"). Parrainages à obtenir avant le 12 mars 2027.",en:"Declared candidate ("+dEn+"). Sponsorships due by 12 March 2027.",url:u});
const NOPARL = n => ({fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:WK(n)});
const PROG = (fr,en,year,url) => ({fr,en,year,url});

// ---------- Droite et centre ----------
let u = F("david-lisnard");
C({ id:"lisnard", name:"David Lisnard", party:"Nouvelle Énergie", partyId:"ne",
  status:ST("31 mars 2026","31 March 2026",u),
  prog:PROG("Orientations de Nouvelle Énergie (programme non chiffré)","Nouvelle Énergie guidelines (not costed)",2026,"https://www.unenouvelleenergie.fr/notre-programme/"),
  parl:{fr:"Maire de Cannes ; aucun mandat parlementaire",en:"Mayor of Cannes; no parliamentary mandate",url:WK("David Lisnard")},
  pos:{
   immigration:q(2,"Moins de titres de séjour, regroupement familial durci, fin du droit du sol automatique.","Fewer residence permits, tighter family reunification, end of automatic birthright citizenship.",u),
   autorite:q(1,"Fermeté contre le narcotrafic et l'islamisme radical.","Firmness against drug trafficking and radical Islamism.",u),
   liberal:q(1,"Retour à l'équilibre budgétaire et baisse des dépenses publiques.","Balanced budget and lower public spending.",u),
   travail:q(1,"Assouplir les règles du travail.","Loosen labour rules.",u),
   pme:q(1,"Baisser la fiscalité de production.","Cut production taxes.",u),
   industrie:q(1,"Réindustrialisation.","Reindustrialisation.",u),
   institutions:q(1,"Réformer la Ve République et décentraliser.","Reform the Fifth Republic and decentralise.",u),
   ecole:q(-1,"Autonomie des établissements et plus de libre choix pour les familles.","School autonomy and more choice for families.",u),
   agriculture:q(2,"Agriculture productive, souveraineté alimentaire, moins de normes.","Productive farming, food sovereignty, fewer rules.",u)
  }});

u = F("xavier-bertrand");
C({ id:"bertrand", name:"Xavier Bertrand", party:"Nous France", partyId:"nf",
  status:ST("annoncée le 3 février 2024","announced 3 February 2024",u),
  prog:PROG("Grandes orientations de Nous France (programme complet en construction)","Nous France main orientations (full programme in progress)",2026,"https://www.nousfrance.fr/vision/"),
  parl:{fr:"Président de la région Hauts-de-France ; ancien député de l'Aisne",en:"President of Hauts-de-France region; former MP for Aisne",url:WK("Xavier Bertrand")},
  pos:{
   autorite:q(2,"Majorité pénale à 15 ans, peines minimales pour récidivistes, prison automatique pour agression de policiers, pompiers ou maires.","Criminal majority at 15, minimum sentences for repeat offenders, automatic prison for assaulting police, firefighters or mayors.",u),
   immigration:q(1,"Reprendre le contrôle des flux, immigration plus encadrée.","Regain control of flows, more regulated immigration.",u),
   institutions:q(1,"« République des territoires » : plus de décisions prises localement.","'Republic of the regions': more decisions taken locally.",u),
   europe:q(-1,"Souveraineté et Europe moins technocratique.","Sovereignty and a less technocratic Europe.",u)
  }});

u = F("gilles-platret");
C({ id:"platret", name:"Gilles Platret", party:"Divers droite", partyId:"platret",
  status:ST("8 octobre 2026, Chalon-sur-Saône","8 October 2026, Chalon-sur-Saône",u),
  prog:PROG("Annonces de campagne (pas de programme chiffré)","Campaign announcements (no costed programme)",2026,u),
  parl:{fr:"Maire de Chalon-sur-Saône ; aucun mandat parlementaire",en:"Mayor of Chalon-sur-Saône; no parliamentary mandate",url:WK("Gilles Platret")},
  pos:{
   travail:q(2,"Abolir les 35 heures et revenir aux 39 heures.","Abolish the 35-hour week and return to 39 hours.",u),
   immigration:q(2,"Rétablir les frontières, forte baisse des titres de séjour.","Restore border controls, sharp cut in residence permits.",u),
   republique:q(2,"Interdire le voile dans l'espace public et les Frères musulmans (« loi d'assimilation »).","Ban the veil in public spaces and the Muslim Brotherhood ('assimilation law').",u),
   autorite:q(2,"Plus de moyens pour la sécurité, la justice et les prisons ; discipline en classe.","More resources for security, justice and prisons; discipline in class.",u),
   armee:q(2,"Accélérer le réarmement.","Speed up rearmament.",u)
  }});

u = F("olivier-becht");
C({ id:"becht", name:"Olivier Becht", party:"Sans étiquette (centre)", partyId:"becht",
  status:ST("24 septembre 2026, Rixheim","24 September 2026, Rixheim",u),
  prog:PROG("« Projet France » (livre ; pas de programme chiffré)","'Projet France' (book; no costed programme)",2026,u),
  parl:{fr:"Député du Haut-Rhin, ancien ministre",en:"MP for Haut-Rhin, former minister",url:WK("Olivier Becht")},
  pos:{
   autorite:q(1,"Centres de redressement pour délinquants encadrés par d'anciens militaires.","Correction centres for offenders run by former soldiers.",u),
   institutions:q(1,"Un « fédéralisme à la française ».","A 'French-style federalism'.",u)
  }});

u = F("teddy-riner");
C({ id:"riner", name:"Teddy Riner", party:"Sans étiquette", partyId:"riner",
  status:ST("9 novembre 2026","9 November 2026",u),
  prog:PROG("Premières orientations (non chiffrées)","First orientations (not costed)",2026,u),
  parl:NOPARL("Teddy Riner"),
  pos:{
   aines:q(-1,"Réforme des retraites tenant compte de la démographie, avec une part de capitalisation possible.","Pension reform reflecting demographics, possibly with a funded component.",u),
   discrim:q(1,"Combattre les discriminations (nom, couleur de peau, réseau) dans l'accès des jeunes à l'avenir.","Fight discrimination (name, skin colour, connections) in young people's prospects.",u)
  }});

// ---------- Gauche et écologie ----------
u = F("marine-tondelier");
C({ id:"tondelier", name:"Marine Tondelier", party:"Les Écologistes", partyId:"eco",
  status:{fr:"Candidate désignée par Les Écologistes. Un accord avec LFI est soumis au vote des adhérents du 10 au 13 décembre 2026. Parrainages à obtenir avant le 12 mars 2027.",en:"Candidate chosen by Les Écologistes. A deal with LFI is put to members' vote on 10-13 December 2026. Sponsorships due by 12 March 2027.",url:"https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-annonce-un-accord-avec-lfi-pour-faire-gagner-jean"},
  prog:PROG("Orientations des Écologistes (programme non chiffré)","Les Écologistes orientations (not costed)",2026,"https://marinetondelier.fr/"),
  parl:NOPARL("Marine Tondelier"),
  pos:{
   climat:q(2,"Sortie progressive des fossiles et rénovation thermique massive.","Gradual fossil-fuel exit and massive thermal renovation.",u),
   energie:q(-1,"Ligne du parti : sortie du nucléaire ; convention citoyenne saisie sur la question.","Party line: nuclear phase-out; citizens' convention to decide.",u),
   agriculture:q(-1,"« Sécurité sociale de l'alimentation » et agriculture durable.","'Food social security' and sustainable farming.",u),
   institutions:q(2,"Référendum pour une assemblée constituante.","Referendum for a constituent assembly.",u),
   europe:q(2,"Europe intégrée comme échelle de l'action climatique.","An integrated Europe as the scale for climate action.",u),
   immigration:q(-1,"Défense du droit d'asile.","Defence of the right to asylum.",u),
   liberal:q(-1,"Critique du capitalisme, priorité à l'économie sociale et solidaire.","Critique of capitalism, priority to the social economy.",u)
  }});

u = F("delphine-batho");
C({ id:"batho", name:"Delphine Batho", party:"Génération Écologie", partyId:"ge",
  status:ST("25 novembre 2025","25 November 2025",u),
  prog:PROG("Projet de Génération Écologie (programme 2027 non publié)","Génération Écologie platform (2027 programme not yet published)",2025,"https://www.generationecologie.fr/a-propos/generation-ecologie/notre-projet/"),
  parl:{fr:"Députée des Deux-Sèvres, ancienne ministre de l'Écologie",en:"MP for Deux-Sèvres, former Environment minister",url:WK("Delphine Batho")},
  pos:{
   climat:q(2,"Décroissance et sortie accélérée des énergies fossiles.","Degrowth and faster exit from fossil fuels.",u),
   agriculture:q(-2,"Contre le modèle agricole industriel et chimique ; moins de pesticides.","Against industrial, chemical farming; fewer pesticides.",u),
   institutions:q(1,"« République écologique » ; contre le 49-3 et le présidentialisme.","'Ecological Republic'; against Article 49-3 and presidentialism.",u)
  }});

u = F("bernard-cazeneuve");
C({ id:"cazeneuve", name:"Bernard Cazeneuve", party:"La Convention", partyId:"conv",
  status:ST("28 avril 2026, confirmée le 30 juillet 2026","28 April 2026, confirmed 30 July 2026",u),
  prog:PROG("« Lettre aux Français » (pas de programme chiffré)","'Letter to the French' (no costed programme)",2026,"https://bc2027.fr/"),
  parl:{fr:"Ancien Premier ministre (2016-2017) et ancien député de la Manche",en:"Former Prime Minister (2016-2017) and former MP for Manche",url:WK("Bernard Cazeneuve")},
  pos:{
   autorite:q(1,"Priorité à la sécurité et à la lutte antiterroriste.","Priority to security and counter-terrorism.",u),
   europe:q(2,"Ancrage européen ferme.","Firm European anchoring.",u),
   energie:q(1,"Soutien assumé au nucléaire.","Open support for nuclear power.",u),
   monde:q(2,"Soutien à l'Ukraine dans le cadre européen et atlantique.","Support for Ukraine within the European and Atlantic framework.",u),
   discrim:q(1,"Égalité femmes-hommes et lutte contre les discriminations.","Gender equality and fighting discrimination.",u)
  }});

u = F("karim-bouamrane");
C({ id:"bouamrane", name:"Karim Bouamrane", party:"La France Humaine et Forte", partyId:"fhf",
  status:ST("9 juin 2026","9 June 2026",u),
  prog:PROG("Manifeste de La France Humaine et Forte (non chiffré)","La France Humaine et Forte manifesto (not costed)",2026,"https://www.lafrancehumaineetforte.fr/"),
  parl:{fr:"Maire de Saint-Ouen ; aucun mandat parlementaire",en:"Mayor of Saint-Ouen; no parliamentary mandate",url:WK("Karim Bouamrane")},
  pos:{
   armee:q(1,"Renforcer la défense pour une dissuasion crédible.","Strengthen defence for credible deterrence.",u),
   sante:q(1,"Lutter contre les déserts médicaux.","Tackle medical deserts.",u),
   autorite:q(1,"Sécurité prioritaire, combat contre le narcotrafic.","Security as a priority, fight against drug trafficking.",u),
   immigration:q(0,"Politique « digne et ferme » : accueillir les ayants droit, reconduire les irréguliers.","'Dignified and firm' policy: welcome those entitled, remove irregular migrants.",u),
   climat:q(1,"Transition écologique « juste ».","A 'fair' ecological transition.",u)
  }});

// ---------- Souverainistes ----------
u = F("florian-philippot");
C({ id:"philippot", name:"Florian Philippot", party:"Les Patriotes", partyId:"pat",
  status:ST("9 mai 2026","9 May 2026",u),
  prog:PROG("« Grandes orientations pour un projet patriote » (2025)","'Main orientations for a patriotic project' (2025)",2025,"https://les-patriotes.fr/wp-content/uploads/2025/09/lespatriotes_projet.pdf"),
  parl:{fr:"Ancien député européen (2014-2019)",en:"Former MEP (2014-2019)",url:WK("Florian Philippot")},
  pos:{
   europe:q(-2,"Frexit : sortie de l'UE, de l'euro, de Schengen et de la CEDH.","Frexit: leave the EU, the euro, Schengen and the ECHR.",u),
   monde:q(-2,"Sortie de l'OTAN ; contre les livraisons d'armes à l'Ukraine.","Leave NATO; against arms deliveries to Ukraine.",u),
   institutions:q(2,"RIC dans la Constitution ; toute révision constitutionnelle par référendum.","Citizens' initiative referendum in the Constitution; all constitutional changes by referendum.",u),
   energie:q(2,"Monopole public, EDF renforcé, nucléaire et hydraulique, arrêt des éoliennes.","Public monopoly, stronger EDF, nuclear and hydro, no more wind turbines.",u),
   industrie:q(2,"Planification, protectionnisme ciblé, réindustrialisation.","Planning, targeted protectionism, reindustrialisation.",u),
   climat:q(-1,"Préserver les voitures thermiques au-delà de 2035.","Keep combustion-engine cars beyond 2035.",u),
   autorite:q(2,"Peines planchers, fin des réductions automatiques de peine.","Minimum sentences, no more automatic sentence reductions.",u),
   immigration:q(2,"Fin de l'immigration de masse, conditions d'installation durcies.","End mass immigration, tougher settlement conditions.",u),
   oqtf:q(2,"Appliquer systématiquement les OQTF.","Systematically enforce removal orders.",u),
   pme:q(1,"Fiscalité plus avantageuse et simplification pour TPE-PME et artisans.","Lower taxes and simpler rules for small firms and craftspeople.",u)
  }});

u = F("francois-asselineau");
C({ id:"asselineau", name:"François Asselineau", party:"Union populaire républicaine", partyId:"upr",
  status:ST("campagne lancée en mars 2026","campaign launched in March 2026",u),
  prog:PROG("Programme présidentiel 2022, en attendant un programme 2027","2022 presidential programme, pending a 2027 programme",2022,"https://upr.fr/notre-programme"),
  parl:NOPARL("François Asselineau"),
  ongoing:[{fr:"Renvoyé devant le tribunal correctionnel de Paris pour harcèlement et agressions sexuelles (AFP, mai 2026), après un non-lieu frappé d'appel ; il conteste les faits.",en:"Sent for trial before the Paris criminal court for sexual harassment and assault (AFP, May 2026), after a dismissal appealed by prosecutors; he denies the allegations.",url:"https://www.mediapart.fr/journal/fil-dactualites/190526/agression-et-harcelement-sexuels-francois-asselineau-renvoye-en-correctionnelle"}],
  pos:{
   europe:q(-2,"Frexit : sortie de l'UE et de l'euro, retour au franc.","Frexit: leave the EU and the euro, back to the franc.",u),
   monde:q(-2,"Sortie de l'OTAN, indépendance nationale.","Leave NATO, national independence.",u),
   institutions:q(2,"RIC, référendum obligatoire pour réviser la Constitution, vote blanc reconnu (programme 2022).","Citizens' initiative referendum, mandatory referendum for constitutional change, blank vote counted (2022 programme).",u),
   aines:q(1,"Retraites par répartition garanties dans la Constitution, pensions indexées sur l'inflation (programme 2022).","Pay-as-you-go pensions guaranteed in the Constitution, indexed to inflation (2022 programme).",u),
   sante:q(2,"Rouvrir 30 000 lits à l'hôpital public (programme 2022).","Reopen 30,000 public hospital beds (2022 programme).",u),
   autorite:q(1,"Budgets police et justice +20 % (programme 2022).","Police and justice budgets +20% (2022 programme).",u),
   immigration:q(1,"Sortie de Schengen ; référendums sur le regroupement familial et le droit du sol (programme 2022).","Leave Schengen; referendums on family reunification and birthright citizenship (2022 programme).",u),
   oqtf:q(1,"Meilleure exécution des OQTF (programme 2022).","Better enforcement of removal orders (2022 programme).",u),
   pme:q(1,"Charges patronales des PME réduites de 50 % (programme 2022).","SME employer contributions cut by 50% (2022 programme).",u),
   numerique:q(-1,"Contre la surveillance numérique généralisée et l'identité numérique obligatoire.","Against generalised digital surveillance and mandatory digital ID.",u)
  }});

u = F("francis-lalanne");
C({ id:"lalanne", name:"Francis Lalanne", party:"France Libre", partyId:"fl",
  status:ST("19 août 2026","19 August 2026",u),
  prog:PROG("Axes annoncés (aucun document programmatique vérifié)","Announced themes (no verified programme document)",2026,u),
  parl:NOPARL("Francis Lalanne"),
  pos:{
   europe:q(-2,"Sortie de l'Union européenne.","Leave the European Union.",u),
   monde:q(-2,"Sortie de l'OTAN.","Leave NATO.",u),
   institutions:q(2,"Démocratie plus directe et participative.","More direct and participatory democracy.",u)
  }});

u = F("natacha-polony");
C({ id:"polony", name:"Natacha Polony", party:"Nous sommes la France", partyId:"nslf",
  status:ST("14 octobre 2026","14 October 2026",u),
  prog:PROG("Premières propositions, surtout agricoles (pas de programme complet)","First proposals, mainly on farming (no full programme)",2026,"https://www.pleinchamp.com/actualite/natacha-polony-candidate-a-l-elysee-avec-l-agriculture-comme-champ-de-bataille"),
  parl:NOPARL("Natacha Polony"),
  pos:{
   tpe:q(-1,"Encadrer les centrales d'achat ; priorité aux produits français dans la commande publique.","Regulate retail buying groups; priority to French products in public procurement.",u)
  }});

// ---------- Extrême gauche ----------
u = F("anasse-kazib");
C({ id:"kazib", name:"Anasse Kazib", party:"Révolution permanente", partyId:"rp",
  status:ST("1er juin 2026","1 June 2026",u),
  prog:PROG("Propositions de campagne","Campaign proposals",2026,"https://anasse2027.fr/"),
  parl:NOPARL("Anasse Kazib"),
  ongoing:[{fr:"Enquête pour apologie du terrorisme ouverte après octobre 2023 ; aucune issue connue.",en:"Investigation for condoning terrorism opened after October 2023; no known outcome.",url:WK("Anasse Kazib")}],
  pos:{
   aines:q(2,"Retraite à 60 ans, 55 ans pour les métiers pénibles.","Retirement at 60, 55 for arduous jobs.",u),
   liberal:q(-2,"Exproprier sans indemnité les secteurs stratégiques (énergie, santé).","Expropriate strategic sectors (energy, health) without compensation.",u),
   immigration:q(-2,"Régulariser tous les travailleurs sans papiers.","Regularise all undocumented workers.",u),
   armee:q(-2,"Démanteler et reconvertir l'industrie de l'armement.","Dismantle and convert the arms industry.",u),
   monde:q(-2,"Fermer les bases militaires françaises à l'étranger.","Close French military bases abroad.",u),
   institutions:q(2,"Abolir la présidence de la Ve République.","Abolish the Fifth Republic presidency.",u)
  }});

u = F("selma-labib");
C({ id:"labib", name:"Selma Labib", party:"NPA-Révolutionnaires", partyId:"npar",
  status:ST("17 juin 2026","17 June 2026",u),
  prog:PROG("Communiqué de candidature","Candidacy statement",2026,"https://npa-revolutionnaires.org/communique-presidentielle-2027-selma-labib-une-candidature-ouvriere-et-revolutionnaire-soutenue-par-gael-quirante/"),
  parl:NOPARL("Selma Labib"),
  pos:{
   liberal:q(-2,"« En finir avec le système capitaliste ».","'Put an end to the capitalist system'.",u),
   monde:q(-2,"Contre l'« impérialisme français ».","Against 'French imperialism'.",u)
  }});

// ---------- Démocratie directe et autres ----------
u = F("juan-branco");
C({ id:"branco", name:"Juan Branco", party:"Les Ruches", partyId:"ruches",
  status:ST("19 décembre 2025","19 December 2025",u),
  prog:PROG("Projet « La Voie » (volet institutionnel publié)","'La Voie' project (institutional part published)",2026,"https://ruches.org/juan-branco"),
  parl:NOPARL("Juan Branco"),
  ongoing:[{fr:"Mis en examen en 2021 et en 2023 ; il conteste les accusations. (Suspension disciplinaire de neuf mois par le barreau de Paris, confirmée en appel en 2025 : sanction non pénale.)",en:"Placed under formal investigation in 2021 and 2023; he denies the accusations. (Nine-month disciplinary suspension by the Paris bar, upheld on appeal in 2025: not a criminal penalty.)",url:WK("Juan Branco")}],
  pos:{
   institutions:q(2,"Changement de régime, démocratie directe à la suisse, RIC, mandat impératif et révocable.","Regime change, Swiss-style direct democracy, citizens' referendum, binding and recallable mandates.",u)
  }});

u = F("clara-egger");
C({ id:"egger", name:"Clara Egger", party:"Solution démocratique", partyId:"sd",
  status:ST("19 avril 2026","19 April 2026",u),
  prog:PROG("Candidature centrée sur le RIC (déjà candidate en 2022)","Candidacy focused on citizens' referendum (already a candidate in 2022)",2026,"https://solutiondemocratique.fr/clara-egger/"),
  parl:NOPARL("Clara Egger"),
  pos:{ institutions:q(2,"Instaurer le référendum d'initiative citoyenne.","Introduce the citizens' initiative referendum.",u) }});

u = F("benoit-mathieu");
C({ id:"mathieu", name:"Benoît Mathieu", party:"Sans étiquette", partyId:"mathieu",
  status:ST("30 mars 2026","30 March 2026",u),
  prog:PROG("Propositions institutionnelles","Institutional proposals",2026,u),
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:u},
  pos:{ institutions:q(2,"RIC, conventions citoyennes tirées au sort, assemblée citoyenne pour réécrire la Constitution.","Citizens' referendum, randomly drawn citizens' conventions, citizens' assembly to rewrite the Constitution.",u) }});

u = F("manolo-mlekuz");
C({ id:"mlekuz", name:"Manolo Mlekuz", party:"Trajectoire", partyId:"traj",
  status:ST("début 2026","early 2026",u),
  prog:PROG("Proposition unique : nouvelle Constitution","Single proposal: a new Constitution",2026,u),
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:u},
  pos:{ institutions:q(2,"Nouvelle Constitution rédigée par 200 citoyens tirés au sort, soumise à référendum.","New Constitution drafted by 200 randomly drawn citizens, put to referendum.",u) }});

u = F("antoine-mikolajczak");
C({ id:"mikolajczak", name:"Antoine Mikolajczak", party:"Équinoxe", partyId:"equi",
  status:ST("campagne lancée le 27 juin 2026","campaign launched 27 June 2026",u),
  prog:PROG("Projet d'Équinoxe (programme complet à paraître)","Équinoxe platform (full programme forthcoming)",2026,"https://parti-equinoxe.fr/le-projet/"),
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:u},
  pos:{
   energie:q(1,"Écologie favorable au nucléaire et à la sobriété.","Pro-nuclear, pro-sufficiency ecology.",u),
   institutions:q(1,"« Décider collectivement » : démocratie participative.","'Decide collectively': participatory democracy.",u)
  }});

u = F("mira-markovic");
C({ id:"markovic", name:"Mira Markovic", party:"Parti animaliste", partyId:"pa",
  status:ST("2 octobre 2026","2 October 2026",u),
  prog:PROG("Programme centré sur la condition animale","Programme focused on animal welfare",2026,u),
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:u},
  pos:{ agriculture:q(-2,"Arrêt de l'élevage intensif avec aide à la reconversion ; interdiction de la chasse et de la corrida.","End factory farming with conversion support; ban hunting and bullfighting.",u) }});

u = F("sylvain-durif");
C({ id:"durif", name:"Sylvain Durif", party:"Sans étiquette", partyId:"durif",
  status:ST("23 août 2026, par vidéo","23 August 2026, by video",u),
  prog:PROG("Aucune proposition publiée","No published proposals",2026,u),
  parl:{fr:"Aucun mandat parlementaire",en:"No parliamentary mandate",url:u},
  pos:{} });

// « Impact pour moi » — mesures chiffrées explicites seulement
Object.assign(window.IMPACT, {
 kazib: p => [
  ["ret",1,t("Retraite à 60 ans (55 ans pour les métiers pénibles).","Retirement at 60 (55 for arduous jobs)."),F("anasse-kazib")],
  working(p) && p.st!=="etu" && ["fin",1,t("SMIC à 2 000 € indexé sur l'inflation.","Minimum wage at €2,000 indexed to inflation."),F("anasse-kazib")],
  p.nat==="non" && ["min",1,t("Régularisation de tous les travailleurs sans papiers.","All undocumented workers regularised."),F("anasse-kazib")]
 ],
 asselineau: p => [
  working(p) && p.st!=="etu" && ["fin",1,t("SMIC brut +24 % sur le quinquennat (programme 2022).","Gross minimum wage +24% over five years (2022 programme)."),F("francois-asselineau")],
  p.st==="ind" && ["fin",1,t("Charges patronales des PME réduites de 50 % (programme 2022).","SME employer contributions cut by 50% (2022 programme)."),F("francois-asselineau")],
  p.st==="ret" && ["ret",1,t("Pensions indexées sur l'inflation, garanties dans la Constitution (programme 2022).","Pensions indexed to inflation, guaranteed in the Constitution (2022 programme)."),F("francois-asselineau")]
 ],
 platret: p => [
  (p.st==="sal"||p.st==="fonc") && ["fin",0,t("Retour aux 39 heures (fin des 35 heures) ; effet sur le salaire non précisé.","Return to a 39-hour week (end of 35 hours); effect on pay not specified."),F("gilles-platret")],
  p.nat==="non" && ["min",-1,t("Forte baisse des titres de séjour ; interdiction du voile dans l'espace public.","Sharp cut in residence permits; veil banned in public spaces."),F("gilles-platret")]
 ]
});
})();
