(function () {
  const cmInput = document.getElementById('cmInput')
  const ftInput = document.getElementById('ftInput')
  const inInput = document.getElementById('inInput')
  const ftInResult = document.getElementById('ftInResult')
  const cmResult = document.getElementById('cmResult')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function updateFromCm() {
    const cm = parseFloat(cmInput.value)
    if (isNaN(cm) || cm <= 0) {
      ftInResult.innerHTML = '— <small>ft/in</small>'
      return
    }
    const totalIn = cm / 2.54
    const ft = Math.floor(totalIn / 12)
    const inch = totalIn - ft * 12
    ftInResult.innerHTML = `${ft} ft ${fmt(inch, 1)} in`
// 同步更新 ft/in 输入
    ftInput.value = ft
    inInput.value = fmt(inch, 1)
  }

  function updateFromFtIn() {
    const ft = parseFloat(ftInput.value) || 0
    const inch = parseFloat(inInput.value) || 0
    if (ft < 0 || inch < 0) {
      cmResult.innerHTML = '— <small>cm</small>'
      return
    }
    const totalIn = ft * 12 + inch
    const cm = totalIn * 2.54
    cmResult.innerHTML = `${fmt(cm, 1)} <small>cm</small>`
// 同步更新 cm 输入
    cmInput.value = fmt(cm, 1)
  }

  cmInput.addEventListener('input', updateFromCm)
  ftInput.addEventListener('input', updateFromFtIn)
  inInput.addEventListener('input', updateFromFtIn)

  resetBtn.addEventListener('click', () => {
    cmInput.value = '175'
    ftInput.value = '5'
    inInput.value = '8.9'
    updateFromCm()
    updateFromFtIn()
  })

  window.addEventListener('load', () => {
    updateFromCm()
    updateFromFtIn()
  })
  updateFromCm()
  updateFromFtIn()
})()