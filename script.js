const LADDERS = { 1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 100 };
const CHUTES = { 16: 6, 47: 26, 49: 11, 56: 53, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 78 };
const PLAYER_COLORS = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A06CD5'];
const PLAYER_ICONS = ['🦁', '🐸', '🦊', '🐙'];
const PLAYER_NAMES_EN = ['Lion', 'Frog', 'Fox', 'Octopus'];
const PLAYER_NAMES_AR = ['أسد', 'ضفدع', 'ثعلب', 'أخطبوط'];

let gameState = { players: [], currentPlayerIndex: 0, playerCount: 1, gameType: 'vs-computer', isRolling: false, soundEnabled: true, language: 'en' };
let audioCtx = null;

function initAudio() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); }
function playTone(f, d, t='sine', v=0.15) { if (!gameState.soundEnabled || !audioCtx) return; const o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination); o.frequency.value=f; o.type=t; g.gain.setValueAtTime(v, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime+d); o.start(); o.stop(audioCtx.currentTime+d); }
function playRollSound() { if (!gameState.soundEnabled || !audioCtx) return; for(let i=0;i<6;i++) setTimeout(()=>playTone(200+Math.random()*400,0.08,'square',0.08), i*60); }
function playMoveSound() { playTone(523, 0.1, 'sine', 0.12); }
function playLadderSound() { [523,659,784,1047].forEach((n,i)=>setTimeout(()=>playTone(n,0.2,'sine',0.12), i*100)); }
function playChuteSound() { for(let i=0;i<5;i++) setTimeout(()=>playTone(400-i*60,0.15,'sawtooth',0.08), i*80); }
function playWinSound() { [523,587,659,698,784,880,988,1047].forEach((n,i)=>setTimeout(()=>playTone(n,0.3,'sine',0.15), i*150)); }
function playClickSound() { playTone(800, 0.05, 'sine', 0.1); }

const TEXTS = {
  en: { title: '🎲 Chutes & Ladders', startTitle: 'Chutes & Ladders', startSubtitle: 'The classic board game for kids!', playersLabel: 'Number of Players', typeLabel: 'Game Type', vsComp: '🤖 vs Computer', multi: '👫 Multiplayer', startBtn: '🎮 Start Game', roll: '🎲 Roll Dice', newGame: 'New Game', playAgain: 'Play Again', cancel: 'Cancel', continue: 'Continue', winTitle: '🎉 Congratulations!', winMsg: n=>`${n} wins the game!`, rollMsg: n=>`It's ${n}'s turn! Roll the dice.`, moveMsg: (n,f,t)=>`${n} moves from ${f} to ${t}`, ladderMsg: (n,f,t)=>`🪜 ${n} climbed a ladder! ${f} → ${t}`, chuteMsg: (n,f,t)=>`🔴 ${n} slid down! ${f} → ${t}`, exactMsg: n=>`${n} needs an exact number to finish!`, welcomeBack: 'Welcome Back!', resumeMsg: 'You have a saved game. Would you like to continue?', newGameQ: 'New Game?', newGameMsg: 'Are you sure you want to start a new game? Current progress will be lost.', confirmNew: 'Yes, New Game', clickRoll: 'Click Roll to start!', turn: n=>`${n}'s turn` },
  ar: { title: '🎲 سلالم وحلزونيات', startTitle: 'سلالم وحلزونيات', startSubtitle: 'لعبة اللوح الكلاسيكية للأطفال!', playersLabel: 'عدد اللاعبين', typeLabel: 'نوع اللعبة', vsComp: '🤖 ضد الكمبيوتر', multi: '👫 لاعبون متعددون', startBtn: '🎮 ابدأ اللعبة', roll: '🎲 رمي النرد', newGame: 'لعبة جديدة', playAgain: 'العب مرة أخرى', cancel: 'إلغاء', continue: 'متابعة', winTitle: '🎉 تهانينا!', winMsg: n=>`${n} فاز باللعبة!`, rollMsg: n=>`دور ${n}! ارمِ النرد.`, moveMsg: (n,f,t)=>`${n} يتحرك من ${f} إلى ${t}`, ladderMsg: (n,f,t)=>`🪜 ${n} صعد السلم! ${f} → ${t}`, chuteMsg: (n,f,t)=>`🔴 ${n} انزلق! ${f} → ${t}`, exactMsg: n=>`${n} يحتاج رقمًا دقيقًا للفوز!`, welcomeBack: '!مرحبًا بعودتك', resumeMsg: 'لديك لعبة محفوظة. هل تريد المتابعة؟', newGameQ: 'لعبة جديدة؟', newGameMsg: 'هل أنت متأكد أنك تريد بدء لعبة جديدة؟ سيتم فقدان التقدم الحالي.', confirmNew: 'نعم، لعبة جديدة', clickRoll: 'اضغط على الرمي للبدء!', turn: n=>`دور ${n}` }
};

