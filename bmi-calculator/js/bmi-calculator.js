(function () {
  const weightInput = document.getElementById('weightInput')
  const heightInput = document.getElementById('heightInput')
  const bmiResult = document.getElementById('bmiResult')
  const categoryBadge = document.getElementById('categoryBadge')

  function formatNumber(v, decimals = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const rounded = Number(v.toFixed(decimals))
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return rounded.toString()
  }

  function getCategory(bmi) {
    if (bmi < 18.5) {
      return {
        name: '体重过轻',
        color: '#8ba6c1'
      }
    }
    if (bmi < 25.0) {
      return {
        name: '正常',
        color: '#2d9e7c'
      }
    }
    if (bmi < 30.0) {
      return {
        name: '超重',
        color: '#c98a2b'
      }
    }
    if (bmi < 35.0) {
      return {
        name: '肥胖 I',
        color: '#c0563a'
      }
    }
    if (bmi < 40.0) {
      return {
        name: '肥胖 II',
        color: '#9e3b3b'
      }
    }
    return {
      name: '肥胖 III',
      color: '#7a2a2a'
    }
  }

  function calculateBMI() {
    let weight = parseFloat(weightInput.value)
    let heightCm = parseFloat(heightInput.value)

    if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
      bmiResult.innerHTML = '— <small>kg/m²</small>'
      categoryBadge.textContent = '—'
      categoryBadge.style.backgroundColor = '#8ba6c1'
      return
    }

    const heightM = heightCm / 100
    const bmi = weight / (heightM * heightM)

    bmiResult.innerHTML = `${formatNumber(bmi, 1)} <small>kg/m²</small>`

    const cat = getCategory(bmi)
    categoryBadge.textContent = cat.name
    categoryBadge.style.backgroundColor = cat.color
  }

  function resetToDefault() {
    weightInput.value = '70'
    heightInput.value = '175'
    calculateBMI()
  }

  weightInput.addEventListener('input', calculateBMI)
  heightInput.addEventListener('input', calculateBMI)
  document.getElementById('resetBtn').addEventListener('click', resetToDefault);
  window.addEventListener('load', resetToDefault);
  calculateBMI();
})();