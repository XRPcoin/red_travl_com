const sitesData = require('../../data/sites.js');

Page({
  data: {
    currentCategory: 'all',
    categories: [
      { id: 'all', name: '全部' },
      { id: 'red', name: '红色景点' },
      { id: 'folk', name: '非遗民俗' },
      { id: 'eco', name: '生态乡村' }
    ],
    sites: [],
    filteredSites: []
  },

  onLoad() {
    this.setData({
      sites: sitesData.listData,
      filteredSites: sitesData.listData
    })
  },

  filterByCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      currentCategory: category
    })
    
    if (category === 'all') {
      this.setData({
        filteredSites: this.data.sites
      })
    } else {
      const filtered = this.data.sites.filter(site => site.category === category)
      this.setData({
        filteredSites: filtered
      })
    }
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})