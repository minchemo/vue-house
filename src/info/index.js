const caseName = "理享城"

export default {
    caseid: "1ee49fb7-53f3-47af-80bd-de96cfe7b21e",
    address: "新北市五股區成泰路三段540號",
    googleSrc: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d903.2422824596586!2d121.452779!3d25.1029063!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442af00704250e9%3A0x5bea59507228025d!2z55CG5Lqr5Z-O5o6l5b6F5pyD6aSo!5e0!3m2!1szh-TW!2stw!4v1773798492469!5m2!1szh-TW!2stw",
    googleLink: "https://maps.app.goo.gl/Etxn3zVPiN5VzFVz9",
    phone: "02-2295-3888",
    fbLink: "https://www.facebook.com/wl2.debang/",
    fbMessage: "https://m.me/wl2.debang/",
    caseName: caseName,
    houseInfos: [
        ["投資興建", "夢享城-寶德建設股份有限公司"],
        ["投資興建", "理享城-德裕建設股份有限公司"],
        ["建照號碼", "夢享城-111股建字第0318號"],
        ["建照號碼", "理享城-111股建字第00331號"],
        ["工程營造", "鴻信營造股份有限公司"],
        ["外觀設計", "陳朝雄．A8聯合建築師事務所"],
        ["結構安全", "吳志強．永安結構顧問"],
        ["景觀設計", "徐世萃．大漢景觀設計"],
        ["公設設計", "夢享城-孫佩修．境業設計工程"],
        ["公設設計", "理享城-徐慈姿．衍荷空間設計"],
        ["規劃房型", "3房"],
    ],
    gtmCode: ["GTM-KKV2XKD"], // 可放置多個
    recaptcha_site_key_v2: "6Lep-78UAAAAAMaZLtddpvpixEb8cqu7v7758gLz", //主1
    //recaptcha_site_key_v2: "6LfGUjEaAAAAANYvhZQx5imGm23pRt0V-rOvkpNC", //主2
    //recaptcha_site_key_v2: "6LdbrqAmAAAAAPj2D_6cBbflea1livK9Uud4FGmN", //主3
    // recaptcha_site_key_v2: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI", //testkey
    recaptcha_site_key: "6Lck-L8UAAAAABxfvNA1NJuBrdl3iLFc3GkudC8s", // recaptcha v3
    recaptcha_user_token: "6Lck-L8UAAAAAIcvenwGDl8_Q1tKbrEYsKuriePa",
    order: {
        title: "預約賞屋",
        subTitle: "",
    },
    // 控制表單欄位
    //性別
    formConfig: {
        gender: {
            enabled: false,    // ✅ 控制顯示 / 隱藏
            required: false    // ✅ 是否必填（通常不會必填）
        }
    },
    //各種欄位（本案無）
    selectFields: {},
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
    navList: [{
        name: "理想啟城",
        target: ".s2",
        offset: "",
    }, {
        name: "理想環境",
        target: ".s3",
        offset: "",
    }, {
        name: "理想健康",
        target: ".s5",
        offset: "",
    }, {
        name: "理想交通",
        target: ".s6",
        offset: "",
    }, {
        name: "理想生活",
        target: ".s7",
        offset: "",
    }
    ],
}