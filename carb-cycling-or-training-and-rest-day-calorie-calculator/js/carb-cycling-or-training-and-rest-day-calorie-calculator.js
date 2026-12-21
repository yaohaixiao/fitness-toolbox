(function () {
  const weightInput = document.getElementById('weightInput')
  const tdeeInput = document.getElementById('tdeeInput')
  const trainDaysInput = document.getElementById('trainDaysInput')
  const goalTabs = document.querySelectorAll('#goalTabs .tag-tab')
  const modeTabs = document.querySelectorAll('#modeTabs .tag-tab')
  const dayCards = document.getElementById('dayCards')
  const fixedMacros = document.getElementById('fixedMacros')
  const weeklyAvg = document.getElementById('weeklyAvg')
  const resetBtn = document.getElementById('resetBtn')

  let goal = 'cut', mode = 'standard'

  const GOAL_FACTOR = {
    cut: 0.8,
    maintain: 1.0,
    bulk: 1.1
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    const tdee = parseFloat(tdeeInput.value)
    const trainDays = parseInt(trainDaysInput.value)
    if (isNaN(bw) || isNaN(tdee) || bw <= 0 || tdee <= 0 || isNaN(trainDays) || trainDays < 0 || trainDays > 7) {
      dayCards.innerHTML = ''
      fixedMacros.textContent = '—'
      weeklyAvg.textContent = '—'
      return
    }

    const factor = GOAL_FACTOR[goal] || 1.0
    const avgTarget = tdee * factor
    const restDays = 7 - trainDays

// 固定蛋白质和脂肪
    const proteinG = bw * 2.0
    const fatG = bw * 0.8
    const proteinKcal = proteinG * 4
    const fatKcal = fatG * 9
    const fixedKcal = proteinKcal + fatKcal

// 根据模式计算训练日/休息日热量
    let trainKcal, restKcal
    if (mode === 'highlow') {
// 高/低碳：训练日 +10%，休息日 −10%（平均仍接近目标）
      const adj = avgTarget * 0.1
      trainKcal = avgTarget + adj
      restKcal = avgTarget - adj
    } else {
// 标准：训练日略高 +5%，休息日略低
      const adj = avgTarget * 0.05
      trainKcal = avgTarget + adj
      restKcal = avgTarget - adj
    }

// 碳水 = (热量 − 固定热量) / 4
    const trainCarbs = Math.max(0, (trainKcal - fixedKcal) / 4)
    const restCarbs = Math.max(0, (restKcal - fixedKcal) / 4)

    let html = ''
    if (trainDays > 0) {
      html += `<div class="day-card">
<div class="day-head"><span class="day-name">🏋️ 训练日（每周 ${trainDays} 天）</span><span class="day-kcal">${fmtInt(trainKcal)} kcal</span></div>
<div class="day-macros">
<span>蛋白质 <b>${fmt(proteinG, 0)} g</b></span>
<span>碳水 <b>${fmt(trainCarbs, 0)} g</b></span>
<span>脂肪 <b>${fmt(fatG, 0)} g</b></span>
</div>
</div>`
    }
    if (restDays > 0) {
      html += `<div class="day-card">
<div class="day-head"><span class="day-name">🛋️ 休息日（每周 ${restDays} 天）</span><span class="day-kcal">${fmtInt(restKcal)} kcal</span></div>
<div class="day-macros">
<span>蛋白质 <b>${fmt(proteinG, 0)} g</b></span>
<span>碳水 <b>${fmt(restCarbs, 0)} g</b></span>
<span>脂肪 <b>${fmt(fatG, 0)} g</b></span>
</div>
</div>`
    }
    if (!html) {
      html = '<div style="color:#5e7e9c;font-size:.9rem;text-align:center;padding:.5rem;">请输入有效的体重、TDEE 和训练天数</div>'
    }
    dayCards.innerHTML = html

    fixedMacros.textContent = `P ${fmt(proteinG, 0)}g / F ${fmt(fatG, 0)}g`
// 每周平均热量
    const totalWeek = trainKcal * trainDays + restKcal * restDays
    weeklyAvg.textContent = `${fmtInt(totalWeek / 7)} kcal/天`
  }

  goalTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.goal
      if (g !== goal) {
        goal = g
        goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === g))
        calc()
      }
    })
  })
  modeTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const m = this.dataset.mode
      if (m !== mode) {
        mode = m
        modeTabs.forEach(t => t.classList.toggle('selected', t.dataset.mode === m))
        calc()
      }
    })
  });

  [
    weightInput,
    tdeeInput,
    trainDaysInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    tdeeInput.value = '2500'
    trainDaysInput.value = '4'
    goal = 'cut'
    mode = 'standard'
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    modeTabs.forEach(t => t.classList.toggle('selected', t.dataset.mode === 'standard'))
    calc()
  })

  window.addEventListener('load', () => {
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    modeTabs.forEach(t => t.classList.toggle('selected', t.dataset.mode === 'standard'))
    calc()
  });
  calc();
})();