function t(key, ...args) { const v = TEXTS[gameState.language][key] || TEXTS['en'][key]; return typeof v === 'function' ? v(...args) : v; }
function toggleLanguage() { gameState.language = gameState.language === 'en' ? 'ar' : 'en'; document.documentElement.lang = gameState.language; document.documentElement.dir = gameState.language === 'ar' ? 'rtl' : 'ltr'; document.getElementById('langToggle').textContent = gameState.language === 'en' ? 'العربية' : 'English'; updateAllTexts(); saveState(); playClickSound(); }
function updateAllTexts() {
  const ids = ['gameTitle','startTitle','startSubtitle','playersLabel','typeLabel','vsCompBtn','multiBtn','startBtn','rollBtn','newGameBtn','playAgainBtn','newGameModalBtn','cancelNewGame','continueBtn','newGameBtn2','winTitle','resumeTitle','resumeMsg','newGameTitle','newGameMsg','confirmNewGame'];
  ids.forEach(id => { const el = document.getElementById(id); if(el && el.dataset.en) el.textContent = el.dataset[gameState.language] || el.dataset.en; });
}

function showScreen(id) { document.querySelectorAll('.screen').forEach(s => s.classList.remove('active')); document.getElementById(id).classList.add('active'); }
function showModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

let selectedPlayerCount = 1, selectedGameType = 'vs-computer';
function selectPlayerCount(c) { selectedPlayerCount = c; document.querySelectorAll('.player-count-options .option-btn').forEach(b => b.classList.toggle('selected', parseInt(b.dataset.count)===c)); document.getElementById('typeGroup').style.display = c===1?'none':'block'; playClickSound(); }
function selectGameType(t) { selectedGameType = t; document.querySelectorAll('.type-options .option-btn').forEach(b => b.classList.toggle('selected', b.dataset.type===t)); playClickSound(); }

function startGame() {
  initAudio(); gameState.playerCount = selectedPlayerCount; gameState.gameType = selectedGameType; gameState.players = [];
  for(let i=0; i<gameState.playerCount; i++) gameState.players.push({ name: gameState.language==='ar'?PLAYER_NAMES_AR[i]:PLAYER_NAMES_EN[i], icon: PLAYER_ICONS[i], color: PLAYER_COLORS[i], position: 0, isComputer: gameState.gameType==='vs-computer' && i>0, index: i });
  gameState.currentPlayerIndex = 0; gameState.isRolling = false;
  showScreen('gameScreen'); document.getElementById('newGameBtn').style.display = 'inline-block';
  renderBoard(); renderPlayersBar(); updateMessage(t('rollMsg', getCurrentPlayerName())); updateDiceDisplay(1); saveState(); playClickSound();
}

function renderBoard() {
  const board = document.getElementById('board'); board.innerHTML = '';
  for(let r=9; r>=0; r--) for(let c=0; c<10; c++) {
    const num = r%2===0 ? r*10+c+1 : r*10+(9-c)+1;
    const cell = document.createElement('div'); cell.className='cell'; cell.id=`cell-${num}`;
    cell.classList.add(num===100?'finish':LADDERS[num]?'ladder-start':CHUTES[num]?'chute-start':num%2?'normal-odd':'normal-even');
    const n = document.createElement('span'); n.className='cell-number'; n.textContent=num; cell.appendChild(n);
    if(LADDERS[num]){const i=document.createElement('span');i.className='cell-icon';i.textContent='🪜';i.style.bottom='35%';cell.appendChild(i);}
    else if(CHUTES[num]){const i=document.createElement('span');i.className='cell-icon';i.textContent='🔴';i.style.bottom='35%';cell.appendChild(i);}
    const p=document.createElement('div');p.className='players-on-cell';p.id=`players-on-${num}`;cell.appendChild(p);
    board.appendChild(cell);
  }
}
function renderPlayersBar() {
  const bar = document.getElementById('playersBar'); bar.innerHTML = '';
  gameState.players.forEach((p,i)=>{
    const c=document.createElement('div'); c.className=`player-card${i===gameState.currentPlayerIndex?' active':''}`; c.id=`player-card-${i}`;
    c.innerHTML=`<div class="player-token" style="background:${p.color}">${p.icon}</div><div class="player-info"><div class="player-name">${p.name}${p.isComputer?' 🤖':''}</div><div class="player-pos">${gameState.language==='ar'?'الموقع':'Pos'}: ${p.position}</div></div>`;
    bar.appendChild(c);
  });
}
function updatePlayersOnBoard() {
  for(let i=1;i<=100;i++) { const c=document.getElementById(`players-on-${i}`); if(c)c.innerHTML=''; }
  gameState.players.forEach(p=>{ if(p.position>0){ const c=document.getElementById(`players-on-${p.position}`); if(c){const t=document.createElement('div');t.className='mini-token token-bounce';t.style.background=p.color;c.appendChild(t);} } });
}
function updatePlayerCards() { gameState.players.forEach((p,i)=>{ const c=document.getElementById(`player-card-${i}`); if(c){c.classList.toggle('active',i===gameState.currentPlayerIndex);c.querySelector('.player-pos').textContent=`${gameState.language==='ar'?'الموقع':'Pos'}: ${p.position}`;} }); }

