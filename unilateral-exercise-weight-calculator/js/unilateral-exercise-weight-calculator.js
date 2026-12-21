(function () {
  const benchInput = document.getElementById('benchInput')
  const squatInput = document.getElementById('squatInput')
  const deadliftInput = document.getElementById('deadliftInput')
  const tableBody = document.getElementById('tableBody')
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
    const bp = parseFloat(benchInput.value)
    const sq = parseFloat(squatInput.value)
    const dl = parseFloat(deadliftInput.value)

// 比例（保守起始，约为双侧 1RM 的 30–40%）
    const suggestions = [
      {
        name: '哑铃卧推（每只）',
        base: bp,
        ratio: 0.35
      },
      {
        name: '单臂哑铃划船（每只）',
        base: dl,
        ratio: 0.30
      },
      {
        name: '保加利亚分腿蹲（每只）',
        base: sq,
        ratio: 0.30
      },
      {
        name: '单腿罗马尼亚硬拉（每只）',
        base: dl,
        ratio: 0.30
      },
      {
        name: '单臂推举（每只）',
        base: bp,
        ratio: 0.25
      }
    ]

    let html = ''
    suggestions.forEach(s => {
      if (isNaN(s.base) || s.base <= 0) {
        html += `<tr><td>${s.name}</td><td>—</td></tr>`
        return
      }
      const w = s.base * s.ratio
      html += `<tr><td>${s.name}</td><td>约 ${fmt(w, 1)} kg</td></tr>`
    })
    tableBody.innerHTML = html

    if (isNaN(bp) && isNaN(sq) && isNaN(dl)) {
      noteBox.textContent = '请输入至少一个双侧 1RM。'
    } else {
      noteBox.textContent = '以上为偏保守的起始重量，建议从弱侧能稳定完成 8–10 次的重量开始，再逐步加重。'
    }
  }

  [
    benchInput,
    squatInput,
    deadliftInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    benchInput.value = '100'
    squatInput.value = '140'
    deadliftInput.value = '180'
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()