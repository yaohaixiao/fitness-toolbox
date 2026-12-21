(function () {
  const bodyWeightInput = document.getElementById('bodyWeightInput')
  const totalInput = document.getElementById('totalInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const dotsResult = document.getElementById('dotsResult')
  const coefficientResult = document.getElementById('coefficientResult')
  const singleNote = document.getElementById('singleNote')
  const tableHeader = document.getElementById('tableHeader')
  const tableBody = document.getElementById('tableBody')
  const refCollapsible = document.getElementById('refCollapsible')
  const refHeader = document.getElementById('refHeader')
  const refTitle = document.getElementById('refTitle')
  const resetBtn = document.getElementById('resetBtn')

  let currentGender = 'male'
  let currentType = 'total'

  const COEFFICIENTS = {
    male: {
      a: -0.000001093,
      b: 0.0007391293,
      c: -0.1918759221,
      d: 24.0900756,
      e: -307.75076
    },
    female: {
      a: -0.0000010706,
      b: 0.0005158568,
      c: -0.1126655495,
      d: 13.6175032,
      e: -57.96288
    }
  }

  const WEIGHT_LIMITS = {
    male: {
      min: 40,
      max: 210
    },
    female: {
      min: 40,
      max: 150
    }
  }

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
          range: '< 300'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '300 ~ 399'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '400 ~ 499'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '500 ~ 599'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '600 ~ 699'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 700'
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
          range: '< 100'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '100 ~ 139'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '140 ~ 179'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '180 ~ 219'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '220 ~ 259'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 260'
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
          range: '< 60'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '60 ~ 89'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '90 ~ 119'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '120 ~ 149'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '150 ~ 179'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 180'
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
          range: '< 120'
        },
        {
          name: '中级',
          color: '#2d9e7c',
          range: '120 ~ 159'
        },
        {
          name: '高级',
          color: '#3b9e5a',
          range: '160 ~ 199'
        },
        {
          name: '精英',
          color: '#c98a2b',
          range: '200 ~ 239'
        },
        {
          name: '大师',
          color: '#c0563a',
          range: '240 ~ 279'
        },
        {
          name: '传奇',
          color: '#9e3b3b',
          range: '≥ 280'
        }
      ]
    }
  }

  function formatNumber(value, decimals = 1) {
    if (isNaN(value) || value === null || value === undefined) {
      return '—'
    }
    const rounded = Number(value.toFixed(decimals))
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return rounded.toString()
  }

  function calculateDenominator(bw, gender) {
    const c = COEFFICIENTS[gender]
    const bw2 = bw * bw
    const bw3 = bw2 * bw
    const bw4 = bw3 * bw
    return c.a * bw4 + c.b * bw3 + c.c * bw2 + c.d * bw + c.e
  }

  // 根据 DOTS 分数和类型获取等级
  function getCategoryByDOTS(dots, type) {
    if (isNaN(dots) || dots <= 0) {
      return {
        name: '—',
        color: '#8ba6c1'
      }
    }

    if (type === 'total') {
      if (dots < 300) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (dots < 400) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (dots < 500) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (dots < 600) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (dots < 700) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (type === 'squat') {
      if (dots < 100) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (dots < 140) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (dots < 180) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (dots < 220) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (dots < 260) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (type === 'bench') {
      if (dots < 60) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (dots < 90) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (dots < 120) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (dots < 150) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (dots < 180) {
        return {
          name: '大师',
          color: '#c0563a'
        }
      }
      return {
        name: '传奇',
        color: '#9e3b3b'
      }
    } else if (type === 'deadlift') {
      if (dots < 120) {
        return {
          name: '新手',
          color: '#8ba6c1'
        }
      }
      if (dots < 160) {
        return {
          name: '中级',
          color: '#2d9e7c'
        }
      }
      if (dots < 200) {
        return {
          name: '高级',
          color: '#3b9e5a'
        }
      }
      if (dots < 240) {
        return {
          name: '精英',
          color: '#c98a2b'
        }
      }
      if (dots < 280) {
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

  function updateTabStyles() {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === currentGender))
    typeTabs.forEach(t => t.classList.toggle('selected', t.dataset.type === currentType))
  }

  function updateLiftTypeUI() {
    const config = LIFT_CONFIG[currentType]
    liftLabel.textContent = config.label
    singleNote.style.display = config.isSingle ? 'block' : 'none'
    totalInput.placeholder = `输入${config.isSingle ? '单项' : '总'}成绩`
    renderReferenceTable(currentType)
    refTitle.textContent = `📖 参考范围（${config.isSingle ? '单项' : '三项总分'}）— 点击展开`
    document.getElementById('categoryDisplay').innerHTML =
      `${config.categoryLabel}：<span class="category-badge" id="categoryBadge">—</span>`
  }

  function updateCalculator() {
    const weight = parseFloat(bodyWeightInput.value)
    const lift = parseFloat(totalInput.value)
    const badge = document.getElementById('categoryBadge')

    if (isNaN(weight) || isNaN(lift) || weight <= 0 || lift <= 0) {
      dotsResult.innerHTML = '— <small>分</small>'
      coefficientResult.innerHTML = '— <small>分/kg</small>'
      if (badge) {
        badge.textContent = '—'
        badge.style.backgroundColor = '#8ba6c1'
      }
      return
    }

    const limits = WEIGHT_LIMITS[currentGender]
    let effectiveWeight = weight
    if (weight < limits.min) {
      effectiveWeight = limits.min
    }
    if (weight > limits.max) {
      effectiveWeight = limits.max
    }

    const denominator = calculateDenominator(effectiveWeight, currentGender)
    if (denominator <= 0) {
      dotsResult.innerHTML = '— <small>分</small>'
      coefficientResult.innerHTML = '— <small>分/kg</small>'
      return
    }

    const coefficient = 500 / denominator
    const dots = lift * coefficient

    dotsResult.innerHTML = `${formatNumber(dots, 1)} <small>分</small>`
    coefficientResult.innerHTML = `${formatNumber(coefficient, 4)} <small>分/kg</small>`

    const cat = getCategoryByDOTS(dots, currentType)
    if (badge) {
      badge.textContent = cat.name
      badge.style.backgroundColor = cat.color
    }
  }

  // 性别标签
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

  // 类型标签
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

      const curVal = parseFloat(totalInput.value)
      if (isNaN(curVal) || curVal === prevDefault || totalInput.value === '') {
        totalInput.value = newDefault
      }
      updateCalculator()
    })
  })

  // 折叠参考表
  refHeader.addEventListener('click', function () {
    refCollapsible.classList.toggle('open');
  });

  bodyWeightInput.addEventListener('input', updateCalculator);
  totalInput.addEventListener('input', updateCalculator);
  resetBtn.addEventListener('click', function () {
    bodyWeightInput.value = '80';
    totalInput.value = LIFT_CONFIG.total.defaultValue;
    currentGender = 'male';
    currentType = 'total';
    updateTabStyles();
    updateLiftTypeUI();
    updateCalculator();
  });

  window.addEventListener('load', function () {
    updateTabStyles();
    updateLiftTypeUI();
    updateCalculator();
  });
  updateTabStyles();
  updateLiftTypeUI();
  updateCalculator();
})();