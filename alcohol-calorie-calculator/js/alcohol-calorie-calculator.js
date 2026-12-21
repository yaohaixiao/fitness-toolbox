(function () {
  const drinkTabs = document.querySelectorAll('#drinkTabs .tag-tab')
  const volumeInput = document.getElementById('volumeInput')
  const cupsInput = document.getElementById('cupsInput')
  const alcoholResult = document.getElementById('alcoholResult')
  const kcalResult = document.getElementById('kcalResult')
  const totalVol = document.getElementById('totalVol')
  const metabolismTime = document.getElementById('metabolismTime')
  const riceEquivalent = document.getElementById('riceEquivalent')
  const noteBox = document.getElementById('noteBox')
  const resetBtn = document.getElementById('resetBtn')

  let abv = 5

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const vol = parseFloat(volumeInput.value)
    const cups = parseFloat(cupsInput.value)
    if (isNaN(vol) || isNaN(cups) || vol <= 0 || cups < 0) {
      alcoholResult.innerHTML = '— <small>g</small>'
      kcalResult.innerHTML = '— <small>kcal</small>'
      totalVol.textContent = '—'
      metabolismTime.textContent = '—'
      riceEquivalent.textContent = '—'
      noteBox.textContent = '请输入有效的容量和杯数'
      return
    }

    const totalMl = vol * cups
// 纯酒精克数 = 总容量 ml × ABV% × 0.789 (酒精密度 g/ml)
    const alcoholG = totalMl * (abv / 100) * 0.789
// 酒精热量 = 酒精克数 × 7 kcal/g
    const kcal = alcoholG * 7
// 代谢时间 = 酒精克数 / 10g 每小时
    const hours = alcoholG / 10
// 相当于米饭（每碗约 200kcal）
    const rice = kcal / 200

    alcoholResult.innerHTML = `${fmt(alcoholG, 1)} <small>g</small>`
    kcalResult.innerHTML = `${Math.round(kcal)} <small>kcal</small>`
    totalVol.textContent = `${fmt(totalMl, 0)} ml`
    metabolismTime.textContent = `约 ${fmt(hours, 1)} 小时`
    riceEquivalent.textContent = `约 ${fmt(rice, 1)} 碗米饭`

    if (alcoholG > 40) {
      noteBox.textContent = `纯酒精 ${fmt(alcoholG, 0)}g 属于较高摄入，代谢约需 ${fmt(hours, 0)} 小时，会明显影响睡眠、恢复和训练表现。`
    } else if (alcoholG > 20) {
      noteBox.textContent = `纯酒精 ${fmt(alcoholG, 0)}g 属于中等摄入，建议避免训练前后饮酒。`
    } else {
      noteBox.textContent = `纯酒精 ${fmt(alcoholG, 0)}g 属于较低摄入，但仍会占用热量并影响恢复。`
    }
  }

  drinkTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const a = parseFloat(this.dataset.abv)
      if (a !== abv) {
        abv = a
        drinkTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.abv) === a))
        calc()
      }
    })
  })

  volumeInput.addEventListener('input', calc)
  cupsInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    volumeInput.value = '330'
    cupsInput.value = '2'
    abv = 5
    drinkTabs.forEach(t => t.classList.toggle('selected', parseFloat(t.dataset.abv) === 5))
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()