Page({
  data: {
    score: 0,
    checkCount: 0,
    badgeCount: 0,
    level: 1,
    favorites: [],
    achievements: [],
    favoriteList: [],
    checkList: [],
    
    siteData: {
      1: { id: 1, name: "中央红军长征集结出发地纪念园", tag: "4A景区", img: "https://picsum.photos/200/150?11" },
      2: { id: 2, name: "祁禄山红军长征小道", tag: "19.34km", img: "https://picsum.photos/200/150?12" },
      3: { id: 3, name: "赣南省苏维埃政府旧址", tag: "红色旧址", img: "https://picsum.photos/200/150?13" },
      4: { id: 4, name: "中华钨矿公司旧址", tag: "共和国第一国企", img: "https://picsum.photos/200/150?14" },
      5: { id: 5, name: "红三军团二师五团团部旧址", tag: "红色旧址", img: "https://picsum.photos/200/150?15" },
      6: { id: 6, name: "段屋寒信非遗小镇", tag: "省级非遗小镇", img: "https://picsum.photos/200/150?16" },
      7: { id: 7, name: "潭头村", tag: "乡村振兴", img: "https://picsum.photos/200/150?17" },
      8: { id: 8, name: "屏山旅游区", tag: "4A景区", img: "https://picsum.photos/200/150?18" }
    },
    
    feedbackVisible: false,
    feedbackType: '',
    feedbackContent: '',
    feedbackContact: ''
  },
  
  onShow() {
    this.loadUserData()
  },
  
  loadUserData() {
    const score = wx.getStorageSync('score') || 0
    const visited = wx.getStorageSync('visited') || []
    const favorites = wx.getStorageSync('favorites') || []
    
    const level = Math.floor(score / 500) + 1
    
    const achievements = this.calculateAchievements(score, visited.length)
    
    const favoriteList = favorites.map(id => this.data.siteData[id]).filter(item => item)
    
    const checkList = visited.slice(-5).reverse().map(id => ({
      ...this.data.siteData[id],
      time: this.getRandomTime()
    })).filter(item => item)
    
    this.setData({
      score,
      checkCount: visited.length,
      badgeCount: achievements.filter(a => a.unlocked).length,
      level,
      favorites,
      achievements,
      favoriteList,
      checkList
    })
  },
  
  calculateAchievements(score, checkCount) {
    return [
      { id: 1, icon: '🎯', name: '初心启程', desc: '完成第一次打卡', unlocked: checkCount >= 1, progress: checkCount, target: 1 },
      { id: 2, icon: '⭐', name: '红色探索者', desc: '打卡3个红色景点', unlocked: checkCount >= 3, progress: checkCount, target: 3 },
      { id: 3, icon: '🔥', name: '长征先锋', desc: '打卡5个红色景点', unlocked: checkCount >= 5, progress: checkCount, target: 5 },
      { id: 4, icon: '🏆', name: '红色卫士', desc: '完成全部8个景点打卡', unlocked: checkCount >= 8, progress: checkCount, target: 8 },
      { id: 5, icon: '💎', name: '积分达人', desc: '累计获得500积分', unlocked: score >= 500, progress: score, target: 500 },
      { id: 6, icon: '🌟', name: '长征之星', desc: '累计获得1000积分', unlocked: score >= 1000, progress: score, target: 1000 }
    ]
  },
  
  getRandomTime() {
    const times = ['今天', '昨天', '2天前', '3天前', '1周前']
    return times[Math.floor(Math.random() * times.length)]
  },
  
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },
  
  goRoute() {
    wx.navigateTo({
      url: '/pages/route/route'
    })
  },
  
  showAllAchievements() {
    wx.showModal({
      title: '🏅 成就总览',
      content: '长征源·先锋队，共6个成就等待解锁！\n\n🎯 初心启程：完成第一次打卡\n⭐ 红色探索者：打卡3个红色景点\n🔥 长征先锋：打卡5个红色景点\n🏆 红色卫士：完成全部8个景点打卡\n💎 积分达人：累计获得500积分\n🌟 长征之星：累计获得1000积分',
      showCancel: false
    })
  },
  
  showRanking() {
    wx.showModal({
      title: '📊 积分排行榜',
      content: '🥇 第1名：小红军 - 850积分\n🥈 第2名：长征先锋 - 720积分\n🥉 第3名：初心者 - 580积分\n\n当前您的排名：第4名 - ' + this.data.score + '积分',
      showCancel: false
    })
  },
  
  showFeedback() {
    this.setData({
      feedbackVisible: true,
      feedbackType: '',
      feedbackContent: '',
      feedbackContact: ''
    })
  },
  
  selectFeedbackType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      feedbackType: type
    })
  },
  
  inputContent(e) {
    this.setData({
      feedbackContent: e.detail.value
    })
  },
  
  inputContact(e) {
    this.setData({
      feedbackContact: e.detail.value
    })
  },
  
  submitFeedback() {
    if (!this.data.feedbackType) {
      wx.showToast({
        title: '请选择反馈类型',
        icon: 'none'
      })
      return
    }
    
    if (!this.data.feedbackContent.trim()) {
      wx.showToast({
        title: '请输入反馈内容',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '提交中...'
    })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showModal({
        title: '🎉 提交成功！',
        content: '感谢您的宝贵意见，我们会认真处理！',
        showCancel: false
      })
      this.setData({
        feedbackVisible: false,
        feedbackType: '',
        feedbackContent: '',
        feedbackContact: ''
      })
    }, 1000)
  },
  
  closeFeedback() {
    this.setData({
      feedbackVisible: false
    })
  },
  
  showAbout() {
    wx.showModal({
      title: 'ℹ️ 关于我们',
      content: '长征源·先锋队\n\n为红色旅游路线规划大赛而生\n\n【关于文档】\n参赛内容除了已提交的报告外还备份在原创小程序project_report.md中\n\n【参赛信息】\n队名：长征源·先锋队\n主题：红色旅游路线规划',
      showCancel: false
    })
  }
})