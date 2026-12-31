/* Sanatana Panchanga — Gender, reset and gotra helpers */
"use strict";
/* ================= v3 additions ================= */

/* ---------- gender / reset ---------- */
function genderName(g){return g==="m"?t("g_male"):(g==="f"?t("g_female"):(g==="o"?t("g_other"):""))}
if($("#resetBtn"))$("#resetBtn").onclick=function(){
  $("#name").value="";$("#date").value="";$("#time").value="";if($("#timeUnk"))$("#timeUnk").checked=false;tuSync();
  $("#city").value=0;applyCityTo("");$("#ayan").value="lahiri";$("#gender").value="";
  if($("#pcat"))$("#pcat").value="family";
  $("#err").textContent="";
  editingProfIdx=-1;syncSaveBtnLabel();
  current=null;dashaSel=null;selP=null;
  showEmpty();
  if(activeTab==="today")renderToday();
};

/* ---------- gotra ---------- */
var GOTRAS=[["Kashyapa","ಕಾಶ್ಯಪ"],["Bharadvaja","ಭಾರದ್ವಾಜ"],["Vasishtha","ವಸಿಷ್ಠ"],["Vishvamitra","ವಿಶ್ವಾಮಿತ್ರ"],["Gautama","ಗೌತಮ"],["Atreya","ಆತ್ರೇಯ"],["Jamadagni","ಜಮದಗ್ನಿ"],["Agastya","ಅಗಸ್ತ್ಯ"],["Angirasa","ಆಂಗೀರಸ"],["Shandilya","ಶಾಂಡಿಲ್ಯ"],["Kaushika","ಕೌಶಿಕ"],["Harita","ಹಾರೀತ"],["Vatsa","ವತ್ಸ"],["Kutsa","ಕುತ್ಸ"],["Kaundinya","ಕೌಂಡಿನ್ಯ"],["Parashara","ಪರಾಶರ"],["Maudgalya","ಮೌದ್ಗಲ್ಯ"],["Sankriti","ಸಾಂಕೃತಿ"],["Bhargava","ಭಾರ್ಗವ"],["Garga","ಗರ್ಗ"],["Shrivatsa","ಶ್ರೀವತ್ಸ"],["Upamanyu","ಉಪಮನ್ಯು"],["Mandavya","ಮಾಂಡವ್ಯ"],["Naidhruva","ನೈಧ್ರುವ"],["Vadhula","ವಾಧೂಲ"],["Kanva","ಕಣ್ವ"],["Lohita","ಲೋಹಿತ"],["Other","ಇತರೆ"]];
function fillGotra(){
  ["g-","b-"].forEach(function(p){
    var s=$("#"+p+"gotra");if(!s)return;var keep=s.value;
    s.innerHTML='<option value="">'+t("gotra_unk")+'</option>'+GOTRAS.map(function(g,i){return '<option value="'+i+'">'+esc(K(g[0],g[1]))+'</option>'}).join("");
    s.value=keep;
  });
}

