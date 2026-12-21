(function () {
  const weightInput = document.getElementById('weightInput')
  const durationInput = document.getElementById('durationInput')
  const sweatInput = document.getElementById('sweatInput')
  const climateTabs = document.querySelectorAll('#climateTabs .tag-tab')
  const waterResult = document.getElementById('waterResult')
  const sodiumResult = document.getElementById('sodiumResult')
  const preWater = document.getElementById('preWater')
  const duringWater = document.getElementById('duringWater')
  const postWater = document.getElementById('postWater')
  const potassiumResult = document.getElementById('potassiumResult')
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

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const w = parseFloat(weightInput.value)
    const min = parseFloat(durationInput.value)
    const sweatRate = parseFloat(sweatInput.value)

    if (isNaN(w) || isNaN(min) || isNaN(sweatRate) || w <= 0 || min <= 0 || sweatRate <= 0) {
      waterResult.innerHTML = '— <small>L</small>'
      sodiumResult.innerHTML = '— <small>mg</small>'
      preWater.textContent = '—'
      duringWater.textContent = '—'
      postWater.textContent = '—'
      potassiumResult.textContent = '—'
      return
    }

    const hours = min / 60
    const factor = CLIMATE_FACTOR[climate] || 1.0

// 总出汗量 = 出汗率 × 时长 × 气候系数
    const totalSweat = sweatRate * hours * factor

// 运动补水量：通常补充出汗量的 80%–100%，取 90%
    const waterL = totalSweat * 0.9

// 钠：每升汗约 1000mg，补充 70%–100%，取 80%
    const sodiumMg = totalSweat * 1000 * 0.8

// 钾：约钠的 20%–30%，取 25%
    const potassiumMg = sodiumMg * 0.25

    waterResult.innerHTML = `${fmt(waterL, 2)} <small>L</small>`
    sodiumResult.innerHTML = `${fmtInt(sodiumMg)} <small>mg</small>`

// 运动前 2 小时：约 5–7 ml/kg
    preWater.textContent = `${fmtInt(w * 6)} ml`

// 运动中每 15–20 分钟：约 150–250ml，按总补水量均分到每 20 分钟
    const intervals = Math.max(1, Math.floor(min / 20))
    const perInterval = waterL * 1000 / intervals
    duringWater.textContent = `每 20 分钟约 ${fmtInt(perInterval)} ml`

// 运动后：每丢失 1kg 体重补 1–1.5L，取 1.25L
    postWater.textContent = '每 1kg 体重补 1.25 L'

    potassiumResult.textContent = `${fmtInt(potassiumMg)} mg`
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
  });

  [
    weightInput,
    durationInput,
    sweatInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    durationInput.value = '90'
    sweatInput.value = '1.0'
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