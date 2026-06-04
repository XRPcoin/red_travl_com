const sitesData = require('../../data/sites.js');

Page({
  data: {
    detailData: {},
    current: {},
    isFavorite: false,
    isChecked: false,
    isPlaying: false,
    currentTime: 0,
    totalTime: 330,
    progressPercent: 0,
    audioTimer: null
  },

  onLoad(options) {
    this.setData({
      detailData: sitesData.detailData
    })
    
    const id = parseInt(options.id) || 1
    this.setData({
      current: this.data.detailData[id]
    })
    this.loadStatus(id)
  },

  loadStatus(id) {
    const favorites = wx.getStorageSync('favorites') || []
    const visited = wx.getStorageSync('visited') || []
    
    this.setData({
      isFavorite: favorites.includes(id),
      isChecked: visited.includes(id)
    })
  },

  toggleFavorite() {
    const id = this.data.current.id
    let favorites = wx.getStorageSync('favorites') || []
    
    if (this.data.isFavorite) {
      favorites = favorites.filter(item => item !== id)
    } else {
      favorites.push(id)
    }
    
    wx.setStorageSync('favorites', favorites)
    this.setData({
      isFavorite: !this.data.isFavorite
    })
    
    wx.showToast({
      title: this.data.isFavorite ? '已收藏' : '已取消收藏',
      icon: 'none'
    })
  },

  share() {
    wx.showShareMenu({
      withShareTicket: true
    })
    
    wx.showToast({
      title: '请点击右上角分享',
      icon: 'none'
    })
  },

  navigate() {
    const name = this.data.current.name
    const address = this.data.current.address
    const latitude = this.data.current.latitude
    const longitude = this.data.current.longitude
    
    wx.openLocation({
      latitude: latitude,
      longitude: longitude,
      name: name,
      address: address,
      scale: 18,
      success: () => {
        console.log('打开微信地图成功')
      },
      fail: () => {
        wx.showToast({
          title: '打开失败，请重试',
          icon: 'none'
        })
      }
    })
  },

  playAudio() {
    this.setData({
      isPlaying: !this.data.isPlaying
    })
    
    if (this.data.isPlaying) {
      this.startAudioTimer()
      wx.showToast({
        title: '开始播放语音讲解',
        icon: 'none'
      })
    } else {
      this.stopAudioTimer()
      wx.showToast({
        title: '已暂停',
        icon: 'none'
      })
    }
  },

  startAudioTimer() {
    this.data.audioTimer = setInterval(() => {
      let currentTime = this.data.currentTime + 1
      if (currentTime >= this.data.totalTime) {
        currentTime = 0
        this.setData({
          isPlaying: false
        })
        this.stopAudioTimer()
      }
      const progressPercent = (currentTime / this.data.totalTime) * 100
      this.setData({
        currentTime,
        progressPercent
      })
    }, 1000)
  },

  stopAudioTimer() {
    if (this.data.audioTimer) {
      clearInterval(this.data.audioTimer)
      this.data.audioTimer = null
    }
  },

  skipBackward() {
    let currentTime = this.data.currentTime - 10
    if (currentTime < 0) currentTime = 0
    const progressPercent = (currentTime / this.data.totalTime) * 100
    this.setData({
      currentTime,
      progressPercent
    })
  },

  skipForward() {
    let currentTime = this.data.currentTime + 10
    if (currentTime > this.data.totalTime) currentTime = this.data.totalTime
    const progressPercent = (currentTime / this.data.totalTime) * 100
    this.setData({
      currentTime,
      progressPercent
    })
  },

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  },

  previewPhoto(e) {
    const index = e.currentTarget.dataset.index
    const photos = this.data.current.images || []
    wx.previewImage({
      urls: photos,
      current: photos[index],
      success: () => {
        console.log('预览图片成功')
      }
    })
  },

  checkIn() {
    if (this.data.isChecked) {
      wx.showToast({
        title: '您已在此打卡',
        icon: 'none'
      })
      return
    }
    
    const id = this.data.current.id
    let visited = wx.getStorageSync('visited') || []
    visited.push(id)
    wx.setStorageSync('visited', visited)
    
    let score = wx.getStorageSync('score') || 0
    score += 100
    wx.setStorageSync('score', score)
    
    this.setData({
      isChecked: true
    })
    
    wx.showModal({
      title: '🎉 打卡成功！',
      content: `恭喜您获得100积分！当前积分：${score}`,
      showCancel: false
    })
  },

  onUnload() {
    this.stopAudioTimer()
  }
})
