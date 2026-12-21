(function () {
  const LIFT_DEFAULTS = {
    bench: {
      name: '卧推',
      icon: '💪',
      weight: 100,
      reps: 5
    },
    squat: {
      name: '深蹲',
      icon: '🦵',
      weight: 140,
      reps: 5
    },
    deadlift: {
      name: '硬拉',
      icon: '🏋️‍♂️',
      weight: 180,
      reps: 5
    }
  }

  let currentLift = 'bench'

  const liftData = {
    bench: {
      weight: 100,
      reps: 5
    },
    squat: {
      weight: 140,
      reps: 5
    },
    deadlift: {
      weight: 180,
      reps: 5
    }
  }

  const liftTabs = document.querySelectorAll('.lift-tab')
  const weightInput = document.getElementById('weightInput')
  const repsInput = document.getElementById('repsInput')
  const oneRmLabel = document.getElementById('oneRmLabel')
  const oneRmResult = document.getElementById('oneRmResult')
  const rangeResult = document.getElementById('rangeResult')
  const percentageTableBody = document.getElementById('percentageTableBody')
  const summaryItems = document.querySelectorAll('.summary-item')
  const summaryBench = document.getElementById('summaryBench')
  const summarySquat = document.getElementById('summarySquat')
  const summaryDeadlift = document.getElementById('summaryDeadlift')
  const tabBenchRm = document.getElementById('tabBenchRm')
  const tabSquatRm = document.getElementById('tabSquatRm')
  const tabDeadliftRm = document.getElementById('tabDeadliftRm')
  const resetBtn = document.getElementById('resetBtn')

  function formatNumber(value, decimals = 1) {
    if (isNaN(value) || value === null || value === undefined) {
      return '—'
    }
    const rounded = Number(value.toFixed(decimals))
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return rounded.toString()
  }

  function calculate1RM(weight, reps) {
    if (weight <= 0 || reps <= 0) {
      return 0
    }
    if (reps === 1) {
      return weight
    }
    return weight * (1 + reps / 30)
  }

  function getLift1RM(lift) {
    const d = liftData[lift]
    return calculate1RM(d.weight, d.reps)
  }

  function updateSummaries() {
    const benchRm = getLift1RM('bench')
    const squatRm = getLift1RM('squat')
    const deadliftRm = getLift1RM('deadlift')

    summaryBench.innerHTML = benchRm > 0 ? `${formatNumber(benchRm, 1)} <small>kg</small>` : '— <small>kg</small>'
    summarySquat.innerHTML = squatRm > 0 ? `${formatNumber(squatRm, 1)} <small>kg</small>` : '— <small>kg</small>'
    summaryDeadlift.innerHTML = deadliftRm > 0 ? `${formatNumber(deadliftRm, 1)} <small>kg</small>` : '— <small>kg</small>'

    tabBenchRm.textContent = benchRm > 0 ? formatNumber(benchRm, 1) + 'kg' : '—'
    tabSquatRm.textContent = squatRm > 0 ? formatNumber(squatRm, 1) + 'kg' : '—'
    tabDeadliftRm.textContent = deadliftRm > 0 ? formatNumber(deadliftRm, 1) + 'kg' : '—'

    summaryItems.forEach(item => {
      item.classList.toggle('active', item.dataset.summary === currentLift)
    })
  }

  function generatePercentageTable(oneRm) {
    if (oneRm <= 0) {
      percentageTableBody.innerHTML = ''
      return
    }
    const percentages = [
      95,
      90,
      85,
      80,
      75,
      70,
      65,
      60
    ]
    let html = ''
    for (const pct of percentages) {
      const w = oneRm * (pct / 100)
      const estReps = Math.round((oneRm / w - 1) * 30)
      const repsDisplay = estReps >= 1 && estReps <= 20 ? `~${estReps}次` : ''
      html += `<tr>
                    <td>${pct}% ${repsDisplay ? `<span style="color:#5e7e9c;font-size:0.8rem;margin-left:0.3rem;">(${repsDisplay})</span>` : ''}</td>
                    <td>${formatNumber(w, 1)}</td>
                </tr>`
    }
    percentageTableBody.innerHTML = html
  }

  function updateCurrentLiftDisplay() {
    const config = LIFT_DEFAULTS[currentLift]
    const d = liftData[currentLift]

    oneRmLabel.textContent = `🔹 ${config.name} 1RM`

    weightInput.value = d.weight
    repsInput.value = d.reps

    const oneRm = calculate1RM(d.weight, d.reps)

    if (oneRm <= 0) {
      oneRmResult.innerHTML = '— <small>kg</small>'
      rangeResult.innerHTML = '— <small>kg</small>'
      percentageTableBody.innerHTML = ''
    } else {
      oneRmResult.innerHTML = `${formatNumber(oneRm, 1)} <small>kg</small>`
      const low = oneRm * 0.95
      const high = oneRm * 1.05
      rangeResult.innerHTML = `${formatNumber(low, 1)} ~ ${formatNumber(high, 1)} <small>kg</small>`
      generatePercentageTable(oneRm)
    }

    updateSummaries()
  }

  function switchLift(lift) {
    liftData[currentLift].weight = parseFloat(weightInput.value) || 0
    liftData[currentLift].reps = parseFloat(repsInput.value) || 0

    currentLift = lift

    liftTabs.forEach(tab => {
      tab.classList.toggle('selected', tab.dataset.lift === lift)
    })

    updateCurrentLiftDisplay()
  }

  function handleInputChange() {
    liftData[currentLift].weight = parseFloat(weightInput.value) || 0
    liftData[currentLift].reps = parseFloat(repsInput.value) || 0
    updateCurrentLiftDisplay()
  }

  function resetToDefault() {
    for (const lift in LIFT_DEFAULTS) {
      liftData[lift].weight = LIFT_DEFAULTS[lift].weight
      liftData[lift].reps = LIFT_DEFAULTS[lift].reps
    }
    currentLift = 'bench'
    liftTabs.forEach(tab => {
      tab.classList.toggle('selected', tab.dataset.lift === 'bench')
    })
    updateCurrentLiftDisplay()
  }

  liftTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      if (this.dataset.lift !== currentLift) {
        switchLift(this.dataset.lift)
      }
    })
  })

  summaryItems.forEach(item => {
    item.addEventListener('click', function () {
      const lift = this.dataset.summary
      if (lift !== currentLift) {
        switchLift(lift)
      }
    })
  })

  weightInput.addEventListener('input', handleInputChange)
  repsInput.addEventListener('input', handleInputChange)
  resetBtn.addEventListener('click', resetToDefault)

  window.addEventListener('load', resetToDefault);
  updateCurrentLiftDisplay();
})();