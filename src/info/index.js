const caseName = "文華苑"

export default {
  caseid: "dd5e36f7-230f-4c1d-8b06-6f652f060e1f",
  address1: "建案位置", //按鈕區的--- 如空白會只呈現地址
  address2: "導航地址", //map點下確認的--- 如空白會顯示"導航地址"
  address: "新北市新莊區中原路189之1號對面",
  googleSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7228.800945082178!2d121.44721378617443!3d25.054412237467602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442a99b99f91153%3A0x27819cc683163bc3!2z5paH6I-v6IuR5bu656-J5Z-65Zyw!5e0!3m2!1szh-TW!2stw!4v1796364761565!5m2!1szh-TW!2stw",
  googleLink: "https://maps.app.goo.gl/pPMiM9o6HFjxMt7F7",
  phone: "02-2279-1188",
  fbLink: "https://www.facebook.com/61554320400557",
  fbMessage: "https://m.me/61554320400557",
  caseName: caseName,
  houseInfos: [
    ["建築規劃", "中德建設股份有限公司"],
    ["建照號碼", "113莊建字第00028號"],
    ["建築設計", "高仲廷建築師事務所 高仲廷"],
    ["結構工程", "永安結構顧問 吳志強"],
    ["公設大廳", "呈境設計 袁世賢"],
    ["景觀園藝", "瀚鼎設計 顏名伸"],
    ["坪數規劃", "20-28坪"],
    ["代銷企劃", "得邦廣告"],
  ],
  gtmCode: ["GTM-WGDV7JR5"], // 可放置多個
  //recaptcha_site_key_v2: "6LdbrqAmAAAAAPj2D_6cBbflea1livK9Uud4FGmN", //主3
  recaptcha_site_key_v2: "6Lep-78UAAAAAMaZLtddpvpixEb8cqu7v7758gLz", //主1
  //recaptcha_site_key_v2: "6LfGUjEaAAAAANYvhZQx5imGm23pRt0V-rOvkpNC", //主2
  recaptcha_site_key: "6Lck-L8UAAAAABxfvNA1NJuBrdl3iLFc3GkudC8s", // recaptcha v3
  recaptcha_user_token: "6Lck-L8UAAAAAIcvenwGDl8_Q1tKbrEYsKuriePa",
  order: {
    title: "我想了解",
    subTitle: "歡迎預約，將有專人與您聯絡，我們將竭誠為您服務",
  },
  // 控制表單欄位
  //性別
  formConfig: {
    gender: {
      enabled: false,    // ✅ 控制顯示 / 隱藏
      required: false    // ✅ 是否必填（通常不會必填）
    }
  },
  //底下2個 沒項目就會隱藏
  selectFields: {
    room_type: {
      title: "需求",
      type: "select",
      hold: "請選擇房型",
      option: ["兩房", "三房", "店面", "其他"],
      required: false,
    },
    budget: {
      title: "預算",
      type: "select",
      hold: "請選擇區間",
      option: ["1500-1800萬",
        "1800-2000萬",
        "2000-2200萬",
        "2200-2500萬",
        "2500萬以上"],
      required: false,
    },
  },
  //縣市地區
  locationConfig: {
    city: {
      enabled: true,
      required: false
    },
    area: {
      enabled: true,     // ⚠️ 不能單獨 true
      required: false
    }
  },
  navList: [
    {
      name: "國家級副都心",
      target: ".s2",
      offset: "",
    },
    {
      name: "清溪川首排",
      target: ".s31",
      offset: "",
    },
    {
      name: "雙大道樞紐",
      target: ".s32",
      offset: "",
    },
    {
      name: "副都心的驚嘆號",
      target: ".s4",
      offset: "",
    },
    {
      name: "立即預約",
      target: ".order",
      offset: "",
      type: "btn",
    },
  ],
}
