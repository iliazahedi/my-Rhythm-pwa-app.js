// MY RHYTHM -> Gmail. فقط به ایمیل صاحب همین اسکریپت می‌فرستد.
const TOKEN='یک-کد-امنیتی-بلند-بنویس'; // همان کد را در برنامه هم وارد کن
function ok_(){return ContentService.createTextOutput('ok')}
function doPost(e){
  let d;try{d=JSON.parse(e.postData.contents)}catch(x){return ok_()}
  if(d.tok!==TOKEN)return ok_();
  const me=Session.getEffectiveUser().getEmail();
  if(d.type==='report')MailApp.sendEmail(me,String(d.subject||'گزارش MY RHYTHM').slice(0,120),String(d.text||'').slice(0,8000));
  if(d.type==='plan'&&Array.isArray(d.items))PropertiesService.getScriptProperties().setProperty('plan',JSON.stringify(d.items.slice(0,200)));
  return ok_();
}
function tick(){
  const P=PropertiesService.getScriptProperties(),now=Date.now(),me=Session.getEffectiveUser().getEmail(),sent=JSON.parse(P.getProperty('sent')||'{}');
  JSON.parse(P.getProperty('plan')||'[]').forEach(i=>{if(i.at>now&&i.at-now<=10*60000&&!sent[i.k]){MailApp.sendEmail(me,'یادآوری: '+i.t,'تا ۱۰ دقیقه‌ی دیگر: '+i.t);sent[i.k]=now}});
  Object.keys(sent).forEach(k=>{if(now-sent[k]>864e5)delete sent[k]});
  P.setProperty('sent',JSON.stringify(sent));
}
function setup(){ScriptApp.getProjectTriggers().forEach(t=>ScriptApp.deleteTrigger(t));ScriptApp.newTrigger('tick').timeBased().everyMinutes(5).create()}
