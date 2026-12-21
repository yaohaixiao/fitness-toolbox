(function () {
  const inputs = {
    waist: {
      before: document.getElementById('waistBefore'),
      after: document.getElementById('waistAfter')
    },
    hip: {
      before: document.getElementById('hipBefore'),
      after: document.getElementById('hipAfter')
    },
    arm: {
      before: document.getElementById('armBefore'),
      after: document.getElementById('armAfter')
    },
    thigh: {
      before: document.getElementById('thighBefore'),
      after: document.getElementById('thighAfter')
    }
  }
  const tableBody = document.getElementById('tableBody')
  const resetBtn = document.getElementById('resetBtn')

  const labels = {
    waist: '腰围',
    hip: '臀围',
    arm: '臂围',
    thigh: '腿围'
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    let html = ''
    Object.keys(inputs).forEach(key => {
      const b = parseFloat(inputs[key].before.value)
      const a = parseFloat(inputs[key].after.value)
      let changeText = '—', pctText = '—', cls = ''
      if (!isNaN(b) && !isNaN(a) && b > 0) {
        const change = a - b
        const pct = change / b * 100
        changeText = `${change > 0 ? '+' : ''}${fmt(change, 1)} cm`
        pctText = `${pct > 0 ? '+' : ''}${fmt(pct, 1)}%`
        cls = change > 0 ? 'positive' : (change < 0 ? 'negative' : '')
      }
      html += `<tr>
<td>${labels[key]}</td>
<td class="${cls}">${changeText}</td>
<td class="${cls}">${pctText}</td>
</tr>`
    })
    tableBody.innerHTML = html
  }

  Object.keys(inputs).forEach(key => {
    inputs[key].before.addEventListener('input', calc)
    inputs[key].after.addEventListener('input', calc)
  })

  resetBtn.addEventListener('click', () => {
    inputs.waist.before.value = '90'
    inputs.waist.after.value = '85'
    inputs.hip.before.value = '100'
    inputs.hip.after.value = '98'
    inputs.arm.before.value = '35'
    inputs.arm.after.value = '36'
    inputs.thigh.before.value = '58'
    inputs.thigh.after.value = '59'
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()