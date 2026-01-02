// index.js
Page({
  data: {
    image: "",
    title: "",
    price: "",
    description: "",
    category: ""
  },

  onLoad() {
  
    wx.request({
      url: 'https://fakestoreapi.com/products',
      success: res => {
        let result = res.data;
        let product = result[0];

        this.setData({
          title: product.title,
          price: product.price,
          description: product.description,
          category: product.category
        })

      }
    })

  }
})
