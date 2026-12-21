(function () {
  const ageInput = document.getElementById('ageInput')
  const restInput = document.getElementById('restInput')
  const maxHrResult = document.getElementById('maxHrResult')
  const hrrResult = document.getElementById('hrrResult')
  const zoneList = document.getElementById('zoneList')
  const resetBtn = document.getElementById('resetBtn')

  const ZONES = [
    {
      name: 'Zone 1 · 恢复',
      low: 50,
      high: 60,
      color: '#8ba6c1',
      desc: '轻松恢复、热身、促进血液循环'
    },
    {
      name: 'Zone 2 · 有氧基础',
      low: 60,
      high: 70,
      color: '#2d9e7c',
      desc: '燃脂、耐力基础、低强度长时间'
    },
    {
      name: 'Zone 3 · 节奏',
      low: 70,
      high: 80,
      color: '#3b9e5a',
      desc: '中等强度、有氧耐力提升'
    },
    {
      name: 'Zone 4 · 乳酸阈值',
      low: 80,
      high: 90,
      color: '#c98a2b',
      desc: '高强度、提升无氧阈值与配速'
    },
    {
      name: 'Zone 5 · 最大强度',
      low: 90,
      high: 100,
      color: '#c0563a',
      desc: '间歇冲刺、最大摄氧量与爆发力'
    }
  ]

  function fmt(v, d = 0) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function calc() {
    const age = parseFloat(ageInput.value)
    const rest = parseFloat(restInput.value)
    if (isNaN(age) || isNaN(rest) || age <= 0 || rest <= 0 || age > 100 || rest > 120) {
      maxHrResult.innerHTML = '— <small>bpm</small>'
      hrrResult.innerHTML = '— <small>bpm</small>'
      zoneList.innerHTML = ''
      return
    }

    const maxHr = 220 - age
    const hrr = maxHr - rest

    maxHrResult.innerHTML = `${fmt(maxHr, 0)} <small>bpm</small>`
    hrrResult.innerHTML = `${fmt(hrr, 0)} <small>bpm</small>`

    let html = ''
    ZONES.forEach(z => {
      const lowHr = rest + hrr * (z.low / 100)
      const highHr = rest + hrr * (z.high / 100)
      const width = z.high - z.low
      html += `<div class="zone-item">
<div class="zone-head">
<span class="zone-name">${z.name}</span>
<span class="zone-range">${fmt(lowHr, 0)} – ${fmt(highHr, 0)} bpm</span>
</div>
<div class="zone-desc">${z.desc}</div>
<div class="zone-bar"><div class="zone-bar-fill" style="width:${width}%;background:${z.color};"></div></div>
</div>`
    })
    zoneList.innerHTML = html
  }

  ageInput.addEventListener('input', calc)
  restInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    ageInput.value = '30'
    restInput.value = '60'
    calc()
  })
  window.addEventListener('load', calc)
  calc()
})()