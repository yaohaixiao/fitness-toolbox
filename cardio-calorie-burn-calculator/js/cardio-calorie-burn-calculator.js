(function () {
  const weightInput = document.getElementById('weightInput')
  const durationInput = document.getElementById('durationInput')
  const activityTabs = document.querySelectorAll('#activityTabs .tag-tab')
  const kcalResult = document.getElementById('kcalResult')
  const weightDetail = document.getElementById('weightDetail')
  const durationDetail = document.getElementById('durationDetail')
  const metDetail = document.getElementById('metDetail')
  const perMinDetail = document.getElementById('perMinDetail')
  const resetBtn = document.getElementById('resetBtn')

  let met = 3.5

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const w = parseFloat(weightInput.value)
    const min = parseFloat(durationInput.value)
    if (isNaN(w) || isNaN(min) || w <= 0 || min <= 0) {
      kcalResult.innerHTML = '— <small>kcal</small>'
      weightDetail.textContent = '—'
      durationDetail.textContent = '—'
      metDetail.textContent = '—'
      perMinDetail.textContent = '—'
      return
    }

    const hours = min / 60
    const kcal = met * w * hours

    kcalResult.innerHTML = `${fmtInt(kcal)} <small>kcal</small>`
    weightDetail.textContent = `${fmt(w, 1)} kg`
    durationDetail.textContent = `${min} 分钟`
    metDetail.textContent = `${met}`
    perMinDetail.textContent = `${fmt(kcal / min, 2)} kcal/分钟`
  }

  activityTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const m = parseFloat(this.dataset.met)
      if (m !== met) {
        met = m
        activityTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.met) === m))
        calc()
      }
    })
  })

  weightInput.addEventListener('input', calc)
  durationInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    durationInput.value = '30'
    met = 3.5
    activityTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.met) === 3.5))
    calc()
  })

  window.addEventListener('load', calc)
  calc();
})();