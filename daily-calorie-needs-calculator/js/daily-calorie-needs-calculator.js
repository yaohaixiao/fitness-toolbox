(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const activityTabs = document.querySelectorAll('#activityTabs .tag-tab')
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const bmrResult = document.getElementById('bmrResult')
  const tdeeResult = document.getElementById('tdeeResult')
  const cutResult = document.getElementById('cutResult')
  const mildCutResult = document.getElementById('mildCutResult')
  const maintainResult = document.getElementById('maintainResult')
  const mildBulkResult = document.getElementById('mildBulkResult')
  const bulkResult = document.getElementById('bulkResult')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male', factor = 1.2

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const age = parseFloat(ageInput.value)
    const w = parseFloat(weightInput.value)
    const h = parseFloat(heightInput.value)

    if (isNaN(age) || isNaN(w) || isNaN(h) || age <= 0 || w <= 0 || h <= 0) {
      bmrResult.innerHTML = '— <small>kcal</small>'
      tdeeResult.innerHTML = '— <small>kcal</small>';
      [
        cutResult,
        mildCutResult,
        maintainResult,
        mildBulkResult,
        bulkResult
      ].forEach(el => el.textContent = '—')
      return
    }

    const bmr = gender === 'male' ? 10 * w + 6.25 * h - 5 * age + 5 : 10 * w + 6.25 * h - 5 * age - 161
    const tdee = bmr * factor

    bmrResult.innerHTML = `${fmtInt(bmr)} <small>kcal</small>`
    tdeeResult.innerHTML = `${fmtInt(tdee)} <small>kcal</small>`

    cutResult.textContent = `${fmtInt(tdee * 0.8)} kcal`
    mildCutResult.textContent = `${fmtInt(tdee * 0.9)} kcal`
    maintainResult.textContent = `${fmtInt(tdee)} kcal`
    mildBulkResult.textContent = `${fmtInt(tdee * 1.1)} kcal`
    bulkResult.textContent = `${fmtInt(tdee * 1.2)} kcal`
  }

  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== gender) {
        gender = g
        genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === g))
        calc()
      }
    })
  })
  activityTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const f = parseFloat(this.dataset.factor)
      if (f !== factor) {
        factor = f
        activityTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.factor) === f))
        calc()
      }
    })
  });

  [
    ageInput,
    weightInput,
    heightInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    ageInput.value = '30'
    weightInput.value = '75'
    heightInput.value = '175'
    gender = 'male'
    factor = 1.2
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'))
    activityTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.factor) === 1.2))
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()