function updateDiceDisplay(value) {
  const d=document.getElementById('diceDots'); d.innerHTML='';
  const p={1:[0,0,0,0,1,0,0,0,0],2:[0,0,1,0,0,0,1,0,0],3:[0,0,1,0,1,0,1,0,0],4:[1,0,1,0,0,0,1,0,1],5:[1,0,1,0,1,0,1,0,1],6:[1,0,1,1,0,1,1,0,1]};
  (p[value]||p[1]).forEach(s=>{const dot=document.createElement('div');dot.className='dice-dot';dot.style.visibility=s?'visible':'hidden';d.appendChild(dot);});
}

// ✅ FIXED: rollDice now accepts isAuto parameter
function rollDice(isAuto = false) {
  initAudio();
  if (gameState.isRolling) return;
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  // 🔑 Only block human clicks, allow internal auto-rolls
  if (!isAuto && currentPlayer.isComputer && gameState.gameType === 'vs-computer') {
    console.log('🤖 Computer is playing...');
    return;
  }
  if (currentPlayer.position === 100) return;

  gameState.isRolling = true;
  const dice = document.getElementById('dice');
  const rollBtn = document.getElementById('rollBtn');
  rollBtn.disabled = true; rollBtn.style.opacity='0.6'; rollBtn.style.cursor='not-allowed';
  dice.classList.add('rolling'); playRollSound();

  let rollCount = 0;
  const rollInterval = setInterval(()=>{
    updateDiceDisplay(Math.floor(Math.random()*6)+1); rollCount++;
    if(rollCount>8){ clearInterval(rollInterval); dice.classList.remove('rolling'); const v=Math.floor(Math.random()*6)+1; updateDiceDisplay(v); setTimeout(()=>processMove(v),200); }
  },80);
   console.log('🎲 Roll clicked!', {
  player: currentPlayer.name,
  isComputer: currentPlayer.isComputer,
  gameType: gameState.gameType,
  isRolling: gameState.isRolling,
  position: currentPlayer.position
});
}

function processMove(diceValue) {
  const player = gameState.players[gameState.currentPlayerIndex];
  let newPos = player.position + diceValue;
  if(newPos>100){ updateMessage(t('exactMsg', player.name)); setTimeout(()=>nextTurn(),1200); return; }
  animateMovement(player, player.position, newPos, ()=>{
    player.position = newPos; playMoveSound(); updatePlayersOnBoard(); updatePlayerCards();
    setTimeout(()=>{
      if(LADDERS[newPos]){ const end=LADDERS[newPos]; updateMessage(t('ladderMsg',player.name,newPos,end)); playLadderSound(); const c=document.getElementById(`cell-${newPos}`); if(c){c.classList.add('highlight');setTimeout(()=>c.classList.remove('highlight'),600);} setTimeout(()=>{player.position=end;updatePlayersOnBoard();updatePlayerCards();player.position===100?checkWin():nextTurn();},600); }
      else if(CHUTES[newPos]){ const end=CHUTES[newPos]; updateMessage(t('chuteMsg',player.name,newPos,end)); playChuteSound(); const c=document.getElementById(`cell-${newPos}`); if(c){c.classList.add('highlight');setTimeout(()=>c.classList.remove('highlight'),600);} setTimeout(()=>{player.position=end;updatePlayersOnBoard();updatePlayerCards();player.position===100?checkWin():nextTurn();},600); }
      else checkWin();
    },300);
  }); saveState();
}

function animateMovement(player, from, to, callback) {
  if(from===to){callback();return;} let cur=from;
  const step=()=>{ if(cur<to){ cur++; player.position=cur; updatePlayersOnBoard(); playTone(400+cur*5,0.08,'sine',0.08); setTimeout(step,150); } else callback(); }; step();
}

