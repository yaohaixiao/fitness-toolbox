(function () {
  const liftTabs = document.querySelectorAll('#liftTabs .tag-tab')
  const customNameGroup = document.getElementById('customNameGroup')
  const customNameInput = document.getElementById('customNameInput')
  const rmInput = document.getElementById('rmInput')
  const dateInput = document.getElementById('dateInput')
  const addBtn = document.getElementById('addBtn')
  const countResult = document.getElementById('countResult')
  const latestResult = document.getElementById('latestResult')
  const progressResult = document.getElementById('progressResult')
  const logList = document.getElementById('logList')
  const clearBtn = document.getElementById('clearBtn')
  const resetBtn = document.getElementById('resetBtn')

  const STORAGE_KEY = 'strength_progress_log_v1'

  dateInput.value = new Date().toISOString().slice(0, 10)

  let currentLift = 'squat'

// 固定动作名称映射
  const FIXED_NAMES = {
    squat: '深蹲',
    bench: '卧推',
    deadlift: '硬拉'
  }

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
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

// 获取当前动作名称
  function getCurrentName() {
    if (currentLift === 'custom') {
      return customNameInput.value.trim() || '自定义动作'
    }
    return FIXED_NAMES[currentLift]
  }

  function render() {
    const name = getCurrentName()
    const list = logs[name] || []

    countResult.textContent = list.length

    if (list.length === 0) {
      latestResult.textContent = '— kg'
      progressResult.textContent = '— kg'
      logList.innerHTML = '<div style="color:#5e7e9c;font-size:.85rem;text-align:center;padding:.5rem;">这个动作还没有记录</div>'
      return
    }

    const sorted = [ ...list ].sort((a, b) => (a.date || '').localeCompare(b.date || ''))
    const earliest = sorted[0].rm
    const latest = sorted[sorted.length - 1].rm
    const progress = latest - earliest

    latestResult.textContent = `${fmt(latest, 1)} kg`
    progressResult.textContent = `${progress >= 0 ? '+' : ''}${fmt(progress, 1)} kg`

    const desc = [ ...list ].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    let html = ''
    desc.forEach(item => {
      const idx = list.indexOf(item)
      html += `<div class="log-item">
<div>
<div class="log-main">${item.rm} kg</div>
<div class="log-sub">${item.date || '无日期'}</div>
</div>
<div style="display:flex;align-items:center;gap:.5rem;">
<span class="log-rm">${fmt(item.rm, 1)} kg</span>
<button class="remove-btn" data-idx="${idx}">删</button>
</div>
</div>`
    })
    logList.innerHTML = html

    logList.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = parseInt(this.dataset.idx)
        const name = getCurrentName()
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

// 切换动作标签
  liftTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const lift = this.dataset.lift
      if (lift === currentLift) {
        return
      }
      currentLift = lift
      liftTabs.forEach(t => t.classList.toggle('selected', t.dataset.lift === lift))

// 自定义显示名称输入框
      customNameGroup.style.display = (lift === 'custom') ? 'flex' : 'none'

// 固定动作设置默认 1RM
      if (lift !== 'custom') {
        const defaults = {
          squat: 140,
          bench: 100,
          deadlift: 180
        }
        rmInput.value = defaults[lift]
      }

      render()
    })
  })

// 自定义名称变化时重新渲染
  customNameInput.addEventListener('input', render)

  addBtn.addEventListener('click', () => {
    const name = getCurrentName()
    const rm = parseFloat(rmInput.value)
    const d = dateInput.value || new Date().toISOString().slice(0, 10)
    if (isNaN(rm) || rm <= 0) {
      return
    }
    if (!logs[name]) {
      logs[name] = []
    }
    logs[name].push({
      rm,
      d
    })
    saveLogs(logs)
    render()
  })

  clearBtn.addEventListener('click', () => {
    const name = getCurrentName()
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
      saveLogs(logs)
      render();
    }
  });

  window.addEventListener('load', render);
  render();
})();