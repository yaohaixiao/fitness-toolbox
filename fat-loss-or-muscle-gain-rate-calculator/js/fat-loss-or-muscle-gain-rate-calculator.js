(function () {
  const currentWeight = document.getElementById('currentWeight')
  const targetWeight = document.getElementById('targetWeight')
  const speedInput = document.getElementById('speedInput')
  const goalTabs = document.querySelectorAll('#goalTabs .tag-tab')
  const weeksResult = document.getElementById('weeksResult')
  const weeklyChange = document.getElementById('weeklyChange')
  const calorieAdjust = document.getElementById('calorieAdjust')
  const stageBody = document.getElementById('stageBody')
  const resetBtn = document.getElementById('resetBtn')

  let goal = 'cut'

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
    const cw = parseFloat(currentWeight.value)
    const tw = parseFloat(targetWeight.value)
    const speedPct = parseFloat(speedInput.value)

    if (isNaN(cw) || isNaN(tw) || isNaN(speedPct) || cw <= 0 || tw <= 0 || speedPct <= 0) {
      weeksResult.innerHTML = '— <small>周</small>'
      weeklyChange.innerHTML = '— <small>kg/周</small>'
      calorieAdjust.innerHTML = '— <small>kcal/天</small>'
      stageBody.innerHTML = ''
      return
    }

// 根据目标方向确定差值
    let diff
    if (goal === 'cut') {
      diff = cw - tw // 正数表示需要减
      if (diff <= 0) {
        weeksResult.innerHTML = '0 <small>周</small>'
        weeklyChange.innerHTML = '— <small>kg/周</small>'
        calorieAdjust.innerHTML = '— <small>kcal/天</small>'
        stageBody.innerHTML = '<tr><td colspan="3" style="color:#5e7e9c;">目标体重不低于当前体重，无需减脂</td></tr>'
        return
      }
    } else {
      diff = tw - cw
      if (diff <= 0) {
        weeksResult.innerHTML = '0 <small>周</small>'
        weeklyChange.innerHTML = '— <small>kg/周</small>'
        calorieAdjust.innerHTML = '— <small>kcal/天</small>'
        stageBody.innerHTML = '<tr><td colspan="3" style="color:#5e7e9c;">目标体重不高于当前体重，无需增肌</td></tr>'
        return
      }
    }

// 每周变化 kg = 当前体重 * 速度%
    const weeklyKg = cw * (speedPct / 100)
// 预计周数
    const weeks = diff / weeklyKg
// 每日热量调整：每周变化 kg * 7700 / 7
    const dailyAdjust = weeklyKg * 7700 / 7
    const sign = goal === 'cut' ? '−' : '+'

    weeksResult.innerHTML = `${fmt(weeks, 1)} <small>周</small>`
    weeklyChange.innerHTML = `${sign}${fmt(weeklyKg, 2)} <small>kg/周</small>`
    calorieAdjust.innerHTML = `${sign}${fmtInt(dailyAdjust)} <small>kcal/天</small>`

// 阶段表：每 4 周一个节点，直到完成
    let html = ''
    const stepWeeks = 4
    let elapsed = 0
    let current = cw
    let stage = 1
    const totalWeeks = weeks

    while (elapsed < totalWeeks && stage <= 12) {
      let thisStep = Math.min(stepWeeks, totalWeeks - elapsed)
      elapsed += thisStep
      const delta = weeklyKg * thisStep
      if (goal === 'cut') {
        current -= delta
      } else {
        current += delta
      }
// 防止越过目标
      if (goal === 'cut' && current < tw) {
        current = tw
      }
      if (goal === 'bulk' && current > tw) {
        current = tw
      }

      html += `<tr>
<td>第 ${stage * 4} 周</td>
<td>${fmt(current, 1)} kg</td>
<td>${fmt(elapsed, 1)} 周</td>
</tr>`
      stage++
    }
    if (html === '') {
      html = `<tr><td>完成</td><td>${fmt(tw, 1)} kg</td><td>${fmt(totalWeeks, 1)} 周</td></tr>`
    }
    stageBody.innerHTML = html
  }

  goalTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.goal
      if (g !== goal) {
        goal = g
        goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === g))
// 切换目标时，如果当前体重和目标体重方向不匹配，不自动改数值，只重算
        calc()
      }
    })
  });

  [
    currentWeight,
    targetWeight,
    speedInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    currentWeight.value = '80'
    targetWeight.value = '75'
    speedInput.value = '0.75'
    goal = 'cut'
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'))
    calc()
  })

  window.addEventListener('load', () => {
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'cut'));
    calc();
  });
  calc();
})();