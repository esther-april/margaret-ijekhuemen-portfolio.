
const S = {acct:null, helper:null, agreed:false, uploaded:false, uploading:false, capturing:false, fund:'bank', net:null, amt:null, pin:'', chat:0, guide:0, hide:false};
const CHAT = [['me','Hi, how do I send money from my other bank?'],['them',"Hi Emmanuel! Open your other bank's app and choose Transfer."],['them','Pick Smart Pay MFB as the bank and enter 812 345 6789. Any amount works.'],['me','Thanks, doing it now.']];
const GUIDE = ["Hi Emmanuel, I'll guide you through your first transaction, step by step.","Let's buy airtime. It's quick, and your welcome bonus can pay for it."];
const TYPING = `<div class="bubble them typing seq" aria-label="Typing"><i></i><i></i><i></i></div>`;
const LBL = ['Register','Verify','Account','Docs','Status','Deposit'];
function steps(n){ // n = index of current step
  return `<div><div class="steps">${LBL.map((_,i)=>`<span class="${i<n?'on':i===n?'cur':''}"></span>`).join('')}</div><div class="steplbl">${LBL.map(l=>`<span>${l}</span>`).join('')}</div></div>`;
}
const SB = `<div class="sb"><span>9:41</span><span>4G · 100%</span></div>`;
const LOGO = `<span class="logo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5AA9FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg></span>`;
const back = to => `<button class="back" data-go="${to}" aria-label="Back">←</button>`;
const field = (l,v) => { const id='f-'+l.toLowerCase().replace(/[^a-z0-9]+/g,'-'); return `<div class="field"><label for="${id}">${l}</label><input class="in" id="${id}" value="${v}"></div>`; };

