(function () {
  const liftName = document.getElementById('liftName')
  const weightInput = document.getElementById('weightInput')
  const repsInput = document.getElementById('repsInput')
  const dateInput = document.getElementById('dateInput')
  const addBtn = document.getElementById('addBtn')
  const countResult = document.getElementById('countResult')
  const bestRmResult = document.getElementById('bestRmResult')
  const logList = document.getElementById('logList')
  const clearBtn = document.getElementById('clearBtn')
  const resetBtn = document.getElementById('resetBtn')

  const STORAGE_KEY = 'workout_1rm_log_v1'

// 默认日期为今天
  dateInput.value = new Date().toISOString().slice(0, 10)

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

  function loadLogs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch (e) {
      return {}
    }
  }

  function saveLogs(logs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
    } catch (e) {
    }
  }

  let logs = loadLogs()

  function render() {
    const name = liftName.value.trim() || '未命名动作'
    const list = logs[name] || []

    countResult.textContent = list.length

// 最高1RM
    let best = 0
    list.forEach(item => {
      const rm = epley(item.weight, item.reps)
      if (rm > best) {
        best = rm
      }
    })
    bestRmResult.textContent = best > 0 ? `${fmt(best)} kg` : '— kg'

    if (list.length === 0) {
      logList.innerHTML = '<div style="color:#5e7e9c;font-size:.85rem;text-align:center;padding:.5rem;">这个动作还没有记录</div>'
      return
    }

// 按日期倒序显示
    const sorted = [ ...list ].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    let html = ''
    sorted.forEach((item, idx) => {
      const rm = epley(item.weight, item.reps)
      const origIdx = list.indexOf(item)
      html += `<div class="log-item">
<div>
<div class="log-main">${item.weight} kg × ${item.reps} 次</div>
<div class="log-sub">${item.date || '无日期'} · 估算 1RM ${fmt(rm)} kg</div>
</div>
<div style="display:flex;align-items:center;gap:.5rem;">
<span class="log-rm">${fmt(rm)} kg</span>
<button class="remove-btn" data-idx="${origIdx}">删</button>
</div>
</div>`
    })
    logList.innerHTML = html

    logList.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = parseInt(this.dataset.idx)
        const name = liftName.value.trim() || '未命名动作'
        if (logs[name]) {
          logs[name].splice(idx, 1)
          if (logs[name].length === 0) {
            delete logs[name]
          }
          saveLogs(logs)
          render()
        }
      })
    })
  }

  addBtn.addEventListener('click', () => {
    const name = liftName.value.trim() || '未命名动作'
    const w = parseFloat(weightInput.value)
    const r = parseFloat(repsInput.value)
    const d = dateInput.value || new Date().toISOString().slice(0, 10)
    if (isNaN(w) || isNaN(r) || w <= 0 || r <= 0) {
      return
    }

    if (!logs[name]) {
      logs[name] = []
    }
    logs[name].push({
      weight: w,
      reps: r,
      date: d
    })
    saveLogs(logs)
    render()
  })

  liftName.addEventListener('input', render)

  clearBtn.addEventListener('click', () => {
    const name = liftName.value.trim() || '未命名动作'
    if (logs[name]) {
      if (confirm(`确定清空「${name}」的全部记录？`)) {
        delete logs[name]
        saveLogs(logs)
        render()
      }
    }
  })

  resetBtn.addEventListener('click', () => {
    if (confirm('确定清空所有动作的全部记录？')) {
      logs = {}
      saveLogs(logs);
      render();
    }
  });

  window.addEventListener('load', render);
  render();
})();