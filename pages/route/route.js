Page({
  data: {
    activeTab: 'all',
    routes: [
      {
        id: 1,
        name: '长征初心之旅',
        description: '重温长征出发历史，感受革命先辈的初心使命',
        difficulty: '初级',
        level: 'easy',
        duration: '1天',
        distance: '5km',
        sites: 3,
        icon: '🎯',
        sitesDetail: ['中央红军长征出发地纪念园', '赣南省苏维埃政府旧址（何屋）', '东门渡口']
      },
      {
        id: 2,
        name: '重走长征小道',
        description: '体验19.34公里原生态古道，感受长征艰辛',
        difficulty: '中级',
        level: 'medium',
        duration: '半天',
        distance: '7km',
        sites: 1,
        icon: '🚶',
        sitesDetail: ['祁禄山红军长征小道']
      },
      {
        id: 3,
        name: '红色文化深度游',
        description: '全面了解于都红色历史，沉浸式学习体验',
        difficulty: '高级',
        level: 'hard',
        duration: '2天',
        distance: '30km',
        sites: 5,
        icon: '📚',
        sitesDetail: ['纪念园', '何屋', '中华钨矿公司旧址', '红军长征小道', '潭头村']
      },
      {
        id: 4,
        name: '乡村振兴之旅',
        description: '从红色历史到绿色发展，见证于都新面貌',
        difficulty: '初级',
        level: 'easy',
        duration: '1天',
        distance: '20km',
        sites: 2,
        icon: '🌾',
        sitesDetail: ['潭头村', '段屋寒信非遗小镇']
      },
      {
        id: 5,
        name: '红色+生态之旅',
        description: '红色文化与自然景观完美结合',
        difficulty: '中级',
        level: 'medium',
        duration: '1天',
        distance: '40km',
        sites: 3,
        icon: '🏞️',
        sitesDetail: ['纪念园', '屏山旅游区', '潭头村']
      },
      {
        id: 6,
        name: '团建拓展之旅',
        description: '适合团队建设，增强凝聚力',
        difficulty: '高级',
        level: 'hard',
        duration: '2天',
        distance: '50km',
        sites: 4,
        icon: '👥',
        sitesDetail: ['红军长征小道', '红三军团旧址', '屏山旅游区', '潭头村']
      }
    ],
    filteredRoutes: []
  },
  
  onLoad() {
    this.setData({
      filteredRoutes: this.data.routes
    })
  },
  
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
    
    if (tab === 'all') {
      this.setData({
        filteredRoutes: this.data.routes
      })
    } else {
      const filtered = this.data.routes.filter(item => item.level === tab)
      this.setData({
        filteredRoutes: filtered
      })
    }
  },
  
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/route-detail/route-detail?id=${id}`
    })
  }
})