(function () {
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const bmrResult = document.getElementById('bmrResult')
  const hourlyResult = document.getElementById('hourlyResult')
  const resetBtn = document.getElementById('resetBtn')

  let currentGender = 'male'

  function formatCalories(v) {
    if (isNaN(v) || v <= 0) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function updateGenderStyles() {
    genderTabs.forEach(tab => {
      tab.classList.toggle('selected', tab.dataset.gender === currentGender)
    })
  }

  function calculateBMR() {
    let age = parseFloat(ageInput.value)
    let weight = parseFloat(weightInput.value)
    let height = parseFloat(heightInput.value)

    if (isNaN(age) || isNaN(weight) || isNaN(height) ||
      age < 10 || age > 120 || weight < 20 || height < 100) {
      bmrResult.innerHTML = '— <small>kcal</small>'
      hourlyResult.innerHTML = '— <small>kcal</small>'
      return
    }

    let bmr
    if (currentGender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161
    }

    bmrResult.innerHTML = `${formatCalories(bmr)} <small>kcal</small>`
    hourlyResult.innerHTML = `${formatCalories(bmr / 24)} <small>kcal</small>`
  }

  // 性别标签点击
  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== currentGender) {
        currentGender = g
        updateGenderStyles()
        calculateBMR()
      }
    })
  })

  ageInput.addEventListener('input', calculateBMR)
  weightInput.addEventListener('input', calculateBMR)
  heightInput.addEventListener('input', calculateBMR)

  resetBtn.addEventListener('click', function () {
    ageInput.value = '25'
    weightInput.value = '75'
    heightInput.value = '175'
    currentGender = 'male'
    updateGenderStyles()
    calculateBMR()
  })

  window.addEventListener('load', function () {
    updateGenderStyles()
    calculateBMR()
  })
  updateGenderStyles()
  calculateBMR()
})()