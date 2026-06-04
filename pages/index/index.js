Page({
  data: {
    checkCount: 2,
    totalCount: 8,
    progressPercent: 25,
    
    badges: [
      { id: 1, icon: '🎯', active: true },
      { id: 2, icon: '⭐', active: true },
      { id: 3, icon: '🔥', active: false },
      { id: 4, icon: '🏆', active: false }
    ],
    
    landmarks: [
      { id: 1, name: '中央红军长征出发地纪念园', tag: '4A景区', img: 'https://picsum.photos/300/200?11', visited: true },
      { id: 2, name: '祁禄山红军长征小道', tag: '19.34km', img: 'https://picsum.photos/300/200?12', visited: true },
      { id: 7, name: '潭头村', tag: '乡村振兴', img: 'https://picsum.photos/300/200?17', visited: false },
      { id: 3, name: '赣南省苏维埃旧址', tag: '红色旧址', img: 'https://picsum.photos/300/200?13', visited: false }
    ],
    
    routes: [
      { id: 1, name: '长征初心之旅', difficulty: '初级', duration: '1天', distance: '5km', highlights: ['纪念园', '何屋', '东门渡口'], img: 'https://picsum.photos/150/100?route1' },
      { id: 2, name: '重走长征小道', difficulty: '中级', duration: '半天', distance: '7km', highlights: ['金沙村', '声音驿站', '打卡点'], img: 'https://picsum.photos/150/100?route2' },
      { id: 3, name: '红色文化深度游', difficulty: '高级', duration: '2天', distance: '30km', highlights: ['纪念园', '小道', '潭头村', '屏山'], img: 'https://picsum.photos/150/100?route3' }
    ],
    
    ranking: [
      { id: 1, rank: 1, name: '小红军', avatar: 'https://picsum.photos/50/50?u1', score: 850, badge: '🏆' },
      { id: 2, rank: 2, name: '长征先锋', avatar: 'https://picsum.photos/50/50?u2', score: 720, badge: '⭐' },
      { id: 3, rank: 3, name: '初心者', avatar: 'https://picsum.photos/50/50?u3', score: 580, badge: '🎯' }
    ]
  },
  
  onShow() {
    this.loadUserData()
  },
  
  loadUserData() {
    const visited = wx.getStorageSync('visited') || []
    const checkCount = visited.length
    const totalCount = this.data.landmarks.length
    const progressPercent = Math.round((checkCount / totalCount) * 100)
    
    this.setData({
      checkCount,
      totalCount,
      progressPercent
    })
  },
  
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },
  
  goList() {
    wx.switchTab({
      url: '/pages/list/list'
    })
  },
  
  goRoute() {
    wx.navigateTo({
      url: '/pages/route/route'
    })
  },
  
  goRouteDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/route-detail/route-detail?id=${id}`
    })
  },
  
  goAchievement() {
    wx.switchTab({
      url: '/pages/mine/mine'
    })
  }
})