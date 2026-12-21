(function () {
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const activityRadios = document.querySelectorAll('input[name="activity"]')
  const activityOptions = document.querySelectorAll('.activity-option')

  const bmrResult = document.getElementById('bmrResult')
  const tdeeResult = document.getElementById('tdeeResult')
  const cutResult = document.getElementById('cutResult')
  const mildCutResult = document.getElementById('mildCutResult')
  const maintainResult = document.getElementById('maintainResult')
  const mildBulkResult = document.getElementById('mildBulkResult')
  const bulkResult = document.getElementById('bulkResult')

  const resetBtn = document.getElementById('resetBtn')

  let currentGender = 'male'

  const activityFactors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryactive: 1.9
  }

  function formatCalories(value) {
    if (isNaN(value) || value <= 0) {
      return '—'
    }
    return Math.round(value).toLocaleString('en-US')
  }

  function updateActivitySelection() {
    activityOptions.forEach(option => {
      const radio = option.querySelector('input[type="radio"]')
      option.classList.toggle('selected', radio && radio.checked)
    })
  }

  function updateGenderStyles() {
    genderTabs.forEach(tab => {
      tab.classList.toggle('selected', tab.dataset.gender === currentGender)
    })
  }

  function calculateTDEE() {
    let age = parseFloat(ageInput.value)
    let weight = parseFloat(weightInput.value)
    let height = parseFloat(heightInput.value)

    let activity = 'sedentary'
    for (const radio of activityRadios) {
      if (radio.checked) {
        activity = radio.value
        break
      }
    }

    if (isNaN(age) || isNaN(weight) || isNaN(height) ||
      age < 10 || age > 120 || weight < 20 || height < 100) {
      bmrResult.innerHTML = '— <small>kcal</small>'
      tdeeResult.innerHTML = '— <small>kcal</small>'
      cutResult.textContent = '—'
      mildCutResult.textContent = '—'
      maintainResult.textContent = '—'
      mildBulkResult.textContent = '—'
      bulkResult.textContent = '—'
      return
    }

    let bmr
    if (currentGender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161
    }

    const factor = activityFactors[activity] || 1.2
    const tdee = bmr * factor

    bmrResult.innerHTML = `${formatCalories(bmr)} <small>kcal</small>`
    tdeeResult.innerHTML = `${formatCalories(tdee)} <small>kcal</small>`

    cutResult.textContent = formatCalories(tdee * 0.8)
    mildCutResult.textContent = formatCalories(tdee * 0.9)
    maintainResult.textContent = formatCalories(tdee)
    mildBulkResult.textContent = formatCalories(tdee * 1.1)
    bulkResult.textContent = formatCalories(tdee * 1.2)
  }

  // 性别标签点击
  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== currentGender) {
        currentGender = g
        updateGenderStyles()
        calculateTDEE()
      }
    })
  })

  for (const radio of activityRadios) {
    radio.addEventListener('change', function () {
      updateActivitySelection()
      calculateTDEE()
    })
  }

  ageInput.addEventListener('input', calculateTDEE)
  weightInput.addEventListener('input', calculateTDEE)
  heightInput.addEventListener('input', calculateTDEE)

  resetBtn.addEventListener('click', function () {
    ageInput.value = '25'
    weightInput.value = '75'
    heightInput.value = '175'
    currentGender = 'male'
    updateGenderStyles()
    for (const radio of activityRadios) {
      if (radio.value === 'sedentary') {
        radio.checked = true
        break
      }
    }
    updateActivitySelection()
    calculateTDEE()
  })

  window.addEventListener('load', function () {
    updateGenderStyles()
    updateActivitySelection()
    calculateTDEE()
  })
  updateGenderStyles()
  updateActivitySelection()
  calculateTDEE()
})()