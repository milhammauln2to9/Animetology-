function renderCharacter(data) {

const charGrid = document.getElementById('charGrid')
 charGrid.innerHTML=''
 
 data.forEach(function(character) {
   const card = document.createElement('div')
   card.className = 'char-card'
   card.innerHTML = `
   <div class="char-image-wrap">
     <img class="char-image" src="img.png/${character.image}" alt="${character.name}" 
     onerror="this.parentElement.classList.add('image-empty'); this.remove();">
   </div>
   <div class="char-content">
     <span class="char-archetype">${character.archetype}</span>
     <h3>${character.name}</h3>
     <p>${character.quote}</p>
   </div>
	   `
   card.addEventListener('click', function (){
  modaltag.textContent =
  character.archetype
  modalname.textContent =
  character.name
  modalquote.textContent = 
  character.quote
  modalbackground.textContent = 
  character.background
  modalfilosofi.textContent =
  character.philosophy
     
     
    karaktermodal.classList.add('show')
   })

   
   charGrid.appendChild(card)
   
 })
}
renderCharacter(characters)
