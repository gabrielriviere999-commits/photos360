window.popupPhotos360HTML =
    '<b class="titleb">Photos 360°</b><hr class="titlehr">' +
    '<input type="text" id="filterPhotos360" style="width:100%;box-sizing:border-box;" placeholder="Filtrer..." onkeyup="filtrerPhotos360(this.value);">' +
    '<div id="photos360List" class="photos360Tree">' +
    '<div class="photo360Dossier"><span class="photo360Toggle" onclick="togglePhotos360Dossier(this)">▾</span><span class="photo360DossierNom">minecraft</span></div>' +
    '<div class="photo360DossierContenu">' +
    '<ul>' +
    '<div class="photo360Dossier"><span class="photo360Toggle" onclick="togglePhotos360Dossier(this)">▾</span><span class="photo360DossierNom">monde_20261006</span></div>' +
    '<div class="photo360DossierContenu">' +
    '<ul>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261006/maison_flottante_20261006.png">maison_flottante_20261006.png</a><a href="../photos360/minecraft/monde_20261006/maison_flottante_20261006.png" download> [↓]</a></li>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261006/maison_flottante_20261024.png">maison_flottante_20261024.png</a><a href="../photos360/minecraft/monde_20261006/maison_flottante_20261024.png" download> [↓]</a></li>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261006/maison_flottante_toit_20261017.png">maison_flottante_toit_20261017.png</a><a href="../photos360/minecraft/monde_20261006/maison_flottante_toit_20261017.png" download> [↓]</a></li>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261006/mine_20261010.png">mine_20261010.png</a><a href="../photos360/minecraft/monde_20261006/mine_20261010.png" download> [↓]</a></li>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261006/nether_20261014.png">nether_20261014.png</a><a href="../photos360/minecraft/monde_20261006/nether_20261014.png" download> [↓]</a></li>' +
    '</ul>' +
    '</div>' +
    '<div class="photo360Dossier"><span class="photo360Toggle" onclick="togglePhotos360Dossier(this)">▾</span><span class="photo360DossierNom">monde_20261017villagemanoir</span></div>' +
    '<div class="photo360DossierContenu">' +
    '<ul>' +
    '<li class="photo360Fichier"><a class="photo360Nom" href="?file=../photos360/minecraft/monde_20261017villagemanoir/villagemanoir_20261017.png">villagemanoir_20261017.png</a><a href="../photos360/minecraft/monde_20261017villagemanoir/villagemanoir_20261017.png" download> [↓]</a></li>' +
    '</ul>' +
    '</div>' +
    '</ul>' +
    '</div>' +
    '</div>';
function togglePhotos360Dossier(el){
    var contenu=el.parentNode.nextSibling;
    if(!contenu)return;
    if(contenu.style.display==='none'){
        contenu.style.display='';
        el.innerHTML='▾';
    }else{
        contenu.style.display='none';
        el.innerHTML='▸';
    }
}
function filtrerPhotos360(texte){
    texte=sansAccents(texte.toLowerCase());
    var racine=document.getElementById('photos360List');
    if(!racine)return;
    var fichiers=racine.getElementsByClassName('photo360Fichier');
    var dossiers=racine.getElementsByClassName('photo360Dossier');
    var i,j;
    for(i=0;i<fichiers.length;i++){
        var lien=fichiers[i].getElementsByClassName('photo360Nom')[0];
        var nom=sansAccents(lien.textContent.toLowerCase());
        if(texte==='' || nom.indexOf(texte)>=0){
            fichiers[i].style.display='';
        }else{
            fichiers[i].style.display='none';
        }
    }
    for(i=dossiers.length-1;i>=0;i--){
        var dossier=dossiers[i];
        var contenu=dossier.nextSibling;
        var visible=false;
        if(contenu){
            var enfants=contenu.getElementsByTagName('li');
            for(j=0;j<enfants.length;j++){
                if(enfants[j].style.display!=='none'){
                    visible=true;
                    break;
                }
            }
        }
        dossier.style.display=visible?'':'none';
        if(visible && contenu){
            contenu.style.display='';
            var bouton=dossier.getElementsByClassName('photo360Toggle')[0];
            if(bouton)bouton.innerHTML='▾';
        }
    }
}