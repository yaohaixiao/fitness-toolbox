(function () {
  const currentWeight = document.getElementById('currentWeight')
  const targetWeight = document.getElementById('targetWeight')
  const weighInHours = document.getElementById('weighInHours')
  const needCut = document.getElementById('needCut')
  const planBody = document.getElementById('planBody')
  const noteBox = document.getElementById('noteBox')
  const resetBtn = document.getElementById('resetBtn')

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function formatTimeFromNow(hours) {
    const d = new Date(Date.now() + hours * 3600 * 1000)
    const pad = n => String(n).padStart(2, '0')
    return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
  }

  function calc() {
    const cw = parseFloat(currentWeight.value)
    const tw = parseFloat(targetWeight.value)
    const totalH = parseFloat(weighInHours.value)

    if (isNaN(cw) || isNaN(tw) || isNaN(totalH) || cw <= 0 || tw <= 0 || totalH <= 0) {
      needCut.innerHTML = '— <small>kg</small>'
      planBody.innerHTML = ''
      noteBox.textContent = '请输入有效的体重和时间'
      return
    }

    const cut = cw - tw
    if (cut <= 0) {
      needCut.innerHTML = '0 <small>kg</small>'
      planBody.innerHTML = '<tr><td colspan="3" style="color:#5e7e9c;">目标体重不低于当前体重，无需减重</td></tr>'
      noteBox.textContent = '当前体重已经达到或低于目标。'
      return
    }

    needCut.innerHTML = `${fmt(cut, 1)} <small>kg</small>`

// 按减重比例给出节点
    const ratio = cut / cw
    const nodes = []

// 轻断食开始：称重前 24h 左右（若总时间足够）
    if (totalH >= 48) {
      nodes.push({
        label: '开始轻度控钠',
        hoursBefore: 72,
        advice: '减少高盐食物，饮水保持正常'
      })
      nodes.push({
        label: '开始控水',
        hoursBefore: 48,
        advice: '饮水量开始逐步减少，避免高钠'
      })
      nodes.push({
        label: '轻断食开始',
        hoursBefore: 24,
        advice: '停止固体食物，可少量流质'
      })
      nodes.push({
        label: '最后补水窗口',
        hoursBefore: 12,
        advice: '小口补水，避免大量饮水'
      })
      nodes.push({
        label: '称重前',
        hoursBefore: 2,
        advice: '基本停止饮水，保持温暖'
      })
    } else if (totalH >= 24) {
      nodes.push({
        label: '开始控钠',
        hoursBefore: 24,
        advice: '减少高盐食物，饮水正常'
      })
      nodes.push({
        label: '控水开始',
        hoursBefore: 16,
        advice: '饮水量减半，避免高钠'
      })
      nodes.push({
        label: '轻断食开始',
        hoursBefore: 10,
        advice: '停止固体食物'
      })
      nodes.push({
        label: '最后补水',
        hoursBefore: 4,
        advice: '小口补水'
      })
    } else {
      nodes.push({
        label: '控水开始',
        hoursBefore: totalH * 0.6,
        advice: '饮水量减半'
      })
      nodes.push({
        label: '轻断食开始',
        hoursBefore: totalH * 0.3,
        advice: '停止固体食物'
      })
      nodes.push({
        label: '称重前',
        hoursBefore: 1,
        advice: '停止饮水'
      })
    }

    let html = ''
    nodes.forEach(n => {
      const timePoint = formatTimeFromNow(totalH - n.hoursBefore)
      html += `<tr>
<td>${n.label}</td>
<td>${timePoint}</td>
<td>${n.advice}</td>
</tr>`
    })
    planBody.innerHTML = html

// 安全提示
    if (ratio > 0.05) {
      noteBox.textContent = `减重比例约 ${(ratio * 100).toFixed(1)}%，超过体重 5%，属于较大幅度脱水，风险较高，建议在专业指导下进行。`
    } else {
      noteBox.textContent = `减重比例约 ${(ratio * 100).toFixed(1)}%，属于常见赛前脱水范围，注意电解质和恢复。`
    }
  }

  [
    currentWeight,
    targetWeight,
    weighInHours
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    currentWeight.value = '80'
    targetWeight.value = '76'
    weighInHours.value = '48'
    calc()
  })

  window.addEventListener('load', calc)
  calc()
})()