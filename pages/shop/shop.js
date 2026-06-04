const productsData = require('../../data/products.js')

Page({
  data: {
    categories: [],
    products: [],
    filteredProducts: [],
    currentCategory: 'study',
    cartCount: 0
  },

  onLoad() {
    this.setData({
      categories: productsData.categories,
      products: productsData.products,
      filteredProducts: productsData.products.filter(p => p.category === 'study')
    })
    this.loadCartCount()
  },

  onShow() {
    this.loadCartCount()
  },

  loadCartCount() {
    const cart = wx.getStorageSync('shop-cart') || []
    this.setData({
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    })
  },

  switchCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      currentCategory: category
    })
    this.filterProducts(category)
  },

  filterProducts(category) {
    let filtered
    if (category === 'all') {
      filtered = this.data.products
    } else {
      filtered = this.data.products.filter(p => p.category === category)
    }
    this.setData({
      filteredProducts: filtered
    })
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/shop-detail/shop-detail?id=${id}`
    })
  },

  addToCart(e) {
    e.stopPropagation()
    const id = e.currentTarget.dataset.id
    const product = this.data.products.find(p => p.id === id)
    if (!product) return

    let cart = wx.getStorageSync('shop-cart') || []
    const existIndex = cart.findIndex(item => item.id === id)
    
    if (existIndex > -1) {
      cart[existIndex].quantity += 1
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      })
    }
    
    wx.setStorageSync('shop-cart', cart)
    this.loadCartCount()
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  },

  goToCart() {
    wx.navigateTo({
      url: '/pages/cart/cart'
    })
  }
})
