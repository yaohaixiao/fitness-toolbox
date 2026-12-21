(function () {
  const weightInput = document.getElementById('weightInput')
  const goalTabs = document.querySelectorAll('#goalTabs .tag-tab')
  const intensityTabs = document.querySelectorAll('#intensityTabs .tag-tab')
  const proteinRange = document.getElementById('proteinRange')
  const perKgResult = document.getElementById('perKgResult')
  const lowResult = document.getElementById('lowResult')
  const recResult = document.getElementById('recResult')
  const highResult = document.getElementById('highResult')
  const perMealResult = document.getElementById('perMealResult')
  const resetBtn = document.getElementById('resetBtn')

  let goal = 'cut', intensity = 'moderate'

// 基准 g/kg 范围（低强度、维持）
  const BASE = {
    cut: {
      low: 1.6,
      rec: 2.0,
      high: 2.4
    },
    maintain: {
      low: 1.2,
      rec: 1.6,
      high: 2.0
    },
    bulk: {
      low: 1.6,
      rec: 2.0,
      high: 2.2
    }
  }
// 强度偏移
  const INTENSITY_OFFSET = {
    low: -0.1,
    moderate: 0,
    high: 0.2
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    if (isNaN(bw) || bw <= 0) {
      proteinRange.innerHTML = '— <small>g</small>'
      perKgResult.innerHTML = '— <small>g/kg</small>'
      lowResult.textContent = '—'
      recResult.textContent = '—'
      highResult.textContent = '—'
      perMealResult.innerHTML = '— <small>g/餐</small>'
      return
    }

    const b = BASE[goal]
    const off = INTENSITY_OFFSET[intensity]

    const lowPerKg = Math.max(0.8, b.low + off)
    const recPerKg = Math.max(1.0, b.rec + off)
    const highPerKg = Math.max(1.2, b.high + off)

    const lowG = lowPerKg * bw
    const recG = recPerKg * bw
    const highG = highPerKg * bw

    proteinRange.innerHTML = `${fmt(lowG, 0)} – ${fmt(highG, 0)} <small>g</small>`
    perKgResult.innerHTML = `${fmt(lowPerKg, 1)} – ${fmt(highPerKg, 1)} <small>g/kg</small>`
    lowResult.textContent = `${fmt(lowG, 0)} g`
    recResult.textContent = `${fmt(recG, 0)} g`
    highResult.textContent = `${fmt(highG, 0)} g`
    perMealResult.innerHTML = `${fmt(recG / 4, 0)} <small>g/餐</small>`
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

  intensityTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const i = this.dataset.intensity
      if (i !== intensity) {
        intensity = i
        intensityTabs.forEach(t => t.classList.toggle('selected', t.dataset.intensity === i))
        calc()
      }
    })
  })

  weightInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    goal = 'cut'
    intensity = 'moderate'
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    intensityTabs.forEach(t => t.classList.toggle('selected', t.dataset.intensity === 'moderate'))
    calc()
  })

  window.addEventListener('load', () => {
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    intensityTabs.forEach(t => t.classList.toggle('selected', t.dataset.intensity === 'moderate'))
    calc()
  })
  calc()
})()