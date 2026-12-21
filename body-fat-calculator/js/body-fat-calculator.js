(function () {
  const genderTabs = document.querySelectorAll('#genderTabs .tag-tab')
  const heightInput = document.getElementById('heightInput'), waistInput = document.getElementById('waistInput'),
    neckInput = document.getElementById('neckInput'), hipInput = document.getElementById('hipInput')
  const hipGroup = document.getElementById('hipGroup')
  const bfResult = document.getElementById('bfResult'), categoryBadge = document.getElementById('categoryBadge')
  const resetBtn = document.getElementById('resetBtn')
  let gender = 'male'

  function fmt(v, d = 1) {
    if (isNaN(v)) {
      return '—'
    }
    const r = Number(v.toFixed(d))
    return Object.is(r, -0) ? '0' : r.toString()
  }

  function getCategory(bf) {
    if (bf < 6) {
      return {
        name: '极低',
        color: '#8ba6c1'
      }
    }
    if (bf < 14) {
      return {
        name: '运动员',
        color: '#2d9e7c'
      }
    }
    if (bf < 18) {
      return {
        name: '健康',
        color: '#3b9e5a'
      }
    }
    if (bf < 25) {
      return {
        name: '平均',
        color: '#c98a2b'
      }
    }
    if (bf < 32) {
      return {
        name: '偏高',
        color: '#c0563a'
      }
    }
    return {
      name: '肥胖',
      color: '#9e3b3b'
    }
  }

  function calc() {
    const h = parseFloat(heightInput.value), wa = parseFloat(waistInput.value), ne = parseFloat(neckInput.value),
      hi = parseFloat(hipInput.value)
    if (isNaN(h) || isNaN(wa) || isNaN(ne) || h <= 0 || wa <= 0 || ne <= 0) {
      bfResult.innerHTML = '— <small>%</small>'
      categoryBadge.textContent = '—'
      return
    }
    let bf
    if (gender === 'male') {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(wa - ne) + 0.15456 * Math.log10(h)) - 450
    } else {
      if (isNaN(hi) || hi <= 0) {
        bfResult.innerHTML = '— <small>%</small>'
        categoryBadge.textContent = '—'
        return
      }
      bf = 495 / (1.29579 - 0.35004 * Math.log10(wa + hi - ne) + 0.22100 * Math.log10(h)) - 450
    }
    if (bf < 0 || bf > 70) {
      bfResult.innerHTML = '— <small>%</small>'
      categoryBadge.textContent = '—'
      return
    }
    bfResult.innerHTML = `${fmt(bf, 1)} <small>%</small>`
    const c = getCategory(bf)
    categoryBadge.textContent = c.name
    categoryBadge.style.backgroundColor = c.color
  }

  genderTabs.forEach(t => t.addEventListener('click', function () {
    const g = this.dataset.gender
    if (g !== gender) {
      gender = g
      genderTabs.forEach(x => x.classList.toggle('selected', x.dataset.gender === g))
      hipGroup.style.display = g === 'female' ? 'flex' : 'none'
      calc()
    }
  }));
  [
    heightInput,
    waistInput,
    neckInput,
    hipInput
  ].forEach(i => i.addEventListener('input', calc))
  resetBtn.addEventListener('click', () => {
    heightInput.value = '175'
    waistInput.value = '80'
    neckInput.value = '38'
    hipInput.value = '95'
    gender = 'male'
    genderTabs.forEach(x => x.classList.toggle('selected', x.dataset.gender === 'male'))
    hipGroup.style.display = 'none'
    calc()
  })
  window.addEventListener('load', () => {
    hipGroup.style.display = 'none';
    calc()
  });
  calc();
})();