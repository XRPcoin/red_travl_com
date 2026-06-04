Page({
  data: {
    cart: [],
    selectedItems: [],
    totalPrice: '0.00',
    isAllSelected: false
  },

  onLoad() {
    this.loadCart()
  },

  onShow() {
    this.loadCart()
  },

  loadCart() {
    const cart = wx.getStorageSync('shop-cart') || []
    this.setData({ 
      cart,
      selectedItems: [] 
    })
    this.calculateTotal()
  },

  toggleItem(e) {
    const id = e.currentTarget.dataset.id
    let selectedItems = [...this.data.selectedItems]
    const index = selectedItems.indexOf(id)
    
    if (index > -1) {
      selectedItems.splice(index, 1)
    } else {
      selectedItems.push(id)
    }
    
    this.setData({ selectedItems })
    this.checkAllSelected()
    this.calculateTotal()
  },

  toggleAll() {
    if (this.data.isAllSelected) {
      this.setData({ selectedItems: [] })
    } else {
      this.setData({ 
        selectedItems: this.data.cart.map(item => item.id) 
      })
    }
    this.checkAllSelected()
    this.calculateTotal()
  },

  checkAllSelected() {
    const isAllSelected = this.data.cart.length > 0 && 
      this.data.selectedItems.length === this.data.cart.length
    this.setData({ isAllSelected })
  },

  calculateTotal() {
    let total = 0
    this.data.cart.forEach(item => {
      if (this.data.selectedItems.includes(item.id)) {
        total += parseFloat(item.price) * item.quantity
      }
    })
    this.setData({ 
      totalPrice: total.toFixed(2) 
    })
  },

  decreaseQuantity(e) {
    const id = e.currentTarget.dataset.id
    let cart = [...this.data.cart]
    const index = cart.findIndex(item => item.id === id)
    
    if (index > -1) {
      if (cart[index].quantity > 1) {
        cart[index].quantity -= 1
      } else {
        cart.splice(index, 1)
        let selectedItems = [...this.data.selectedItems]
        const i = selectedItems.indexOf(id)
        if (i > -1) selectedItems.splice(i, 1)
        this.setData({ selectedItems })
      }
      this.setData({ cart })
      wx.setStorageSync('shop-cart', cart)
      this.checkAllSelected()
      this.calculateTotal()
    }
  },

  increaseQuantity(e) {
    const id = e.currentTarget.dataset.id
    let cart = [...this.data.cart]
    const index = cart.findIndex(item => item.id === id)
    
    if (index > -1) {
      cart[index].quantity += 1
      this.setData({ cart })
      wx.setStorageSync('shop-cart', cart)
      this.calculateTotal()
    }
  },

  deleteItem(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          let cart = [...this.data.cart]
          const index = cart.findIndex(item => item.id === id)
          if (index > -1) {
            cart.splice(index, 1)
            let selectedItems = [...this.data.selectedItems]
            const i = selectedItems.indexOf(id)
            if (i > -1) selectedItems.splice(i, 1)
            this.setData({ cart, selectedItems })
            wx.setStorageSync('shop-cart', cart)
            this.checkAllSelected()
            this.calculateTotal()
          }
        }
      }
    })
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/shop-detail/shop-detail?id=${id}`
    })
  },

  goToShop() {
    wx.switchTab({
      url: '/pages/shop/shop'
    })
  },

  checkout() {
    if (this.data.selectedItems.length === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none'
      })
      return
    }
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  }
})
