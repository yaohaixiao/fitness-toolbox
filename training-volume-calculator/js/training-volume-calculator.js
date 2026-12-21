(function () {
  const exerciseName = document.getElementById('exerciseName')
  const weightInput = document.getElementById('weightInput')
  const repsInput = document.getElementById('repsInput')
  const setsInput = document.getElementById('setsInput')
  const addSetBtn = document.getElementById('addSetBtn')
  const liftList = document.getElementById('liftList')
  const totalVolume = document.getElementById('totalVolume')
  const totalReps = document.getElementById('totalReps')
  const bestRmResult = document.getElementById('bestRmResult')
  const resetBtn = document.getElementById('resetBtn')

  let lifts = [] // {name, weight, reps, sets}

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function epley(w, r) {
    if (w <= 0 || r <= 0) {
      return 0
    }
    if (r === 1) {
      return w
    }
    return w * (1 + r / 30)
  }

  function render() {
    let totalVol = 0, totalR = 0, bestRm = 0
    let html = ''
    lifts.forEach((lift, idx) => {
      const vol = lift.weight * lift.reps * lift.sets
      const reps = lift.reps * lift.sets
      const rm = epley(lift.weight, lift.reps)
      totalVol += vol
      totalR += reps
      if (rm > bestRm) {
        bestRm = rm
      }
      html += `<div class="lift-item">
<div class="lift-head">
<span class="lift-name">${lift.name}</span>
<button class="remove-btn" data-idx="${idx}">移除</button>
</div>
<div class="lift-summary">${lift.weight}kg × ${lift.reps}次 × ${lift.sets}组 · 容量 ${fmt(vol)}kg · 估算1RM ${fmt(rm)}kg</div>
</div>`
    })
    liftList.innerHTML = html || '<div style="color:#5e7e9c;font-size:.9rem;text-align:center;padding:.5rem;">还没有添加动作</div>'
    totalVolume.textContent = fmt(totalVol) + ' kg'
    totalReps.textContent = Math.round(totalR) + ' 次'
    bestRmResult.innerHTML = bestRm > 0 ? `${fmt(bestRm)} <small>kg</small>` : '— <small>kg</small>'

    liftList.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const i = parseInt(this.dataset.idx)
        lifts.splice(i, 1)
        render()
      })
    })
  }

  addSetBtn.addEventListener('click', () => {
    const name = exerciseName.value.trim() || '动作'
    const w = parseFloat(weightInput.value) || 0
    const r = parseFloat(repsInput.value) || 0
    const s = parseFloat(setsInput.value) || 0
    if (w <= 0 || r <= 0 || s <= 0) {
      return
    }
    lifts.push({
      name,
      weight: w,
      reps: r,
      sets: s
    })
    render()
  })

  resetBtn.addEventListener('click', () => {
    lifts = []
    render()
    exerciseName.value = '深蹲'
    weightInput.value = '100'
    repsInput.value = '5'
    setsInput.value = '3'
  })

  window.addEventListener('load', () => {
    lifts = [
      {
        name: '深蹲',
        weight: 100,
        reps: 5,
        sets: 3
      }
    ];
    render();
  });
  render();
})();