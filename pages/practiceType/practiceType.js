// pages/practiceType/practiceType.js
Page({
  data: {
    script: 'hiragana', // 'hiragana', 'katakana', 'both'
    practiceTypes: [
      { id: 'basic', name: '基本五十音', icon: 'あ' },
      { id: 'dakuten', name: '浊音', icon: 'が' },
      { id: 'youon', name: '拗音', icon: ['き', 'ゃ'] },
      { id: 'all', name: '全部混合', icon: '全' }
    ]
  },

  onLoad(options) {
    const script = options.script || 'hiragana'
    this.setData({
      script: script
    })
  },

  // 返回首页
  goHome() {
    wx.navigateBack({
      delta: 2
    })
  },

  // 选择测试类型
  selectPracticeType(e) {
    const practiceType = e.currentTarget.dataset.type
    wx.navigateTo({
      url: `/pages/practice/practice?script=${this.data.script}&practiceType=${practiceType}`
    })
  }
})

