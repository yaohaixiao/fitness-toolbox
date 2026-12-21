(function () {
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const durationInput = document.getElementById('durationInput')
  const kcalInput = document.getElementById('kcalInput')
  const epocResult = document.getElementById('epocResult')
  const totalResult = document.getElementById('totalResult')
  const durationEpoc = document.getElementById('durationEpoc')
  const ratioResult = document.getElementById('ratioResult')
  const resetBtn = document.getElementById('resetBtn')

  let epocRatio = 0.07

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const min = parseFloat(durationInput.value)
    const kcal = parseFloat(kcalInput.value)

    if (isNaN(min) || isNaN(kcal) || min <= 0 || kcal < 0) {
      epocResult.innerHTML = '— <small>kcal</small>'
      totalResult.innerHTML = '— <small>kcal</small>'
      durationEpoc.textContent = '—'
      ratioResult.textContent = '—'
      return
    }

    const epoc = kcal * epocRatio
    const total = kcal + epoc

// EPOC 持续时间估算：力量约 24–48h，HIIT 约 12–24h，有氧约 2–6h
    let hours
    if (epocRatio >= 0.10) {
      hours = 18
    } else if (epocRatio >= 0.05) {
      hours = 24
    } else {
      hours = 4
    }

    epocResult.innerHTML = `${fmtInt(epoc)} <small>kcal</small>`
    totalResult.innerHTML = `${fmtInt(total)} <small>kcal</small>`
    durationEpoc.textContent = `约 ${hours} 小时`
    ratioResult.textContent = `${fmt(epocRatio * 100, 0)}%`
  }

  typeTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const r = parseFloat(this.dataset.epoc)
      if (r !== epocRatio) {
        epocRatio = r
        typeTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.epoc) === r))
        calc()
      }
    })
  })

  durationInput.addEventListener('input', calc)
  kcalInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    durationInput.value = '60'
    kcalInput.value = '400'
    epocRatio = 0.07
    typeTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.epoc) === 0.07))
    calc()
  })

  window.addEventListener('load', calc);
  calc();
})();