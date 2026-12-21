(function () {
  const waistInput = document.getElementById('waistInput'), hipInput = document.getElementById('hipInput'),
    heightInput = document.getElementById('heightInput')
  const whtrResult = document.getElementById('whtrResult'), whrResult = document.getElementById('whrResult'),
    categoryBadge = document.getElementById('categoryBadge')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const wa = parseFloat(waistInput.value), hi = parseFloat(hipInput.value), h = parseFloat(heightInput.value)
    if (isNaN(wa) || isNaN(hi) || isNaN(h) || wa <= 0 || hi <= 0 || h <= 0) {
      whtrResult.textContent = '—'
      whrResult.textContent = '—'
      categoryBadge.textContent = '—'
      return
    }
    const whtr = wa / h, whr = wa / hi
    whtrResult.textContent = fmt(whtr, 2)
    whrResult.textContent = fmt(whr, 2)
    let name, color
    if (whtr < 0.4) {
      name = '偏低'
      color = '#8ba6c1'
    } else if (whtr < 0.5) {
      name = '健康'
      color = '#2d9e7c'
    } else if (whtr < 0.6) {
      name = '风险增加'
      color = '#c98a2b'
    } else {
      name = '高风险'
      color = '#9e3b3b'
    }
    categoryBadge.textContent = name
    categoryBadge.style.backgroundColor = color
  }

  [
    waistInput,
    hipInput,
    heightInput
  ].forEach(i => i.addEventListener('input', calc))
  resetBtn.addEventListener('click', () => {
    waistInput.value = '80'
    hipInput.value = '95'
    heightInput.value = '175'
    calc()
  })
  window.addEventListener('load', calc)
  calc()
})()