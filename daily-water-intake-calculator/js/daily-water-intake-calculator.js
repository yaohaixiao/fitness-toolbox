(function () {
  const weightInput = document.getElementById('weightInput')
  const exerciseInput = document.getElementById('exerciseInput')
  const climateTabs = document.querySelectorAll('#climateTabs .tag-tab')
  const totalWater = document.getElementById('totalWater')
  const baseWater = document.getElementById('baseWater')
  const exerciseWater = document.getElementById('exerciseWater')
  const climateWater = document.getElementById('climateWater')
  const suggestedTotal = document.getElementById('suggestedTotal')
  const preWater = document.getElementById('preWater')
  const duringWater = document.getElementById('duringWater')
  const resetBtn = document.getElementById('resetBtn')

  let climate = 'temperate'

  const CLIMATE_FACTOR = {
    cool: 0.9,
    temperate: 1.0,
    hot: 1.15
  }

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function fmtMl(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    const exMin = parseFloat(exerciseInput.value)
    if (isNaN(bw) || bw <= 0) {
      totalWater.innerHTML = '— <small>L</small>'
      baseWater.textContent = '—'
      exerciseWater.textContent = '—'
      climateWater.textContent = '—'
      suggestedTotal.textContent = '—'
      preWater.innerHTML = '— <small>ml</small>'
      duringWater.innerHTML = '— <small>ml</small>'
      return
    }
    const ex = isNaN(exMin) || exMin < 0 ? 0 : exMin

// 基础饮水 35 ml/kg
    const baseMl = bw * 35

// 运动补水：每小时 500-750ml，取中值 625ml
    const exHours = ex / 60
    const exMl = exHours * 625

// 气候调整
    const factor = CLIMATE_FACTOR[climate] || 1.0
    const climateAdj = (baseMl + exMl) * (factor - 1)

    const totalMl = baseMl + exMl + climateAdj

    totalWater.innerHTML = `${fmt(totalMl / 1000, 2)} <small>L</small>`
    baseWater.textContent = `${fmt(baseMl / 1000, 2)} L`
    exerciseWater.textContent = `${fmt(exMl / 1000, 2)} L`
    climateWater.textContent = `${climateAdj >= 0 ? '+' : ''}${fmt(climateAdj / 1000, 2)} L`
    suggestedTotal.textContent = `${fmt(totalMl / 1000, 2)} L`

// 运动前 2 小时：约 5-7 ml/kg，取 6ml/kg
    preWater.innerHTML = `${fmtMl(bw * 6)} <small>ml</small>`
// 运动中每 15 分钟：约 150-250ml，取 200ml
    duringWater.innerHTML = `${fmtMl(200)} <small>ml</small>`
  }

  climateTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const c = this.dataset.climate
      if (c !== climate) {
        climate = c
        climateTabs.forEach(t => t.classList.toggle('selected', t.dataset.climate === c))
        calc()
      }
    })
  })

  weightInput.addEventListener('input', calc)
  exerciseInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    exerciseInput.value = '60'
    climate = 'temperate'
    climateTabs.forEach(t => t.classList.toggle('selected', t.dataset.climate === 'temperate'))
    calc()
  })

  window.addEventListener('load', () => {
    climateTabs.forEach(t => t.classList.toggle('selected', t.dataset.climate === 'temperate'))
    calc()
  })
  calc();
})();