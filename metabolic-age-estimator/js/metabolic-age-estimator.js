(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const bmrResult = document.getElementById('bmrResult')
  const metAgeResult = document.getElementById('metAgeResult')
  const categoryBadge = document.getElementById('categoryBadge')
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
    const h = parseFloat(heightInput.value)

    if (isNaN(age) || isNaN(w) || isNaN(h) || age <= 0 || w <= 0 || h <= 0) {
      bmrResult.innerHTML = '— <small>kcal</small>'
      metAgeResult.innerHTML = '— <small>岁</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      return
    }

    const bmr = gender === 'male' ? 10 * w + 6.25 * h - 5 * age + 5 : 10 * w + 6.25 * h - 5 * age - 161
    bmrResult.innerHTML = `${Math.round(bmr).toLocaleString('en-US')} <small>kcal</small>`

// 反推代谢年龄：10w+6.25h-5*ageMet+(5或-161)=bmr
    const offset = gender === 'male' ? 5 : -161
    const ageMet = (10 * w + 6.25 * h + offset - bmr) / 5
    metAgeResult.innerHTML = `${fmt(ageMet, 1)} <small>岁</small>`

    const diff = ageMet - age
    let name, color
    if (diff < -5) {
      name = '代谢更年轻'
      color = '#2d9e7c'
    } else if (diff < 0) {
      name = '略年轻'
      color = '#3b9e5a'
    } else if (diff < 5) {
      name = '接近实际年龄'
      color = '#c98a2b'
    } else {
      name = '代谢偏老'
      color = '#c0563a'
    }
    categoryBadge.textContent = `${name} (${diff > 0 ? '+' : ''}${fmt(diff, 1)} 岁)`
    categoryBadge.style.backgroundColor = color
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
  });

  [
    ageInput,
    weightInput,
    heightInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    ageInput.value = '30'
    weightInput.value = '75'
    heightInput.value = '175'
    gender = 'male'
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'))
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()