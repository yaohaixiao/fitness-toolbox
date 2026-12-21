(function () {
  // 精确转换系数
  const KG_TO_LB = 2.204622621849352
  const LB_TO_KG = 1 / KG_TO_LB  // ≈ 0.45359237

  // DOM 元素
  const kgInput = document.getElementById('kgInput')
  const lbInput = document.getElementById('lbInput')
  const kgToLbResult = document.getElementById('kgToLbResult')
  const lbToKgResult = document.getElementById('lbToKgResult')
  const resetBtn = document.getElementById('resetBtn')

  // 辅助: 格式化数字 (保留合理小数位，最多6位，去掉多余的0)
  function formatNumber(value, maxDecimals = 6) {
    if (isNaN(value) || value === null || value === undefined) {
      return '—'
    }
    // 四舍五入到 maxDecimals 位
    const rounded = Number(value.toFixed(maxDecimals))
    // 转成字符串, 移除多余的尾随零
    let str = rounded.toString()
    // 如果数字很小且以 e 表示 (科学计数法), 或者正常, 都保留。
    // 但为了可读，如果是指数形式，转为固定小数展示? 这里简单处理: 若绝对值 < 1e-6 用科学计数？但输入一般不会那么极端。
    // 但为了显示更友好，若非常小（比如0）就显示0
    if (Object.is(rounded, -0)) {
      return '0'
    }
    return str
  }

  // 更新所有UI (以公斤为基准)
  function updateFromKg() {
    let kgVal = parseFloat(kgInput.value)
    // 处理非数字或空值
    if (isNaN(kgVal) || kgInput.value.trim() === '') {
      // 如果公斤输入为空，清空磅输入? 但保留结果占位符。
      // 同时把磅输入框清空? 更好体验：保留空字符串但显示占位。
      kgInput.value = ''  // 保证是空，而不是 'NaN'
      lbInput.value = ''
      kgToLbResult.innerHTML = '— <small>lb</small>'
      lbToKgResult.innerHTML = '— <small>kg</small>'
      return
    }

    // 不允许负数（但输入框min=0，但用户仍可能手动输入负值）
    if (kgVal < 0) {
      kgVal = 0
      kgInput.value = 0
    }

    // 计算磅值
    const lbVal = kgVal * KG_TO_LB

    // 更新磅输入框 (保留最多6位小数，但移除末尾多余的0)
    lbInput.value = formatNumber(lbVal, 6)

    // 更新结果区域: 公斤 -> 磅
    kgToLbResult.innerHTML = `${formatNumber(lbVal, 6)} <small>lb</small>`

    // 同时更新另一个结果: 磅 -> 公斤  使用当前的磅值（也就是上面算出来的）来显示
    // 但是为了准确，我们使用 lbVal 反向转换
    const kgFromLb = lbVal * LB_TO_KG
    lbToKgResult.innerHTML = `${formatNumber(kgFromLb, 6)} <small>kg</small>`

    // 注意: 由于浮动精度，可能会有一点点误差，显示没问题
  }

  // 从磅输入更新 (以磅为基准)
  function updateFromLb() {
    let lbVal = parseFloat(lbInput.value)
    if (isNaN(lbVal) || lbInput.value.trim() === '') {
      lbInput.value = ''
      kgInput.value = ''
      kgToLbResult.innerHTML = '— <small>lb</small>'
      lbToKgResult.innerHTML = '— <small>kg</small>'
      return
    }

    if (lbVal < 0) {
      lbVal = 0
      lbInput.value = 0
    }

    const kgVal = lbVal * LB_TO_KG

    // 更新公斤输入框
    kgInput.value = formatNumber(kgVal, 6)

    // 更新结果区域: 磅 -> 公斤
    lbToKgResult.innerHTML = `${formatNumber(kgVal, 6)} <small>kg</small>`

    // 更新公斤 -> 磅 结果 (基于当前kgVal)
    const lbFromKg = kgVal * KG_TO_LB
    kgToLbResult.innerHTML = `${formatNumber(lbFromKg, 6)} <small>lb</small>`

    // 注意: 这里的结果值是基于刚刚算出的kgVal，而输入的lbVal可能因为四舍五入显示不完全一致。
    // 但视觉上影响极小，且更符合逻辑：当磅变化，公斤变化，结果同时更新。
  }

  // 重置为默认值: 1 kg 对应的数值
  function resetToDefault() {
    kgInput.value = '1'
    // 计算1kg对应的磅
    const lbDefault = KG_TO_LB
    lbInput.value = formatNumber(lbDefault, 6)  // 2.20462

    // 更新结果
    kgToLbResult.innerHTML = `${formatNumber(lbDefault, 6)} <small>lb</small>`
    lbToKgResult.innerHTML = `1 <small>kg</small>`
  }

  // 事件监听: 公斤输入
  kgInput.addEventListener('input', function (e) {
    // 如果输入为空，或者无效，更新函数会处理
    updateFromKg()
  })

  // 事件监听: 磅输入
  lbInput.addEventListener('input', function (e) {
    updateFromLb()
  })

  // 防止输入负号 (但min=0 已有，但键盘输入负号时我们可以在输入时处理)
  kgInput.addEventListener('keydown', function (e) {
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
      // 允许负号暂时输入？但最好阻止，但用户可能想输入负号然后改成0？可以阻止一下。
      // 但为了简单，不阻止，让input事件过滤负值为0。
    }
  })

  // 重置按钮
  resetBtn.addEventListener('click', resetToDefault)

  // 初始化页面: 使用默认值 (确保显示一致)
  window.addEventListener('load', function () {
    // 重置为默认 (1 kg / 2.20462 lb) 与HTML初始值可能一致，但防止不同步重新设置一次
    resetToDefault()
  })

  // 附加处理: 当公斤输入失去焦点时，如果值是无效或空，但依然显示，但updateFromKg已处理了空值。
  // 确保输入框中不会保留 'NaN' 等。
  // 对于粘贴/自动填充等情况，input事件已覆盖。

  // 注意: 当用户输入非数字字符(如字母)时, input type=number 会置空，然后我们的处理会置为 '—'。
  // 已经满足。
})();