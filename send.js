const loginBOX = document.getElementById('login-box')
const mainBOX = document.getElementById('main-box')
const iptNAME = document.getElementById("name")
const iptEMAIL = document.getElementById("email")
const iptIDD = document.getElementById("idd")
const btn = document.getElementById('btn')
const dltBTN = document.getElementById('dlt-btn')
const title = document.getElementById('title')
const uptIPT = document.getElementById('upt')
const cngBTN = document.getElementById('cng-btn')

dltBTN.style.opacity = 0;

async function addUSER(nme,mail,idd) {
  return fetch("http://localhost:3000/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nme, mail, idd})

});
}

async function updateUSER(lastNAME,newNAME){
  return fetch("http://localhost:3000/update", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({lastNAME,newNAME})
});
}

async function deleteUSER(nme){
  return fetch("http://localhost:3000/del",{
    method: "DELETE",
    headers: { "Content-Type":"application/json"},
    body: JSON.stringify({nme})
  })
}

btn.addEventListener('click', async ()=>{  
    const ft = iptNAME.value
    const sn = iptEMAIL.value
    const tr = iptIDD.value

    if(iptEMAIL.value == '' || iptIDD.value == '' || iptNAME.value == ''){
      alert('voce deve preencher todos os campos!')
    }
    else{
    title.innerHTML = 'Hello,' + iptNAME.value;
    addUSER(ft,sn,tr)
alert('usuario adicionado.')


loginBOX.style.opacity = 0;
loginBOX.style.pointerEvents = 'none';
mainBOX.style.opacity = 100;
dltBTN.style.opacity = 100;
mainBOX.style.pointerEvents = 'initial';
    }
})

cngBTN.addEventListener('click',()=>{
  const ipt = uptIPT.value
  const lastn = prompt('nos fale seu antigo nome')
  updateUSER(lastn,ipt)
  alert('seu nome agora é '+ ipt)
})

dltBTN.addEventListener('click',()=>{
  const cf = prompt('nos fale seu nome :')
  alert('sua conta foi apagada, tchau')
  deleteUSER(cf)
  location.reload(true)
})