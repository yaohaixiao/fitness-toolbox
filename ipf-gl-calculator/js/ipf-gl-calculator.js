(function () {
  const bodyWeightInput = document.getElementById('bodyWeightInput')
  const totalInput = document.getElementById('totalInput')
  const formulaTabs = document.querySelectorAll('#formulaTabs .tag-tab')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const equipTabs = document.querySelectorAll('#equipTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const scoreLabel = document.getElementById('scoreLabel')
  const coeffLabel = document.getElementById('coeffLabel')
  const scoreResult = document.getElementById('scoreResult')
  const coefficientResult = document.getElementById('coefficientResult')
  const categoryDisplay = document.getElementById('categoryDisplay')
  const singleNote = document.getElementById('singleNote')
  const tableHeader = document.getElementById('tableHeader')
  const tableBody = document.getElementById('tableBody')
  const refCollapsible = document.getElementById('refCollapsible')
  const refHeader = document.getElementById('refHeader')
  const refTitle = document.getElementById('refTitle')
  const resetBtn = document.getElementById('resetBtn')

  let currentFormula = 'old'
  let currentGender = 'male'
  let currentEquip = 'classic'
  let currentType = 'total'

  // 分子：旧公式 500，现行 GL 100
  const MOLECULE = { old: 500, new: 100 }

  const GL_COEFFICIENTS = {
    male_classic_total:   { A: 1199.72839, B: 1025.18162, C: 0.00921 },
    male_classic_bench:   { A: 320.98041,  B: 281.40258,  C: 0.01008 },
    male_equipped_total:  { A: 1236.25115, B: 1449.21864, C: 0.01644 },
    male_equipped_bench:  { A: 381.22073,  B: 733.79378,  C: 0.02398 },
    female_classic_total: { A: 610.32796,  B: 1045.59282, C: 0.03048 },
    female_classic_bench: { A: 142.40398,  B: 442.52671,  C: 0.04724 },
    female_equipped_total:{ A: 758.63878,  B: 949.31382,  C: 0.02435 },
    female_equipped_bench:{ A: 221.82209,  B: 357.00377,  C: 0.02937 }
  }

  const WEIGHT_LIMITS = {
    male:   { min: 40, max: 210 },
    female: { min: 35, max: 150 }
  }

  const LIFT_CONFIG = {
    total: {
      label: '🏋️ 三项总成绩 (深蹲 + 卧推 + 硬拉)',
      defaultValue: 500,
      isSingle: false,
      tableTitle: '水平 (三项总分参考)',
      categoryLabel: '力量水平'
    },
    squat: {
      label: '🦵 深蹲单项成绩',
      defaultValue: 180,
      isSingle: true,
      tableTitle: '水平 (深蹲单项参考)',
      categoryLabel: '深蹲水平'
    },
    bench: {
      label: '💪 卧推单项成绩',
      defaultValue: 120,
      isSingle: true,
      tableTitle: '水平 (卧推单项参考)',
      categoryLabel: '卧推水平'
    },
    deadlift: {
      label: '🏋️‍♂️ 硬拉单项成绩',
      defaultValue: 200,
      isSingle: true,
      tableTitle: '水平 (硬拉单项参考)',
      categoryLabel: '硬拉水平'
    }
  }

  // GL 分档阈值（数值），旧公式按 ×5 换算
  const RANGE_THRESHOLDS = {
    total: [
      { name: '新手', color: '#8ba6c1', min: -Infinity, max: 40 },
      { name: '中级', color: '#2d9e7c', min: 40, max: 60 },
      { name: '高级', color: '#3b9e5a', min: 60, max: 75 },
      { name: '精英', color: '#c98a2b', min: 75, max: 90 },
      { name: '大师', color: '#c0563a', min: 90, max: 105 },
      { name: '传奇', color: '#9e3b3b', min: 105, max: Infinity }
    ],
    squat: [
      { name: '新手', color: '#8ba6c1', min: -Infinity, max: 15 },
      { name: '中级', color: '#2d9e7c', min: 15, max: 25 },
      { name: '高级', color: '#3b9e5a', min: 25, max: 35 },
      { name: '精英', color: '#c98a2b', min: 35, max: 45 },
      { name: '大师', color: '#c0563a', min: 45, max: 55 },
      { name: '传奇', color: '#9e3b3b', min: 55, max: Infinity }
    ],
    bench: [
      { name: '新手', color: '#8ba6c1', min: -Infinity, max: 10 },
      { name: '中级', color: '#2d9e7c', min: 10, max: 18 },
      { name: '高级', color: '#3b9e5a', min: 18, max: 26 },
      { name: '精英', color: '#c98a2b', min: 26, max: 34 },
      { name: '大师', color: '#c0563a', min: 34, max: 42 },
      { name: '传奇', color: '#9e3b3b', min: 42, max: Infinity }
    ],
    deadlift: [
      { name: '新手', color: '#8ba6c1', min: -Infinity, max: 18 },
      { name: '中级', color: '#2d9e7c', min: 18, max: 29 },
      { name: '高级', color: '#3b9e5a', min: 29, max: 40 },
      { name: '精英', color: '#c98a2b', min: 40, max: 51 },
      { name: '大师', color: '#c0563a', min: 51, max: 62 },
      { name: '传奇', color: '#9e3b3b', min: 62, max: Infinity }
    ]
  }

  function formatNumber(value, decimals = 2) {
    if (isNaN(value) || value === null || value === undefined) return '—'
    const rounded = Number(value.toFixed(decimals))
    return Object.is(rounded, -0) ? '0' : rounded.toString()
  }

  function getCoefficients(gender, equip, liftType) {
    const category = (liftType === 'bench') ? 'bench' : 'total'
    return GL_COEFFICIENTS[`${gender}_${equip}_${category}`]
  }

  function calculate(weight, lift, gender, equip, liftType, formula) {
    const coeff = getCoefficients(gender, equip, liftType)
    if (!coeff) return { points: 0, coefficient: 0 }
    const bw = Math.max(weight, WEIGHT_LIMITS[gender].min)
    const denominator = coeff.A - coeff.B * Math.exp(-coeff.C * bw)
    if (denominator <= 0) return { points: 0, coefficient: 0 }
    const coefficient = MOLECULE[formula] / denominator
    return { points: lift * coefficient, coefficient }
  }

  function formulaScale(formula) {
    return formula === 'old' ? 5 : 1
  }

  // 按当前公式体系判定力量水平（统一换算回 GL 口径比较）
  function getCategory(score, type, formula) {
    if (isNaN(score) || score <= 0) return { name: '—', color: '#8ba6c1' }
    const glScore = score / formulaScale(formula)
    for (const r of RANGE_THRESHOLDS[type]) {
      if (glScore >= r.min && glScore < r.max) return { name: r.name, color: r.color }
    }
    return { name: '—', color: '#8ba6c1' }
  }

  function rangeText(item, scale) {
    const isOld = scale === 5
    const min = item.min === -Infinity ? null : item.min * scale
    const max = item.max === Infinity ? null : item.max * scale
    if (min === null) return `< ${max}`
    if (max === null) return `≥ ${min}`
    return isOld ? `${min} ~ ${max - 5}` : `${min} ~ ${max - 1}`
  }

  function renderReferenceTable(type, formula) {
    const config = LIFT_CONFIG[type]
    const scale = formulaScale(formula)
    tableHeader.textContent = `${config.tableTitle}（${formula === 'old' ? 'IPF Points' : 'GL'}）`
    let html = ''
    for (const item of RANGE_THRESHOLDS[type]) {
      html += `<tr>
        <td><span class="dots-badge" style="background:${item.color};">${item.name}</span></td>
        <td>${rangeText(item, scale)}</td>
      </tr>`
    }
    tableBody.innerHTML = html
  }

  function updateTabStyles() {
    formulaTabs.forEach(t => t.classList.toggle('selected', t.dataset.formula === currentFormula))
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === currentGender))
    equipTabs.forEach(t => t.classList.toggle('selected', t.dataset.equip === currentEquip))
    typeTabs.forEach(t => t.classList.toggle('selected', t.dataset.type === currentType))
  }

  function updateLiftTypeUI() {
    const config = LIFT_CONFIG[currentType]
    liftLabel.textContent = config.label
    totalInput.placeholder = `输入${config.isSingle ? '单项' : '总'}成绩`
    refTitle.textContent = `📖 参考范围（${config.isSingle ? '单项' : '三项总分'}）— 点击展开`
    categoryDisplay.innerHTML = `${config.categoryLabel}：<span class="category-badge" id="categoryBadge">—</span>`
  }

  function updateFormulaUI() {
    const config = LIFT_CONFIG[currentType]
    scoreLabel.textContent = currentFormula === 'new' ? '🔹 GL 分数' : '🔹 IPF Points'
    coeffLabel.textContent = currentFormula === 'new' ? '🔸 GL 系数 (每 kg)' : '🔸 IPF 系数 (每 kg)'
    categoryDisplay.style.display = ''
    refCollapsible.style.display = ''
    singleNote.style.display = config.isSingle ? 'block' : 'none'
    totalInput.placeholder = `输入${config.isSingle ? '单项' : '总'}成绩`
  }

  function updateCalculator() {
    const weight = parseFloat(bodyWeightInput.value)
    const lift = parseFloat(totalInput.value)
    const badge = document.getElementById('categoryBadge')

    if (isNaN(weight) || isNaN(lift) || weight <= 0 || lift <= 0) {
      scoreResult.innerHTML = '— <small>分</small>'
      coefficientResult.innerHTML = '— <small>分/kg</small>'
      if (badge) {
        badge.textContent = '—'
        badge.style.backgroundColor = '#8ba6c1'
      }
      return
    }

    const { points, coefficient } = calculate(weight, lift, currentGender, currentEquip, currentType, currentFormula)
    scoreResult.innerHTML = `${formatNumber(points, 2)} <small>分</small>`
    coefficientResult.innerHTML = `${formatNumber(coefficient, 4)} <small>分/kg</small>`

    if (badge) {
      const cat = getCategory(points, currentType, currentFormula)
      badge.textContent = cat.name
      badge.style.backgroundColor = cat.color
    }
  }

  function refreshAll() {
    updateTabStyles()
    updateLiftTypeUI()
    updateFormulaUI()
    renderReferenceTable(currentType, currentFormula)
    updateCalculator()
  }

  // 公式切换
  formulaTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const f = this.dataset.formula
      if (f !== currentFormula) {
        currentFormula = f
        refreshAll()
      }
    })
  })

  // 性别切换
  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== currentGender) {
        currentGender = g
        updateTabStyles()
        updateCalculator()
      }
    })
  })

  // 装备切换
  equipTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const e = this.dataset.equip
      if (e !== currentEquip) {
        currentEquip = e
        updateTabStyles()
        updateCalculator()
      }
    })
  })

  // 成绩类型切换
  typeTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const newType = this.dataset.type
      if (newType === currentType) return
      const prevDefault = LIFT_CONFIG[currentType].defaultValue
      const newDefault = LIFT_CONFIG[newType].defaultValue
      currentType = newType
      const curVal = parseFloat(totalInput.value)
      if (isNaN(curVal) || curVal === prevDefault || totalInput.value === '') {
        totalInput.value = newDefault
      }
      refreshAll()
    })
  })

  // 折叠参考表
  refHeader.addEventListener('click', function () {
    refCollapsible.classList.toggle('open')
  })

  bodyWeightInput.addEventListener('input', updateCalculator)
  totalInput.addEventListener('input', updateCalculator)

  resetBtn.addEventListener('click', function () {
    bodyWeightInput.value = '80'
    totalInput.value = LIFT_CONFIG.total.defaultValue
    currentFormula = 'old'
    currentGender = 'male'
    currentEquip = 'classic'
    currentType = 'total'
    refreshAll()
  })

  window.addEventListener('load', refreshAll)
  refreshAll()
})();