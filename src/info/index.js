const caseName = "國泰13期"

export default {
  caseid: "52d1a551-fd9e-4125-9e06-6bb7047794dd", // 新發信系統 A/B 共用
  case_code: "13th-vip", // B 系統舊案代號
  caseNameC: caseName + "-vip", // C（GAS 備份）campaign_name，沿用原本的 -vip
  meta: {
    title: caseName,
    description: caseName,
    keywords: caseName,
  },
  address1: "接待會館", //按鈕區的--- 如空白會只呈現地址
  address2: "接待會館", //map點下確認的--- 如空白會顯示"導航地址"
  address: "台中市南屯區三民路與文心南路口",
  googleSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7282.778224713295!2d120.64385728545543!3d24.122969412649752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34693d0021cccd65%3A0xcd35d74704949dd8!2z5ZyL5rOw5Y2B5LiJ5pyf5paw5qGI5bu656-J5Z-65Zyw!5e0!3m2!1szh-TW!2stw!4v1742350577870!5m2!1szh-TW!2stw",
  googleLink: "https://maps.app.goo.gl/iUFyE7zsx7Cc9UzUA",
   phone: "04-2475-2388",
  fbLink: "//facebook.com/cathayredprod/",
  fbMessage: "//m.me/cathayredprod/",
  caseName: caseName,
  houseInfos: [
    /* */
    ["基地位置", "台中市南屯區龍富一路與永平路口"],
    ["接待會館", "台中市南屯區三民西路與文心南路口"],
    ["預約專線", "04-2475-2388"],
    ["樓層規劃", "13F/B2"],
    ["投資興建", "國泰建設份有限公司"],
    ["建築設計", "永豐建築師事務所"],
    ["景觀公設", "大述空間設計有限公司"],
    ["結構設計", "長新工程顧問有限公司"],
    ["企劃銷售", "創意家行銷股份有限公司"],
    ["建照號碼", "113中都建字第02195號"],
    
    
  ],
  gtmCode: ["GTM-T6CZVTGJ"], // 可放置多個
  recaptcha_site_key_v2: "6Lep-78UAAAAAMaZLtddpvpixEb8cqu7v7758gLz", //主1
  //recaptcha_site_key_v2: "6LdbrqAmAAAAAPj2D_6cBbflea1livK9Uud4FGmN", //主3
  //recaptcha_site_key_v2: "6LfGUjEaAAAAANYvhZQx5imGm23pRt0V-rOvkpNC", //主2
  recaptcha_site_key: "6Lck-L8UAAAAABxfvNA1NJuBrdl3iLFc3GkudC8s", // recaptcha v3
  recaptcha_user_token: "6Lck-L8UAAAAAIcvenwGDl8_Q1tKbrEYsKuriePa",
  order: {
    title: "RESERVATION",
    subTitle:"預約專線：04-2475-2388<br>若想了解建案資訊歡迎填寫表單或來電查詢，我們將由專人為您服務，謝謝",
    subTitle_m:"預約專線：04-2475-2388<br>若想了解建案資訊歡迎填寫表單或來電查詢，<br>我們將由專人為您服務，謝謝",
  },
  //底下2個 沒項目就會隱藏
   room_type: ["三房","四房"],
   budget: ["國泰世華銀行","國泰人壽"],
  navList: [
    {
      name: "連結橋科",
      target: ".anchor1",
      offset: "",
    },
    {
      name: "四大天王",
      target: ".anchor2",
      offset: "",
    },
    {
      name: "北高科技",
      target: ".anchor3",
      offset: "",
    },
    {
      name: "速度共構",
      target: ".anchor4",
      offset: "",
    },
    {
      name: "軌道經濟",
      target: ".anchor5",
      offset: "",
    },
    {
      name: "健康環抱",
      target: ".anchor6",
      offset: "",
    },
    {
      name: "優質學風",
      target: ".anchor7",
      offset: "",
    },
   /* {
      name: "崗石別墅",
      target: ".anchor8",
      offset: "",
    }, */
    {
      name: "雙強聯手",
      target: ".anchor9",
      offset: "",
    },
    {
      name: "品牌建材",
      target: ".anchor10",
      offset: "",
    },
  ],
  
}
