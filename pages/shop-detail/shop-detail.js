const productsData = require('../../data/products.js')

Page({
  data: {
    product: null,
    quantity: 1,
    cartCount: 0
  },

  onLoad(options) {
    const id = parseInt(options.id)
    const product = productsData.products.find(p => p.id === id)
    this.setData({ product })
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

  decreaseQuantity() {
    if (this.data.quantity > 1) {
      this.setData({
        quantity: this.data.quantity - 1
      })
    }
  },

  increaseQuantity() {
    this.setData({
      quantity: this.data.quantity + 1
    })
  },

  addToCart() {
    if (!this.data.product) return

    let cart = wx.getStorageSync('shop-cart') || []
    const existIndex = cart.findIndex(item => item.id === this.data.product.id)
    
    if (existIndex > -1) {
      cart[existIndex].quantity += this.data.quantity
    } else {
      cart.push({
        id: this.data.product.id,
        name: this.data.product.name,
        price: this.data.product.price,
        image: this.data.product.image,
        quantity: this.data.quantity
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