const SCREENS = [
 {id:'n1',code:'N1',stage:'Register and verify',name:'Welcome and register',note:'Sets expectations up front: six short steps and a promise that progress is saved. This answers the forced restarts David and Emmanuel faced.',
  r:()=>`${SB}<div class="scroll"><div class="brandrow">${LOGO}SMART WALLET</div>${steps(0)}<h4>Open your account</h4><p class="sub">6 short steps. We save your progress as you go, so you never start over.</p>${field('Full name','Emmanuel Okafor')}${field('Phone number','0803 123 4567')}${field('Email address','emmanuel.okafor@email.com')}</div><div class="foot"><button class="pbtn" data-go="n2">Create my account</button></div>`},
 {id:'n2',code:'N2',stage:'Register and verify',name:'BVN/NIN verification',note:'Explains why BVN or NIN is needed and how it is used, so the request feels safe.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n1')}<h4>Verify your identity</h4></div>${steps(1)}${field('BVN or NIN','2234 5678 901')}<div class="info"><b>Why we ask</b><br>Your BVN or NIN confirms it's really you. We use it only to verify your identity.</div></div><div class="foot"><button class="pbtn" data-go="n2b">Verify my identity</button></div>`},
 {id:'n2b',code:'N2b',stage:'Register and verify',name:'Verifying, then the connection drops',note:'The same network drop that happened in the case. This screen moves on by itself.',auto:['n3',2200],
  r:()=>`${SB}<div class="scroll center">${steps(1)}<div class="spin" role="img" aria-label="Loading"></div><h4>Checking your details…</h4><p class="sub">This usually takes a few seconds.</p></div>`},
 {id:'n3',code:'N3',stage:'Register and verify',name:'Connection lost: progress saved',note:'The key fix. Instead of "Session expired, start again", a short notification tells the customer the internet dropped and nothing was lost.',
  r:()=>`${SB}<div class="notif" role="status"><small>SMART WALLET · NO INTERNET</small>Your connection dropped. Don't worry, your progress is saved and you won't need to start again.<div style="margin-top:10px"><button class="chipb sel" data-go="n4">Try again</button></div></div><div class="scroll center" style="opacity:.45">${steps(1)}<div class="badge wait">…</div><h4>Checking your details…</h4><p class="sub">Paused until you're back online.</p></div>`},
 {id:'n4',code:'N4',stage:'Register and verify',name:'Welcome back: resume',note:'He comes back to exactly where he stopped. Nothing is retyped.',
  r:()=>`${SB}<div class="scroll">${steps(1)}<h4>Welcome back, Emmanuel</h4><p class="sub">Pick up exactly where you left off.</p><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Registration</b></div></div><div class="li"><span class="dot done">✓</span><div><b>BVN/NIN confirmed</b></div></div><div class="li"><span class="dot now">•</span><div><b>Selfie check</b><small>You are here</small></div></div></div></div><div class="foot"><button class="pbtn" data-go="n5">Continue to selfie check</button></div>`},
 {id:'n5',code:'N5',stage:'Register and verify',name:'Selfie and liveness',note:'Unchanged step with one plain instruction.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n4')}<h4>Selfie check</h4></div>${steps(1)}<div class="scanbox"><svg width="90" height="110" viewBox="0 0 90 110" fill="none" stroke="#7FA6E0" stroke-width="3" aria-hidden="true"><circle cx="45" cy="40" r="26"/><path d="M8 108c4-26 20-38 37-38s33 12 37 38"/></svg>${S.capturing?'<span class="line"></span>':''}</div><p class="sub" style="text-align:center">${S.capturing?'Hold still… checking it\'s really you.':'Look at the camera and blink slowly.'}</p></div><div class="foot"><button class="pbtn" data-act="capture" ${S.capturing?'disabled':''}>${S.capturing?'Checking…':'Capture'}</button></div>`},
 {id:'n5b',code:'N5b',stage:'Register and verify',name:'Identity verified',note:'A clear confirmation and the next step, every time.',
  r:()=>`${SB}<div class="scroll center">${steps(2)}<div class="badge ok">✓</div><h4>Identity verified</h4><p class="sub">Your BVN/NIN and selfie are confirmed. Next: choose your account.</p></div><div class="foot"><button class="pbtn" data-go="n6">Continue</button></div>`},

 {id:'n6',code:'N6',stage:'Account, terms, documents, status',name:'Choose your account',note:'Tiers in plain words, described by what you can do. This answers Sandra\'s confusion. Tap a card to select it.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n5b')}<h4>Choose your account</h4></div>${steps(2)}<p class="sub">Pick the one that fits how you'll use it.</p>
   <button class="opt ${S.acct==='Starter'?'sel':''}" data-act="acct" data-val="Starter"><b>Starter</b>${S.acct==='Starter'?'<span class="pill">Selected</span>':''}<div class="sub">For everyday banking</div><ul><li>Receive money from family and friends</li><li>Pay bills and buy airtime</li><li>Save a little at a time</li></ul></button>
   <button class="opt ${S.acct==='Business'?'sel':''}" data-act="acct" data-val="Business"><b>Business</b>${S.acct==='Business'?'<span class="pill">Selected</span>':''}<div class="sub">For growing businesses</div><ul><li>Accept payments from customers</li><li>Keep business money separate</li><li>Needs one extra ID document</li></ul></button>
   <button class="link" data-go="n7">Which account is right for me?</button></div>
   <div class="foot"><button class="pbtn" data-go="n8" ${S.acct?'':'disabled'}>${S.acct?'Choose '+S.acct:'Choose an account'}</button></div>`},
 {id:'n7',code:'N7',stage:'Account, terms, documents, status',name:'Which account is right for me?',note:'One question, one clear recommendation, and a way to reach a person instead.',
  r:()=>{const rec=S.helper; return `${SB}<div class="scroll"><div class="hdr">${back('n6')}<div class="brandrow">${LOGO}Smart Wallet assistant</div></div><div class="bubble them">What will you mainly use this account for?</div>
   <div class="chips"><button class="chipb ${rec==='Starter'?'sel':''}" data-act="helper" data-val="Starter">Everyday spending and saving</button><button class="chipb ${rec==='Business'?'sel':''}" data-act="helper" data-val="Business">Running my business</button></div>
   ${rec?`<div class="info"><b>${rec} fits you best</b><br>${rec==='Starter'?'It\'s built for everyday banking: receiving money, paying bills and buying airtime.':'It\'s built for trading: accepting payments from customers and keeping business money separate.'}</div>`:''}</div>
   <div class="foot">${rec?`<button class="pbtn" data-act="useRec">Use ${rec}</button>`:''}<button class="link" data-go="n13">Talk to a person instead</button></div>`}},
 {id:'n8',code:'N8',stage:'Account, terms, documents, status',name:'Terms in plain words',note:'Three plain points first, the full legal text one tap away.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n6')}<h4>Before you continue</h4></div>${steps(2)}<p class="sub">What you're agreeing to, in plain words:</p><div class="list"><div class="li"><span class="dot done">1</span><div>Keep your PIN and login details private.</div></div><div class="li"><span class="dot done">2</span><div>Fees and limits are shown before you confirm any payment.</div></div><div class="li"><span class="dot done">3</span><div>You can contact Smart Wallet support at any time.</div></div></div><button class="link" data-act="toast" data-val="The full terms would open here">Read the full terms</button><label class="check"><input type="checkbox" id="agree" data-act="agree" ${S.agreed?'checked':''}> I understand and agree</label></div><div class="foot"><button class="pbtn" data-go="n8b" ${S.agreed?'':'disabled'}>I agree</button></div>`},
 {id:'n8b',code:'N8b',stage:'Account, terms, documents, status',name:'Terms accepted',note:'Confirmation plus what comes next.',
  r:()=>`${SB}<div class="scroll center">${steps(3)}<div class="badge ok">✓</div><h4>Terms accepted</h4><p class="sub">Next: upload one ID document.</p></div><div class="foot"><button class="pbtn" data-go="n9">Continue</button></div>`},
 {id:'n9',code:'N9a/b',stage:'Account, terms, documents, status',name:'Upload your ID',note:'After upload the customer sees "Document received" and a status, instead of silence. Tap the upload box.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n8b')}<h4>Upload your ID</h4></div>${steps(3)}<p class="sub">A clear photo of your NIN slip, driver's licence, voter's card or international passport.</p>
   ${S.uploaded?`<div class="acct"><span><b>ID</b> &nbsp;NIN_slip_emmanuel.jpg</span><span style="color:#1D4ED8;font-weight:700">Received ✓</span></div><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Submitted</b></div></div><div class="li"><span class="dot now">•</span><div><b>Pending review</b><small>We're checking it now</small></div></div><div class="li"><span class="dot next">3</span><div><b>Verified</b></div></div></div><p class="sub">We've got your document. We'll tell you as soon as it's verified.</p>`
   :S.uploading?`<div class="acct" style="flex-direction:column;align-items:stretch;gap:8px"><span><b>ID</b> &nbsp;NIN_slip_emmanuel.jpg</span><div class="bar"><i></i></div><small style="color:#5A6780">Uploading…</small></div>`
   :`<button class="opt" data-act="upload" style="text-align:center;border-style:dashed;padding:28px"><b>+ Tap to upload</b><div class="sub">JPG, PNG or PDF</div></button>`}</div>
   <div class="foot"><button class="pbtn" data-go="n10a" ${S.uploaded?'':'disabled'}>Submit application</button></div>`},
 {id:'n10a',code:'N10a',stage:'Account, terms, documents, status',name:'Status: under review',note:'A visible status with a promise of an SMS and app notification. In this demo the approval arrives after a few seconds.',auto:['n10b',3500],
  r:()=>`${SB}<div class="scroll">${steps(4)}<h4>Application status</h4><p class="sub">Here's exactly where you are.</p><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Application submitted</b><small>Received</small></div></div><div class="li"><span class="dot now">•</span><div><b>Under review</b><small>We're checking your details</small></div></div><div class="li"><span class="dot next">3</span><div><b>Approved</b><small>Your account opens</small></div></div></div><div class="info">We'll send you an SMS and an app notification the moment this changes. You can close the app.</div></div><div class="foot"><button class="sbtn" data-go="n10b">Close app for now</button></div>`},
 {id:'n10b',code:'N10b',stage:'Account, terms, documents, status',name:'Approved, with notification',note:'The notification closes the loop without the customer having to check.',
  r:()=>`${SB}<div class="notif"><small>SMART WALLET · NOW</small>Good news, Emmanuel! Your account is approved. Tap to see your next step.</div><div class="scroll" style="padding-top:90px">${steps(4)}<div class="list"><div class="li"><span class="dot done">✓</span><div><b>Application submitted</b><small>Received</small></div></div><div class="li"><span class="dot done">✓</span><div><b>Under review</b><small>Checked</small></div></div><div class="li"><span class="dot done">✓</span><div><b>Approved</b><small>Your account is open</small></div></div></div></div><div class="foot"><button class="pbtn" data-go="n11">View my account</button></div>`},
 {id:'n11',code:'N11',stage:'Account, terms, documents, status',name:'Your account is ready',note:'The account number and one clear next step: make the first deposit.',
  r:()=>`${SB}<div class="scroll">${steps(5)}<div class="badge ok">✓</div><h4 style="text-align:center">Your account is ready, Emmanuel</h4><div class="acct"><span><small style="color:#5A6780">Account number</small><br><b class="mono">812 345 6789</b></span><button class="chipb" data-act="toast" data-val="Account number copied">Copy</button></div><div class="info"><span class="ex">Your next step</span><br><b>Make your first deposit</b><br>Choose how you'd like to add money. Help is one tap away.</div><div class="warn">Fund your account to unlock your ₦3,000 welcome bonus</div></div><div class="foot"><button class="pbtn" data-go="n12">Fund my account</button></div>`},

 {id:'n12',code:'N12',stage:'First deposit',name:'Fund your account',note:'Three ways to add money and a real person on the same screen. This targets the 53% drop at first deposit (John). Tap an option.',
  r:()=>{const o=(k,t,s,extra)=>`<button class="opt ${S.fund===k?'sel':''}" data-act="fund" data-val="${k}"><b>${t}</b>${S.fund===k?'<span class="pill">Selected</span>':''}<div class="sub">${s}</div>${S.fund===k?extra:''}</button>`;
   const cta={bank:"I've sent the money",card:'Add ₦5,000 by card',agent:"I've paid at an agent"}[S.fund];
   return `${SB}<div class="scroll"><div class="hdr">${back('n11')}<h4>Fund your account</h4></div>${steps(5)}<p class="sub">Choose how you'd like to add money</p>
   ${o('bank','Bank transfer','Send from any bank app',`<div class="acct" style="margin-top:8px"><span><small>Account number · Smart Pay MFB</small><br><b class="mono">812 345 6789</b></span></div>`)}
   ${o('card','Debit card','Pay with your bank card',`<div class="acct" style="margin-top:8px"><span><small>Amount to add</small><br><b>₦5,000</b> from card ending 4821</span></div>`)}
   ${o('agent','Agent deposit','Pay cash at a nearby Smart Wallet agent',`<div class="acct" style="margin-top:8px"><span><small>Show this code to any agent</small><br><b class="mono">482 913</b></span></div>`)}
   <button class="li" data-go="n13" style="cursor:pointer;font:inherit;text-align:left;width:100%"><span class="dot now">A</span><div><b>Not sure? Chat with a person</b><small>Smart Wallet support team →</small></div></button></div>
   <div class="foot"><button class="pbtn" data-go="n14">${cta}</button></div>`}},
 {id:'n13',code:'N13',stage:'First deposit',name:'Live support chat',note:'A named person answers in plain words. This is Recommendation 1: a visible human.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n12')}<span class="dot now">A</span><div><b>Ada · Smart Wallet support</b><br><small style="color:#1D4ED8">● Online now</small></div></div>${CHAT.slice(0,S.chat).map(([w,t],i)=>`<div class="bubble ${w} ${i===S.chat-1?'seq':''}">${t}</div>`).join('')}${S.chat<CHAT.length&&CHAT[S.chat][0]==='them'?TYPING:''}</div><div class="foot"><div class="field"><div class="in" style="color:#7A869E">Type a message</div></div><button class="sbtn" data-go="n12">Back to funding</button></div>`},
 {id:'n14',code:'N14',stage:'First deposit',name:'Deposit successful',note:'Immediate, unambiguous confirmation of the first deposit.',
  after:()=>confetti(),
  r:()=>`${SB}<div class="scroll center">${steps(6)}<div class="badge ok">✓</div><h4>₦5,000 received</h4><p class="sub">Your first deposit is in. Your account is fully set up.</p><div class="warn"><b>Welcome bonus unlocked</b><br>₦3,000 to spend on airtime and bills</div><p class="sub">Let's make your first transaction together.</p></div><div class="foot"><button class="pbtn" data-go="n15a">Try my first transaction</button></div>`},

 {id:'n15a',code:'N15a',stage:'First use',name:'Guided first transaction',note:'Optional extra to test: a guide for the first transaction (Grace\'s gap between funded and active).',
  r:()=>`${SB}<div class="scroll"><div class="brandrow">${LOGO}Smart Wallet assistant</div><p class="sub">Your guide for your first transaction</p>${GUIDE.slice(0,S.guide).map((t,i)=>`<div class="bubble them ${i===S.guide-1?'seq':''}">${t}</div>`).join('')}${S.guide<GUIDE.length?TYPING:''}</div><div class="foot"><button class="pbtn" data-go="n15b">Let's go</button><button class="link" data-go="n18">Maybe later</button></div>`},
 {id:'n15b',code:'N15b',stage:'First use',name:'Guided airtime',note:'Each step says what to do and why. Pick a network and an amount.',
  r:()=>{const nets=['MTN','Airtel','Glo','9mobile'],amts=['₦200','₦500','₦1,000'];const step=S.net?2:1;
   const tip=!S.net?'Step 1 of 3 · Pick your network. Your number is on MTN.':!S.amt?'Step 2 of 3 · Choose an amount. Your welcome bonus covers it, so your ₦5,000 stays untouched.':'Nice. Tap Continue to check and confirm.';
   return `${SB}<div class="scroll"><div class="hdr">${back('n15a')}<h4>Buy airtime</h4></div><span class="ex" style="color:#1340A8">Guided · Step ${step} of 3</span><div class="field"><label>Network</label><div class="chips">${nets.map(n=>`<button class="chipb ${S.net===n?'sel':''}" data-act="net" data-val="${n}">${n}</button>`).join('')}</div></div>${field('Phone number','0803 123 4567 (my number)')}<div class="field"><label>Amount</label><div class="chips">${amts.map(a=>`<button class="chipb ${S.amt===a?'sel':''}" data-act="amt" data-val="${a}" ${S.net?'':'disabled'}>${a}</button>`).join('')}</div></div><div class="info">${tip}</div></div><div class="foot"><button class="pbtn" data-go="n15c" ${S.net&&S.amt?'':'disabled'}>Continue</button></div>`}},
 {id:'n15c',code:'N15c',stage:'First use',name:'Confirm with PIN',note:'Shows exactly what is being paid and from where. Enter any 4 digits.',
  r:()=>{const full=S.pin.length===4;return `${SB}<div class="scroll"><div class="hdr">${back('n15b')}<h4>Confirm purchase</h4></div><span class="ex" style="color:#1340A8">Guided · Step 3 of 3</span><div class="list"><div class="acct"><span>Airtime</span><b>${S.net||'MTN'} · 0803 123 4567</b></div><div class="acct"><span>Amount</span><b>${S.amt||'₦1,000'}</b></div><div class="acct"><span>Paid with</span><b>Welcome bonus</b></div></div><p class="sub" style="text-align:center">Enter your 4-digit PIN</p><div class="pins">${[0,1,2,3].map(i=>`<span class="${i<S.pin.length?'f':''}"></span>`).join('')}</div><div class="info">${full?`Confirming… buying ${S.amt||'₦1,000'} airtime with your welcome bonus.`:'Enter your PIN to confirm. That\'s it: your first transaction is done.'}</div></div><div class="foot"><div class="keypad">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k=>k?`<button data-act="pin" data-val="${k}" aria-label="${k==='⌫'?'Delete':k}">${k}</button>`:'<span></span>').join('')}</div></div>`}},
 {id:'n16',code:'N16',stage:'First use',name:'First transaction: reward',note:'Optional extra to test: a small badge that marks progress towards becoming an active member.',
  after:()=>confetti(),
  r:()=>`${SB}<div class="scroll center"><div class="badge pop" style="background:#DBEAFE;color:#1E40AF;font-size:22px">1st</div><h4>You've completed your first transaction!</h4><div class="warn">First Step badge · +100 points</div><p class="sub">1 of 2 transactions to become an active member</p></div><div class="foot"><button class="pbtn" data-go="n17">See what's next</button></div>`},
 {id:'n17',code:'N17',stage:'First use',name:'Your next steps and follow-up',note:'A simple 30-day path and a follow-up message, so new customers do not go quiet.',
  r:()=>`${SB}<div class="scroll"><h4>Your first 30 days</h4><p class="sub">Small steps that make Smart Wallet work for you.</p><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Account opened</b></div></div><div class="li"><span class="dot done">✓</span><div><b>First deposit</b></div></div><div class="li"><span class="dot done">✓</span><div><b>First transaction</b></div></div><div class="li"><span class="dot now">•</span><div><b>Pay a bill or send a transfer</b><small>Next: makes you an active member</small></div></div><div class="li"><span class="dot next">5</span><div><b>Set up a savings goal</b></div></div><div class="li"><span class="dot next">6</span><div><b>Check your quick-loan offer</b><small>Unlocks when you're an active member</small></div></div></div><div class="li" style="background:#F2F5FB"><div><small style="font-weight:700;letter-spacing:.06em">SMART WALLET · DAY 3</small><br>Your discounted airtime offer is waiting, Emmanuel.</div></div></div><div class="foot"><button class="pbtn" data-go="n18">Go to my account</button></div>`},
 {id:'n18',code:'N18',stage:'First use',name:'Home, active',note:'The home screen keeps guiding: balance, bonus left, and the next step. Tap the pending transfer to see the new status and complaint screens.',
  after:()=>countUp(),
  r:()=>`${SB}<div class="scroll"><div style="display:flex;justify-content:space-between;align-items:center"><div><small style="color:#5A6780">Welcome back,</small><br><b style="font-size:20px">Emmanuel</b></div><span class="dot done" style="width:36px;height:36px">E</span></div><div class="bal"><div class="row"><small>Wallet balance</small><button class="eye" data-act="hide">${S.hide?'Show':'Hide'}</button></div><div class="big" id="balNum">${S.hide?'₦ ••••••':'₦5,000.00'}</div><span class="bonus">Bonus left: ₦2,000</span></div><button class="loancard" data-go="loan"><span class="loanic" aria-hidden="true">₦</span><span style="flex:1"><b>Quick loans, made easy</b><small>1 more transaction to unlock your offer</small><span class="lbar"><i style="width:50%"></i></span></span><span aria-hidden="true" style="font-size:20px">›</span></button><div class="tiles"><button class="tile" data-go="loan"><i>₦</i>Loans</button><button class="tile" data-go="ts"><i>⇄</i>Transfer</button><button class="tile" data-act="toast" data-val="Pay bills is not part of this demo"><i>≡</i>Pay bills</button><button class="tile" data-go="n15b"><i>+</i>Top up</button></div><b>Recent transactions</b><div><button class="tx click" data-go="ts"><span>Transfer to Chinedu Eze<br><small style="color:#1D4ED8;font-weight:700">● Processing</small></span><span>₦2,000 pending</span></button><div class="tx"><span>MTN airtime<br><small style="color:#5A6780">Today</small></span><span>−₦1,000 (bonus)</span></div><div class="tx"><span>Deposit · bank transfer</span><span style="color:#1D4ED8">+₦5,000</span></div></div><span class="ex">The transfer above is a sample to show the status screen</span></div><div class="nav"><b>Home</b><button class="navb" data-go="loan">Loans</button><span>Savings</span><span>Payments</span><span>More</span></div>`},
 {id:'loan',code:'New',stage:'Loans',name:'Quick loans',note:'New screen. Loans are what Smart Pay customers use most, so they sit first on the home screen. The offer is explained in plain words: how much, when to pay back, and the status after you ask. Amounts are samples.',
  r:()=>{const amts=[10000,20000,50000];const a=S.loanAmt;const fmt=n=>'₦'+n.toLocaleString('en-NG');
   if(S.loanReq) return `${SB}<div class="scroll"><div class="hdr">${back('n18')}<h4>Loan request</h4></div><div class="badge ok">✓</div><h4 style="text-align:center">We've got your request</h4><p class="sub" style="text-align:center">${fmt(a)} · pay back in 30 days</p><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Request received</b><small>Just now</small></div></div><div class="li"><span class="dot now">•</span><div><b>We're reviewing it</b><small>Usually a few minutes. We'll notify you.</small></div></div><div class="li"><span class="dot next">3</span><div><b>Money in your wallet</b></div></div></div><div class="info">Questions? Ada from support can help with your loan at any time.</div></div><div class="foot"><button class="pbtn" data-go="n18">Back to home</button><button class="link" data-go="n13">Talk to a person</button></div>`;
   return `${SB}<div class="scroll"><div class="hdr">${back('n18')}<h4>Quick loans</h4></div><div class="loancard" style="cursor:default"><span class="loanic" aria-hidden="true">₦</span><span style="flex:1"><b>You're almost there</b><small>1 of 2 transactions done. Pay a bill or send a transfer to unlock your offer.</small><span class="lbar"><i style="width:50%"></i></span></span></div><b>Preview your offer</b><span class="ex">Sample amounts for this demo</span><div class="chips">${amts.map(n=>`<button class="chipb ${a===n?'sel':''}" data-act="loanAmt" data-val="${n}">${fmt(n)}</button>`).join('')}</div>${a?`<div class="list"><div class="acct"><span>You get</span><b>${fmt(a)}</b></div><div class="acct"><span>Pay back by</span><b>30 days from today</b></div><div class="acct"><span>Fees</span><b>Shown before you confirm</b></div></div><div class="info">No hidden charges. You'll see the exact amount to pay back before you agree.</div>`:'<p class="sub">Pick an amount to see what paying back looks like.</p>'}</div><div class="foot"><button class="pbtn" data-act="loanReq" ${a?'':'disabled'}>${a?'Request '+fmt(a):'Choose an amount'}</button></div>`}},

 {id:'ts',code:'New',stage:'Trust: status and support',name:'Transaction status',note:'New screen. A transfer that is taking longer says so in plain words, with an expected update time and a person to talk to. This is the gap Emmanuel hit.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('n18')}<h4>Transfer status</h4></div><div class="acct"><span>To Chinedu Eze · Access Bank</span><b>₦2,000</b></div><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Transfer started</b><small>10:02 am</small></div></div><div class="li"><span class="dot now">•</span><div><b>Waiting for the receiving bank</b><small>This is taking longer than usual</small></div></div><div class="li"><span class="dot next">3</span><div><b>Received by Chinedu</b></div></div></div><div class="warn">Your money is safe and still in your balance. We'll update you by 12:00 pm, and if it can't go through we cancel it so nothing is lost.</div></div><div class="foot"><button class="pbtn" data-go="ct">Talk to a person about this</button><button class="link" data-go="n18">Back to home</button></div>`},
 {id:'ct',code:'New',stage:'Trust: status and support',name:'Complaint tracker',note:'New screen. Every complaint gets a reference number, a named owner, a status and an expected update. This is Recommendation 1: service recovery.',
  r:()=>`${SB}<div class="scroll"><div class="hdr">${back('ts')}<h4>Your complaint</h4></div><div class="acct"><span><small>Reference number</small><br><b class="mono">SW-24117</b></span><button class="chipb" data-act="toast" data-val="Reference number copied">Copy</button></div><div class="list"><div class="li"><span class="dot done">✓</span><div><b>Complaint received</b><small>Delayed transfer to Chinedu Eze · 10:15 am</small></div></div><div class="li"><span class="dot now">•</span><div><b>Ada is handling this</b><small>Checking with the receiving bank</small></div></div><div class="li"><span class="dot next">3</span><div><b>Resolved</b><small>We'll tell you what happened and what we did</small></div></div></div><div class="info"><b>Next update:</b> by 11:15 am today, by app notification and SMS.</div></div><div class="foot"><button class="pbtn" data-go="n13">Message Ada</button><button class="link" data-go="n18">Back to home</button></div>`},
];
const byId = Object.fromEntries(SCREENS.map((s,i)=>[s.id,i]));
let cur = 0, timer = null;
const screenEl = document.getElementById('screen');

let seqTimers = [];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function later(fn,ms){ const t=setTimeout(fn,ms); seqTimers.push(t); }
function show(id, dir){
  clearTimeout(timer); seqTimers.forEach(clearTimeout); seqTimers=[];
  if(id==='n1'){Object.assign(S,{acct:null,helper:null,agreed:false,uploaded:false,uploading:false,fund:'bank',net:null,amt:null,pin:'',hide:false});}
  if(id==='n15c'){S.pin='';}
  if(id==='n5'){S.capturing=false;}
  if(id==='loan'){S.loanReq=false;}
  if(id==='n13'){S.chat=0; [1,2,3,4].forEach((n,i)=>later(()=>{S.chat=n;render();},[500,1700,3000,4200][i]));}
  if(id==='n15a'){S.guide=0; [1,2].forEach((n,i)=>later(()=>{S.guide=n;render();},[900,2200][i]));}
  cur = byId[id]; render(true, dir||'fwd');
}
function toast(msg){
  const t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent=msg;
  screenEl.appendChild(t); setTimeout(()=>t.remove(),1900);
}
function countUp(){
  const el=document.getElementById('balNum'); if(!el||S.hide||RM) return;
  const t0=performance.now(), dur=900;
  const step=now=>{const p=Math.min(1,(now-t0)/dur), v=Math.round(5000*(1-Math.pow(1-p,3)));
    if(!document.body.contains(el)) return; el.textContent='₦'+v.toLocaleString('en-NG')+'.00'; if(p<1) requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
function confetti(){
  if(RM) return;
  const c=document.createElement('canvas'); c.width=390; c.height=844;
  c.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:7'; screenEl.appendChild(c);
  const x=c.getContext('2d'), cols=['#5AA9FF','#1340A8','#7FA6E0','#3B82F6','#A5C8FF'];
  const ps=Array.from({length:110},()=>({x:195+(Math.random()-.5)*60,y:300,vx:(Math.random()-.5)*9,vy:-Math.random()*11-4,r:Math.random()*6+4,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*6}));
  const t0=performance.now();
  const frame=now=>{ const t=now-t0; x.clearRect(0,0,390,844);
    ps.forEach(p=>{p.vy+=.32;p.x+=p.vx;p.y+=p.vy;p.a+=.12;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=Math.max(0,1-t/2200);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore();});
    if(t<2200&&document.body.contains(c)) requestAnimationFrame(frame); else c.remove(); };
  requestAnimationFrame(frame);
}
function render(changed, dir){
  const s = SCREENS[cur];
  screenEl.innerHTML = s.r();
  if(changed){ screenEl.classList.remove('fwd','bwd'); void screenEl.offsetWidth; screenEl.classList.add(dir==='bwd'?'bwd':'fwd'); if(s.after) s.after(); }
  else { screenEl.classList.remove('fwd','bwd'); }
  document.getElementById('scrId').textContent = s.code + ' · ' + s.stage;
  document.getElementById('scrName').textContent = s.name;
  document.getElementById('scrNote').textContent = s.note;
  document.querySelectorAll('#map button').forEach(b=>b.setAttribute('aria-current', b.dataset.id===s.id ? 'true':'false'));
  if(s.auto){ timer = setTimeout(()=>{ if(SCREENS[cur].id===s.id) show(s.auto[0]); }, s.auto[1]); }
}
screenEl.addEventListener('click', e=>{
  const g = e.target.closest('[data-go]'); if(g && !g.disabled){ show(g.dataset.go, g.classList.contains('back')?'bwd':'fwd'); return; }
  const a = e.target.closest('[data-act]'); if(!a || a.disabled) return;
  const v = a.dataset.val;
  switch(a.dataset.act){
    case 'toast': toast(v); return;
    case 'hide': S.hide=!S.hide; break;
    case 'loanAmt': S.loanAmt=Number(v); break;
    case 'loanReq': S.loanReq=true; render(true,'fwd'); return;
    case 'capture': S.capturing=true; render(); timer=setTimeout(()=>{ if(SCREENS[cur].id==='n5') show('n5b'); },1800); return;
    case 'acct': S.acct=v; break;
    case 'helper': S.helper=v; break;
    case 'useRec': S.acct=S.helper; show('n6'); return;
    case 'agree': S.agreed=a.checked; break;
    case 'upload': S.uploading=true; render(); timer=setTimeout(()=>{ if(SCREENS[cur].id==='n9'){ S.uploading=false; S.uploaded=true; render(); toast('Document received'); } },1300); return;
    case 'fund': S.fund=v; break;
    case 'net': S.net=v; S.amt=null; break;
    case 'amt': S.amt=v; break;
    case 'pin':
      if(v==='⌫') S.pin=S.pin.slice(0,-1); else if(S.pin.length<4) S.pin+=v;
      if(S.pin.length===4){ render(); timer=setTimeout(()=>{ if(SCREENS[cur].id==='n15c') show('n16'); },1600); return; }
      break;
    default: return;
  }
  render();
});
// screen map
const groups = [...new Set(SCREENS.map(s=>s.stage))];
document.getElementById('map').innerHTML = groups.map(g=>`<div><h3>${g}</h3><div class="row">${SCREENS.filter(s=>s.stage===g).map(s=>`<button type="button" data-id="${s.id}" title="${s.name}">${s.code==='New'?s.name:s.code}</button>`).join('')}</div></div>`).join('');
document.getElementById('map').addEventListener('click',e=>{const b=e.target.closest('button[data-id]'); if(b) show(b.dataset.id);});
document.getElementById('prevBtn').onclick=()=>show(SCREENS[Math.max(0,cur-1)].id,'bwd');
document.getElementById('nextBtn').onclick=()=>show(SCREENS[Math.min(SCREENS.length-1,cur+1)].id);
document.getElementById('restartBtn').onclick=()=>show('n1');
function fit(){const w=document.querySelector('.wrap');const cs=getComputedStyle(w);const avail=w.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-14;document.getElementById('stage').style.setProperty('--s',Math.min(0.72,avail/414,(innerHeight-40)/868));}
addEventListener('resize',fit);fit();
render(true,'fwd');
