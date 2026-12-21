(function () {
  const weightInput = document.getElementById('weightInput')
  const liftInput = document.getElementById('liftInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const equipTabs = document.querySelectorAll('#equipTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const wilksResult = document.getElementById('wilksResult')
  const wilksCoeff = document.getElementById('wilksCoeff')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male', equip = 'classic', type = 'total'

  const WILKS = {
    male: {
      classic: {
        a: -216.0475144,
        b: 16.2606339,
        c: -0.002388645,
        d: -0.00113732,
        e: 7.01863e-6,
        f: -1.291e-8
      },
      equipped: {
        a: 47.46178854,
        b: 8.472061379,
        c: 0.07369410346,
        d: -0.001395833811,
        e: 7.07665973e-8,
        f: -1.412e-10
      }
    },
    female: {
      classic: {
        a: 594.31747775582,
        b: -27.23842536447,
        c: 0.82112226871,
        d: -0.00930733913,
        e: 4.731582e-5,
        f: -9.054e-8
      },
      equipped: {
        a: -125.4255398,
        b: 16.71227595,
        c: -0.00232663,
        d: 0.000157,
        a2: 0,
        f: 0
      }
    }
  }
  WILKS.female.equipped = WILKS.female.classic

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function wilksScore(bw, total, g, e) {
    const c = WILKS[g][e]
    const denom = c.a + c.b * bw + c.c * bw * bw + c.d * bw * bw * bw + c.e * Math.pow(bw, 4) + c.f * Math.pow(bw, 5)
    if (denom <= 0) {
      return {
        score: 0,
        coeff: 0
      }
    }
    const coeff = 500 / denom
    return {
      score: total * coeff,
      coeff
    }
  }

  function updateTabs() {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === gender))
    equipTabs.forEach(t => t.classList.toggle('selected', t.dataset.equip === equip))
    typeTabs.forEach(t => t.classList.toggle('selected', t.dataset.type === type))
  }

  function updateLabel() {
    const map = {
      total: '🏋️ 三项总成绩',
      squat: '🦵 深蹲单项',
      bench: '💪 卧推单项',
      deadlift: '🏋️‍♂️ 硬拉单项'
    }
    liftLabel.textContent = map[type]
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    const total = parseFloat(liftInput.value)
    if (isNaN(bw) || isNaN(total) || bw <= 0 || total <= 0) {
      wilksResult.innerHTML = '— <small>分</small>'
      wilksCoeff.textContent = '—'
      return
    }
    const w = wilksScore(bw, total, gender, equip)
    wilksResult.innerHTML = `${fmt(w.score, 2)} <small>分</small>`
    wilksCoeff.textContent = fmt(w.coeff, 4)
  }

  genderTabs.forEach(t => t.addEventListener('click', function () {
    const g = this.dataset.gender
    if (g !== gender) {
      gender = g
      updateTabs()
      calc()
    }
  }))
  equipTabs.forEach(t => t.addEventListener('click', function () {
    const e = this.dataset.equip
    if (e !== equip) {
      equip = e
      updateTabs()
      calc()
    }
  }))
  typeTabs.forEach(t => t.addEventListener('click', function () {
    const nt = this.dataset.type
    if (nt === type) {
      return
    }
    const defaults = {
      total: 500,
      squat: 180,
      bench: 120,
      deadlift: 200
    }
    const prevDef = defaults[type]
    type = nt
    updateTabs()
    updateLabel()
    const cur = parseFloat(liftInput.value)
    if (isNaN(cur) || cur === prevDef || liftInput.value === '') {
      liftInput.value = defaults[nt]
    }
    calc()
  }))

  weightInput.addEventListener('input', calc)
  liftInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    liftInput.value = '500'
    gender = 'male'
    equip = 'classic'
    type = 'total'
    updateTabs()
    updateLabel()
    calc()
  })

  window.addEventListener('load', () => {
    updateTabs()
    updateLabel()
    calc()
  })
  updateTabs();
  updateLabel();
  calc();
})();