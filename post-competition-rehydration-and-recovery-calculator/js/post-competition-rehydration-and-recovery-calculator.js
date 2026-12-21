(function () {
  const postWeight = document.getElementById('postWeight')
  const durationInput = document.getElementById('durationInput')
  const waterResult = document.getElementById('waterResult')
  const sodiumResult = document.getElementById('sodiumResult')
  const first2h = document.getElementById('first2h')
  const carbResult = document.getElementById('carbResult')
  const proteinResult = document.getElementById('proteinResult')
  const potassiumResult = document.getElementById('potassiumResult')
  const resetBtn = document.getElementById('resetBtn')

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
    const w = parseFloat(postWeight.value)
    const min = parseFloat(durationInput.value)
    if (isNaN(w) || isNaN(min) || w <= 0 || min <= 0) {
      waterResult.innerHTML = '— <small>L</small>'
      sodiumResult.innerHTML = '— <small>mg</small>'
      first2h.textContent = '—'
      carbResult.textContent = '—'
      proteinResult.textContent = '—'
      potassiumResult.textContent = '—'
      return
    }

// 假设体重丢失约体重的 3%（赛后脱水常见估算）
    const lossKg = w * 0.03
    const waterL = lossKg * 1.25
    const sodiumMg = lossKg * 1000 * 0.8
    const potassiumMg = sodiumMg * 0.25

    waterResult.innerHTML = `${fmt(waterL, 2)} <small>L</small>`
    sodiumResult.innerHTML = `${fmtInt(sodiumMg)} <small>mg</small>`

    first2h.textContent = `${fmt(waterL * 0.5, 2)} L（分次小口）`
// 碳水：赛后 2 小时内按 1–1.2g/kg
    carbResult.textContent = `${fmt(w * 1.1, 0)} g（2 小时内）`
// 蛋白质：20–40g
    proteinResult.textContent = `20–40 g`
    potassiumResult.textContent = `${fmtInt(potassiumMg)} mg`
  }

  [
    postWeight,
    durationInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    postWeight.value = '76'
    durationInput.value = '180'
    calc()
  })

  window.addEventListener('load', calc)
  calc();
})();