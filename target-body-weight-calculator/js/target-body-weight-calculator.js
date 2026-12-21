(function () {
  const weightInput = document.getElementById('weightInput')
  const currentBfInput = document.getElementById('currentBfInput')
  const targetBfInput = document.getElementById('targetBfInput')
  const targetWeightResult = document.getElementById('targetWeightResult')
  const weightChangeResult = document.getElementById('weightChangeResult')
  const curWeight = document.getElementById('curWeight')
  const tarWeight = document.getElementById('tarWeight')
  const curFat = document.getElementById('curFat')
  const tarFat = document.getElementById('tarFat')
  const curLean = document.getElementById('curLean')
  const tarLean = document.getElementById('tarLean')
  const noteBox = document.getElementById('noteBox')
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

    if (isNaN(w) || isNaN(curBf) || isNaN(tarBf) || w <= 0 || curBf < 0 || curBf > 70 || tarBf < 0 || tarBf > 70) {
      targetWeightResult.innerHTML = '— <small>kg</small>'
      weightChangeResult.innerHTML = '— <small>kg</small>'
      curWeight.textContent = '—'
      tarWeight.textContent = '—'
      curFat.textContent = '—'
      tarFat.textContent = '—'
      curLean.textContent = '—'
      tarLean.textContent = '—'
      noteBox.textContent = '请输入有效的体重和体脂率'
      return
    }

// 当前脂肪和瘦体重
    const curFatKg = w * (curBf / 100)
    const curLeanKg = w - curFatKg

// 目标体重 = 瘦体重 / (1 - 目标体脂)
    const tarWeightKg = curLeanKg / (1 - tarBf / 100)
    const tarFatKg = tarWeightKg * (tarBf / 100)
    const change = tarWeightKg - w

    targetWeightResult.innerHTML = `${fmt(tarWeightKg, 1)} <small>kg</small>`
    const sign = change >= 0 ? '+' : ''
    weightChangeResult.innerHTML = `${sign}${fmt(change, 1)} <small>kg</small>`

    curWeight.textContent = `${fmt(w, 1)} kg`
    tarWeight.textContent = `${fmt(tarWeightKg, 1)} kg`
    curFat.textContent = `${fmt(curFatKg, 1)} kg`
    tarFat.textContent = `${fmt(tarFatKg, 1)} kg`
    curLean.textContent = `${fmt(curLeanKg, 1)} kg`
    tarLean.textContent = `${fmt(curLeanKg, 1)} kg`

    if (change < 0) {
      noteBox.textContent = `需要减掉约 ${fmt(Math.abs(change), 1)} kg 体重（其中脂肪约 ${fmt(curFatKg - tarFatKg, 1)} kg，瘦体重假设不变）。`
    } else if (change > 0) {
      noteBox.textContent = `需要增加约 ${fmt(change, 1)} kg 体重（其中脂肪约 ${fmt(tarFatKg - curFatKg, 1)} kg，瘦体重假设不变）。`
    } else {
      noteBox.textContent = '当前体脂率已经等于目标体脂率。'
    }
  }

  [
    weightInput,
    currentBfInput,
    targetBfInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    weightInput.value = '80'
    currentBfInput.value = '20'
    targetBfInput.value = '12'
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()