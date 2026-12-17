import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithEmailAndPassword,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';
import {getFirestore,doc,collection,getDoc,getDocs,query,where,runTransaction,setDoc,writeBatch,Timestamp,onSnapshot} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyArs_XtPjd_Jrur2a1sMwqyjFCnzK1WxmM',authDomain:'solvito-admin.firebaseapp.com',projectId:'solvito-admin',appId:'1:733390887070:web:fa24b6f21627cd78d1438f'});
const auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);
const ownerEmail='janicenolli602@gmail.com',base='formaBooking',settingsRef=doc(db,base,'settings');
let settings={services:['Κούρεμα & Styling','Περιποίηση γενειάδας','Βαφή / Balayage'],days:[1,2,3,4,5,6],hours:['10:00','11:30','13:00','14:00','15:30','17:30'],closed:[]},selected='',generation=0,unsubscribe=null;
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Athens',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const msg=t=>$('message').textContent=t;
const lines=id=>[...new Set($(id).value.split('\n').map(s=>s.trim()).filter(Boolean))];
const slotId=(date,time)=>date+'_'+time.replace(':','');
const ref=(kind,id)=>doc(db,base,'site',kind,id);
function renderSettings(){
 const old=$('service').value;$('service').replaceChildren(...settings.services.map(s=>new Option(s,s)));
 if(settings.services.includes(old))$('service').value=old;
 $('servicesEdit').value=settings.services.join('\n');$('hours').value=settings.hours.join('\n');$('closed').value=settings.closed.join('\n');
 $('days').replaceChildren(...['Κυρ','Δευ','Τρι','Τετ','Πεμ','Παρ','Σαβ'].map((d,i)=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.value=i;c.checked=settings.days.includes(i);l.append(c,' '+d);return l}));
}
async function loadSlots(){
 const turn=++generation,date=$('date').value;selected='';$('submit').disabled=true;$('times').textContent='Φόρτωση…';
 if(!date||date<today()||!settings.days.includes(new Date(date+'T12:00:00Z').getUTCDay())||settings.closed.includes(date)){$('times').textContent='Δεν υπάρχουν διαθέσιμες ώρες.';return}
 try{
  const snaps=await Promise.all(settings.hours.map(time=>getDoc(ref('slots',slotId(date,time)))));
  if(turn!==generation)return;
  $('times').replaceChildren();
  settings.hours.forEach((time,i)=>{
   if(snaps[i].exists())return;
   const b=document.createElement('button');b.type='button';b.textContent=time;b.setAttribute('aria-pressed','false');
   b.onclick=()=>{selected=time;for(const x of $('times').children)x.setAttribute('aria-pressed',String(x===b));$('submit').disabled=false};
   $('times').append(b);
  });
  if(!$('times').children.length)$('times').textContent='Δεν υπάρχουν διαθέσιμες ώρες.';
 }catch(e){if(turn===generation)$('times').textContent='Δεν φορτώθηκαν οι ώρες. Δοκιμάστε ξανά.'}
}
$('booking').onsubmit=async e=>{
 e.preventDefault();if(!selected)return;
 const date=$('date').value,time=selected,service=$('service').value,name=$('name').value.trim(),phone=$('phone').value.trim(),email=$('email').value.trim();
 if(!name||phone.replace(/\D/g,'').length<10){msg('Συμπληρώστε όνομα και έγκυρο τηλέφωνο.');return}
 $('submit').disabled=true;msg('Αποθήκευση…');
 try{
  const id=slotId(date,time),slot=ref('slots',id),appointment=ref('appointments',id);
  await runTransaction(db,async tx=>{
   const snap=await tx.get(slot);if(snap.exists())throw new Error('Η ώρα μόλις κρατήθηκε.');
   tx.set(slot,{date,time});tx.set(appointment,{date,time,treatment:service,name,phone,email,status:'pending',createdAt:Timestamp.now()});
  });
  msg('Το αίτημα ραντεβού καταχωρίστηκε. Κωδικός '+id+'.');$('booking').reset();$('date').value=date;await loadSlots();
 }catch(err){msg(err.message==='Η ώρα μόλις κρατήθηκε.'?err.message:'Η κράτηση δεν αποθηκεύτηκε. Δοκιμάστε ξανά.');await loadSlots()}
};
$('date').min=today();$('date').value=today();$('date').onchange=loadSlots;
renderSettings();
onSnapshot(settingsRef,s=>{if(s.exists()){settings={...settings,...s.data()};renderSettings()}loadSlots()},()=>{msg('Η υπηρεσία κρατήσεων δεν έχει ενεργοποιηθεί ακόμη.');$('times').textContent='Μη διαθέσιμο.'});
$('signIn').onclick=async()=>{try{await signInWithEmailAndPassword(auth,$('ownerEmail').value,$('password').value)}catch{msg('Η σύνδεση απέτυχε.')}};
$('google').onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider())}catch{msg('Η σύνδεση Google απέτυχε.')}};
$('signOut').onclick=()=>signOut(auth);
onAuthStateChanged(auth,user=>{
 const ok=user?.email?.toLowerCase()===ownerEmail&&user.emailVerified;
 $('login').hidden=!!ok;$('admin').hidden=!ok;
 if(unsubscribe){unsubscribe();unsubscribe=null}
 if(ok){unsubscribe=onSnapshot(collection(db,base,'site','appointments'),snap=>{
  $('appointments').replaceChildren();
  const rows=snap.docs.sort((a,b)=>a.id.localeCompare(b.id));
  if(!rows.length)$('appointments').textContent='Δεν υπάρχουν ραντεβού.';
  rows.forEach(d=>{
   const v=d.data(),a=document.createElement('article'),p=document.createElement('p');p.textContent=[v.date,v.time,v.treatment,v.name,v.phone,v.email,v.status].filter(Boolean).join(' · ');a.append(p);
   const confirm=document.createElement('button');confirm.textContent='Επιβεβαίωση';confirm.onclick=()=>setDoc(d.ref,{status:'confirmed'},{merge:true}).catch(()=>msg('Αποτυχία ενημέρωσης.'));
   const cancel=document.createElement('button');cancel.textContent='Ακύρωση';cancel.onclick=async()=>{if(!confirmCancel())return;try{const batch=writeBatch(db);batch.delete(d.ref);batch.delete(ref('slots',d.id));await batch.commit();loadSlots()}catch{msg('Αποτυχία ακύρωσης.')}};
   a.append(confirm,cancel);$('appointments').append(a);
  });
 },()=>msg('Δεν φορτώθηκαν τα ραντεβού.'))}
});
function confirmCancel(){return window.confirm('Να ακυρωθεί το ραντεβού και να ελευθερωθεί η ώρα;')}
$('save').onclick=async()=>{
 const services=lines('servicesEdit'),hours=lines('hours').sort(),closed=lines('closed'),days=[...$('days').querySelectorAll('input:checked')].map(c=>+c.value);
 if(!services.length||!hours.length||hours.some(h=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(h))||closed.some(d=>!/^\d{4}-\d{2}-\d{2}$/.test(d))||!days.length){msg('Ελέγξτε τις υπηρεσίες, ημέρες και ώρες.');return}
 try{await setDoc(settingsRef,{services,hours,closed,days});msg('Οι ρυθμίσεις αποθηκεύτηκαν.')}catch{msg('Αποτυχία αποθήκευσης.')}
};
