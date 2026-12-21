(function () {
  const oneRmInput = document.getElementById('oneRmInput')
  const oneRmDisplay = document.getElementById('oneRmDisplay')
  const tableBody = document.getElementById('tableBody')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function render() {
    const rm = parseFloat(oneRmInput.value)
    if (isNaN(rm) || rm <= 0) {
      oneRmDisplay.innerHTML = '— <small>kg</small>'
      tableBody.innerHTML = '<tr><td colspan="3" style="color:#5e7e9c;">请输入有效的 1RM</td></tr>'
      return
    }

    oneRmDisplay.innerHTML = `${fmt(rm, 1)} <small>kg</small>`

    const percentages = [
      50,
      55,
      60,
      65,
      70,
      75,
      80,
      85,
      90,
      95
    ]
    let html = ''
    percentages.forEach(p => {
      const w = rm * p / 100
// 反推次数：由 1RM = w*(1+reps/30) => reps = (1RM/w - 1)*30
      const estReps = Math.round((rm / w - 1) * 30)
      html += `<tr>
<td>${p}%</td>
<td>${fmt(w, 1)} kg</td>
<td>~${estReps} 次</td>
</tr>`
    })
    tableBody.innerHTML = html
  }

  oneRmInput.addEventListener('input', render)
  resetBtn.addEventListener('click', () => {
    oneRmInput.value = '100'
    render()
  })

  window.addEventListener('load', render)
  render()
})()