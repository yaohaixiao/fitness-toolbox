(function () {
  const weightInput = document.getElementById('weightInput')
  const suppCards = document.getElementById('suppCards')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function fmtInt(v) {
    if (isNaN(v)) {
      return '—'
    }
    return Math.round(v).toLocaleString('en-US')
  }

  function calc() {
    const bw = parseFloat(weightInput.value)
    if (isNaN(bw) || bw <= 0) {
      suppCards.innerHTML = '<div style="color:#5e7e9c;font-size:.9rem;text-align:center;padding:.5rem;">请输入有效体重</div>'
      return
    }

// 肌酸：3–5g/天，常用 0.03g/kg 维持，或固定 5g
    const creatineMin = 3, creatineMax = 5
// 咖啡因：3–6 mg/kg
    const caffeineMin = Math.round(bw * 3), caffeineMax = Math.round(bw * 6)
// β-丙氨酸：2–5g/天，分次
    const betaMin = 2, betaMax = 5
// 蛋白质粉：按缺口 0.2–0.4 g/kg 补充
    const proteinPowderMin = fmt(bw * 0.2, 0), proteinPowderMax = fmt(bw * 0.4, 0)
// 鱼油：EPA+DHA 1–2g/天
    const fishOilMin = 1, fishOilMax = 2
// 维生素D：600–2000 IU/天（常用）
    const vitDMin = 600, vitDMax = 2000

    const cards = [
      {
        name: '💪 肌酸 (Creatine Monohydrate)',
        dose: `${creatineMin}–${creatineMax} g/天`,
        meta: `<span>时机：任意时间，每日固定</span><span>无需冲击期也可</span>`
      },
      {
        name: '☕ 咖啡因 (Caffeine)',
        dose: `${caffeineMin}–${caffeineMax} mg`,
        meta: `<span>按体重 3–6 mg/kg</span><span>训练前 30–60 分钟</span><span>睡前 8 小时避免</span>`
      },
      {
        name: '⚡ β-丙氨酸 (Beta-Alanine)',
        dose: `${betaMin}–${betaMax} g/天`,
        meta: `<span>分 2–4 次服用，减少刺痛感</span><span>需持续 4 周以上</span>`
      },
      {
        name: '🥛 蛋白质粉 (Whey/Plant)',
        dose: `${proteinPowderMin}–${proteinPowderMax} g/天`,
        meta: `<span>用于补足每日蛋白质缺口</span><span>训练后或餐间</span>`
      },
      {
        name: '🐟 鱼油 (Omega-3)',
        dose: `${fishOilMin}–${fishOilMax} g EPA+DHA/天`,
        meta: `<span>随餐服用</span><span>看成分表 EPA+DHA 含量</span>`
      },
      {
        name: '☀️ 维生素 D3',
        dose: `${vitDMin}–${vitDMax} IU/天`,
        meta: `<span>随脂肪餐服用</span><span>缺乏者需按血检调整</span>`
      }
    ]

    let html = ''
    cards.forEach(c => {
      html += `<div class="supp-card">
<div class="supp-head"><span class="supp-name">${c.name}</span><span class="supp-dose">${c.dose}</span></div>
<div class="supp-meta">${c.meta}</div>
</div>`
    })
    suppCards.innerHTML = html
  }

  weightInput.addEventListener('input', calc)
  resetBtn.addEventListener('click', () => {
    weightInput.value = '75'
    calc()
  })
  window.addEventListener('load', calc)
  calc();
})();