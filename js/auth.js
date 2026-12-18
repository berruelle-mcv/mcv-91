// ── Restriction horaire d'accès élèves : coupe l'accès et affiche l'écran de blocage ──
function afficherBlocageHoraire(message){
  // Évite les doubles affichages si plusieurs requêtes échouent en même temps
  if(document.getElementById('blocage') && document.getElementById('blocage').classList.contains('on')) return;
  localStorage.removeItem('laboro_token');
  localStorage.removeItem('laboro_u');
  localStorage.removeItem('laboro_est_admin');
  if(typeof CU !== 'undefined') CU = null;
  document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('on'); });
  const blocageMsg = document.getElementById('blocage-msg');
  if(blocageMsg) blocageMsg.textContent = message || "La plateforme LABORO n'est pas accessible pour le moment.";
  const blocage = document.getElementById('blocage');
  if(blocage) blocage.classList.add('on');
}

// ── Affichage erreur inline (remplace les alert() natifs) ──
function showLoginError(msg){
  let el = document.getElementById('login-error');
  if(!el){
    el = document.createElement('div');
    el.id = 'login-error';
    el.style.cssText = 'margin-top:10px;padding:10px 14px;background:#FEE2E2;border:1px solid #FCA5A5;border-radius:8px;font-size:12px;color:#B91C1C;font-weight:600;display:flex;align-items:center;gap:8px;animation:fadeIn .2s ease';
    el.innerHTML = '<span style="flex-shrink:0">⚠️</span><span id="login-error-txt"></span>';
    const btn = document.getElementById('btn-li') || document.querySelector('.btn-li');
    if(btn && btn.parentNode) btn.parentNode.insertBefore(el, btn.nextSibling);
  }
  document.getElementById('login-error-txt').textContent = msg;
  el.style.display = 'flex';
  clearTimeout(el._t);
  el._t = setTimeout(function(){ el.style.display='none'; }, 5000);
}

// ================================================
//   LABORO — Moteur commun : authentification, login, logout, onboarding
//   Version 1.0 — Architecture modulaire
// ================================================

// ═══ LOGIN ═══
function updatePoste(){
  const cls=document.getElementById('inp-classe').value;
  const hint=document.getElementById('poste-hint');
  const fg=document.getElementById('fg-poste');
  const sel=document.getElementById('inp-poste');
  // Toujours masquer le champ poste — poste automatique selon la classe
  fg.style.display='none';
  // Afficher/masquer le champ MDP enseignant
  const fgMdp=document.getElementById('fg-mdp');
  if(fgMdp) fgMdp.style.display=(cls==='enseignant')?'block':'none';
  if(!cls) return;
  if(cls==='enseignant'){
    sel.value='';
    if(hint) hint.style.display='none';
  } else if(cls==='2nde'){
    sel.value='Découverte de la famille des métiers MCV';
    if(hint){hint.style.display='block';hint.textContent="Tu découvres les métiers du commerce et de la vente chez "+getNomCourt()+".";}
  } else if(cls.includes('AGEC')){
    sel.value='Conseiller de vente — Showroom & E-commerce';
    if(hint){hint.style.display='block';hint.textContent=((getCfg().textes||{}).lieu_vente)||("Tu travailles chez "+getNomCourt()+".");}
  } else if(cls.includes('PVOC')){
    sel.value='Commercial terrain — Prospection & Vente B2B';
    if(hint){hint.style.display='block';hint.textContent='Tu prospectes et développes le portefeuille clients professionnels de '+getNomCourt()+'.';}
  }
}
// ── Lot 2d-c (12/12/2026) : profils et intitulés de poste ──
// Profil de data/diplome.js dont l'id est EXACTEMENT la classe (CU.classe vient du
// serveur sous cette forme) ; null si diplome.js manque ou si ce n'est pas un profil.
function profilDuDiplome(cls){
  if(typeof DIPLOME === 'undefined' || !DIPLOME || !Array.isArray(DIPLOME.profils) || cls == null) return null;
  for(let i = 0; i < DIPLOME.profils.length; i++){ if(DIPLOME.profils[i].id === cls) return DIPLOME.profils[i]; }
  return null;
}
// Anciens intitulés, recopiés tels quels : repli UNIQUEMENT si js/habillage.js est absent
function ancienPosteDuProfil(cls){
  cls = cls || '';
  if(cls === 'enseignant') return 'Enseignant — Accès direction';
  if(cls === '2nde') return 'Découverte de la famille des métiers MCV';
  if(cls.includes('AGEC')) return 'Conseiller de vente — Showroom & E-commerce';
  if(cls.includes('PVOC')) return 'Commercial terrain — Prospection & Vente B2B';
  return 'Collaborateur LABORO';
}
// Intitulé de poste du profil. Lot 3a (18/12/2026) : le TEXTE est lu dans data/univers.js
// (LABORO_CONFIG.postes[…].titre) par js/habillage.js — règle profil → option → niveau → defaut.
// Même intitulé partout (barre latérale, en-tête, fiche de poste). Rien trouvé → texte neutre.
// « Enseignant » est un rôle, pas un profil du diplôme : il reste ici.
function posteDuProfil(cls){
  if(cls === 'enseignant') return 'Enseignant — Accès direction';
  if(typeof intitulePoste === 'function') return intitulePoste(cls) || 'Collaborateur(trice)';
  return ancienPosteDuProfil(cls);
}
// Libellé d'un profil pour le menu « ana » (📗 2nde, 📘 1ère AGEC, 📕 Term. PVOC…)
function libelleProfil(p){
  const opt = p.option ? ' ' + p.option : '';
  if(p.niveau === '2nde') return '📗 2nde' + opt;
  if(p.niveau === '1ere') return '📘 1ère' + opt;
  if(p.niveau === 'term') return '📕 Term.' + opt;
  // Lot 4c : autre diplôme → libellé du profil dans data/univers.js (ex. « CAP 1re année »)
  return '👤 ' + ((typeof libelleNiveauUnivers === 'function' && libelleNiveauUnivers(p.id)) || p.id);
}
// Vérification au chargement (console). Depuis le lot 3a, les intitulés de poste sont
// vérifiés par js/habillage.js (préfixe [HABILLAGE]) : ils diffèrent volontairement des anciens.
(function(){
  function verifier(){
    if(typeof DIPLOME === 'undefined' || !DIPLOME || !Array.isArray(DIPLOME.profils)){
      console.info('[AUTH] data/diplome.js absent : anciens intitulés et ancienne liste du menu « ana ».'); return;
    }
    const source = (typeof intitulePoste === 'function') ? 'data/univers.js (voir [HABILLAGE])' : 'anciens textes (js/habillage.js absent)';
    console.info('[AUTH] ✅ menu « ana » : ' + DIPLOME.profils.length + ' profil(s) de diplome.js ; intitulés de poste : ' + source);
  }
  function lancer(){ try { verifier(); } catch(e){ console.warn('[AUTH] auto-vérification interrompue :', e); } }
  if(document.readyState === 'complete') setTimeout(lancer, 0);
  else window.addEventListener('load', function(){ setTimeout(lancer, 0); });
})();