function checkWin() { const p=gameState.players[gameState.currentPlayerIndex]; if(p.position===100){ gameState.isRolling=false; playWinSound(); launchConfetti(); document.getElementById('winMessage').textContent=t('winMsg',p.name); setTimeout(()=>showModal('winModal'),500); return; } nextTurn(); }

function nextTurn() {
  gameState.isRolling = false;
  gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
  updatePlayerCards(); updatePlayersOnBoard(); saveState();
  const np = gameState.players[gameState.currentPlayerIndex];
  updateMessage(t('rollMsg', np.name));
  const rollBtn = document.getElementById('rollBtn'); rollBtn.disabled=false; rollBtn.style.opacity='1'; rollBtn.style.cursor='pointer'; rollBtn.classList.add('ready'); setTimeout(()=>rollBtn.classList.remove('ready'),2000);
  if(np.position<100) updateDiceDisplay(1);
  if(np.isComputer && gameState.gameType==='vs-computer') setTimeout(()=>{ if(!gameState.isRolling && np.position<100) rollDice(true); }, 1200);
}

function updateMessage(msg) { document.getElementById('messageBox').textContent = msg; }
function getCurrentPlayerName() { return gameState.players[gameState.currentPlayerIndex].name; }

function launchConfetti() {
  const c=document.getElementById('confettiContainer'); const cols=['#FF6B6B','#4ECDC4','#FFE66D','#A06CD5','#FF9F43','#2ED573','#1E90FF','#FF6B9D'];
  for(let i=0;i<80;i++) setTimeout(()=>{ const e=document.createElement('div'); e.className='confetti'; e.style.left=Math.random()*100+'vw'; e.style.background=cols[Math.floor(Math.random()*cols.length)]; e.style.width=(Math.random()*10+5)+'px'; e.style.height=(Math.random()*10+5)+'px'; e.style.borderRadius=Math.random()>0.5?'50%':'0'; e.style.animationDuration=(Math.random()*2+2)+'s'; c.appendChild(e); setTimeout(()=>e.remove(),4000); }, i*30);
}

function saveState() { localStorage.setItem('chutesLadders_save', JSON.stringify({players:gameState.players.map(p=>({...p})),currentPlayerIndex:gameState.currentPlayerIndex,playerCount:gameState.playerCount,gameType:gameState.gameType,language:gameState.language,soundEnabled:gameState.soundEnabled})); }
function loadState() { try{const d=JSON.parse(localStorage.getItem('chutesLadders_save')); return d?.players?.length?d:null;}catch(e){return null;} }
function clearSave() { localStorage.removeItem('chutesLadders_save'); }
function loadSavedGame() { const d=loadState(); if(!d)return; Object.assign(gameState, d); gameState.isRolling=false; document.documentElement.lang=gameState.language; document.documentElement.dir=gameState.language==='ar'?'rtl':'ltr'; document.getElementById('langToggle').textContent=gameState.language==='en'?'العربية':'English'; document.getElementById('soundToggle').textContent=gameState.soundEnabled?'🔊':'🔇'; updateAllTexts(); closeModal('resumeModal'); showScreen('gameScreen'); document.getElementById('newGameBtn').style.display='inline-block'; renderBoard(); updatePlayersOnBoard(); renderPlayersBar(); updatePlayerCards(); updateDiceDisplay(1); updateMessage(t('rollMsg',getCurrentPlayerName())); document.getElementById('rollBtn').disabled=false; playClickSound(); }
function clearSaveAndStart() { clearSave(); closeModal('resumeModal'); playClickSound(); }
function resetGame() { closeModal('winModal'); closeModal('newGameModal'); showScreen('startScreen'); document.getElementById('newGameBtn').style.display='none'; clearSave(); playClickSound(); }
function showNewGame() { showModal('newGameModal'); playClickSound(); }

document.getElementById('soundToggle').addEventListener('click',()=>{ initAudio(); gameState.soundEnabled=!gameState.soundEnabled; document.getElementById('soundToggle').textContent=gameState.soundEnabled?'🔊':'🔇'; saveState(); if(gameState.soundEnabled)playClickSound(); });

function init() { const s=loadState(); if(s?.players&&!s.players.some(p=>p.position===100)) setTimeout(()=>showModal('resumeModal'),300); updateAllTexts(); selectPlayerCount(1); document.addEventListener('keydown', e=>{ if((e.code==='Space'||e.code==='Enter')&&document.getElementById('gameScreen').classList.contains('active')&&!gameState.isRolling){ const b=document.getElementById('rollBtn'); if(!b.disabled)rollDice(); } }); }
init();
