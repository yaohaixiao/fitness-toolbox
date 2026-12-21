(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const fiberResult = document.getElementById('fiberResult')
  const per1000Result = document.getElementById('per1000Result')
  const noteBox = document.getElementById('noteBox')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male'

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const age = parseFloat(ageInput.value)
    const w = parseFloat(weightInput.value)

    if (isNaN(age) || age <= 0) {
      fiberResult.innerHTML = '— <small>g</small>'
      per1000Result.innerHTML = '— <small>g/1000kcal</small>'
      noteBox.textContent = '请输入有效年龄'
      return
    }

// 基础目标：男性 38g，女性 25g（按 14g/1000kcal 估算，成年男性约 2700kcal，女性约 1800kcal）
    let base
    if (gender === 'male') {
      base = age >= 50 ? 30 : 38
    } else {
      base = age >= 50 ? 21 : 25
    }

// 体重调整：超过 75kg 男性或 65kg 女性，每多 10kg 增加约 2g（粗略）
    let extra = 0
    if (gender === 'male' && w > 75) {
      extra = (w - 75) / 10 * 2
    }
    if (gender === 'female' && w > 65) {
      extra = (w - 65) / 10 * 2
    }
    const total = base + extra

    fiberResult.innerHTML = `${fmt(total, 0)} <small>g</small>`

// 按 14g/1000kcal 换算参考
    const refPer1000 = 14
    per1000Result.innerHTML = `${refPer1000} <small>g/1000kcal</small>`

    noteBox.textContent = `建议每日摄入约 ${fmt(total, 0)} g 膳食纤维，相当于约 ${fmt(total / 5, 1)} 份高纤维食物（每份约 5g）。增加纤维时请同步增加饮水。`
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

  ageInput.addEventListener('input', calc)
  weightInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    ageInput.value = '30'
    weightInput.value = '75'
    gender = 'male'
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'))
    calc()
  })

  window.addEventListener('load', calc);
  calc();
})();