(function () {
  const weightInput = document.getElementById('weightInput')
  const currentBfInput = document.getElementById('currentBfInput')
  const targetBfInput = document.getElementById('targetBfInput')
  const weeklyFatLossInput = document.getElementById('weeklyFatLossInput')
  const fatChangeResult = document.getElementById('fatChangeResult')
  const weeksResult = document.getElementById('weeksResult')
  const curFat = document.getElementById('curFat')
  const tarFat = document.getElementById('tarFat')
  const curLean = document.getElementById('curLean')
  const tarLean = document.getElementById('tarLean')
  const curWeight = document.getElementById('curWeight')
  const tarWeight = document.getElementById('tarWeight')
  const deficitResult = document.getElementById('deficitResult')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const w = parseFloat(weightInput.value)
    const curBf = parseFloat(currentBfInput.value)
    const tarBf = parseFloat(targetBfInput.value)
    const weekly = parseFloat(weeklyFatLossInput.value)

    if (isNaN(w) || isNaN(curBf) || isNaN(tarBf) || isNaN(weekly) || w <= 0 || curBf < 3 || curBf > 70 || tarBf < 3 || tarBf > 70 || weekly <= 0) {
      fatChangeResult.innerHTML = '— <small>kg</small>'
      weeksResult.innerHTML = '— <small>周</small>';
      [
        curFat,
        tarFat,
        curLean,
        tarLean,
        curWeight,
        tarWeight
      ].forEach(el => el.textContent = '—')
      deficitResult.innerHTML = '— <small>kcal</small>'
      return
    }

    const curFatKg = w * (curBf / 100)
    const curLeanKg = w - curFatKg

// 目标体重 = 瘦体重 / (1 - 目标体脂)
    const tarWeightKg = curLeanKg / (1 - tarBf / 100)
    const tarFatKg = tarWeightKg * (tarBf / 100)

    const fatChange = curFatKg - tarFatKg // 正数=需要减脂
    fatChangeResult.innerHTML = `${fmt(Math.abs(fatChange), 1)} <small>kg</small>`

    if (fatChange <= 0) {
      weeksResult.innerHTML = '0 <small>周</small>'
      deficitResult.innerHTML = '0 <small>kcal</small>'
    } else {
      const weeks = fatChange / weekly
      weeksResult.innerHTML = `${fmt(weeks, 1)} <small>周</small>`
// 每日热量缺口 = 每周脂肪变化 × 7700 / 7
      const deficit = weekly * 7700 / 7
      deficitResult.innerHTML = `${Math.round(deficit).toLocaleString('en-US')} <small>kcal</small>`
    }

    curFat.textContent = `${fmt(curFatKg, 1)} kg`
    tarFat.textContent = `${fmt(tarFatKg, 1)} kg`
    curLean.textContent = `${fmt(curLeanKg, 1)} kg`
    tarLean.textContent = `${fmt(curLeanKg, 1)} kg`
    curWeight.textContent = `${fmt(w, 1)} kg`
    tarWeight.textContent = `${fmt(tarWeightKg, 1)} kg`
  }

  [
    weightInput,
    currentBfInput,
    targetBfInput,
    weeklyFatLossInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    currentBfInput.value = '20'
    targetBfInput.value = '12'
    weeklyFatLossInput.value = '0.5'
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()