(function () {
  const proteinInput = document.getElementById('proteinInput')
  const carbsInput = document.getElementById('carbsInput')
  const fatInput = document.getElementById('fatInput')
  const foodTabs = document.querySelectorAll('.food-tab')

  const totalKcal = document.getElementById('totalKcal')
  const proteinPct = document.getElementById('proteinPct')
  const carbsPct = document.getElementById('carbsPct')
  const fatPct = document.getElementById('fatPct')
  const proteinBar = document.getElementById('proteinBar')
  const carbsBar = document.getElementById('carbsBar')
  const fatBar = document.getElementById('fatBar')

  const proteinGrams = document.getElementById('proteinGrams')
  const proteinKcal = document.getElementById('proteinKcal')
  const proteinRatio = document.getElementById('proteinRatio')
  const carbsGrams = document.getElementById('carbsGrams')
  const carbsKcal = document.getElementById('carbsKcal')
  const carbsRatio = document.getElementById('carbsRatio')
  const fatGrams = document.getElementById('fatGrams')
  const fatKcal = document.getElementById('fatKcal')
  const fatRatio = document.getElementById('fatRatio')
  const resetBtn = document.getElementById('resetBtn')

  const KCAL_PER_G = {
    protein: 4,
    carbs: 4,
    fat: 9
  }

  function formatKcal(v) {
    if (isNaN(v) || v < 0) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function formatGram(v) {
    if (isNaN(v) || v < 0) {
      return '—'
    }
    return (Math.round(v * 10) / 10).toString()
  }

  function calculate() {
    let p = parseFloat(proteinInput.value)
    let c = parseFloat(carbsInput.value)
    let f = parseFloat(fatInput.value)

    if (isNaN(p) || p < 0) {
      p = 0
    }
    if (isNaN(c) || c < 0) {
      c = 0
    }
    if (isNaN(f) || f < 0) {
      f = 0
    }

    const pKcal = p * KCAL_PER_G.protein
    const cKcal = c * KCAL_PER_G.carbs
    const fKcal = f * KCAL_PER_G.fat
    const total = pKcal + cKcal + fKcal

    totalKcal.innerHTML = total > 0
      ? `${formatKcal(total)} <small>kcal</small>`
      : '0 <small>kcal</small>'

    const pRatio = total > 0 ? (pKcal / total) * 100 : 0
    const cRatio = total > 0 ? (cKcal / total) * 100 : 0
    const fRatio = total > 0 ? (fKcal / total) * 100 : 0

    proteinBar.style.width = `${pRatio}%`
    carbsBar.style.width = `${cRatio}%`
    fatBar.style.width = `${fRatio}%`

    proteinPct.textContent = total > 0
      ? `${pRatio.toFixed(1)}% · ${formatKcal(pKcal)} kcal`
      : '—'
    carbsPct.textContent = total > 0
      ? `${cRatio.toFixed(1)}% · ${formatKcal(cKcal)} kcal`
      : '—'
    fatPct.textContent = total > 0
      ? `${fRatio.toFixed(1)}% · ${formatKcal(fKcal)} kcal`
      : '—'

    proteinGrams.textContent = `${formatGram(p)} g`
    proteinKcal.textContent = formatKcal(pKcal)
    proteinRatio.textContent = total > 0 ? `${pRatio.toFixed(1)}%` : '—'

    carbsGrams.textContent = `${formatGram(c)} g`
    carbsKcal.textContent = formatKcal(cKcal)
    carbsRatio.textContent = total > 0 ? `${cRatio.toFixed(1)}%` : '—'

    fatGrams.textContent = `${formatGram(f)} g`
    fatKcal.textContent = formatKcal(fKcal)
    fatRatio.textContent = total > 0 ? `${fRatio.toFixed(1)}%` : '—'
  }

  foodTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      proteinInput.value = this.dataset.p
      carbsInput.value = this.dataset.c
      fatInput.value = this.dataset.f
      calculate()
    })
  })

  proteinInput.addEventListener('input', calculate)
  carbsInput.addEventListener('input', calculate)
  fatInput.addEventListener('input', calculate)

  resetBtn.addEventListener('click', function () {
    proteinInput.value = '30'
    carbsInput.value = '50'
    fatInput.value = '15'
    calculate()
  })

  window.addEventListener('load', calculate);
  calculate();
})();