// Outil de test (Pascal) : menu d'accès rapide à tous les profils.
// Déclenché en tapant "ana" dans le champ mail (sur doLogin ET doLoginServeur).
// Raccourci VOLONTAIRE et permanent, demandé par Pascal : ne jamais le retirer
// sans sa demande explicite (confirmé à plusieurs reprises).
function ouvrirAccesRapide(){
  // Lot 2d-c : profils lus dans data/diplome.js (chaque univers n'affiche que les siens) ;
  // repli sur l'ancienne liste si diplome.js manque.
  const profilsDiplome = (typeof DIPLOME !== 'undefined' && DIPLOME && Array.isArray(DIPLOME.profils) && DIPLOME.profils.length)
    ? DIPLOME.profils.map(function(p){ return {cls:p.id, label:libelleProfil(p)}; })
    : [
      {cls:'2nde', label:'📗 2nde'},
      {cls:'1ere-AGEC', label:'📘 1ère AGEC'},
      {cls:'1ere-PVOC', label:'📘 1ère PVOC'},
      {cls:'Term-AGEC', label:'📕 Term. AGEC'},
      {cls:'Term-PVOC', label:'📕 Term. PVOC'},
    ];
  const profils = [{cls:'enseignant', label:'👨‍🏫 Enseignant'}].concat(profilsDiplome);
  const overlay = document.createElement('div');
  overlay.id = 'ana-menu';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;padding:28px;min-width:280px;text-align:center';
  box.innerHTML = '<div style="font-size:16px;font-weight:800;color:var(--th-fonce);margin-bottom:20px">🔑 Accès rapide Pascal</div>';
  profils.forEach(function(p){
    const btn = document.createElement('button');
    btn.textContent = p.label;
    btn.style.cssText = 'display:block;width:100%;margin-bottom:8px;padding:12px;background:var(--th-fond);color:var(--th-fonce);border:none;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700';
    btn.onclick = function(){
      document.body.removeChild(overlay);
      // Mêmes intitulés que la vraie connexion (décision de Pascal, 12/12/2026)
      const poste = posteDuProfil(p.cls);
      finishLogin('pascal@laboro.fr', p.cls, poste, 'Pascal');
    };
    box.appendChild(btn);
  });
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

// (ancien doLogin() de la version pré-serveur, supprimé le 20/09/2026 — code mort,
// jamais appelé depuis le passage à doLoginServeur(). Contenait un hash de code
// d'accès enseignant exposé côté client inutilement.)
function finishLogin(mail,cls,poste,nomParam){
  const nom=nomParam||mail.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,l=>l.toUpperCase());
  CU={mail,classe:cls,poste,nom};
  localStorage.setItem('laboro_u',JSON.stringify(CU));
  const s=gS();
  const isNew=!s[mail];
  document.getElementById('login').classList.remove('on');
  if(cls==='enseignant'){
    const s2=gS();
    if(!s2['__ens_ob_done']){startObEns();}
    else{showApp();}
  }
  else if(isNew){
    // Charte d'abord, puis onboarding
    setTimeout(function(){
      if(typeof checkCharte === 'function') checkCharte();
      // Démarrer l'onboarding après acceptation de la charte
      const charteEl = document.getElementById('charte-laboro');
      if(charteEl && charteEl.style.display !== 'none'){
        // La charte est visible — on attend qu'elle soit acceptée
        // accepterCharte() appellera startOb() ensuite
        window.__pendingOnboarding = true;
      } else {
        startOb();
      }
    }, 100);
  }
  else{
    setTimeout(function(){
      if(typeof checkCharte === 'function') checkCharte();
      showApp();
    }, 100);
  }
}
function startOb(){
  document.getElementById('onboarding').classList.add('on');
  const prenom=CU.nom.split(' ')[0];
  document.getElementById('ob-prenom').textContent=prenom;
  // Peupler le badge employé
  const badgeNom=document.getElementById('ob-badge-nom');
  const badgePoste=document.getElementById('ob-badge-poste');
  if(badgeNom) badgeNom.textContent=CU.nom||'—';
  if(badgePoste) badgePoste.textContent=CU.poste||'Collaborateur(trice)';
  const badgeNom2=document.getElementById('ob-badge-nom2');
  const badgePoste2=document.getElementById('ob-badge-poste2');
  const badgeInit=document.getElementById('ob-badge-init');
  if(badgeNom2) badgeNom2.textContent=CU.nom||'—';
  if(badgePoste2) badgePoste2.textContent=CU.poste||'Collaborateur(trice)';
  if(badgeInit) badgeInit.textContent=(CU.nom||'?').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
  // Adapter le contenu selon le niveau
  const cls=CU.classe||'';
  // Lot 2d-a (12/12/2026) : niveau lu dans data/diplome.js via js/profil.js ;
  // si le niveau est inconnu (profil.js absent, classe hors profils) → anciens tests.
  const nivOb=(typeof profilNiveau==='function')?profilNiveau(cls):null;
  // Lot 4c : « dernière année du cursus » lue dans le diplôme (niveau.derniere_annee)
  const estTermOb=(typeof estDerniereAnnee==='function')?estDerniereAnnee(cls):(nivOb?(nivOb==='term'):cls.includes('Term'));
  const est1ereOb=nivOb?(nivOb==='1ere'):(cls.includes('1ere')||cls.includes('1ère'));
  const ob3=document.getElementById('ob3');
  if(ob3){
    let msg='';
    // Lot 4b/4c (18/12/2026) : épreuves présentées lues dans DIPLOME.epreuves (titre_court, coef, contenu).
    // Un diplôme qui n'en déclare aucune n'a pas cet écran en dernière année (accueil habituel).
    const epAcc=(typeof epreuvesAccueil==='function')?epreuvesAccueil():null;
    const pfAccueil=(typeof profilChamp==='function')?profilChamp(cls,'portfolio'):undefined;
    if(estTermOb && (epAcc===null || epAcc.length>0)){
      const couleursOb=['var(--th-accent)','var(--th-second)','var(--th-fonce)'];
      const etapesEp=(epAcc&&epAcc.length)?epAcc.map(function(e,i){
        return `
        <div class="ob-step"><div class="ob-step-n" style="background:${couleursOb[i%couleursOb.length]};color:#fff">${e.code}</div><div>
          <div class="ob-step-t">Sous-épreuve ${e.code} — ${e.titre} <span style="font-size:10px;opacity:.7">coef. ${e.coef}</span></div>
          <div class="ob-step-d">${e.contenu}</div>
        </div></div>`;
      }).join('')+`
      `:null;
      msg=`<div class="ob-h1">Prêt(e) pour les CCF ?</div>
      <div class="ob-sub">Cette année, tu passes tes épreuves de certification. LABORO t'y prépare directement.</div>
      <div class="ob-steps">
${etapesEp!==null?etapesEp:`
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-accent);color:#fff">E31</div><div>
          <div class="ob-step-t">Sous-épreuve E31 — Conseiller et vendre <span style="font-size:10px;opacity:.7">coef. 3</span></div>
          <div class="ob-step-d">Veille commerciale · Réalisation de la vente · Exécution de la vente · Communication</div>
        </div></div>
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-second);color:#fff">E32</div><div>
          <div class="ob-step-t">Sous-épreuve E32 — Suivre les ventes <span style="font-size:10px;opacity:.7">coef. 2</span></div>
          <div class="ob-step-d">Suivi commande · Services associés · Réclamations · Satisfaction client</div>
        </div></div>
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-fonce);color:#fff">E33</div><div>
          <div class="ob-step-t">Sous-épreuve E33 — Développer la relation client <span style="font-size:10px;opacity:.7">coef. 3</span></div>
          <div class="ob-step-d">Information client · Actions de fidélisation · Évaluation</div>
        </div></div>
