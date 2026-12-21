(function () {
  const drinkTabs = document.querySelectorAll('#drinkTabs .tag-tab')
  const cupsInput = document.getElementById('cupsInput')
  const weightInput = document.getElementById('weightInput')
  const totalResult = document.getElementById('totalResult')
  const perKgResult = document.getElementById('perKgResult')
  const categoryBadge = document.getElementById('categoryBadge')
  const resetBtn = document.getElementById('resetBtn')

  let mgPerCup = 95

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function getStatus(total, perKg) {
    if (total > 600 || perKg > 8) {
      return {
        name: '过量风险',
        color: '#9e3b3b'
      }
    }
    if (total > 400 || perKg > 6) {
      return {
        name: '偏高',
        color: '#c0563a'
      }
    }
    if (total > 200 || perKg > 3) {
      return {
        name: '适中',
        color: '#c98a2b'
      }
    }
    return {
      name: '较低',
      color: '#2d9e7c'
    }
  }

  function calc() {
    const cups = parseFloat(cupsInput.value)
    const w = parseFloat(weightInput.value)
    if (isNaN(cups) || cups < 0) {
      totalResult.innerHTML = '— <small>mg</small>'
      perKgResult.innerHTML = '— <small>mg/kg</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      return
    }

    const total = cups * mgPerCup
    totalResult.innerHTML = `${Math.round(total)} <small>mg</small>`

    if (!isNaN(w) && w > 0) {
      const perKg = total / w
      perKgResult.innerHTML = `${fmt(perKg, 2)} <small>mg/kg</small>`
      const s = getStatus(total, perKg)
      categoryBadge.textContent = s.name
      categoryBadge.style.backgroundColor = s.color
    } else {
      perKgResult.innerHTML = '— <small>mg/kg</small>'
      const s = getStatus(total, 0)
      categoryBadge.textContent = s.name
      categoryBadge.style.backgroundColor = s.color
    }
  }

  drinkTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const m = parseFloat(this.dataset.mg)
      if (m !== mgPerCup) {
        mgPerCup = m
        drinkTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.mg) === m))
        calc()
      }
    })
  })

  cupsInput.addEventListener('input', calc)
  weightInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    cupsInput.value = '2'
    weightInput.value = '75'
    mgPerCup = 95
    drinkTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.mg) === 95))
    calc()
  })

  window.addEventListener('load', calc);
  calc();
})();