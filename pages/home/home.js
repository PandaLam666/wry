// pages/home/home.js
Page({
  data: {
    selectedScript: '', // 'hiragana', 'katakana', 'both'
  },

  onLoad() {
    // 页面加载时不做任何操作，让用户选择
  },

  // 选择假名类型
  selectScript(e) {
    const script = e.currentTarget.dataset.script
    this.setData({
      selectedScript: script
    })
  },

  // 选择功能：查看五十音图
  viewChart() {
    if (!this.data.selectedScript) {
      wx.showToast({
        title: '请先选择假名类型',
        icon: 'none'
      })
      return
    }
    wx.navigateTo({
      url: `/pages/chart/chart?script=${this.data.selectedScript}`
    })
  },

  // 选择功能：开始测试
  startPractice() {
    if (!this.data.selectedScript) {
      wx.showToast({
        title: '请先选择假名类型',
        icon: 'none'
      })
      return
    }
    wx.navigateTo({
      url: `/pages/practiceType/practiceType?script=${this.data.selectedScript}`
    })
  }
})
