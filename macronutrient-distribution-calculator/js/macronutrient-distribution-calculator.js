(function () {
  const weightInput = document.getElementById('weightInput')
  const tdeeInput = document.getElementById('tdeeInput')
  const goalTabs = document.querySelectorAll('#goalTabs .tag-tab')
  const proteinTabs = document.querySelectorAll('#proteinTabs .tag-tab')
  const targetKcal = document.getElementById('targetKcal')
  const proteinPct = document.getElementById('proteinPct'), carbsPct = document.getElementById('carbsPct'),
    fatPct = document.getElementById('fatPct')
  const proteinBar = document.getElementById('proteinBar'), carbsBar = document.getElementById('carbsBar'),
    fatBar = document.getElementById('fatBar')
  const proteinGrams = document.getElementById('proteinGrams'), proteinKcal = document.getElementById('proteinKcal'),
    proteinRatio = document.getElementById('proteinRatio')
  const carbsGrams = document.getElementById('carbsGrams'), carbsKcal = document.getElementById('carbsKcal'),
    carbsRatio = document.getElementById('carbsRatio')
  const fatGrams = document.getElementById('fatGrams'), fatKcal = document.getElementById('fatKcal'),
    fatRatio = document.getElementById('fatRatio')
  const resetBtn = document.getElementById('resetBtn')

  let goal = 'cut', proteinPerKg = 2.0

  const GOAL_FACTOR = {
    cut: 0.8,
    maintain: 1.0,
    bulk: 1.1
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    const tdee = parseFloat(tdeeInput.value)
    if (isNaN(bw) || isNaN(tdee) || bw <= 0 || tdee <= 0) {
      targetKcal.innerHTML = '— <small>kcal</small>';
      [
        proteinGrams,
        carbsGrams,
        fatGrams
      ].forEach(el => el.textContent = '—');
      [
        proteinKcal,
        carbsKcal,
        fatKcal
      ].forEach(el => el.textContent = '—');
      [
        proteinRatio,
        carbsRatio,
        fatRatio
      ].forEach(el => el.textContent = '—');
      [
        proteinPct,
        carbsPct,
        fatPct
      ].forEach(el => el.textContent = '—');
      [
        proteinBar,
        carbsBar,
        fatBar
      ].forEach(el => el.style.width = '0%')
      return
    }

    const factor = GOAL_FACTOR[goal] || 1.0
    const target = tdee * factor

// 蛋白质克数
    const pGrams = bw * proteinPerKg
    const pKcal = pGrams * 4

// 脂肪：取热量占比 25%（至少 0.6g/kg 的保底）
    let fKcal = target * 0.25
    const fMinGrams = bw * 0.6
    if (fKcal / 9 < fMinGrams) {
      fKcal = fMinGrams * 9
    }
    const fGrams = fKcal / 9

// 碳水：剩余热量
    let cKcal = target - pKcal - fKcal
    if (cKcal < 0) {
      cKcal = 0
    }
    const cGrams = cKcal / 4

    const totalKcal = pKcal + cKcal + fKcal
    const pRatio = totalKcal > 0 ? (pKcal / totalKcal) * 100 : 0
    const cRatio = totalKcal > 0 ? (cKcal / totalKcal) * 100 : 0
    const fRatio = totalKcal > 0 ? (fKcal / totalKcal) * 100 : 0

    targetKcal.innerHTML = `${fmtInt(target)} <small>kcal</small>`

    proteinBar.style.width = `${pRatio}%`
    carbsBar.style.width = `${cRatio}%`
    fatBar.style.width = `${fRatio}%`

    proteinPct.textContent = `${pRatio.toFixed(1)}% · ${fmtInt(pKcal)} kcal`
    carbsPct.textContent = `${cRatio.toFixed(1)}% · ${fmtInt(cKcal)} kcal`
    fatPct.textContent = `${fRatio.toFixed(1)}% · ${fmtInt(fKcal)} kcal`

    proteinGrams.textContent = `${fmt(pGrams, 1)} g`
    proteinKcal.textContent = fmtInt(pKcal)
    proteinRatio.textContent = `${pRatio.toFixed(1)}%`

    carbsGrams.textContent = `${fmt(cGrams, 1)} g`
    carbsKcal.textContent = fmtInt(cKcal)
    carbsRatio.textContent = `${cRatio.toFixed(1)}%`

    fatGrams.textContent = `${fmt(fGrams, 1)} g`
    fatKcal.textContent = fmtInt(fKcal)
    fatRatio.textContent = `${fRatio.toFixed(1)}%`
  }

  goalTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.goal
      if (g !== goal) {
        goal = g
        goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === g))
        calc()
      }
    })
  })

  proteinTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const p = parseFloat(this.dataset.protein)
      if (p !== proteinPerKg) {
        proteinPerKg = p
        proteinTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.protein) === p))
        calc()
      }
    })
  })

  weightInput.addEventListener('input', calc)
  tdeeInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    tdeeInput.value = '2500'
    goal = 'cut'
    proteinPerKg = 2.0
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    proteinTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.protein) === 2.0))
    calc()
  })

  window.addEventListener('load', () => {
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    proteinTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.protein) === 2.0))
    calc()
  });
  calc();
})();