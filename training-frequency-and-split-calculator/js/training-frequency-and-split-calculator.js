(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const goalTabs = document.querySelectorAll('#goalTabs .tag-tab')
  const expTabs = document.querySelectorAll('#expTabs .tag-tab')
  const ageInput = document.getElementById('ageInput')
  const weightInput = document.getElementById('weightInput')
  const daysInput = document.getElementById('daysInput')
  const splitResult = document.getElementById('splitResult')
  const splitDesc = document.getElementById('splitDesc')
  const dayBody = document.getElementById('dayBody')
  const setRepResult = document.getElementById('setRepResult')
  const cardioResult = document.getElementById('cardioResult')
  const noteBox = document.getElementById('noteBox')
  const resetBtn = document.getElementById('resetBtn')

  let gender = 'male', goal = 'muscle', exp = 'beginner'

  function getSplit(days, exp, goal) {
// 根据天数和经验推荐分化
    if (exp === 'beginner') {
      if (days <= 2) {
        return {
          name: '全身训练 (2天)',
          desc: '每周 2 次全身，覆盖深蹲/推/拉/髋主导，适合建立动作基础。'
        }
      }
      if (days === 3) {
        return {
          name: '全身训练 (3天)',
          desc: '每周 3 次全身，隔天进行，恢复充分，动作学习效率高。'
        }
      }
      if (days === 4) {
        return {
          name: '上下肢分化 (2×2)',
          desc: '2 次上肢 + 2 次下肢，平衡训练量与恢复。'
        }
      }
      return {
        name: '上下肢分化 (3+1)',
        desc: '3 次全身/上下肢混合 + 1 次轻量，避免过度疲劳。'
      }
    }
    if (exp === 'intermediate') {
      if (days <= 2) {
        return {
          name: '全身训练 (2天)',
          desc: '每周 2 次全身，覆盖深蹲/推/拉/髋主导动作。'
        }
      }
      if (days === 3) {
        return {
          name: '全身训练 或 推拉腿 (3天)',
          desc: '3 天全身或 PPL 循环，动作模式均衡。'
        }
      }
      if (days === 4) {
        return {
          name: '上下肢分化 (2×2)',
          desc: '每周 2 次上肢 + 2 次下肢，大肌群频率 2 次/周。'
        }
      }
      if (days === 5) {
        return {
          name: '推拉腿 + 上下肢 (5天)',
          desc: 'PPL 循环 + 2 天上下肢补充，注意疲劳管理。'
        }
      }
      return {
        name: '推拉腿 (6天)',
        desc: 'PPL ×2，每周每肌群 2 次，适合时间充裕、恢复良好的中级训练者。'
      }
    }
// advanced
    if (days <= 2) {
      return {
        name: '全身训练 (高频强度)',
        desc: '每周 2 次全身，用高强度和动作选择保证刺激。'
      }
    }
    if (days === 3) {
      return {
        name: '推拉腿 (3天)',
        desc: 'PPL 每周 3 次，可配合高低强度交替。'
      }
    }
    if (days === 4) {
      return {
        name: '上下肢分化 (2×2) 或 PPL + 1',
        desc: '上下肢各 2 次，或 PPL + 1 次弱项补强。'
      }
    }
    if (days === 5) {
      return {
        name: '推拉腿 + 上下肢 (5天)',
        desc: 'PPL + UL，兼顾频率与专项补强。'
      }
    }
    return {
      name: '推拉腿 (6天) 或 PPL 变式',
      desc: 'PPL ×2 或按弱项调整，每周每肌群 2–3 次，注意恢复与周期化。'
    }
  }

  function getDaysPlan(days, exp, goal) {
// 返回每天重点和参考动作
    const plans = []
    if (exp === 'beginner' && days <= 3) {
      for (let i = 1; i <= days; i++) {
        plans.push({
          day: `第 ${i} 天`,
          focus: '全身',
          exercises: '深蹲 / 卧推 / 划船 / 罗马尼亚硬拉 / 推举'
        })
      }
      return plans
    }
    if (days === 4 && exp !== 'advanced') {
      plans.push({
        day: '第 1 天',
        focus: '上肢 A',
        exercises: '卧推 / 划船 / 推举 / 引体向上'
      })
      plans.push({
        day: '第 2 天',
        focus: '下肢 A',
        exercises: '深蹲 / 罗马尼亚硬拉 / 腿举 / 提踵'
      })
      plans.push({
        day: '第 3 天',
        focus: '上肢 B',
        exercises: '上斜卧推 / 下拉 / 侧平举 / 二头三头'
      })
      plans.push({
        day: '第 4 天',
        focus: '下肢 B',
        exercises: '硬拉 / 前蹲 / 臀推 / 核心'
      })
      return plans
    }
    if (days === 5) {
      plans.push({
        day: '第 1 天',
        focus: '推',
        exercises: '卧推 / 推举 / 上斜 / 三头'
      })
      plans.push({
        day: '第 2 天',
        focus: '拉',
        exercises: '硬拉 / 划船 / 引体 / 二头'
      })
      plans.push({
        day: '第 3 天',
        focus: '腿',
        exercises: '深蹲 / 腿举 / 罗马尼亚硬拉 / 提踵'
      })
      plans.push({
        day: '第 4 天',
        focus: '上肢',
        exercises: '卧推 / 划船 / 侧平举 / 手臂'
      })
      plans.push({
        day: '第 5 天',
        focus: '下肢',
        exercises: '硬拉 / 前蹲 / 臀推 / 核心'
      })
      return plans
    }
    if (days >= 6) {
      plans.push({
        day: '第 1 天',
        focus: '推 A',
        exercises: '卧推 / 推举 / 三头'
      })
      plans.push({
        day: '第 2 天',
        focus: '拉 A',
        exercises: '硬拉 / 划船 / 二头'
      })
      plans.push({
        day: '第 3 天',
        focus: '腿 A',
        exercises: '深蹲 / 腿举 / 提踵'
      })
      plans.push({
        day: '第 4 天',
        focus: '推 B',
        exercises: '上斜 / 侧平举 / 三头'
      })
      plans.push({
        day: '第 5 天',
        focus: '拉 B',
        exercises: '引体 / 下拉 / 二头'
      })
      plans.push({
        day: '第 6 天',
        focus: '腿 B',
        exercises: '前蹲 / 臀推 / 核心'
      })
      return plans
    }
// 3天 PPL
    plans.push({
      day: '第 1 天',
      focus: '推',
      exercises: '卧推 / 推举 / 三头'
    })
    plans.push({
      day: '第 2 天',
      focus: '拉',
      exercises: '硬拉 / 划船 / 二头'
    })
    plans.push({
      day: '第 3 天',
      focus: '腿',
      exercises: '深蹲 / 腿举 / 提踵'
    })
    return plans
  }

  function getSetRep(goal, exp) {
    if (goal === 'strength') {
      return '大重量 3–5 组 × 3–6 次，RPE 7–9，组间休息 3–5 分钟'
    }
    if (goal === 'muscle') {
      if (exp === 'beginner') {
        return '3 组 × 8–12 次，RPE 7–8，组间休息 90–120 秒'
      }
      return '3–4 组 × 6–12 次，RPE 7–9，组间休息 90–180 秒'
    }
    return '3 组 × 10–15 次，RPE 7–8，组间休息 60–90 秒，可配合超级组'
  }

  function getCardio(goal, age, exp) {
    let base = '每周 2–3 次有氧，每次 20–30 分钟中等强度（Zone 2）。'
    if (goal === 'fatloss') {
      base = '每周 3–4 次有氧，每次 30–40 分钟 Zone 2，可加 1–2 次 HIIT。'
    }
    if (age >= 50) {
      base += ' 年龄较大，注意热身和低冲击有氧（快走/骑行/游泳）。'
    }
    if (exp === 'beginner') {
      base += ' 初期以低强度为主，逐步增加。'
    }
    base += ' 睡眠 7–9 小时，训练日保证碳水与蛋白质。'
    return base
  }

  function calc() {
    const age = parseFloat(ageInput.value)
    const w = parseFloat(weightInput.value)
    const days = parseInt(daysInput.value)

    if (isNaN(age) || isNaN(w) || isNaN(days) || age < 14 || age > 90 || w <= 0 || days < 2 || days > 7) {
      splitResult.textContent = '—'
      splitDesc.textContent = '—'
      dayBody.innerHTML = ''
      setRepResult.textContent = '—'
      cardioResult.textContent = '—'
      noteBox.textContent = '请输入有效年龄、体重和训练天数'
      return
    }

    const rec = getSplit(days, exp, goal)
    splitResult.textContent = rec.name
    splitDesc.textContent = rec.desc

    const plans = getDaysPlan(days, exp, goal)
    let html = ''
    plans.forEach(p => {
      html += `<tr><td>${p.day}</td><td>${p.focus}</td><td>${p.exercises}</td></tr>`
    })
    dayBody.innerHTML = html

    setRepResult.textContent = getSetRep(goal, exp)
    cardioResult.textContent = getCardio(goal, age, exp)

// 个性化提示
    let tips = []
    if (age >= 50) {
      tips.push('年龄 ≥50：注意关节热身，避免过多跳跃和极限重量')
    }
    if (w >= 90 && goal === 'fatloss') {
      tips.push('体重较大：优先低冲击有氧，力量训练以复合动作为主')
    }
    if (exp === 'beginner') {
      tips.push('初级：前 4–6 周以动作模式和轻重量为主')
    }
    if (goal === 'strength') {
      tips.push('力量目标：主项安排在训练日开头，保证充分休息')
    }
    noteBox.textContent = tips.length ? tips.join('；') : '按计划执行，逐步增加训练量，注意恢复。'
  }

  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== gender) {
        gender = g
        genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === g))
        calc()
      }
    })
  })
  goalTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.goal
      if (g !== goal) {
        goal = g
        goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === g))
        calc()
      }
    })
  })
  expTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const e = this.dataset.exp
      if (e !== exp) {
        exp = e
        expTabs.forEach(t => t.classList.toggle('selected', t.dataset.exp === e))
        calc()
      }
    })
  });

  [
    ageInput,
    weightInput,
    daysInput
  ].forEach(i => i.addEventListener('input', calc))

  resetBtn.addEventListener('click', () => {
    ageInput.value = '30'
    weightInput.value = '75'
    daysInput.value = '4';
    gender = 'male';
    goal = 'muscle';
    exp = 'beginner';
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === 'male'));
    goalTabs.forEach(t => t.classList.toggle('selected', t.dataset.goal === 'muscle'));
    expTabs.forEach(t => t.classList.toggle('selected', t.dataset.exp === 'beginner'));
    calc();
  });

  window.addEventListener('load', calc);
  calc();
})();