(function () {
  const bodyWeightInput = document.getElementById('bodyWeightInput')
  const totalInput = document.getElementById('totalInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const equipTabs = document.querySelectorAll('#equipTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const glResult = document.getElementById('glResult')
  const coefficientResult = document.getElementById('coefficientResult')
  const categoryBadge = document.getElementById('categoryBadge')
  const singleNote = document.getElementById('singleNote')
  const tableHeader = document.getElementById('tableHeader')
  const tableBody = document.getElementById('tableBody')
  const refCollapsible = document.getElementById('refCollapsible')
  const refHeader = document.getElementById('refHeader')
  const refTitle = document.getElementById('refTitle')
  const resetBtn = document.getElementById('resetBtn')

  // 当前选择状态
  let currentGender = 'male'
  let currentEquip = 'classic'
  let currentType = 'total'

  // IPF GL 系数表
  const GL_COEFFICIENTS = {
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

  const WEIGHT_LIMITS = {
    male: {
      min: 40,
      max: 210
    },
    female: {
      min: 35,
      max: 150
    }
  }

  // 成绩类型配置
  const LIFT_CONFIG = {
    total: {
      label: '🏋️ 三项总成绩 (深蹲 + 卧推 + 硬拉)',
      defaultValue: 500,
      isSingle: false,
      tableTitle: '水平 (三项总分参考)',
      categoryLabel: '力量水平',
      ranges: [
        {
          name: '新手',
          color: '#8ba6c1',
          range: '< 40'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '40 ~ 59'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '60 ~ 74'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '75 ~ 89'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '90 ~ 104'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 105'
        }
      ]
    },
    squat: {
      label: '🦵 深蹲单项成绩',
      defaultValue: 180,
      isSingle: true,
      tableTitle: '水平 (深蹲单项参考)',
      categoryLabel: '深蹲水平',
      ranges: [
        {
          name: '新手',
          color: '#8ba6c1',
          range: '< 15'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '15 ~ 24'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '25 ~ 34'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '35 ~ 44'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '45 ~ 54'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 55'
        }
      ]
    },
    bench: {
      label: '💪 卧推单项成绩',
      defaultValue: 120,
      isSingle: true,
      tableTitle: '水平 (卧推单项参考)',
      categoryLabel: '卧推水平',
      ranges: [
        {
          name: '新手',
          color: '#8ba6c1',
          range: '< 10'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '10 ~ 17'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '18 ~ 25'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '26 ~ 33'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '34 ~ 41'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 42'
        }
      ]
    },
    deadlift: {
      label: '🏋️‍♂️ 硬拉单项成绩',
      defaultValue: 200,
      isSingle: true,
      tableTitle: '水平 (硬拉单项参考)',
      categoryLabel: '硬拉水平',
      ranges: [
        {
          name: '新手',
          color: '#8ba6c1',
          range: '< 18'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '18 ~ 28'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '29 ~ 39'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '40 ~ 50'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '51 ~ 61'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 62'
        }
      ]
    }
  }

  function formatNumber(value, decimals = 2) {
    if (isNaN(value) || value === null || value === undefined) {
      return '—'
    }
    const rounded = Number(value.toFixed(decimals))
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return rounded.toString()
  }

  function getCoefficients(gender, equip, liftType) {
    const category = (liftType === 'bench') ? 'bench' : 'total'
    const key = `${gender}_${equip}_${category}`
    return GL_COEFFICIENTS[key]
  }

  function calculateGL(weight, lift, gender, equip, liftType) {
    const coeff = getCoefficients(gender, equip, liftType)
    if (!coeff) {
      return {
        points: 0,
        coefficient: 0
      }
    }
    const bw = Math.max(weight, WEIGHT_LIMITS[gender].min)
    const denominator = coeff.A - coeff.B * Math.exp(-coeff.C * bw)
    if (denominator <= 0) {
      return {
        points: 0,
        coefficient: 0
      }
    }
    const coefficient = 100 / denominator
    const points = lift * coefficient
    return {
      points,
      coefficient
    }
  }

  // 根据 GL 分数和成绩类型获取等级
  function getCategoryByGL(gl, type) {
    const ranges = LIFT_CONFIG[type].ranges
    // ranges 按从低到高排列，找到第一个上限大于 gl 的区间
    // 简化：根据区间文字解析
    if (isNaN(gl) || gl <= 0) {
      return {
        name: '—',
        color: '#8ba6c1'
      }
    }

    // 手动判断
    const t = type
    if (t === 'total') {
      if (gl < 40) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (gl < 60) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (gl < 75) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (gl < 90) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (gl < 105) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (t === 'squat') {
      if (gl < 15) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (gl < 25) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (gl < 35) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (gl < 45) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (gl < 55) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (t === 'bench') {
      if (gl < 10) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (gl < 18) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (gl < 26) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (gl < 34) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (gl < 42) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (t === 'deadlift') {
      if (gl < 18) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (gl < 29) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (gl < 40) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (gl < 51) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (gl < 62) {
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
    return {
      name: '—',
      color: '#8ba6c1'
    }
  }

  // 渲染参考表
  function renderReferenceTable(type) {
    const config = LIFT_CONFIG[type]
    tableHeader.textContent = config.tableTitle
    let html = ''
    for (const item of config.ranges) {
      html += `<tr>
                    <td><span class="dots-badge" style="background:${item.color};">${item.name}</span></td>
                    <td>${item.range}</td>
                </tr>`
    }
    tableBody.innerHTML = html
  }

  // 更新标签选中样式
  function updateTabStyles() {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === currentGender))
    equipTabs.forEach(t => t.classList.toggle('selected', t.dataset.equip === currentEquip))
    typeTabs.forEach(t => t.classList.toggle('selected', t.dataset.type === currentType))
  }

  // 更新 UI
  function updateLiftTypeUI() {
    const config = LIFT_CONFIG[currentType]
    liftLabel.textContent = config.label
    singleNote.style.display = config.isSingle ? 'block' : 'none'
    totalInput.placeholder = `输入${config.isSingle ? '单项' : '总'}成绩`
    renderReferenceTable(currentType)
    // 更新折叠标题
    refTitle.textContent = `📖 参考范围（${config.isSingle ? '单项' : '三项总分'}）— 点击展开`
    document.getElementById('categoryDisplay').innerHTML =
      `${config.categoryLabel}：<span class="category-badge" id="categoryBadge">—</span>`
    // 重新获取 categoryBadge 引用
    window._categoryBadge = document.getElementById('categoryBadge')
  }

  function updateCalculator() {
    const weight = parseFloat(bodyWeightInput.value)
    const lift = parseFloat(totalInput.value)

    const badge = document.getElementById('categoryBadge')

    if (isNaN(weight) || isNaN(lift) || weight <= 0 || lift <= 0) {
      glResult.innerHTML = '— <small>分</small>'
      coefficientResult.innerHTML = '— <small>分/kg</small>'
      if (badge) {
        badge.textContent = '—'
        badge.style.backgroundColor = '#8ba6c1'
      }
      return
    }

    const {
      points,
      coefficient
    } = calculateGL(weight, lift, currentGender, currentEquip, currentType)
    glResult.innerHTML = `${formatNumber(points, 2)} <small>分</small>`
    coefficientResult.innerHTML = `${formatNumber(coefficient, 4)} <small>分/kg</small>`

    const cat = getCategoryByGL(points, currentType)
    if (badge) {
      badge.textContent = cat.name
      badge.style.backgroundColor = cat.color
    }
  }

  // 性别标签点击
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

  // 装备标签点击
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

  // 成绩类型标签点击
  typeTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const newType = this.dataset.type
      if (newType === currentType) {
        return
      }
      const prevType = currentType
      const prevDefault = LIFT_CONFIG[prevType].defaultValue
      const newDefault = LIFT_CONFIG[newType].defaultValue
      currentType = newType
      updateTabStyles()
      updateLiftTypeUI()

      // 智能填充默认值
      const curVal = parseFloat(totalInput.value)
      if (isNaN(curVal) || curVal === prevDefault || totalInput.value === '') {
        totalInput.value = newDefault
      }
      updateCalculator()
    })
  })

  // 折叠参考表
  refHeader.addEventListener('click', function () {
    refCollapsible.classList.toggle('open')
  })

  bodyWeightInput.addEventListener('input', updateCalculator);
  totalInput.addEventListener('input', updateCalculator);
  resetBtn.addEventListener('click', function () {
    bodyWeightInput.value = '80';
    totalInput.value = LIFT_CONFIG.total.defaultValue;
    currentGender = 'male';
    currentEquip = 'classic';
    currentType = 'total';
    updateTabStyles();
    updateLiftTypeUI();
    updateCalculator();
  });

  // 初始化
  window.addEventListener('load', function () {
    updateTabStyles();
    updateLiftTypeUI();
    updateCalculator();
  });
  updateTabStyles();
  updateLiftTypeUI();
  updateCalculator();
})();