`}      </div>
      ${pfAccueil===false?'':`<div style="background:var(--th-fond,#F8FAFF);border-radius:10px;padding:12px 16px;margin-top:10px;font-size:12px;color:#374151">
        💡 <strong>Ton portfolio LABORO</strong> reprend exactement les compétences et critères des grilles CCF. Génère-le depuis ton espace avant chaque épreuve.
      </div>`}`;
    } else if(est1ereOb){
      msg=`<div class="ob-h1">Comment ça fonctionne ?</div>
      <div class="ob-sub">Tu connais déjà les bases. Cette année on va plus loin — missions plus complexes, contextes B2B, gestion de la relation client.</div>
      <div class="ob-steps">
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-accent);color:#fff">1</div><div>
          <div class="ob-step-t">📚 Lis la ressource</div>
          <div class="ob-step-d">Chaque mission inclut la méthode. Lis-la avant d'agir — même si tu penses connaître.</div>
        </div></div>
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-second);color:#fff">2</div><div>
          <div class="ob-step-t">✍️ Produis en autonomie</div>
          <div class="ob-step-d">Les questions de 1ère demandent de vrais arguments, des calculs, des analyses. Pas de QCM.</div>
        </div></div>
        <div class="ob-step"><div class="ob-step-n" style="background:var(--th-fonce);color:#fff">3</div><div>
          <div class="ob-step-t">⭐ Progresse et monte en compétences</div>
          <div class="ob-step-d">Ton score et ton niveau de maîtrise sont suivis par ton enseignant. Vise le niveau Professionnel compétent ou Professionnel performant.</div>
        </div></div>
      </div>`;
    } else {
      // 2nde
      msg=`<div style="font-size:11px;font-weight:700;color:var(--th-second);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Mode d'emploi</div>
      <div style="font-size:22px;font-weight:900;color:var(--th-fonce);margin-bottom:6px">Comment ça fonctionne ?</div>
      <div style="font-size:13px;color:#6B7280;margin-bottom:20px">3 étapes simples pour chaque mission.</div>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:8px">
        <div style="display:flex;align-items:flex-start;gap:14px;padding:14px 16px;background:#F8FAFF;border-radius:12px;border:1px solid var(--th-ciel)">
          <div style="width:34px;height:34px;background:var(--th-fonce);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:#fff;flex-shrink:0">1</div>
          <div><div style="font-size:13px;font-weight:800;color:var(--th-fonce);margin-bottom:3px">📚 Tu apprends la notion</div>
          <div style="font-size:12px;color:#6B7280;line-height:1.5">Chaque mission commence par une ressource courte. Lis-la — elle contient tout ce qu'il faut savoir.</div></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:14px;padding:14px 16px;background:#F8FAFF;border-radius:12px;border:1px solid var(--th-ciel)">
          <div style="width:34px;height:34px;background:var(--th-accent);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:#fff;flex-shrink:0">2</div>
          <div><div style="font-size:13px;font-weight:800;color:var(--th-fonce);margin-bottom:3px">✍️ Tu réponds aux questions</div>
          <div style="font-size:12px;color:#6B7280;line-height:1.5">Des situations réelles chez ${getNomCourt()} — tu observes, tu identifies, tu complètes. C'est guidé.</div></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:14px;padding:14px 16px;background:#F8FAFF;border-radius:12px;border:1px solid var(--th-ciel)">
          <div style="width:34px;height:34px;background:var(--th-principal);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:#fff;flex-shrink:0">3</div>
          <div><div style="font-size:13px;font-weight:800;color:var(--th-fonce);margin-bottom:3px">⭐ Tu progresses</div>
          <div style="font-size:12px;color:#6B7280;line-height:1.5">Ton enseignant valide tes réponses. Tu montes en compétences et tu débloques de nouvelles missions.</div></div>
        </div>
      </div>`;
    }
    const wrapStart='<div style="background:#fff;border-radius:16px;padding:28px 32px;max-width:560px;width:100%;box-shadow:0 8px 40px rgba(0,0,0,.15)">';
    const navHtml='<div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px"><button class="ob-btn-prev" onclick="obPrev()" style="background:#F3F4F6;border:none;color:#374151;padding:10px 20px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer">← Précédent</button><div style="display:flex;gap:10px"><button onclick="skipOb()" style="background:none;border:1px solid #E5E7EB;color:#6B7280;padding:10px 16px;border-radius:8px;font-size:12px;cursor:pointer">Passer</button><button class="ob-btn-next" onclick="obNext()" style="background:var(--th-fonce);border:none;color:#fff;padding:10px 24px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer">Commencer mes missions →</button></div></div></div>';
    ob3.innerHTML=wrapStart+msg+navHtml;
  }
  obStep=0;updateOb();
}
// Nombre d'étapes = nombre de panneaux .obp présents dans index.html (propre à chaque univers)
function nbEtapesOb(){return document.querySelectorAll('.obp').length||1}
function obNext(){obStep++;if(obStep>=nbEtapesOb()){skipOb();return}updateOb()}
function obPrev(){if(obStep>0){obStep--;updateOb();}}
function updateOb(){
  document.querySelectorAll('.obp').forEach((p,i)=>p.classList.toggle('on',i===obStep));
  document.querySelectorAll('.obs').forEach((s,i)=>{s.className='obs'+(i<obStep?' done':i===obStep?' on':'');});
  // Mettre à jour les boutons nav dans chaque step
  const isLast = obStep>=nbEtapesOb()-1;
  const isFirst = obStep===0;
  document.querySelectorAll('.ob-btn-prev').forEach(b=>{b.style.display=isFirst?'none':'inline-flex';});
  document.querySelectorAll('.ob-btn-next').forEach(b=>{b.textContent=isLast?'Commencer mes missions →':'Suivant →';});
}
function skipOb(){document.getElementById('onboarding').classList.remove('on');showApp()}

