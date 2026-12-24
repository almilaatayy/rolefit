const tr=document.documentElement.lang==='tr'
const endpoint='https://xmmpvekjaclalhobdsww.supabase.co/functions/v1/rolefit-web'
const send=(event,fields={})=>fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({lang:tr?'tr':'en',event,...fields})})
function count(event){
 if(location.hostname==='rolefit.app'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl)send(event).catch(()=>{})
}
count('view')
document.querySelectorAll('a[href^="https://apps.apple.com/"]').forEach(a=>a.addEventListener('click',()=>count('store')))
const roles=document.querySelectorAll('.tabs button')
const messages=tr?[
 ['Müşterilerin iade taleplerini yanıtladım',' ve teslimat gecikmelerini kargo ekibine ilettim.'],
 ['Geciken siparişleri kargo ekibine bildirdim',' ve müşterilerin iade taleplerini yanıtladım.']
]:[
 ['Handled customer return requests',' and reported delivery delays to the shipping team.'],
 ['Flagged overdue orders to the shipping team',' and responded to customer return requests.']
]
roles.forEach((button,i)=>button.onclick=()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 roles.forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
 const mark=document.createElement('mark')
 mark.textContent=messages[i][0]
 document.querySelector('.after p').replaceChildren(mark,messages[i][1])
 count('demo')
})
const form=document.querySelector('.wait form'),msg=form.querySelector('[role=status]'),submit=form.querySelector('button')
form.addEventListener('submit',async e=>{
 e.preventDefault()
 if(submit.disabled||!form.reportValidity())return
 submit.disabled=true
 msg.textContent=tr?'Kaydediliyor…':'Saving…'
 try{
  const response=await send('signup',{email:form.elements.email.value.trim(),consent:form.elements.consent.checked,website:form.elements.website.value})
  if(response.status===400){msg.textContent=tr?'E-posta adresini kontrol et.':'Please check your email address.';return}
  if(response.status!==204)throw Error()
  form.reset()
  msg.textContent=tr?'Listedesin! Android sürümü çıktığında sana e-posta göndereceğiz.':'You’re on the list! We’ll email you when RoleFit launches on Android.'
 }catch{
  msg.textContent=tr?'Kayıt tamamlanamadı. Tekrar dene veya hello@rolefit.app adresine yaz.':'Couldn’t save your address. Try again or email hello@rolefit.app.'
 }finally{submit.disabled=false}
})

if(/Android/i.test(navigator.userAgent)){
 const link=document.querySelector('.hero .more')
 link.href='#android'
 link.textContent=tr?'Android bekleme listesine katıl ↓':'Join the Android waitlist ↓'
}
