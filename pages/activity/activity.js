Page({
  data: {
    activeTab: 'youth',
    showModal: false,
    showSuccess: false,
    successText: '',
    selectedActivity: {},
    currentActivities: [],
    activities: {
      youth: [
        {
          id: 1,
          name: '出发吧，少年！研学线',
          description: '两天一夜红色研学，任务卡+营员手册+证书',
          image: 'https://picsum.photos/300/200?youth0',
          tags: ['研学营', '两天一夜', '任务卡', '证书'],
          status: '热招中',
          detail: '专为青少年打造的红色研学精品线路，两天一夜沉浸式体验，包含任务卡电子版、营员手册、纪念证书，让孩子在行走中感悟长征精神。',
          playSteps: ['选择日期和人数', '填写学校信息', '完成线上预约', 'Day1：纪念园→渡口→大剧院→祁禄山→夜读', 'Day2：潭头村→罗田岩→古街结营'],
          location: '于都县红色景点',
          time: '每月第一、三周周六出发',
          price: '¥999/人'
        },
        {
          id: 2,
          name: '开营仪式',
          description: '线上报名注册，生成专属电子营员证',
          image: 'https://picsum.photos/300/200?youth1',
          tags: ['线上报名', '电子营员证'],
          status: '报名中',
          detail: '通过小程序完成研学活动报名，系统自动生成专属电子营员证，可保存到手机相册，线下签到时出示验证。',
          playSteps: ['在小程序首页点击"活动中心"', '选择"青少年研学"分类', '点击"开营仪式"进入详情', '填写报名信息完成注册', '系统自动生成电子营员证'],
          location: '于都县中央红军长征出发地纪念园',
          time: '每周六、周日 09:00-12:00',
          price: '免费'
        },
        {
          id: 3,
          name: '寻访英烈',
          description: '选择英烈人物，撰写感悟并打卡',
          image: 'https://picsum.photos/300/200?youth2',
          tags: ['英烈故事', '感悟写作', '打卡任务'],
          status: '进行中',
          detail: '在小程序中选择一位长征英烈，了解其事迹后撰写感悟，完成线上打卡即可获得积分奖励。',
          playSteps: ['进入寻访英烈活动页面', '选择一位英烈人物', '阅读英烈事迹介绍', '撰写个人感悟', '提交打卡获得积分'],
          location: '各红色景点',
          time: '全天开放',
          price: '免费'
        },
        {
          id: 4,
          name: '最后一封家书',
          description: '在线写信，生成电子家书可打印',
          image: 'https://picsum.photos/300/200?youth3',
          tags: ['家书写作', '电子证书', '可打印'],
          status: '进行中',
          detail: '模拟长征时期战士写家书的场景，在线撰写一封家书，系统生成精美的电子家书，支持下载打印。',
          playSteps: ['进入家书写作页面', '选择收信人角色', '撰写家书内容', '选择信纸样式', '生成并下载电子家书'],
          location: '线上活动',
          time: '全天开放',
          price: '免费'
        },
        {
          id: 5,
          name: '非遗小传人',
          description: '线上预约非遗体验，完成任务集章',
          image: 'https://picsum.photos/300/200?youth4',
          tags: ['非遗体验', '任务集章', '预约报名'],
          status: '预约中',
          detail: '线上预约非遗体验课程，完成擂茶制作、草鞋编织等任务，收集电子印章，集满可兑换精美礼品。',
          playSteps: ['浏览非遗体验项目', '选择感兴趣的项目', '线上预约体验时间', '线下完成体验任务', '获取电子印章'],
          location: '雩都古街非遗体验区',
          time: '每周六、周日 14:00-17:00',
          price: '免费体验'
        }
      ],
      silver: [
        {
          id: 6,
          name: '岁月如歌·慢时光康养线',
          description: '老年专属通道，舒适体验，红歌会+兰花',
          image: 'https://picsum.photos/300/200?silver0',
          tags: ['康养游', '老年专属', '红歌会', '兰花小镇'],
          status: '热招中',
          detail: '专为中老年群体打造的舒适慢游线路，配备老年专属通道、无障碍设施提示、舒适时段推荐，让老年朋友在轻松氛围中感受红色文化。',
          playSteps: ['线上预约选择舒适时段', 'Day1：纪念园→大剧院→红歌会', 'Day2：潭头村→兰花小镇→罗田岩', '完成行程获取康养纪念卡', '活动照片可打印成册'],
          location: '于都县红色景点+康养基地',
          time: '每周二、周四、周六出发',
          price: '¥599/人'
        },
        {
          id: 7,
          name: '老照片故事会',
          description: '上传老照片，配文生成纪念卡片',
          image: 'https://picsum.photos/300/200?silver1',
          tags: ['照片上传', '故事分享', '纪念卡片'],
          status: '进行中',
          detail: '上传您珍藏的老照片，为照片配上文字故事，系统自动生成精美纪念卡片，可分享给亲友。',
          playSteps: ['进入老照片故事会', '上传老照片', '撰写照片故事', '选择卡片样式', '生成纪念卡片'],
          location: '线上活动',
          time: '全天开放',
          price: '免费'
        },
        {
          id: 8,
          name: '红歌打卡',
          description: '听红歌、学唱、录制分享',
          image: 'https://picsum.photos/300/200?silver2',
          tags: ['红歌学习', '录制分享', '互动交流'],
          status: '进行中',
          detail: '聆听经典红歌，跟随教学视频学唱，录制自己的演唱作品分享到社区，与其他爱好者互动交流。',
          playSteps: ['浏览红歌列表', '选择歌曲聆听', '观看教学视频', '录制演唱', '分享作品到社区'],
          location: '线上活动',
          time: '全天开放',
          price: '免费'
        },
        {
          id: 9,
          name: '兰花DIY',
          description: '线上预约，查看教程，分享作品',
          image: 'https://picsum.photos/300/200?silver3',
          tags: ['兰花种植', '线上预约', '作品分享'],
          status: '预约中',
          detail: '线上预约兰花种植体验，查看种植教程，完成作品后拍照分享，与其他爱好者交流心得。',
          playSteps: ['线上预约种植体验', '查看种植教程', '线下参与种植', '拍照记录作品', '分享到社区'],
          location: '禾丰兰花小镇',
          time: '每周六 09:00-11:00',
          price: '材料费用自理'
        }
      ],
      team: [
        {
          id: 10,
          name: '重走长征路·凝心聚力团建线',
          description: '企业定制，团队分组，祁禄山挑战赛+真人CS+畲族联欢',
          image: 'https://picsum.photos/300/200?team0',
          tags: ['团建营', '企业定制', '真人CS', '团队报告'],
          status: '热招中',
          detail: '为企业团队量身打造的红色团建精品线路，将长征精神转化为团队协作训练，包含祁禄山挑战赛、真人CS、畲族联欢等丰富活动，最终生成专属团建报告。',
          playSteps: ['企业定制需求沟通', '团队分组创建', 'Day1：纪念园→大剧院→祁禄山挑战赛→复盘', 'Day2：潭头村→红三军团旧址→真人CS→畲族联欢', '生成团建报告'],
          location: '于都县红色景点+团建基地',
          time: '每周五、周六、周日出发',
          price: '¥1999/人起'
        },
        {
          id: 11,
          name: '誓言墙',
          description: '线上签名，写承诺，生成团队海报',
          image: 'https://picsum.photos/300/200?team1',
          tags: ['团队签名', '承诺宣言', '海报生成'],
          status: '进行中',
          detail: '团队成员在线签名，写下团队承诺，系统自动生成专属团队海报，可下载打印作为团队纪念。',
          playSteps: ['创建或加入团队', '在线签名', '撰写团队承诺', '选择海报模板', '生成团队海报'],
          location: '线上活动',
          time: '全天开放',
          price: '免费'
        },
        {
          id: 12,
          name: '长征接力赛',
          description: '小程序计时，记录里程，团队排名',
          image: 'https://picsum.photos/300/200?team2',
          tags: ['接力挑战', '计时排名', '团队竞技'],
          status: '进行中',
          detail: '团队成员完成指定路线徒步挑战，小程序自动计时记录里程，参与团队排行榜竞争。',
          playSteps: ['组队报名', '选择挑战路线', '开始计时挑战', '完成打卡点任务', '查看团队排名'],
          location: '祁禄山红军长征小道',
          time: '每周日 08:00-12:00',
          price: '免费'
        },
        {
          id: 13,
          name: '团队复盘',
          description: '线上填写复盘卡，生成团队报告',
          image: 'https://picsum.photos/300/200?team3',
          tags: ['复盘分析', '报告生成', '团队总结'],
          status: '进行中',
          detail: '活动结束后在线填写团队复盘卡，系统自动生成团队总结报告，帮助团队提升协作能力。',
          playSteps: ['进入复盘页面', '填写团队表现', '分析经验教训', '制定改进计划', '生成团队报告'],
          location: '线上活动',
          time: '活动结束后3天内',
          price: '免费'
        }
      ],
      night: [
        {
          id: 14,
          name: '《长征第一渡》舞台剧',
          description: '在线购票/预约，电子票入场',
          image: 'https://picsum.photos/300/200?night1',
          tags: ['购票预约', '电子票', '实景演出'],
          status: '热映中',
          detail: '在线购票或预约观看《长征第一渡》大型实景演出，系统自动生成电子票，凭票入场观看。',
          playSteps: ['选择演出日期', '选择座位', '完成购票', '获取电子票', '凭票入场'],
          location: '长征大剧院',
          time: '每晚19:30-21:00',
          price: '按需购票'
        },
        {
          id: 15,
          name: '初心书屋夜读会',
          description: '在线报名，阅读分享',
          image: 'https://picsum.photos/300/200?night2',
          tags: ['阅读分享', '线上报名', '文化交流'],
          status: '报名中',
          detail: '在线报名参加初心书屋夜读会，与书友分享阅读心得，交流红色文化感悟。',
          playSteps: ['查看夜读会主题', '在线报名', '阅读指定书籍', '参与夜读分享', '交流心得体会'],
          location: '初心书屋',
          time: '每周五 19:00-21:00',
          price: '免费'
        },
        {
          id: 16,
          name: '贡江夜游',
          description: '在线预约，乘船夜游体验',
          image: 'https://picsum.photos/300/200?night3',
          tags: ['夜游体验', '在线预约', '灯光秀'],
          status: '预约中',
          detail: '在线预约贡江夜游，乘船欣赏于都河两岸夜景，感受红色城市的夜晚魅力。',
          playSteps: ['选择夜游时段', '在线预约', '前往码头检票', '乘船夜游', '欣赏夜景'],
          location: '于都河游船码头',
          time: '每晚19:00-22:00',
          price: '按需购票'
        },
        {
          id: 17,
          name: '非遗打铁花',
          description: '在线预约，观看非遗表演',
          image: 'https://picsum.photos/300/200?night4',
          tags: ['非遗表演', '在线预约', '视觉盛宴'],
          status: '预约中',
          detail: '在线预约观看非遗打铁花表演，感受传统技艺的震撼魅力。',
          playSteps: ['选择表演日期', '在线预约', '前往观看地点', '欣赏表演', '拍照分享'],
          location: '新长征广场',
          time: '每周六 20:00-21:00',
          price: '免费观看'
        }
      ]
    }
  },

  onLoad() {
    this.setData({
      currentActivities: this.data.activities['youth'] || []
    })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab,
      currentActivities: this.data.activities[tab] || []
    })
  },

  goToActivity(e) {
    const id = parseInt(e.currentTarget.dataset.id)
    const activities = this.data.activities[this.data.activeTab]
    const activity = activities.find(item => item.id === id)
    
    if (activity) {
      this.setData({
        selectedActivity: activity,
        showModal: true
      })
    }
  },

  closeModal() {
    this.setData({
      showModal: false,
      selectedActivity: {}
    })
  },

  shareActivity() {
    wx.showShareMenu({
      withShareTicket: true
    })
    wx.showToast({
      title: '请点击右上角分享',
      icon: 'none'
    })
  },

  joinActivity() {
    const activity = this.data.selectedActivity
    
    if (activity.status === '报名中' || activity.status === '预约中') {
      this.setData({
        showSuccess: true,
        successText: `已成功${activity.status === '报名中' ? '报名' : '预约'}「${activity.name}」活动！`
      })
      
      if (activity.id === 2) {
        this.generateMemberCard()
      } else if (activity.id === 4) {
        this.writeLetter()
      } else if (activity.id === 7) {
        this.uploadPhoto()
      } else if (activity.id === 11) {
        this.signOath()
      }
    } else {
      this.setData({
        showSuccess: true,
        successText: `已参加「${activity.name}」活动！`
      })
    }
    
    this.closeModal()
  },

  generateMemberCard() {
    wx.showToast({
      title: '电子营员证已生成',
      icon: 'success'
    })
  },

  writeLetter() {
    wx.showModal({
      title: '✍️ 家书写作',
      editable: true,
      placeholderText: '请写下您的家书内容...',
      success: (res) => {
        if (res.confirm && res.content) {
          wx.showToast({
            title: '家书已生成，可下载打印',
            icon: 'success'
          })
        }
      }
    })
  },

  uploadPhoto() {
    wx.chooseImage({
      count: 1,
      success: (res) => {
        wx.showModal({
          title: '📝 写故事',
          editable: true,
          placeholderText: '请为这张照片写一段故事...',
          success: (result) => {
            if (result.confirm) {
              wx.showToast({
                title: '纪念卡片已生成',
                icon: 'success'
              })
            }
          }
        })
      }
    })
  },

  signOath() {
    wx.showModal({
      title: '✍️ 团队誓言',
      editable: true,
      placeholderText: '请写下您的团队承诺...',
      success: (res) => {
        if (res.confirm && res.content) {
          wx.showToast({
            title: '团队海报已生成',
            icon: 'success'
          })
        }
      }
    })
  },

  closeSuccess() {
    this.setData({
      showSuccess: false,
      successText: ''
    })
  }
})