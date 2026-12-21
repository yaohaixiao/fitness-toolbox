(function () {
  const weightInput = document.getElementById('weightInput')
  const liftInput = document.getElementById('liftInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const equipTabs = document.querySelectorAll('#equipTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const ipfResult = document.getElementById('ipfResult')
  const ipfCoeff = document.getElementById('ipfCoeff')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male', equip = 'classic', type = 'total'

  const IPF = {
    male_classic_total: {
      A: 1199.72839,
      B: 1025.18162,
      C: 0.00921
    },
    male_classic_bench: {
      A: 320.98041,
      B: 281.40258,
      C: 0.01008
    },
    male_equipped_total: {
      A: 1236.25115,
      B: 1449.21864,
      C: 0.01644
    },
    male_equipped_bench: {
      A: 381.22073,
      B: 733.79378,
      C: 0.02398
    },
    female_classic_total: {
      A: 610.32796,
      B: 1045.59282,
      C: 0.03048
    },
    female_classic_bench: {
      A: 142.40398,
      B: 442.52671,
      C: 0.04724
    },
    female_equipped_total: {
      A: 758.63878,
      B: 949.31382,
      C: 0.02435
    },
    female_equipped_bench: {
      A: 221.82209,
      B: 357.00377,
      C: 0.02937
    }
  }

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function ipfScore(bw, total, g, e, t) {
    const cat = (t === 'bench') ? 'bench' : 'total'
    const c = IPF[`${g}_${e}_${cat}`]
    if (!c) {
      return {
        score: 0,
        coeff: 0
      }
    }
    const denom = c.A - c.B * Math.exp(-c.C * bw)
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
      ipfResult.innerHTML = '— <small>分</small>'
      ipfCoeff.textContent = '—'
      return
    }
    const i = ipfScore(bw, total, gender, equip, type)
    ipfResult.innerHTML = `${fmt(i.score, 2)} <small>分</small>`
    ipfCoeff.textContent = fmt(i.coeff, 4)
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
    calc();
  });
  updateTabs();
  updateLabel();
  calc();
})();