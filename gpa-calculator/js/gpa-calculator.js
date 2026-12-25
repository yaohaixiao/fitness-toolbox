(function () {
  const bodyWeightInput = document.getElementById('bodyWeightInput')
  const liftInput = document.getElementById('liftInput')
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const typeTabs = document.querySelectorAll('#typeTabs .tag-tab')
  const liftLabel = document.getElementById('liftLabel')
  const gpaResult = document.getElementById('gpaResult')
  const coeffResult = document.getElementById('coeffResult')
  const singleNote = document.getElementById('singleNote')
  const resetBtn = document.getElementById('resetBtn')

  let currentGender = 'male'
  let currentType = 'total'

  // 成绩类型配置
  const LIFT_CONFIG = {
    total:    { label: '🏋️ 三项总成绩 (深蹲 + 卧推 + 硬拉)', defaultValue: 500, isSingle: false },
    squat:    { label: '🦵 深蹲单项成绩', defaultValue: 180, isSingle: true },
    bench:    { label: '💪 卧推单项成绩', defaultValue: 120, isSingle: true },
    deadlift: { label: '🏋️‍♂️ 硬拉单项成绩', defaultValue: 200, isSingle: true }
  }

  // Reshel 系数表（精简版，男 50–150 kg，女 40–100 kg）
  // 键为整数体重，值为 [even, +0.25, +0.50, +0.75]
  const RESHEL = {
    male: {
      50: [1.955, 1.935, 1.915, 1.895],
      51: [1.885, 1.867, 1.851, 1.835],
      52: [1.818, 1.803, 1.788, 1.773],
      53: [1.758, 1.743, 1.727, 1.712],
      54: [1.696, 1.682, 1.667, 1.655],
      55: [1.642, 1.630, 1.617, 1.605],
      56: [1.593, 1.580, 1.568, 1.555],
      57: [1.543, 1.531, 1.518, 1.506],
      58: [1.494, 1.483, 1.471, 1.460],
      59: [1.460, 1.451, 1.442, 1.432],
      60: [1.423, 1.414, 1.405, 1.398],
      61: [1.391, 1.384, 1.377, 1.371],
      62: [1.364, 1.357, 1.350, 1.343],
      63: [1.336, 1.329, 1.322, 1.317],
      64: [1.311, 1.306, 1.300, 1.295],
      65: [1.290, 1.284, 1.279, 1.273],
      66: [1.268, 1.263, 1.257, 1.252],
      67: [1.246, 1.242, 1.237, 1.233],
      68: [1.228, 1.224, 1.219, 1.215],
      69: [1.210, 1.206, 1.202, 1.198],
      70: [1.194, 1.190, 1.186, 1.182],
      71: [1.178, 1.174, 1.170, 1.166],
      72: [1.162, 1.158, 1.155, 1.151],
      73: [1.147, 1.143, 1.139, 1.136],
      74: [1.132, 1.128, 1.124, 1.120],
      75: [1.117, 1.114, 1.110, 1.107],
      76: [1.103, 1.100, 1.096, 1.093],
      77: [1.090, 1.087, 1.084, 1.081],
      78: [1.078, 1.075, 1.072, 1.069],
      79: [1.066, 1.063, 1.060, 1.057],
      80: [1.054, 1.051, 1.048, 1.046],
      81: [1.044, 1.041, 1.039, 1.036],
      82: [1.034, 1.031, 1.029, 1.026],
      83: [1.024, 1.022, 1.019, 1.017],
      84: [1.015, 1.013, 1.011, 1.008],
      85: [1.006, 1.004, 1.002, 0.999],
      86: [0.998, 0.996, 0.994, 0.992],
      87: [0.990, 0.988, 0.987, 0.985],
      88: [0.983, 0.981, 0.979, 0.978],
      89: [0.976, 0.974, 0.972, 0.970],
      90: [0.969, 0.967, 0.965, 0.963],
      91: [0.961, 0.960, 0.958, 0.956],
      92: [0.954, 0.952, 0.950, 0.949],
      93: [0.948, 0.947, 0.945, 0.944],
      94: [0.942, 0.941, 0.939, 0.938],
      95: [0.937, 0.935, 0.934, 0.933],
      96: [0.932, 0.931, 0.929, 0.928],
      97: [0.927, 0.926, 0.924, 0.923],
      98: [0.923, 0.922, 0.920, 0.919],
      99: [0.919, 0.918, 0.917, 0.916],
      100: [0.915, 0.913, 0.912, 0.910],
      101: [0.911, 0.909, 0.908, 0.906],
      102: [0.908, 0.906, 0.905, 0.903],
      103: [0.904, 0.903, 0.902, 0.900],
      104: [0.901, 0.899, 0.898, 0.896],
      105: [0.898, 0.896, 0.895, 0.893],
      106: [0.895, 0.894, 0.893, 0.891],
      107: [0.892, 0.890, 0.889, 0.887],
      108: [0.890, 0.888, 0.887, 0.885],
      109: [0.887, 0.886, 0.884, 0.883],
      110: [0.884, 0.883, 0.881, 0.880],
      111: [0.882, 0.881, 0.879, 0.878],
      112: [0.879, 0.878, 0.877, 0.875],
      113: [0.877, 0.876, 0.874, 0.873],
      114: [0.875, 0.874, 0.872, 0.871],
      115: [0.873, 0.871, 0.870, 0.868],
      116: [0.871, 0.869, 0.868, 0.866],
      117: [0.869, 0.868, 0.866, 0.865],
      118: [0.867, 0.866, 0.864, 0.863],
      119: [0.866, 0.864, 0.863, 0.861],
      120: [0.864, 0.862, 0.861, 0.859],
      121: [0.862, 0.861, 0.859, 0.858],
      122: [0.861, 0.859, 0.858, 0.856],
      126: [0.857, 0.856, 0.855, 0.854],
      128: [0.854, 0.853, 0.852, 0.851],
      129: [0.853, 0.852, 0.851, 0.850],
      144: [0.836, 0.835, 0.834, 0.833],
      150: [0.831, 0.830, 0.829, 0.828]
    },
    female: {
      40: [3.145, 3.105, 3.065, 3.025],
      41: [2.985, 2.950, 2.915, 2.882],
      42: [2.849, 2.817, 2.786, 2.759],
      43: [2.732, 2.706, 2.681, 2.656],
      44: [2.632, 2.610, 2.589, 2.567],
      45: [2.545, 2.523, 2.503, 2.483],
      46: [2.463, 2.443, 2.424, 2.405],
      47: [2.387, 2.369, 2.351, 2.331],
      48: [2.315, 2.297, 2.280, 2.263],
      49: [2.247, 2.231, 2.216, 2.202],
      50: [2.188, 2.174, 2.160, 2.146],
      51: [2.132, 2.119, 2.105, 2.092],
      52: [2.079, 2.066, 2.053, 2.041],
      53: [2.028, 2.016, 2.004, 1.994],
      54: [1.984, 1.973, 1.963, 1.953],
      55: [1.942, 1.932, 1.922, 1.912],
      56: [1.905, 1.896, 1.887, 1.878],
      57: [1.869, 1.860, 1.852, 1.845],
      58: [1.838, 1.830, 1.822, 1.815],
      59: [1.808, 1.802, 1.795, 1.789],
      60: [1.783, 1.776, 1.770, 1.764],
      61: [1.757, 1.751, 1.745, 1.740],
      62: [1.735, 1.730, 1.725, 1.720],
      63: [1.715, 1.711, 1.707, 1.703],
      64: [1.698, 1.694, 1.690, 1.686],
      65: [1.681, 1.676, 1.672, 1.668],
      66: [1.664, 1.659, 1.655, 1.651],
      67: [1.647, 1.643, 1.639, 1.635],
      68: [1.631, 1.627, 1.623, 1.620],
      69: [1.618, 1.615, 1.612, 1.609],
      70: [1.605, 1.601, 1.598, 1.595],
      71: [1.592, 1.589, 1.586, 1.583],
      72: [1.580, 1.577, 1.574, 1.571],
      73: [1.567, 1.564, 1.561, 1.558],
      74: [1.555, 1.552, 1.549, 1.546],
      75: [1.543, 1.541, 1.539, 1.537],
      76: [1.534, 1.532, 1.530, 1.528],
      77: [1.524, 1.521, 1.519, 1.517],
      78: [1.515, 1.513, 1.511, 1.509],
      79: [1.505, 1.503, 1.501, 1.499],
      80: [1.497, 1.495, 1.493, 1.491],
      81: [1.488, 1.485, 1.483, 1.481],
      82: [1.479, 1.477, 1.475, 1.473],
      83: [1.470, 1.468, 1.466, 1.464],
      84: [1.461, 1.459, 1.457, 1.455],
      85: [1.453, 1.451, 1.449, 1.447],
      86: [1.445, 1.439, 1.437, 1.436],
      90: [1.420, 1.418, 1.416, 1.414],
      91: [1.414, 1.412, 1.410, 1.408],
      92: [1.405, 1.403, 1.401, 1.399],
      93: [1.401, 1.399, 1.397, 1.395],
      94: [1.391, 1.389, 1.387, 1.385],
      95: [1.383, 1.381, 1.380, 1.379],
      96: [1.377, 1.376, 1.375, 1.374],
      97: [1.373, 1.372, 1.371, 1.370],
      98: [1.368, 1.367, 1.366, 1.365],
      99: [1.365, 1.364, 1.363, 1.362],
      100: [1.362, 1.361, 1.360, 1.359]
    }
  }

  function formatNumber(value, decimals = 2) {
    if (isNaN(value) || value === null || value === undefined) return '—'
    const rounded = Number(value.toFixed(decimals))
    return Object.is(rounded, -0) ? '0' : rounded.toString()
  }

  function getReshelCoeff(gender, weight) {
    const table = RESHEL[gender]
    if (!table) return null

    const intKeys = Object.keys(table).map(Number).sort((a, b) => a - b)
    if (intKeys.length === 0) return null

    if (weight < intKeys[0]) return table[intKeys[0]][0]
    if (weight >= intKeys[intKeys.length - 1] + 1) {
      return table[intKeys[intKeys.length - 1]][3]
    }

    const base = Math.floor(weight)
    let row = table[base]
    let offset = Math.round((weight - base) / 0.25)

    if (!row) {
      let found = null
      for (let i = intKeys.length - 1; i >= 0; i--) {
        if (intKeys[i] <= base) { found = intKeys[i]; break }
      }
      if (found === null) return table[intKeys[0]][0]
      row = table[found]
      offset = 3
    }

    offset = Math.max(0, Math.min(3, offset))
    return row[offset]
  }

  function updateTabStyles() {
    genderTabs.forEach(t => t.classList.toggle('selected', t.dataset.gender === currentGender))
    typeTabs.forEach(t => t.classList.toggle('selected', t.dataset.type === currentType))
  }

  function updateTypeUI() {
    const config = LIFT_CONFIG[currentType]
    liftLabel.textContent = config.label
    singleNote.style.display = config.isSingle ? 'block' : 'none'
    liftInput.placeholder = `输入${config.isSingle ? '单项' : '总'}成绩`
  }

  function updateCalculator() {
    const weight = parseFloat(bodyWeightInput.value)
    const lift = parseFloat(liftInput.value)

    if (isNaN(weight) || isNaN(lift) || weight <= 0 || lift <= 0) {
      gpaResult.innerHTML = '— <small>分</small>'
      coeffResult.innerHTML = '— <small>系数</small>'
      return
    }

    const coeff = getReshelCoeff(currentGender, weight)
    if (coeff === null) {
      gpaResult.innerHTML = '— <small>分</small>'
      coeffResult.innerHTML = '— <small>系数</small>'
      return
    }

    const points = lift * coeff
    gpaResult.innerHTML = `${formatNumber(points, 2)} <small>分</small>`
    coeffResult.innerHTML = `${formatNumber(coeff, 4)} <small>系数</small>`
  }

  genderTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const g = this.dataset.gender
      if (g !== currentGender) {
        currentGender = g
        updateTabStyles()
        updateCalculator()
      }
    })
  })

  typeTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const newType = this.dataset.type
      if (newType === currentType) return
      const prevDefault = LIFT_CONFIG[currentType].defaultValue
      const newDefault = LIFT_CONFIG[newType].defaultValue
      currentType = newType
      updateTabStyles()
      updateTypeUI()
      const curVal = parseFloat(liftInput.value)
      if (isNaN(curVal) || curVal === prevDefault || liftInput.value === '') {
        liftInput.value = newDefault
      }
      updateCalculator()
    })
  })

  bodyWeightInput.addEventListener('input', updateCalculator)
  liftInput.addEventListener('input', updateCalculator)

  resetBtn.addEventListener('click', function () {
    bodyWeightInput.value = '80'
    liftInput.value = LIFT_CONFIG.total.defaultValue
    currentGender = 'male'
    currentType = 'total'
    updateTabStyles()
    updateTypeUI()
    updateCalculator()
  })

  window.addEventListener('load', function () {
    updateTabStyles()
    updateTypeUI()
    updateCalculator()
  })
  updateTabStyles()
  updateTypeUI()
  updateCalculator()
})();