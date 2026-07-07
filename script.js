const iconBtn = document.querySelector
  ('.icon-button')
const navPanel = document.querySelector
  ('.nav-panel')
  


const dropdownBtn = document.querySelector 
  ('.dropdown-btn')
const arrowIcon = document.getElementById 
  ('arrowIcon')
const quickFilter = document.querySelector
  ('.quick-filter')
const dropdownItems =document.querySelectorAll
  ('.dropdown-item')
  
const filterTabs = document.querySelectorAll('.filter-tabs')

const charGrid = document.getElementById('charGrid')
const heroFindButton = document.querySelector('.hero-find')
const characterSection = document.getElementById('hero-find')



const buttonclosed = document.querySelector
('.button-closed')

const karaktermodal = document.getElementById('karakterModal')
const modaltag = document.getElementById
  ('modalTag')
const modalname = document.getElementById
  ('modalName')
const modalquote = document.getElementById('modalQuote')
const modalbackground = document.getElementById('modalbackground')
const modalfilosofi= document.getElementById('modalfilosofi')









iconBtn.addEventListener('click', function() {
  navPanel.classList.toggle('show')
})


dropdownBtn.addEventListener('click', function() { quickFilter.classList.toggle('show')
       arrowIcon.classList.toggle('rotate')
})
  
heroFindButton.addEventListener('click', function() {
  characterSection.scrollIntoView({ behavior: 'smooth' })
})

buttonclosed.addEventListener('click',function() { karaktermodal.classList.remove('show')
})


function applyFilter(filterValue,shouldScroll=false){
  let filtered

  if (filterValue === "semua") {
    filtered = characters
  } else {
    filtered = characters.filter(function(character) {
      return character.archetype === filterValue
    })
  }
  renderCharacter(filtered)
   if (shouldScroll) {
    charGrid.scrollIntoView({ behavior: 'smooth' })
  }
}


function setupFilterButtons(buttons,shouldScroll = false) {
  buttons.forEach(function(item) {
    item.addEventListener('click', function() {
      const filterValue = item.dataset.filter
      applyFilter(filterValue,shouldScroll)
    })
  })
}

setupFilterButtons(dropdownItems,true)
setupFilterButtons(filterTabs)