// ════════════════════════════════════════════════
// ONBOARDING ENSEIGNANT (écran #ob-ens, pages obe0..obe3)
// Recréé : pilote l'intro enseignant en 4 pages.
// Navigation par index explicite (les boutons passent la page cible).
// ════════════════════════════════════════════════
let obEnsStep = 0;

function startObEns(){
  const scr = document.getElementById('ob-ens');
  if(!scr){ showApp(); return; } // sécurité : si l'écran n'existe pas, on entre dans l'app
  // Insère le prénom de l'enseignant
  const spanPrenom = document.getElementById('ob-ens-prenom');
  if(spanPrenom && CU && CU.nom){ spanPrenom.textContent = CU.nom.split(' ')[0]; }
  // Affiche l'écran d'onboarding (neutralise le display:none inline + classe .on du CSS)
  scr.style.display = '';
  scr.classList.add('on');
  goObEns(0);
}

function goObEns(n){
  obEnsStep = n;
  // Pages : seule obe{n} a la classe 'on'
  for(let i=0; i<4; i++){
    const page = document.getElementById('obe'+i);
    if(page) page.classList.toggle('on', i===n);
    const dot = document.getElementById('obed'+i);
    if(dot) dot.classList.toggle('cur', i===n);
  }
}

function nextObEns(n){ goObEns(n); }
function prevObEns(n){ goObEns(n); }

