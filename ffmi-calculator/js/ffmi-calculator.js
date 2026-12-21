(function () {
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const bodyFatInput = document.getElementById('bodyFatInput')
  const genderTabs = document.querySelectorAll('.gender-tab')

  const ffmResult = document.getElementById('ffmResult')
  const ffmiResult = document.getElementById('ffmiResult')
  const adjustedFfmiResult = document.getElementById('adjustedFfmiResult')
  const categoryBadge = document.getElementById('categoryBadge')
  const categoryDisplay = document.getElementById('categoryDisplay')
  const resetBtn = document.getElementById('resetBtn')

  // 当前性别
  let currentGender = 'male'

  function formatNumber(value, decimals = 2) {
    if (isNaN(value) || value === null || value === undefined) {
      return '—'
    }
    const rounded = Number(value.toFixed(decimals))
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return rounded.toString()
  }

  function getFFMICategory(ffmi, gender) {
    if (isNaN(ffmi)) {
      return '—'
    }
    if (gender === 'male') {
      if (ffmi < 18) {
        return '偏低'
      }
      if (ffmi < 20) {
        return '平均'
      }
      if (ffmi < 22) {
        return '良好'
      }
      if (ffmi < 23) {
        return '优秀'
      }
      if (ffmi < 24) {
        return '精英'
      }
      if (ffmi < 26) {
        return '顶级'
      }
      return '超凡 (可能非自然)'
    } else {
      if (ffmi < 14) {
        return '偏低'
      }
      if (ffmi < 16) {
        return '平均'
      }
      if (ffmi < 18) {
        return '良好'
      }
      if (ffmi < 19) {
        return '优秀'
      }
      if (ffmi < 20) {
        return '精英'
      }
      if (ffmi < 21) {
        return '顶级'
      }
      return '超凡 (可能非自然)'
    }
  }

  function getCategoryColor(category) {
    const map = {
      '偏低': '#8ba6c1',
      '平均': '#2d7fc1',
      '良好': '#2d9e7c',
      '优秀': '#3b9e5a',
      '精英': '#c98a2b',
      '顶级': '#b8563a',
      '超凡 (可能非自然)': '#9e3b3b'
    }
    return map[category] || '#1a4a76'
  }

  function calculateFFMI() {
    let weight = parseFloat(weightInput.value)
    let heightCm = parseFloat(heightInput.value)
    let bodyFat = parseFloat(bodyFatInput.value)

    if (isNaN(weight) || isNaN(heightCm) || isNaN(bodyFat) ||
      weight <= 0 || heightCm <= 0 || bodyFat < 0 || bodyFat > 70) {
      ffmResult.innerHTML = '— <small>kg</small>'
      ffmiResult.innerHTML = '— <small>kg/m²</small>'
      adjustedFfmiResult.innerHTML = '— <small>kg/m²</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      return
    }

    if (bodyFat < 0) {
      bodyFat = 0
    }
    if (bodyFat > 70) {
      bodyFat = 70
    }

    const ffm = weight * (1 - bodyFat / 100)
    const heightM = heightCm / 100
    const ffmi = ffm / (heightM * heightM)
    const adjustedFFMI = ffmi + 6.1 * (1.8 - heightM)

    ffmResult.innerHTML = `${formatNumber(ffm, 2)} <small>kg</small>`
    ffmiResult.innerHTML = `${formatNumber(ffmi, 2)} <small>kg/m²</small>`
    adjustedFfmiResult.innerHTML = `${formatNumber(adjustedFFMI, 2)} <small>kg/m²</small>`

    const category = getFFMICategory(adjustedFFMI, currentGender)
    categoryBadge.textContent = category
    categoryBadge.style.backgroundColor = getCategoryColor(category)
  }

  function resetToDefault() {
    weightInput.value = '75'
    heightInput.value = '175'
    bodyFatInput.value = '15'
    currentGender = 'male'
    genderTabs.forEach(tab => {
      tab.classList.toggle('selected', tab.dataset.gender === 'male')
    })
    calculateFFMI()
  }

  // 性别标签点击
  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const gender = this.dataset.gender
      if (gender !== currentGender) {
        currentGender = gender
        genderTabs.forEach(t => {
          t.classList.toggle('selected', t.dataset.gender === gender)
        })
        calculateFFMI()
      }
    });
  });

  weightInput.addEventListener('input', calculateFFMI);
  heightInput.addEventListener('input', calculateFFMI);
  bodyFatInput.addEventListener('input', calculateFFMI);
  resetBtn.addEventListener('click', resetToDefault);

  window.addEventListener('load', resetToDefault);
  calculateFFMI();
})();