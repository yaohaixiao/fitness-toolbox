(function () {
  const weightInput = document.getElementById('weightInput')
  const cutInput = document.getElementById('cutInput')
  const planBody = document.getElementById('planBody')
  const resetBtn = document.getElementById('resetBtn')

  function renderPlan() {
    const w = parseFloat(weightInput.value) || 0
    const cut = parseFloat(cutInput.value) || 0
    if (w <= 0) {
      planBody.innerHTML = ''
      return
    }

    // 10 天饮水量系数（从 100% 到 30% 逐步递减）
    const waterFactors = [
      1.0,
      1.0,
      1.0,
      0.9,
      0.8,
      0.7,
      0.6,
      0.5,
      0.4,
      0.3
    ]
    const baseWater = w * 0.04 // 基础 40ml/kg
    const sodiumLevels = [
      3000,
      3000,
      2500,
      2000,
      1500,
      1000,
      1000,
      800,
      500,
      500
    ]
    const carbFactors = [
      1.0,
      1.0,
      0.9,
      0.8,
      0.7,
      0.6,
      0.5,
      0.4,
      0.3,
      0.2
    ]

    let html = ''
    for (let i = 0; i < 10; i++) {
      const day = i + 1
      const water = (baseWater * waterFactors[i]).toFixed(1)
      const sodium = sodiumLevels[i]
      const carb = (w * 3 * carbFactors[i]).toFixed(0) // 粗略碳水克数
      html += `<tr>
                    <td>第 ${day} 天</td>
                    <td>${water} L</td>
                    <td>${sodium} mg</td>
                    <td>${carb} g</td>
                </tr>`
    }
    planBody.innerHTML = html
  }

  weightInput.addEventListener('input', renderPlan)
  cutInput.addEventListener('input', renderPlan)
  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    cutInput.value = '4'
    renderPlan()
  })
  window.addEventListener('load', renderPlan)
  renderPlan()
})()