function skipObEns(){
  // Marque l'onboarding enseignant comme vu (ne se relancera plus à la connexion)
  const s = gS();
  s['__ens_ob_done'] = true;
  sS(s);
  const scr = document.getElementById('ob-ens');
  if(scr){ scr.classList.remove('on'); scr.style.display = 'none'; }
  showApp();
}

function revoirObEns(){
  // Rejoue l'intro depuis l'espace enseignant (bouton "Guide de démarrage")
  startObEns();
}

function showApp(){
  document.getElementById('app').classList.add('on');
  setAccentColor(CU.classe);
  const init=CU.nom.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
  document.getElementById('av-i').textContent=init;
  document.getElementById('sb-n').textContent=CU.nom;
  document.getElementById('sb-r').textContent=CU.poste.split('—')[0].trim();
  document.getElementById('tb-c').textContent=CU.classe;
  document.getElementById('tb-d').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  const ens=CU.classe==='enseignant';
  document.body.classList.toggle('ens-mode',ens);
  ['ns-ens','ni-mdj','ni-sm','ni-cl'].forEach(id=>document.getElementById(id).style.display=ens?'':'none');
  const btnGuide=document.getElementById('btn-guide-ens');if(btnGuide)btnGuide.style.display=ens?'block':'none';
  // Message personnalisé
  const msgKey=CU.classe.includes('AGEC')?'AGEC':CU.classe.includes('PVOC')?'PVOC':CU.classe.includes('Term')?'Term':CU.classe==='enseignant'?'ens':'2nde';
  const msgCfg=getMsg(CU.classe,CU.poste);
  document.getElementById('msg-f').textContent=msgCfg.from;
  document.getElementById('msg-t').textContent=msgCfg.txt;
  if(ens)populateMDJSelect();
  // Visibilité nav E2 AGEC -- visible pour élèves AGEC et 2nde (tous sauf PVOC pur)
  const niE2 = document.getElementById('ni-e2agec');
  const niE2Pvoc = document.getElementById('ni-e2pvoc');
  // E2 AGEC : visible uniquement pour les Term. AGEC
  // Lot 2d-b (12/12/2026) : si la classe est un profil de data/diplome.js, niveau et
  // option sont lus via js/profil.js ; sinon (ou si un fichier manque) → anciens tests.
  const profilE2 = (!ens && typeof DIPLOME !== 'undefined' && DIPLOME && Array.isArray(DIPLOME.profils)
    && typeof profilNiveau === 'function' && typeof profilOption === 'function')
    ? DIPLOME.profils.some(function(p){ return String(p.id).toUpperCase() === String(CU.classe).toUpperCase(); })
    : false;
  const nivE2 = profilE2 ? profilNiveau(CU.classe) : null;
  const optE2 = profilE2 ? profilOption(CU.classe) : null;
  // Lot 4c (18/12/2026) : préparation E2 lue dans le profil (champ prepa_e2 de data/diplome.js)
  const prepaE2 = (typeof profilChamp === 'function') ? profilChamp(CU.classe, 'prepa_e2') : undefined;
  const isTermAgec = !ens && (prepaE2 !== undefined ? prepaE2 === 'AGEC' : (profilE2 ? (nivE2 === 'term' && optE2 === 'AGEC') : CU.classe.toUpperCase() === 'TERM-AGEC'));
  const isTermPvoc = !ens && (prepaE2 !== undefined ? prepaE2 === 'PVOC' : (profilE2 ? (nivE2 === 'term' && optE2 === 'PVOC') : CU.classe.toUpperCase() === 'TERM-PVOC'));
  if(niE2) niE2.style.display = isTermAgec ? 'block' : 'none';
  if(niE2Pvoc) niE2Pvoc.style.display = isTermPvoc ? 'block' : 'none';
  // Titre "Préparation examen" visible pour toutes les Terminales
  const nsPrepa = document.getElementById('ns-prepa');
  if(nsPrepa) nsPrepa.style.display = (isTermAgec || isTermPvoc) ? 'block' : 'none';
  // Bouton "Générer mon portfolio" : masqué pour les élèves de 2nde
  // (la 2nde est transversale AGEC/PVOC/Accueil — pas de logique CCF).
  // Le portfolio reste disponible côté enseignant (fiche élève).
  const btnPortfolio = document.getElementById('btn-portfolio-eleve');
  // Lot 2d-a (12/12/2026) : niveau lu via js/profil.js ; si inconnu → ancien test.
  const nivPf = (typeof profilNiveau === 'function') ? profilNiveau(CU.classe) : null;
  // Lot 4c : portfolio prévu ou non pour ce profil (champ portfolio de data/diplome.js) ; sinon ancien test
  const pfChampAuth = (typeof profilChamp === 'function') ? profilChamp(CU.classe, 'portfolio') : undefined;
  const est2ndePf = (pfChampAuth !== undefined) ? (pfChampAuth === false) : (nivPf ? (nivPf === '2nde') : (CU.classe.toUpperCase() === '2NDE'));
  if(btnPortfolio) btnPortfolio.style.display = (!ens && est2ndePf) ? 'none' : '';
  // Visibilité nav enseignant
  const niMdj = document.getElementById('ni-mdj');
  const niCl = document.getElementById('ni-cl');
  const nsEns = document.getElementById('ns-ens');
  if(niMdj) niMdj.style.display = ens ? '' : 'none'; // '' = affichage du CSS (.ni en flex : pastille alignée avec le texte)
  if(niCl) niCl.style.display = ens ? '' : 'none';
  const niSm = document.getElementById('ni-sm');
  if(niSm) niSm.style.display = ens ? '' : 'none';
  if(nsEns) nsEns.style.display = ens ? 'block' : 'none';
  // Visibilité nav "Gestion des classes" (administrateur uniquement)
  const estAdminUtilisateur = localStorage.getItem('laboro_est_admin') === '1';
  const niClassesAdmin = document.getElementById('ni-classes-admin');
  if(niClassesAdmin) niClassesAdmin.style.display = (ens && estAdminUtilisateur) ? '' : 'none';
  const niAccesEleves = document.getElementById('ni-acces-eleves');
  // « Accès élèves » : tout enseignant (ouvertures/fermetures sur SES classes) ; le réglage
  // général des horaires y reste réservé à l'administrateur (10/10/2026)
  if(niAccesEleves) niAccesEleves.style.display = ens ? '' : 'none';
  // Génération de mission par IA (univers qui la proposent : menu présent dans index.html)
  const niGn = document.getElementById('ni-gn');
  if(niGn) niGn.style.display = ens ? '' : 'none';
  // « Trouver une mission » : recherche par mot-clé (enseignants)
  const niRm = document.getElementById('ni-rm');
  if(niRm) niRm.style.display = ens ? '' : 'none';
  if(ens && typeof populateClasseSelects === 'function') populateClasseSelects();
  // ── Boutons export/import dans la sidebar (sauvegarde entre postes) ──
  const sbBt = document.querySelector('.sb-bt');
  if(sbBt && !document.getElementById('btn-export') && !ens){
    const exportWrap = document.createElement('div');
    exportWrap.style.cssText = 'display:flex;gap:6px;margin-bottom:8px';
    exportWrap.innerHTML =
      '<button id="btn-export" onclick="exporterDonnees()" title="Sauvegarder ta progression en fichier" '
      + 'style="flex:1;padding:6px 8px;background:none;border:.5px solid var(--gb);border-radius:6px;cursor:pointer;font-size:11px;color:var(--gm);font-weight:600">💾 Sauvegarder</button>'
      + '<button id="btn-import" onclick="importerDonnees()" title="Restaurer une sauvegarde" '
      + 'style="flex:1;padding:6px 8px;background:none;border:.5px solid var(--gb);border-radius:6px;cursor:pointer;font-size:11px;color:var(--gm);font-weight:600">📂 Restaurer</button>';
    sbBt.insertBefore(exportWrap, sbBt.firstChild);
  }
  renderAll();
  // Charte et rappels
  setTimeout(function(){
    checkCharte();
    checkRappelsEnAttente();
  }, 600);
}
function doLogout(){
  CU=null;localStorage.removeItem('laboro_u');
  // Effacer aussi le jeton serveur : sur un poste partagé, l'élève suivant
  // ne doit hériter d'aucune session.
  localStorage.removeItem('laboro_token');
  localStorage.removeItem('laboro_est_admin');
  // Remettre la couleur par défaut
  const r=document.documentElement;
  r.style.setProperty('--bl','var(--th-principal)');r.style.setProperty('--bf','var(--th-profond)');
  r.style.setProperty('--bm','var(--th-bordure)');r.style.setProperty('--bc','var(--th-voile)');
  ['app','onboarding'].forEach(id=>document.getElementById(id).classList.remove('on'));
  document.getElementById('login').classList.add('on');
}
function goP(id,el){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('on'));
  const panel=document.getElementById('panel-'+id); if(panel)panel.classList.add('on');
  if(el)el.classList.add('on');
  const t2={dashboard:'Tableau de bord',missions:'Mes missions',competences:'Mes compétences',catalogue:'Catalogue produits',clients:'Fichier clients',indicateurs:'Indicateurs commerciaux',missiondujour:'Mission du jour',suivi:'Suivi des missions',indicclasse:'Indicateurs de la classe',classe:'Vue classe',generation:'Générer une mission',recherche:'Trouver une mission',e2agec:'Préparation E2 — Option AGEC',e2pvoc:'Préparation E2 — Option PVOC',classesadmin:'Gestion des classes',acceseleves:'Accès élèves'};
  document.getElementById('tb-t').textContent=(id==='missions'&&CU&&CU.classe==='enseignant')?'Banque de missions':(t2[id]||id);
  if(id==='classe')renderClasse();
  if(id==='dashboard')renderDashboard();

  // Callbacks spécifiques par panel
  if(id==='indicateurs' && typeof renderIndicateursPedago==='function') renderIndicateursPedago();
  if(id==='competences' && typeof renderCompetences==='function') renderCompetences();
  if(id==='e2agec' && typeof renderE2AGEC==='function') renderE2AGEC();
  if(id==='e2pvoc' && typeof renderE2PVOC==='function') renderE2PVOC();
  // Lot B (12/12/2026) : univers sans contenu de préparation E2 (data/e2-agec.js ou
  // data/e2-pvoc.js absent) → message « Bientôt disponible » au lieu d'une page vide.
  if((id==='e2agec' && typeof renderE2AGEC!=='function') || (id==='e2pvoc' && typeof renderE2PVOC!=='function')){
    const e2Home=document.getElementById(id==='e2agec'?'e2-home':'e2pvoc-home');
    if(e2Home) e2Home.innerHTML='<div class="card" style="text-align:center;padding:40px 24px">'
      +'<div style="font-size:34px;margin-bottom:10px">🚧</div>'
      +'<div style="font-size:16px;font-weight:800;color:var(--th-fonce);margin-bottom:6px">Bientôt disponible</div>'
      +'<div style="font-size:13px;color:var(--gm)">La préparation à l\'épreuve E2 de ton option est en cours de construction.</div></div>';
  }
  if(id==='missiondujour' && typeof renderMDJPanel==='function') renderMDJPanel();
  if(id==='suivi' && typeof renderSuiviMissions==='function') renderSuiviMissions();
  if(id==='indicclasse' && typeof renderIndicateursClasse==='function') renderIndicateursClasse();
  if(id==='generation' && typeof initGenerationMission==='function') initGenerationMission();
  if(id==='recherche' && typeof initRechercheMissions==='function') initRechercheMissions();
  if(id==='classesadmin' && typeof renderClassesAdmin==='function') renderClassesAdmin();
  if(id==='acceseleves' && typeof renderAccesEleves==='function') renderAccesEleves();
}
function renderAll(){
  const safe = function(fn, name){
    try{ fn(); }
    catch(e){ console.error('LABORO renderAll - '+name+' error:', e.message, e); }
  };
  safe(renderDashboard, 'renderDashboard');
  safe(renderMissions, 'renderMissions');
  safe(renderCompetences, 'renderCompetences');
  safe(renderCatalogue, 'renderCatalogue');
  safe(renderClients, 'renderClients');
  if(CU && CU.classe==='enseignant') safe(renderClasse, 'renderClasse');
}


