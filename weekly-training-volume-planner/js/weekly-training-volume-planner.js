(function () {
  const totalSetsInput = document.getElementById('totalSetsInput')
  const daysInput = document.getElementById('daysInput')
  const perDayResult = document.getElementById('perDayResult')
  const tableBody = document.getElementById('tableBody')
  const resetBtn = document.getElementById('resetBtn')

// 肌群比例
  const MUSCLE_GROUPS = [
    {
      name: '🦵 腿（股四头/臀/腘绳）',
      ratio: 0.30
    },
    {
      name: '💪 推（胸/肩/三头）',
      ratio: 0.25
    },
    {
      name: '🏋️ 拉（背/二头）',
      ratio: 0.25
    },
    {
      name: '🦾 肩臂（补充）',
      ratio: 0.12
    },
    {
      name: '🧘 核心',
      ratio: 0.08
    }
  ]

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const totalSets = parseFloat(totalSetsInput.value)
    const days = parseFloat(daysInput.value)

    if (isNaN(totalSets) || isNaN(days) || totalSets <= 0 || days <= 0) {
      perDayResult.textContent = '— 组/天'
      tableBody.innerHTML = '<tr><td colspan="4" style="color:#5e7e9c;">请输入有效的总组数和天数</td></tr>'
      return
    }

    perDayResult.textContent = `${fmt(totalSets / days, 1)} 组/天`

    let html = ''
    MUSCLE_GROUPS.forEach(g => {
      const weeklySets = totalSets * g.ratio
      const perSession = weeklySets / days
      html += `<tr>
<td>${g.name}</td>
<td>${Math.round(g.ratio * 100)}%</td>
<td>${fmt(weeklySets, 1)} 组</td>
<td>${fmt(perSession, 1)} 组/次</td>
</tr>`
    })
    tableBody.innerHTML = html
  }

  totalSetsInput.addEventListener('input', calc)
  daysInput.addEventListener('input', calc)

  resetBtn.addEventListener('click', () => {
    totalSetsInput.value = '60'
    daysInput.value = '4'
    calc()
  })

  window.addEventListener('load', calc)
  calc();
})();