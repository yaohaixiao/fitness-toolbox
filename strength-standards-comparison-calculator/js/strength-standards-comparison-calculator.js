(function () {
  const weightInput = document.getElementById('weightInput')
  const squatInput = document.getElementById('squatInput')
  const benchInput = document.getElementById('benchInput')
  const deadliftInput = document.getElementById('deadliftInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const squatResult = document.getElementById('squatResult')
  const benchResult = document.getElementById('benchResult')
  const deadliftResult = document.getElementById('deadliftResult')
  const overallLevel = document.getElementById('overallLevel')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male'

// 体重倍数标准（男性 / 女性）[citation:6]
  const STANDARDS = {
    male: {
      squat: {
        beginner: 0.5,
        novice: 0.75,
        intermediate: 1.25,
        advanced: 1.75,
        elite: 2.25
      },
      bench: {
        beginner: 0.4,
        novice: 0.6,
        intermediate: 1.0,
        advanced: 1.4,
        elite: 1.8
      },
      deadlift: {
        beginner: 0.6,
        novice: 1.0,
        intermediate: 1.5,
        advanced: 2.0,
        elite: 2.5
      }
    },
    female: {
      squat: {
        beginner: 0.35,
        novice: 0.55,
        intermediate: 0.9,
        advanced: 1.3,
        elite: 1.7
      },
      bench: {
        beginner: 0.25,
        novice: 0.4,
        intermediate: 0.65,
        advanced: 0.95,
        elite: 1.25
      },
      deadlift: {
        beginner: 0.4,
        novice: 0.65,
        intermediate: 1.1,
        advanced: 1.6,
        elite: 2.0
      }
    }
  }

  const LEVELS = [
    'beginner',
    'novice',
    'intermediate',
    'advanced',
    'elite'
  ]
  const LEVEL_NAMES = {
    beginner: 'Beginner',
    novice: 'Novice',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    elite: 'Elite'
  }
  const LEVEL_COLORS = {
    beginner: '#8ba6c1',
    novice: '#2d9e7c',
    intermediate: '#3b9e5a',
    advanced: '#c98a2b',
    elite: '#c0563a'
  }
  const LEVEL_DESCS = {
    beginner: '刚接触训练，动作模式学习中',
    novice: '训练数月，基础力量初步建立',
    intermediate: '训练 2–5 年，超过训练人群的中位数',
    advanced: '训练多年，接近高水平',
    elite: '训练人群的前 5% 左右'
  }

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function getLevel(ratio, standards) {
    if (ratio <= 0) {
      return null
    }
    if (ratio < standards.novice) {
      return 'beginner'
    }
    if (ratio < standards.intermediate) {
      return 'novice'
    }
    if (ratio < standards.advanced) {
      return 'intermediate'
    }
    if (ratio < standards.elite) {
      return 'advanced'
    }
    return 'elite'
  }

  function renderLift(container, liftName, ratio, standards) {
    if (ratio <= 0 || isNaN(ratio)) {
      container.innerHTML = `<div class="lift-head"><span class="lift-name">${liftName}</span><span class="lift-ratio">—</span></div><div class="level-row"><span class="level-desc">请输入有效的 1RM</span></div>`
      return null
    }
    const level = getLevel(ratio, standards)
    const pct = Math.min(100, (ratio / standards.elite) * 100)
    const color = LEVEL_COLORS[level]
    container.innerHTML = `
<div class="lift-head">
<span class="lift-name">${liftName}</span>
<span class="lift-ratio">${fmt(ratio, 2)}× 体重</span>
</div>
<div class="level-row">
<div class="level-bar-track"><div class="level-bar-fill" style="width:${pct}%;background:${color};"></div></div>
<span class="level-badge" style="background:${color};">${LEVEL_NAMES[level]}</span>
</div>
<div class="level-desc">${LEVEL_DESCS[level]}</div>
`
    return level
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    const sq = parseFloat(squatInput.value)
    const bp = parseFloat(benchInput.value)
    const dl = parseFloat(deadliftInput.value)
    const std = STANDARDS[gender]

    const sqRatio = (!isNaN(bw) && bw > 0 && !isNaN(sq) && sq > 0) ? sq / bw : 0
    const bpRatio = (!isNaN(bw) && bw > 0 && !isNaN(bp) && bp > 0) ? bp / bw : 0
    const dlRatio = (!isNaN(bw) && bw > 0 && !isNaN(dl) && dl > 0) ? dl / bw : 0

    const l1 = renderLift(squatResult, '🦵 深蹲', sqRatio, std.squat)
    const l2 = renderLift(benchResult, '💪 卧推', bpRatio, std.bench)
    const l3 = renderLift(deadliftResult, '🏋️‍♂️ 硬拉', dlRatio, std.deadlift)

// 综合等级：取三项中最低（最保守）
    const levels = [
      l1,
      l2,
      l3
    ].filter(x => x !== null)
    if (levels.length === 0) {
      overallLevel.textContent = '—'
    } else {
      const lowest = levels.reduce((a, b) => LEVELS.indexOf(a) < LEVELS.indexOf(b) ? a : b)
      overallLevel.textContent = LEVEL_NAMES[lowest]
      overallLevel.style.color = LEVEL_COLORS[lowest]
    }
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
  });

  [
    weightInput,
    squatInput,
    benchInput,
    deadliftInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    squatInput.value = '140'
    benchInput.value = '100'
    deadliftInput.value = '180'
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