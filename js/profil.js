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
    window.PROFIL_VERIF = { classes: n, ecarts: ecarts };
  }
  function lancer(){ try { autoVerification(); } catch(e){ console.warn('[PROFIL] auto-vérification interrompue :', e); } }
  if(document.readyState === 'complete') setTimeout(lancer, 0);
  else window.addEventListener('load', function(){ setTimeout(lancer, 0); });
})();
