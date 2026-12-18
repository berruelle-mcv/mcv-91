// ================================================
//   LABORO — Moteur commun : lecture du profil de l'élève (lot 2a, 10/12/2026)
//   Le profil = valeur de CU.classe (« 2nde », « 1ere-AGEC », « Term-PVOC »…),
//   décrit dans data/diplome.js (DIPLOME.profils).
//
//   profilOption(classe) → "AGEC" | "PVOC" | null
//   profilNiveau(classe) → "2nde" | "1ere" | "term" | null
//   profilEst(classe, id) → true si la classe est ce profil (casse ignorée)
//
//   REPLI : si diplome.js manque ou si la classe n'est pas un profil connu
//   (ex. « enseignant »), on applique EXACTEMENT les anciens tests du moteur
//   (includes('AGEC'), includes('PVOC'), === '2nde', includes('Term')).
//   Au chargement, une auto-vérification compare nouveau et ancien résultat
//   pour chaque profil : console, préfixe [PROFIL]. Rien à l'écran.
//   Identique dans tous les univers — ne rien y mettre de propre à un univers.
//
//   Lot 2g (18/12/2026) — côté ENSEIGNANT. Règle : on ne décide JAMAIS d'après le
//   nom d'une classe (texte libre choisi par chaque enseignant). Le serveur envoie,
//   pour chaque élève de GET /api/eleves, le champ « classe » = identifiant de profil
//   calculé depuis le PARCOURS de sa classe (même calcul qu'à la connexion de l'élève).
//   profilDeClasse(id)       → profil de DIPLOME.profils dont l'id est EXACTEMENT id, sinon null
//   optionDeLEleve(e)        → "AGEC" | "PVOC" | null pour un élève de /api/eleves
//                              (profil inconnu ou classe sans parcours → null : affichage neutre)
//   couleurProfil(id)        → couleur du profil dans LABORO_CONFIG.niveaux (data/univers.js), sinon null
//   couleurClasseAffichee(libelle, eleves, defaut)
//                            → couleur d'une classe affichée (onglets, cartes) : celle du profil
//                              commun à ses élèves ; sinon (aucun ou plusieurs profils) → defaut
//   Seul repli sur le nom de la classe : data/diplome.js absent (ancien comportement exact).
// ================================================
(function(){
  function lireDiplome(){
    try { return Function('return typeof DIPLOME !== "undefined" ? DIPLOME : null;')(); } catch(e){ return null; }
  }
  function trouver(classe){
    var D = lireDiplome();
    if(!D || !D.profils || classe == null) return null;
    var c = String(classe), cu = c.toUpperCase();
    var exact = null, approx = null;
    D.profils.forEach(function(p){
      if(p.id === c) exact = p;
      else if(String(p.id).toUpperCase() === cu) approx = p;
    });
    return exact || approx;
  }
  function lireConfig(){
    try { return Function('return typeof LABORO_CONFIG !== "undefined" ? LABORO_CONFIG : null;')() || {}; } catch(e){ return {}; }
  }
  // Anciens tests du moteur, recopiés tels quels (repli)
  function ancienneOption(classe){
    var c = String(classe || '');
    return c.indexOf('AGEC') >= 0 ? 'AGEC' : c.indexOf('PVOC') >= 0 ? 'PVOC' : null;
  }
  function ancienNiveau(classe){
    var c = String(classe || '');
    if(c === '2nde') return '2nde';
    if(c.indexOf('Term') >= 0) return 'term';
    if(c.indexOf('1ere') >= 0) return '1ere';
    return null;
  }
  window.profilOption = function(classe){
    var p = trouver(classe);
    return p ? (p.option || null) : ancienneOption(classe);
  };
  window.profilNiveau = function(classe){
    var p = trouver(classe);
    return p ? (p.niveau || null) : ancienNiveau(classe);
  };
  window.profilEst = function(classe, id){
    if(classe == null || id == null) return false;
    var p = trouver(classe);
    if(p) return String(p.id).toUpperCase() === String(id).toUpperCase();
    return String(classe).toUpperCase() === String(id).toUpperCase();
  };

  // ── Lot 2g : côté enseignant (voir l'en-tête) ──
  // Anciens tests sur le NOM de la classe (repli si data/diplome.js est absent)
  function ancienneOptionNom(libelle){
    var c = String(libelle || '').toUpperCase();
    return c.indexOf('AGEC') >= 0 ? 'AGEC' : c.indexOf('PVOC') >= 0 ? 'PVOC' : null;
  }
  function ancienneCouleurNom(libelle, defaut){
    var c = String(libelle || '');
    return c.indexOf('2nde') >= 0 ? '#2E7D5E' : c.indexOf('Term') >= 0 ? '#7B2D42' : defaut;
  }
  window.profilDeClasse = function(id){
    var D = lireDiplome();
    if(!D || !Array.isArray(D.profils) || id == null) return null;
    for(var i = 0; i < D.profils.length; i++){ if(D.profils[i].id === id) return D.profils[i]; }
    return null;
  };
  window.optionDeLEleve = function(e){
    if(!e) return null;
    if(!lireDiplome()) return ancienneOptionNom(e.classe_libelle);
    var p = window.profilDeClasse(e.classe);
    return p ? (p.option || null) : null;
  };
  window.couleurProfil = function(id){
    var niv = lireConfig().niveaux || [];
    for(var i = 0; i < niv.length; i++){
      if(niv[i] && niv[i].id === id) return /^#[0-9A-Fa-f]{3,8}$/.test(niv[i].couleur || '') ? niv[i].couleur : null;
    }
    return null;
  };
  window.couleurClasseAffichee = function(libelle, eleves, defaut){
    defaut = defaut || 'var(--th-principal)';
    if(!lireDiplome()) return ancienneCouleurNom(libelle, defaut);
    var ids = {};
    (eleves || []).forEach(function(e){
      if(e && (e.classe_libelle || 'Sans classe') === libelle && e.classe) ids[e.classe] = 1;
    });
    var k = Object.keys(ids);
    return (k.length === 1 && window.couleurProfil(k[0])) || defaut;
  };

  function autoVerification(){
    var D = lireDiplome();
    if(!D){ console.info('[PROFIL] data/diplome.js absent : anciens tests utilisés partout.'); return; }
    var cfg = (typeof LABORO_CONFIG !== 'undefined' && LABORO_CONFIG) || window.LABORO_CONFIG || {};
    var ids = {};
    (D.profils || []).forEach(function(p){ ids[p.id] = 1; });
    (cfg.niveaux || []).forEach(function(n){ ids[n.id] = 1; });
    ['enseignant', ''].forEach(function(x){ ids[x] = 1; });
    var ecarts = [], n = 0;
    Object.keys(ids).forEach(function(c){
      n++;
      var o1 = window.profilOption(c), o0 = ancienneOption(c);
      var v1 = window.profilNiveau(c), v0 = ancienNiveau(c);
      if(o1 !== o0) ecarts.push('« ' + c + ' » option : ' + o1 + ' (diplôme) ≠ ' + o0 + ' (ancien)');
      if(v1 !== v0) ecarts.push('« ' + c + ' » niveau : ' + v1 + ' (diplôme) ≠ ' + v0 + ' (ancien)');
    });
    if(ecarts.length) console.warn('[PROFIL] ⚠️ ' + ecarts.length + ' écart(s) entre diplome.js et les anciens tests :\n- ' + ecarts.join('\n- '));
    else console.info('[PROFIL] ✅ ' + n + ' classes vérifiées : diplome.js donne les mêmes résultats que les anciens tests');
    // Lot 2g : chaque profil du diplôme doit avoir sa couleur dans data/univers.js (onglets de classe côté enseignant)
    var sansCouleur = (D.profils || []).filter(function(p){ return !window.couleurProfil(p.id); }).map(function(p){ return p.id; });
    if(sansCouleur.length) console.warn('[PROFIL] ⚠️ profil(s) sans couleur dans data/univers.js (niveaux[].couleur) : ' + sansCouleur.join(', ') + ' → couleur du thème');
    else console.info('[PROFIL] ✅ couleurs : ' + (D.profils || []).length + ' profil(s) ont leur couleur dans data/univers.js');
    window.PROFIL_VERIF = { classes: n, ecarts: ecarts, sansCouleur: sansCouleur };
  }
  function lancer(){ try { autoVerification(); } catch(e){ console.warn('[PROFIL] auto-vérification interrompue :', e); } }
  if(document.readyState === 'complete') setTimeout(lancer, 0);
  else window.addEventListener('load', function(){ setTimeout(lancer, 0); });
})();
