(function () {
  const heightInput = document.getElementById('heightInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const healthyRange = document.getElementById('healthyRange'),
    devineResult = document.getElementById('devineResult'),
    robinsonResult = document.getElementById('robinsonResult'),
    millerResult = document.getElementById('millerResult')
  const resetBtn = document.getElementById('resetBtn')
  let currentGender = 'male'

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function updateGenderStyles() {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === currentGender))
  }

  function calc() {
    const h = parseFloat(heightInput.value)
    if (isNaN(h) || h <= 0) {
      healthyRange.innerHTML = '— <small>kg</small>'
      devineResult.innerHTML = '— <small>kg</small>'
      robinsonResult.innerHTML = '— <small>kg</small>'
      millerResult.innerHTML = '— <small>kg</small>'
      return
    }
    const hm = h / 100
    const low = 18.5 * hm * hm, high = 24 * hm * hm
    healthyRange.innerHTML = `${fmt(low, 1)} – ${fmt(high, 1)} <small>kg</small>`
    const inches = h / 2.54
    let devine, robinson, miller
    if (currentGender === 'male') {
      devine = 50 + 2.3 * (inches - 60)
      robinson = 52 + 1.9 * (inches - 60)
      miller = 56.2 + 1.41 * (inches - 60)
    } else {
      devine = 45.5 + 2.3 * (inches - 60)
      robinson = 49 + 1.7 * (inches - 60)
      miller = 53.1 + 1.36 * (inches - 60)
    }
    devineResult.innerHTML = `${fmt(devine, 1)} <small>kg</small>`
    robinsonResult.innerHTML = `${fmt(robinson, 1)} <small>kg</small>`
    millerResult.innerHTML = `${fmt(miller, 1)} <small>kg</small>`
  }

  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== currentGender) {
        currentGender = g
        updateGenderStyles()
        calc()
      }
    })
  })
  heightInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    heightInput.value = '175'
    currentGender = 'male'
    updateGenderStyles()
    calc()
  })
  window.addEventListener('load', () => {
    updateGenderStyles()
    calc()
  })
  updateGenderStyles()
  calc()
})()