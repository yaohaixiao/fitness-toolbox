(function () {
  const barWeightInput = document.getElementById('barWeightInput')
  const targetInput = document.getElementById('targetInput')
  const platesInput = document.getElementById('platesInput')
  const perSideResult = document.getElementById('perSideResult')
  const plateList = document.getElementById('plateList')
  const noteArea = document.getElementById('noteArea')
  const resetBtn = document.getElementById('resetBtn')

  const DEFAULT_PLATES = '25,20,15,10,5,2.5,1.25'

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function parsePlates(str) {
    return str.split(/[,，\s]+/).map(s => parseFloat(s)).filter(n => !isNaN(n) && n > 0).sort((a, b) => b - a)
  }

  function calc() {
    const bar = parseFloat(barWeightInput.value) || 0
    const target = parseFloat(targetInput.value) || 0
    const plates = parsePlates(platesInput.value || DEFAULT_PLATES)

    noteArea.innerHTML = ''
    if (bar < 0 || target < 0 || target < bar) {
      perSideResult.innerHTML = '— <small>kg</small>'
      plateList.innerHTML = ''
      noteArea.innerHTML = '<div class="error-note">目标重量不能小于杠铃杆重量</div>'
      return
    }

    const perSide = (target - bar) / 2
    perSideResult.innerHTML = `${fmt(perSide)} <small>kg</small>`

    if (perSide <= 0) {
      plateList.innerHTML = ''
      noteArea.innerHTML = '<div class="success-note">目标重量等于杠铃杆重量，无需加片</div>'
      return
    }

// 贪心配片
    let remaining = perSide
    const used = []
    for (const p of plates) {
      if (p <= remaining + 1e-9) {
        const count = Math.floor(remaining / p + 1e-9)
        if (count > 0) {
          used.push({
            weight: p,
            count
          })
          remaining -= count * p
        }
      }
    }
    remaining = Math.round(remaining * 100) / 100

    if (used.length === 0) {
      plateList.innerHTML = ''
      noteArea.innerHTML = '<div class="error-note">当前杠铃片无法配出该重量，请添加更小规格的杠铃片</div>'
      return
    }

    let html = ''
    used.forEach(u => {
      html += `<div class="plate-row">
<span class="plate-weight">${u.weight} kg</span>
<span class="plate-count">× ${u.count} 片 / 每边</span>
<span class="plate-total">单边 ${fmt(u.weight * u.count)} kg</span>
</div>`
    })
    plateList.innerHTML = html

    if (remaining > 0.01) {
      noteArea.innerHTML = `<div class="error-note">还差 ${fmt(remaining)} kg / 每边（无法用现有杠铃片配平）</div>`
    } else {
      const actualTotal = bar + perSide * 2
      noteArea.innerHTML = `<div class="success-note">总重 ${fmt(actualTotal)} kg（每边 ${fmt(perSide)} kg）</div>`
    }
  }

  [
    barWeightInput,
    targetInput,
    platesInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    barWeightInput.value = '20'
    targetInput.value = '100'
    platesInput.value = DEFAULT_PLATES
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()