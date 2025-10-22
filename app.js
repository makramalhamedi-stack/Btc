const $ = id => document.getElementById(id);
const statusBox=$('status'),bar=$('bar');
const totalEl=$('totalChecked'),remainEl=$('remaining'),
      rateEl=$('rate'),countEl=$('countdown');
let running=false,total=0;

$('startBtn').onclick=()=>{
  running=true;
  $('startBtn').disabled=true;
  $('stopBtn').disabled=false;
  log("🚀 بدأ الفحص التجريبي...");
  simulateScan();
};

$('stopBtn').onclick=()=>{
  running=false;
  $('startBtn').disabled=false;
  $('stopBtn').disabled=true;
  log("⛔ تم الإيقاف.");
};

function log(msg){statusBox.textContent=msg;}

function simulateScan(){
  let progress=0;
  const speed=parseFloat($('cpuUtil').value);
  const interval=setInterval(()=>{
    if(!running){clearInterval(interval);return;}
    progress+=Math.random()*(speed*5);
    if(progress>100)progress=100;
    bar.style.width=progress+'%';
    total+=Math.floor(Math.random()*500);
    totalEl.textContent=total;
    remainEl.textContent=(100-progress).toFixed(1)+'%';
    rateEl.textContent=(speed*100).toFixed(1)+' وحدة/ث';
    log(`يعمل... ${progress.toFixed(1)}%`);
    if(progress>=100){clearInterval(interval);log("✅ تم الانتهاء من الفحص التجريبي.");}
  },200);
}