// ================================================
//   LABORO — Moteur commun : habillage par profil (lot 3 du « modèle de diplôme »)
//   18/12/2026 — lot 3a : intitulés de poste.
//
//   Le DIPLÔME (data/diplome.js) décrit la structure : profils, niveaux, options…
//   L'HABILLAGE (data/univers.js) décrit les textes propres à un univers : intitulés
//   de poste, et bientôt messages du tuteur (lot 3b) et postures (lot 3c).
//
//   RÈGLE UNIQUE DE RECHERCHE (validée par Pascal le 18/12/2026), pour tout texte
//   d'habillage rangé par profil dans une table de LABORO_CONFIG :
//       1. identifiant EXACT du profil   (ex. « Term-AGEC »)
//       2. option du profil              (ex. « AGEC »)
//       3. niveau du profil              (ex. « 2nde »)
//       4. « defaut »
//   Les clés de la table sont comparées sans tenir compte des majuscules
//   (« 2NDE » = « 2nde »). Un univers ne remplit que ce dont il a besoin : une clé
//   par option suffit si la 1ère et la Terminale partagent le même texte.
//
//   habillagePour(table, profilId) → valeur trouvée, ou null
//   intitulePoste(profilId)        → LABORO_CONFIG.postes[…].titre, ou null
//
//   Jamais d'écran cassé : l'appelant affiche un texte neutre si rien n'est trouvé.
//   Au chargement, le vérificateur signale les manques en console (préfixe [HABILLAGE]).
//   Identique dans tous les univers — ne rien y mettre de propre à un univers.
// ================================================
(function(){
  function lireDiplome(){
    try { return Function('return typeof DIPLOME !== "undefined" ? DIPLOME : null;')(); } catch(e){ return null; }
  }
  function lireConfig(){
    try { return Function('return typeof LABORO_CONFIG !== "undefined" ? LABORO_CONFIG : null;')() || {}; } catch(e){ return {}; }
  }
  // Profil de DIPLOME.profils dont l'id est EXACTEMENT profilId (même règle que profil.js)
  function profilExact(profilId){
    if(typeof window.profilDeClasse === 'function') return window.profilDeClasse(profilId);
    var D = lireDiplome();
    if(!D || !Array.isArray(D.profils) || profilId == null) return null;
    for(var i = 0; i < D.profils.length; i++){ if(D.profils[i].id === profilId) return D.profils[i]; }
    return null;
  }
  // Clés essayées, dans l'ordre de la règle unique
  function clesPour(profilId){
    var p = profilExact(profilId);
    var cles = [];
    if(profilId != null && profilId !== '') cles.push(String(profilId));
    if(p && p.option) cles.push(String(p.option));
    if(p && p.niveau) cles.push(String(p.niveau));
    cles.push('defaut');
    return cles;
  }
  // Clé de la table correspondant à cle, sans tenir compte des majuscules
  function cleDeTable(table, cle){
    if(Object.prototype.hasOwnProperty.call(table, cle)) return cle;
    var c = cle.toLowerCase();
    var ks = Object.keys(table);
    for(var i = 0; i < ks.length; i++){ if(ks[i].toLowerCase() === c) return ks[i]; }
    return null;
  }
  // Renvoie { cle, valeur } ou null
  function chercher(table, profilId){
    if(!table || typeof table !== 'object') return null;
    var cles = clesPour(profilId);
    for(var i = 0; i < cles.length; i++){
      var k = cleDeTable(table, cles[i]);
      if(k !== null && table[k] != null) return { cle: k, valeur: table[k] };
    }
    return null;
  }

  window.habillagePour = function(table, profilId){
    var r = chercher(table, profilId);
    return r ? r.valeur : null;
  };

  // ── Lot 3a : intitulé de poste (LABORO_CONFIG.postes[…].titre) ──
  window.intitulePoste = function(profilId){
    var poste = window.habillagePour(lireConfig().postes, profilId);
    var t = poste && typeof poste.titre === 'string' ? poste.titre.trim() : '';
    return t || null;
  };

  // ── Vérificateur (console uniquement) ──
  function verifier(){
    var D = lireDiplome();
    if(!D || !Array.isArray(D.profils)){ console.info('[HABILLAGE] data/diplome.js absent : rien à vérifier.'); return; }
    var postes = lireConfig().postes;
    var lignes = [], manques = [];
    D.profils.forEach(function(p){
      var r = chercher(postes, p.id);
      var t = r && r.valeur && typeof r.valeur.titre === 'string' ? r.valeur.titre.trim() : '';
      if(t) lignes.push(p.id + ' → « ' + t + ' » (clé « ' + r.cle + ' »)');
      else manques.push(p.id);
    });
    if(manques.length) console.warn('[HABILLAGE] ⚠️ intitulé de poste manquant dans data/univers.js (postes) pour : ' + manques.join(', ') + ' → texte neutre « Collaborateur(trice) »');
    console.info('[HABILLAGE] ' + (manques.length ? '' : '✅ ') + 'intitulés de poste (' + lignes.length + '/' + D.profils.length + ' profil(s)) :\n- ' + lignes.join('\n- '));
    window.HABILLAGE_VERIF = { postes: { trouves: lignes, manques: manques } };
  }
  function lancer(){ try { verifier(); } catch(e){ console.warn('[HABILLAGE] vérification interrompue :', e); } }
  if(document.readyState === 'complete') setTimeout(lancer, 0);
  else window.addEventListener('load', function(){ setTimeout(lancer, 0); });
})();