// ════════════════════════════════════════════
// EXPORT / IMPORT des données élève
// Solution de secours en attendant un backend —
// permet à l'élève de sauvegarder et restaurer
// sa progression entre différents postes.
// ════════════════════════════════════════════
function exporterDonnees(){
  if(!CU){ showLoginError('Connecte-toi d\'abord.'); return; }
  const s = gS();
  const ud = s[CU.mail] || {};
  const exportData = {
    version: '1.0',
    date: new Date().toISOString(),
    mail: CU.mail,
    classe: CU.classe,
    nom: CU.nom,
    poste: CU.poste,
    donnees: ud
  };
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'laboro_sauvegarde_' + CU.nom.replace(/ /g,'_') + '_' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importerDonnees(){
  if(!CU){ showLoginError('Connecte-toi d\'abord.'); return; }
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = function(e){
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){
      try {
        const data = JSON.parse(ev.target.result);
        if(!data.donnees || !data.mail){
          alert('Fichier invalide — ce n\'est pas une sauvegarde LABORO.');
          return;
        }
        if(data.mail !== CU.mail){
          if(!confirm('Ce fichier appartient à ' + data.mail + '. Importer quand même sur ton compte ?')) return;
        }
        const s = gS();
        s[CU.mail] = data.donnees;
        sS(s);
        alert('✅ Données restaurées ! La page va se recharger.');
        location.reload();
      } catch(err){
        alert('Erreur de lecture du fichier. Vérifie qu\'il s\'agit bien d\'une sauvegarde LABORO.');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

// ════════════════════════════════════════════════
// LOGIN SERVEUR (version branchée sur le backend — seule utilisée)
// ════════════════════════════════════════════════
// Adresse du serveur de l'univers (data/univers.js) — jamais écrite en dur ici
// Volontairement AUCUNE adresse par défaut : si data/univers.js manquait, le site
// ne doit surtout pas se brancher par erreur sur le serveur d'un autre univers.
const LABORO_API = getCfg().api || '';
if(!LABORO_API) console.error('[LABORO] Adresse du serveur absente (data/univers.js) : connexion impossible.');

async function doLoginServeur(){
  const mail = document.getElementById('inp-mail').value.trim();
  const mdp  = document.getElementById('inp-mdp').value;

  // Outil de test : "ana" ouvre le menu d'accès rapide (avant toute vérification).
  if(mail.toLowerCase()==='ana'){
    ouvrirAccesRapide();
    return;
  }

  if(!mail || !mdp){ showLoginError('Merci de saisir ton adresse mail et ton mot de passe.'); return; }

  const r = await fetchJSON(LABORO_API + '/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: mail, motDePasse: mdp })
  });

  if(!r.ok){
    // Écran de blocage horaire déjà affiché par fetchJSON — pas de message d'erreur en plus.
    if(r.data && r.data.erreur === 'ACCES_HORAIRE_BLOQUE') return;
    showLoginError(r.erreur);
    return;
  }
  const data = r.data;

  if(!data.ok){
    showLoginError(data.erreur || 'Identifiants incorrects.');
    return;
  }

  localStorage.setItem('laboro_token', data.token);
  const u = data.utilisateur;
  localStorage.setItem('laboro_est_admin', u.est_admin ? '1' : '0');

  const cls = u.classe || '';
  const poste = posteDuProfil(cls); // lot 2d-c : profil lu dans diplome.js, repli sur les anciens tests

  const nomComplet = (u.prenom || u.nom)
    ? ((u.prenom||'') + ' ' + (u.nom||'')).trim()
    : mail.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g, l => l.toUpperCase());

  // Mot de passe par défaut / réinitialisé : on force le changement avant d'entrer dans l'appli
  if(u.doit_changer_mdp){
    window.__pendingLogin = { mail, cls, poste, nomComplet };
    document.getElementById('login').classList.remove('on');
    const modal = document.getElementById('modal-changer-mdp');
    if(modal) modal.style.display = 'flex';
    return;
  }

  finishLogin(mail, cls, poste, nomComplet);
}

// --- Soumission du nouveau mot de passe (changement obligatoire à la 1ère connexion) ---
async function soumettreNouveauMdp(){
  const p1 = document.getElementById('new-mdp-1').value;
  const p2 = document.getElementById('new-mdp-2').value;
  const msgEl = document.getElementById('new-mdp-msg');
  const setMsg = function(t,c){ if(msgEl){ msgEl.textContent = t; msgEl.style.color = c; } };

  if(!p1 || p1.length < 6){ setMsg('Le mot de passe doit contenir au moins 6 caractères.', '#C53030'); return; }
  if(p1 !== p2){ setMsg('Les deux mots de passe ne correspondent pas.', '#C53030'); return; }

  const token = localStorage.getItem('laboro_token');
  if(!token){ setMsg('Session expirée — reconnecte-toi.', '#C53030'); return; }

  setMsg('Enregistrement…', '#6B7280');
  const r = await fetchJSON(LABORO_API + '/api/changer-mdp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
    body: JSON.stringify({ nouveauMdp: p1 })
  });
  if(!r.ok){ setMsg(r.erreur, '#C53030'); return; }
  const d = r.data;
  if(!d.ok){ setMsg('Échec : ' + (d.erreur || 'erreur inconnue'), '#C53030'); return; }

  const modal = document.getElementById('modal-changer-mdp');
  if(modal) modal.style.display = 'none';
  document.getElementById('new-mdp-1').value = '';
  document.getElementById('new-mdp-2').value = '';

  const pending = window.__pendingLogin;
  window.__pendingLogin = null;
  if(pending) finishLogin(pending.mail, pending.cls, pending.poste, pending.nomComplet);
}

// ═══════════════════════════════════════════════════════════
//   Ajout d'un élève depuis l'espace enseignant
// ═══════════════════════════════════════════════════════════
async function ajouterEleve(){
  const nomEl  = document.getElementById('add-nom');
  const mailEl = document.getElementById('add-mail');
  const clsEl  = document.getElementById('add-cls');
  const msgEl  = document.getElementById('add-msg');

  const nomComplet = (nomEl?.value || '').trim();
  const email      = (mailEl?.value || '').trim();
  const classeCode = (clsEl?.value || '').trim();

  const showMsg = (txt, couleur) => {
    if(msgEl){ msgEl.textContent = txt; msgEl.style.color = couleur; }
  };

  if(!nomComplet || !email || !classeCode){
    showMsg("Merci de remplir le nom, l'email et la classe.", '#C53030');
    return;
  }
  if(!email.includes('@')){
    showMsg("L'adresse email semble incomplète.", '#C53030');
    return;
  }

  const token = localStorage.getItem('laboro_token');
  if(!token){
    showMsg("Session expirée — reconnecte-toi en tant qu'enseignant.", '#C53030');
    return;
  }

  showMsg('Création en cours…', '#6B7280');

  const r = await fetchJSON(LABORO_API + '/api/eleves', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ nomComplet, email, classeCode, groupe: (document.getElementById('add-grp')||{}).value || null })
  });

  if(!r.ok){
    showMsg('⚠️ ' + r.erreur, '#C53030');
    return;
  }
  const data = r.data;

  if(!data.ok){
    showMsg('⚠️ ' + (data.erreur || 'Création impossible.'), '#C53030');
    return;
  }

  showMsg('✅ ' + data.prenom + ' ' + data.nom + ' ajouté(e)' + (data.groupe ? ' en ' + data.groupe : '') + ' — mot de passe : ' + data.motDePasseInitial, '#2E7D5E');
  if(nomEl) nomEl.value = '';
  if(mailEl) mailEl.value = '';
  if(typeof renderClasse === 'function') renderClasse();
}
