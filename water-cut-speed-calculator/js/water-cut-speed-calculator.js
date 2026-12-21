(function () {
  const weightInput = document.getElementById('weightInput')
  const hoursInput = document.getElementById('hoursInput')
  const hourlyWater = document.getElementById('hourlyWater')
  const sweat = document.getElementById('sweat')
  const fastWindow = document.getElementById('fastWindow')
  const resetBtn = document.getElementById('resetBtn')

  function calc() {
    const w = parseFloat(weightInput.value) || 0
    const h = parseFloat(hoursInput.value) || 24
    if (w <= 0 || h <= 0) {
      hourlyWater.innerHTML = '— <small>L</small>'
      sweat.innerHTML = '— <small>kg</small>'
      fastWindow.innerHTML = '— <small>小时</small>'
      return
    }
    // 每小时饮水上限：约 0.5-0.7L，随剩余时间缩短而减少
    const hourly = Math.min(0.7, (w * 0.02) / (h / 24)).toFixed(2)
    // 建议排汗量：每小时约 0.3-0.5kg，总排汗量 = 剩余时间 * 0.3
    const sweatKg = Math.min(w * 0.05, h * 0.25).toFixed(2)
    // 轻断食窗口：剩余时间的 1/3
    const fast = Math.round(h / 3)
    hourlyWater.innerHTML = `${hourly} <small>L</small>`
    sweat.innerHTML = `${sweatKg} <small>kg</small>`
    fastWindow.innerHTML = `${fast} <small>小时</small>`
  }

  weightInput.addEventListener('input', calc)
  hoursInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    hoursInput.value = '24'
    calc()
  })
  window.addEventListener('load', calc)
  calc()
})()