(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const scoreTabs = document.querySelectorAll('#scoreTabs .tag-tab')
  const ageInput = document.getElementById('ageInput')
  const scoreInput = document.getElementById('scoreInput')
  const scoreLabel = document.getElementById('scoreLabel')
  const factorResult = document.getElementById('factorResult')
  const adjustedResult = document.getElementById('adjustedResult')
  const categoryBadge = document.getElementById('categoryBadge')
  const tableBody = document.getElementById('tableBody')
  const noteBox = document.getElementById('noteBox')
  const refCollapsible = document.getElementById('refCollapsible')
  const refHeader = document.getElementById('refHeader')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male', scoreSystem = 'dots'

  const FACTORS = [
    {
      min: 18,
      max: 39,
      label: '公开组 (18–39)',
      factor: 1.00
    },
    {
      min: 40,
      max: 44,
      label: 'Masters 40–44',
      factor: 1.05
    },
    {
      min: 45,
      max: 49,
      label: 'Masters 45–49',
      factor: 1.10
    },
    {
      min: 50,
      max: 54,
      label: 'Masters 50–54',
      factor: 1.16
    },
    {
      min: 55,
      max: 59,
      label: 'Masters 55–59',
      factor: 1.23
    },
    {
      min: 60,
      max: 64,
      label: 'Masters 60–64',
      factor: 1.31
    },
    {
      min: 65,
      max: 69,
      label: 'Masters 65–69',
      factor: 1.40
    },
    {
      min: 70,
      max: 74,
      label: 'Masters 70–74',
      factor: 1.50
    },
    {
      min: 75,
      max: 79,
      label: 'Masters 75–79',
      factor: 1.62
    },
    {
      min: 80,
      max: 90,
      label: 'Masters 80+',
      factor: 1.75
    }
  ]

  const SCORE_NAMES = {
    dots: 'DOTS',
    gl: 'GL',
    wilks: 'Wilks',
    ipf: 'IPF Points'
  }

  function fmt(v, d = 2) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function getFactor(age) {
    for (const f of FACTORS) {
      if (age >= f.min && age <= f.max) {
        return f
      }
    }
    return FACTORS[0]
  }

// 根据评分标准给出等级阈值
  function getLevel(score, system) {
    if (system === 'dots') {
      if (score < 300) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (score < 400) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (score < 500) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (score < 600) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (score < 700) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    }
    if (system === 'gl' || system === 'ipf') {
      if (score < 40) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (score < 60) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (score < 75) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (score < 90) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (score < 105) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    }
// wilks
    if (score < 300) {
      return {
        name: '新手',
        color: '#8ba6c1'
      }
    }
    if (score < 350) {
      return {
        name: '中级',
        color: '#2d9e7c'
      }
    }
    if (score < 400) {
      return {
        name: '高级',
        color: '#3b9e5a'
      }
    }
    if (score < 450) {
      return {
        name: '精英',
        color: '#c98a2b'
      }
    }
    if (score < 500) {
      return {
        name: '大师',
        color: '#c0563a'
      }
    }
    return {
      name: '传奇',
      color: '#9e3b3b'
    }
  }

  function renderTable(age) {
    let html = ''
    FACTORS.forEach(f => {
      const active = (age >= f.min && age <= f.max)
      html += `<tr style="${active ? 'background:#e0ebf5;font-weight:700;' : ''}">
<td>${f.label}</td><td>${f.factor.toFixed(2)}×</td>
</tr>`
    })
    tableBody.innerHTML = html
  }

  function calc() {
    const age = parseFloat(ageInput.value)
    const score = parseFloat(scoreInput.value)

    if (isNaN(age) || isNaN(score) || age < 18 || age > 90 || score < 0) {
      factorResult.innerHTML = '— <small>×</small>'
      adjustedResult.innerHTML = '— <small>分</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      noteBox.textContent = '请输入有效年龄和分数'
      return
    }

    const f = getFactor(age)
    const adjusted = score * f.factor

    factorResult.innerHTML = `${f.factor.toFixed(2)} <small>×</small>`
    adjustedResult.innerHTML = `${fmt(adjusted, 1)} <small>分</small>`

    const level = getLevel(adjusted, scoreSystem)
    categoryBadge.textContent = level.name
    categoryBadge.style.backgroundColor = level.color

    renderTable(age)

    const sysName = SCORE_NAMES[scoreSystem]
    if (age < 40) {
      noteBox.textContent = `${sysName} 公开组不需要年龄调整，系数为 1.00×。`
    } else {
      noteBox.textContent = `${sysName} · 年龄 ${age} 岁属于 ${f.label}，简化调整系数 ${f.factor.toFixed(2)}×，调整后评分 ${fmt(adjusted, 1)} 分。`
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
  })

  scoreTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const s = this.dataset.score
      if (s !== scoreSystem) {
        scoreSystem = s
        scoreTabs.forEach(t => t.classList.toggle('selected', t.dataset.score === s))
        scoreLabel.textContent = `🏆 原始分数（${SCORE_NAMES[s]}）`
        calc()
      }
    })
  })

  refHeader.addEventListener('click', () => refCollapsible.classList.toggle('open'));

  [
    ageInput,
    scoreInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    ageInput.value = '45';
    scoreInput.value = '400';
    gender = 'male';
    scoreSystem = 'dots';
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'));
    scoreTabs.forEach(t => t.classList.toggle('selected', t.dataset.score === 'dots'));
    scoreLabel.textContent = '🏆 原始分数（DOTS）';
    calc();
  });

  window.addEventListener('load', calc);
  calc();
})();