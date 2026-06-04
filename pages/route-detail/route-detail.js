Page({
  data: {
    current: {},
    isFavorite: false
  },
  
  onLoad(options) {
    const id = parseInt(options.id) || 1
    this.loadRouteData(id)
    this.loadFavoriteStatus(id)
  },
  
  loadFavoriteStatus(id) {
    const favorites = wx.getStorageSync('routeFavorites') || []
    this.setData({
      isFavorite: favorites.includes(id)
    })
  },
  
  loadRouteData(id) {
    const routeData = {
      1: {
        id: 1,
        name: '长征初心之旅',
        description: '重温长征出发历史，感受革命先辈的初心使命',
        difficulty: '初级',
        level: 'easy',
        duration: '1天',
        distance: '5km',
        sites: 3,
        sitesDetail: ['中央红军长征出发地纪念园', '赣南省苏维埃政府旧址（何屋）', '东门渡口'],
        schedule: [
          { time: '08:30', title: '集合出发', desc: '于都县城集合，乘坐大巴前往纪念园' },
          { time: '09:00', title: '纪念园参观', desc: '参观中央红军长征出发地纪念园，敬献花篮' },
          { time: '11:30', title: '何屋旧址', desc: '参观毛泽东旧居，聆听长征故事' },
          { time: '12:30', title: '午餐休息', desc: '品尝客家美食' },
          { time: '14:30', title: '东门渡口', desc: '重走红军长征第一渡' },
          { time: '16:00', title: '返程总结', desc: '回顾一天的红色之旅' }
        ],
        tips: [
          { icon: '🎒', text: '建议穿着舒适的运动鞋' },
          { icon: '☀️', text: '夏季注意防晒防暑' },
          { icon: '📱', text: '提前下载离线地图' },
          { icon: '⏰', text: '纪念园周一闭馆，请合理安排时间' }
        ]
      },
      2: {
        id: 2,
        name: '重走长征小道',
        description: '体验19.34公里原生态古道，感受长征艰辛',
        difficulty: '中级',
        level: 'medium',
        duration: '半天',
        distance: '7km',
        sites: 1,
        sitesDetail: ['祁禄山红军长征小道'],
        schedule: [
          { time: '08:00', title: '集合出发', desc: '前往祁禄山镇金沙村' },
          { time: '09:00', title: '徒步开始', desc: '从金沙村出发，体验长征小道' },
          { time: '12:00', title: '中途休息', desc: '在声音驿站休息，聆听红色故事' },
          { time: '14:00', title: '徒步结束', desc: '到达终点，领取纪念证书' }
        ],
        tips: [
          { icon: '🥾', text: '穿着专业徒步鞋' },
          { icon: '💧', text: '携带充足饮用水' },
          { icon: '🗺️', text: '跟随指引标识，不要偏离路线' },
          { icon: '🤝', text: '建议结伴而行' }
        ]
      },
      3: {
        id: 3,
        name: '红色文化深度游',
        description: '全面了解于都红色历史，沉浸式学习体验',
        difficulty: '高级',
        level: 'hard',
        duration: '2天',
        distance: '30km',
        sites: 5,
        sitesDetail: ['纪念园', '何屋', '中华钨矿公司旧址', '红军长征小道', '潭头村'],
        schedule: [
          { time: 'Day 1', title: '红色历史学习', desc: '纪念园→何屋→中华钨矿公司旧址' },
          { time: 'Day 2', title: '体验与实践', desc: '重走长征小道→潭头村乡村振兴参观' }
        ],
        tips: [
          { icon: '🏨', text: '建议提前预订住宿' },
          { icon: '🚌', text: '建议自驾或包车出行' },
          { icon: '📚', text: '提前了解相关历史背景' },
          { icon: '📸', text: '准备好相机记录精彩瞬间' }
        ]
      },
      4: {
        id: 4,
        name: '乡村振兴之旅',
        description: '从红色历史到绿色发展，见证于都新面貌',
        difficulty: '初级',
        level: 'easy',
        duration: '1天',
        distance: '20km',
        sites: 2,
        sitesDetail: ['潭头村', '段屋寒信非遗小镇'],
        schedule: [
          { time: '09:00', title: '潭头村参观', desc: '参观总书记考察地，了解乡村振兴成果' },
          { time: '12:00', title: '富硒午餐', desc: '品尝富硒农产品' },
          { time: '14:00', title: '非遗小镇', desc: '体验客家非遗文化' },
          { time: '16:30', title: '返程', desc: '结束愉快旅程' }
        ],
        tips: [
          { icon: '🌞', text: '春季是最佳游览季节' },
          { icon: '🛒', text: '可购买富硒农产品带回家' },
          { icon: '🎭', text: '关注非遗表演时间' },
          { icon: '🚗', text: '景区间距离较远，建议自驾' }
        ]
      },
      5: {
        id: 5,
        name: '红色+生态之旅',
        description: '红色文化与自然景观完美结合',
        difficulty: '中级',
        level: 'medium',
        duration: '1天',
        distance: '40km',
        sites: 3,
        sitesDetail: ['纪念园', '屏山旅游区', '潭头村'],
        schedule: [
          { time: '08:30', title: '纪念园', desc: '上午参观红色景点' },
          { time: '11:30', title: '屏山游览', desc: '高山草甸观景，体验玻璃栈道' },
          { time: '14:30', title: '潭头村', desc: '感受乡村振兴成果' },
          { time: '17:00', title: '返程', desc: '结束旅程' }
        ],
        tips: [
          { icon: '👟', text: '屏山景区需步行较多' },
          { icon: '🍜', text: '山上有素斋可供品尝' },
          { icon: '📸', text: '山顶风景绝佳，适合拍照' },
          { icon: '⏳', text: '合理安排游玩时间' }
        ]
      },
      6: {
        id: 6,
        name: '团建拓展之旅',
        description: '适合团队建设，增强凝聚力',
        difficulty: '高级',
        level: 'hard',
        duration: '2天',
        distance: '50km',
        sites: 4,
        sitesDetail: ['红军长征小道', '红三军团旧址', '屏山旅游区', '潭头村'],
        schedule: [
          { time: 'Day 1', title: '团队集结', desc: '长征小道徒步+团队拓展' },
          { time: 'Day 2', title: '文化学习', desc: '红色旧址参观+屏山团建活动' }
        ],
        tips: [
          { icon: '👥', text: '建议10人以上团队' },
          { icon: '📋', text: '提前预约团建项目' },
          { icon: '🎯', text: '可定制专属团建方案' },
          { icon: '🏆', text: '设置团队竞赛增加趣味性' }
        ]
      }
    }
    
    this.setData({
      current: routeData[id]
    })
  },
  
  toggleFavorite() {
    const id = this.data.current.id
    let favorites = wx.getStorageSync('routeFavorites') || []
    
    if (this.data.isFavorite) {
      favorites = favorites.filter(item => item !== id)
    } else {
      favorites.push(id)
    }
    
    wx.setStorageSync('routeFavorites', favorites)
    this.setData({
      isFavorite: !this.data.isFavorite
    })
    
    wx.showToast({
      title: this.data.isFavorite ? '已收藏路线' : '已取消收藏',
      icon: 'none'
    })
  },
  
  shareRoute() {
    wx.showShareMenu({
      withShareTicket: true
    })
    
    wx.showModal({
      title: '📤 分享路线',
      content: `已准备好分享「${this.data.current.name}」路线！\n\n点击右上角「...」即可分享给好友。`,
      showCancel: false,
      confirmText: '知道了'
    })
  }
})