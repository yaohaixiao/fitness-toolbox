(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const weightInput = document.getElementById('weightInput')
  const gripInput = document.getElementById('gripInput')
  const relativeResult = document.getElementById('relativeResult')
  const categoryBadge = document.getElementById('categoryBadge')
  const levelBar = document.getElementById('levelBar')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male'

// 相对握力等级阈值（握力/体重）
  const THRESHOLDS = {
    male: {
      novice: 0.50,
      intermediate: 0.60,
      advanced: 0.70,
      elite: 0.80
    },
    female: {
      novice: 0.40,
      intermediate: 0.50,
      advanced: 0.60,
      elite: 0.70
    }
  }

  const LEVELS = [
    '新手',
    '中级',
    '高级',
    '精英',
    '大师'
  ]
  const COLORS = [
    '#8ba6c1',
    '#2d9e7c',
    '#3b9e5a',
    '#c98a2b',
    '#9e3b3b'
  ]

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function getLevel(ratio, g) {
    const t = THRESHOLDS[g]
    if (ratio < t.novice) {
      return 0
    }
    if (ratio < t.intermediate) {
      return 1
    }
    if (ratio < t.advanced) {
      return 2
    }
    if (ratio < t.elite) {
      return 3
    }
    return 4
  }

  function calc() {
    const w = parseFloat(weightInput.value)
    const grip = parseFloat(gripInput.value)
    if (isNaN(w) || isNaN(grip) || w <= 0 || grip <= 0) {
      relativeResult.innerHTML = '— <small>× 体重</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      levelBar.style.width = '0%'
      return
    }

    const ratio = grip / w
    relativeResult.innerHTML = `${fmt(ratio, 2)} <small>× 体重</small>`

    const level = getLevel(ratio, gender)
    categoryBadge.textContent = LEVELS[level]
    categoryBadge.style.backgroundColor = COLORS[level]

// 进度条：以 elite 阈值为 100%，上限 120%
    const elite = THRESHOLDS[gender].elite
    const pct = Math.min(120, (ratio / elite) * 100)
    levelBar.style.width = `${pct}%`
    levelBar.style.background = COLORS[level]
  }

  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== gender) {
        gender = g
        genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === g))
        calc()
      }
    })
  })

  weightInput.addEventListener('input', calc)
  gripInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    gripInput.value = '50'
    gender = 'male'
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'))
    calc()
  })

  window.addEventListener('load', () => {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'));
    calc();
  });
  calc();
})();