(function () {
  const weightInput = document.getElementById('weightInput')
  const cutInput = document.getElementById('cutInput')
  const waterResult = document.getElementById('waterResult')
  const limitResult = document.getElementById('limitResult')
  const sodiumResult = document.getElementById('sodiumResult')
  const resetBtn = document.getElementById('resetBtn')

  function calc() {
    const w = parseFloat(weightInput.value) || 0
    const cut = parseFloat(cutInput.value) || 0
    if (w <= 0) {
      waterResult.innerHTML = '— <small>L</small>'
      limitResult.innerHTML = '— <small>L</small>'
      sodiumResult.innerHTML = '— <small>mg/天</small>'
      return
    }
    // 粗略估算：日常饮水 35ml/kg，赛前 24h 限制到 15ml/kg
    const dailyWater = w * 0.035
    const limit = w * 0.015
    // 钠：日常 2000-3000mg，赛前减钠到 1000mg 左右
    const sodium = cut > 2 ? 1000 : 2000
    waterResult.innerHTML = `${dailyWater.toFixed(1)} <small>L</small>`
    limitResult.innerHTML = `${limit.toFixed(1)} <small>L</small>`
    sodiumResult.innerHTML = `${sodium} <small>mg/天</small>`
  }

  weightInput.addEventListener('input', calc)
  cutInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    cutInput.value = '4'
    calc()
  })
  window.addEventListener('load', calc)
  calc()
})()