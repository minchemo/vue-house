<template>
  <div id="order" class="order relative text-center ">
    <div class="order-section">
    <div class="img">
      <img src="./s1/img.png">
    </div>

      <div class="en">CONTACT US</div>
      <!--  <div class="order-title" v-if="info.order.title" v-html="info.order.title"></div>
      <div class="order-subTitle text-center" v-if="info.order.subTitle"
        v-html="$isMobile() && info.order.subTitle_mo ? info.order.subTitle_mo : info.order.subTitle">
      </div>
      -->
      <!-- FORM -->
      <div class="form mx-auto relative flex justify-center">

        <div class="left h-full flex flex-col justify-between items-center">
          <div class="name">
            <!-- 姓名 -->
            <label class="row">
              <span>姓名<span>*</span></span>
              <input v-model="formData.name" type="text" class="input w-full" placeholder="請填寫姓名" />
            </label>

            <!-- 性別（可開關） -->
            <div v-if="info.formConfig?.gender?.enabled" class="gender">
              <label>
                <input type="radio" value="男" v-model="formData.gender" />先生
              </label>
              <label>
                <input type="radio" value="女" v-model="formData.gender" />女士
              </label>
            </div>
          </div>

          <!-- 手機 -->
          <label class="row">
            <span>手機<span>*</span></span>
            <input v-model="formData.phone" type="text" class="input w-full" placeholder="請填寫電話" />
          </label>

          <!-- 動態欄位 -->
          <template v-for="(field, key) in selectFields" :key="key">
            <label class="row" v-if="!field.hidden">

              <span>
                {{ field.title }}
                <span v-if="field.required">*</span>
              </span>

              <select v-if="field.type === 'select'" v-model="formData[key]" class="select w-full rounded-none">

                <option value="" disabled>{{ field.hold }}</option>
                <option v-for="opt in field.option" :key="opt" :value="opt">
                  {{ opt }}
                </option>
              </select>

              <input v-else v-model="formData[key]" type="text" class="input w-full" :placeholder="field.hold" />
            </label>
          </template>

          <!-- 縣市 -->
          <label class="row" v-if="info.locationConfig?.city?.enabled">
            <span>居住縣市<span v-if="info.locationConfig?.city?.required">*</span></span>

            <select v-model="formData.city" class="select w-full">
              <option value="" disabled>請選擇城市</option>
              <option v-for="c in cityList" :key="c.value" :value="c.value">
                {{ c.label }}
              </option>
            </select>
          </label>

          <!-- 地區 -->
          <Transition name="area-drop">
            <label class="row" v-if="info.locationConfig?.area?.enabled && formData.city">
              <span>居住地區<span v-if="info.locationConfig?.area?.required">*</span></span>
              <select v-model="formData.area" class="select w-full">
                <option value="" disabled>請選擇地區</option>
                <option v-for="a in areaList" :key="a.value" :value="a.value">
                  {{ a.label }}
                </option>
              </select>
            </label>
          </Transition>

        </div>

        <!-- 留言 -->
        <div class="right">
          <textarea v-model="formData.msg" class="row textarea w-full h-full rounded-none"
            placeholder="(非必填) 請輸入您的留言"></textarea>
        </div>

      </div>

      <!-- 同意 -->
      <div class="flex gap-2 items-center justify-center control">
        <input type="checkbox" v-model="formData.policyChecked" class="checkbox" />
        <p>
          本人知悉並同意<label for="policy-modal" class="cursor-pointer">「個資告知事項聲明」</label>內容
        </p>
      </div>

      <Policy />

      <!-- recaptcha -->
      <vue-recaptcha class="flex justify-center mt-8 relative z-10" :sitekey="info.recaptcha_site_key_v2"
        @verify="onRecaptchaVerify" @expired="onRecaptchaExpired" />

      <!-- submit -->
      <div class="sendall mt-8 mb-12 mx-auto">

        <button v-if="!submitted" class="send" :disabled="sending" @click="send">
          即刻預約<span>APPOINTMENT</span>
        </button>

        <div v-else class="send-load">
          發送中...
        </div>

      </div>

      <ContactInfo />
    </div>

    <Map v-if="info.address" />
    <HouseInfo />

  </div>
</template>
<style lang="scss">
@import "@/assets/style/function.scss";


.order {
  width: 100%;
  padding-top: 10.5em;
  font-size: 16px;
  @media screen and (max-width:768px) {
  padding-top: 3.5em;
  font-size: 15px;
  }

  .order-section {
    position: relative;
  //  overflow: hidden;
    min-height: size(500);
      .en {
        color: #133C36;
        font-size: sizem(32);

        @media screen and (min-width: 768px) {
          font-size: size(63);
        }
      }
@keyframes an {
  to {
    transform: translateX(0%);
  }
}
  .img {
    position: absolute;
    pointer-events: none; // 裝飾圖不擋下方按鈕的滑入/點擊
    width: sizem(480);
      bottom: 0;
      right:  0;
      transform: rotate(-17deg)scale(-1 ,-1.5);
      transform-origin: 60% 50%;
      img{width: 100%;
      transform: skewX(-8deg)translateX(-3%);
      transform-origin: 0 0;
      animation: an 6s linear infinite alternate;}

    @media screen and (min-width: 768px) {
    width: size(1780);
    }
  }
  }

  .order-title {
    font-size: 2.4em;
    font-weight: 700;
    color: #918177;
    padding-top: .4em;
  }

  .order-subTitle {
    font-size: 1.05em;
    padding-top: .5em;
    letter-spacing: .05em;
    color: #000000;
  }

  .form {
    width: min(1200px, 95%);
    gap: 4em;
    margin-top: 2.5em;
    margin-bottom: 2.5em;
    z-index: 50;
    align-items: stretch;

    .left {
      position: relative;
      flex: 1;
      gap: 1.25em;
      align-items: flex-start;
    }

    .right {
      flex: 1;
      height: auto;
      display: flex;

      textarea { flex: 1; height: 100%; }
    }

    &::after {
      content: "";
      width: 1px;
      height: 100%;
      background-color: #00000026;
      position: absolute;
      top: 0; left: 0; right: 0; margin: auto;
    }

    .row {
      background: #FFFFFF66;
      color: #000000;
      display: flex;
      width: 100%;
      align-items: center;
      border: 1px solid #0000004D;
      border-radius: 0px;

      > span {
        min-width: 5.5em;
        text-align: left;
        padding-left: 1em;
        color: #444444;

        > span {
          color: #cc0000;
        }
      }

      input,
      select {
        background: transparent;
        flex: 1;
        color: inherit;
      }

      input::placeholder {
        color: #999999;
      }
      option {
        color: #666;
      }

      select {
        background: url("//h35.banner.tw/img//select.svg") no-repeat calc(100% - .5em) 100%;
        background-size: auto 200%;
        transition: background .3s;

        &:focus {
          background-position: calc(100% - .5em) 0%;
        }
      }
    }

    .name {
      width: 100%;
      display: flex;
      gap: .7em;
      .row { flex: 1; }
    }

    .gender {
      display: flex;
      right: 0;
      flex-direction: column;
      justify-content: center;
      margin-left: .7em;
      color: #444444;

      label:first-child {
        margin-bottom: .3em;
      }
      input {
        margin-right: .3em;
      }
    }
  }

  .control {
    font-size: 16px;
    position: relative;
    z-index: 10;

    p {
      color: #000000;
    }
    label[for="policy-modal"] {
      color: #c0392b;
      cursor: pointer;
    }
    input[type="checkbox"] {
      border: 1px solid #666;
      background-color: #fff;
    }
  }

  .send {
    font-size: 1.438rem;
    background: #133C36 url("@/section/s1/bg2.jpg");
    border: 0;
    padding: .7em 0;
    letter-spacing: 0.5em;
    line-height: 1.5;
    text-indent: 0.5em;
    border-radius: 0cm;
    text-align: center;
    width: 18em;
    z-index: 10;
    color: #ffe893;
    position: relative;
    transition: transform .3s;
    font-weight: 400;
    &::before{content: "";
  position: absolute;
  width: 100%;top: 0;left: 0;height: 100%;

mix-blend-mode: overlay;
  border: 8px solid;
  border-color: #DDD #444 #222  #444;
  }
    span{font-size: .5em;letter-spacing: 0.4em;display: block;font-weight: 400;text-indent: -0.01em;}
    &:hover { transform: scale(.9); }
  }
  .send-load { color:#000000; }
}
@media screen and (max-width:768px) {
  .order {
    width: 100%;
    padding-bottom: sizem(63);
  .order-section {
    min-height: sizem(800);
    position: relative;

  }
    .order-title,
    .order-subTitle{
      width: sizem(310);
      margin: 0 auto;
    }

    .form {
      width: sizem(310);
      min-width: 0;
      flex-direction: column;
      gap: 0;
      margin: 2em auto 2em;

      .left {
        width: 100%;
      }

      .right {
        width: 100%;
        height:6.25em;
        margin-top: 1.1em;

        .row{
          height: 7em;
        }
      }

      &::after {
        display: none;
      }
    }
    .send {
      width: sizem(310);
    }

    .control {
      font-size: 14px;
    }
  }
}

.area-drop-enter-active {
  transition: all 0.35s ease;
  overflow: hidden;
}
.area-drop-enter-from {
  max-height: 0;
  opacity: 0;
}
.area-drop-enter-to {
  max-height: 4em;
  opacity: 1;
}


</style>

<script setup>
// 2026-10-28 修正版
import Policy from "@/section/form/policy.vue"
import ContactInfo from "@/section/form/contactInfo.vue"
import Map from "@/section/form/map.vue"
import HouseInfo from "@/section/form/houseInfo.vue"

import info from "@/info"
import { cityList, renderAreaList } from "@/info/address.js"
import { ref, reactive, watch, computed, getCurrentInstance } from "vue"
import { VueRecaptcha } from "vue-recaptcha"
import { useToast } from "vue-toastification"

const toast = useToast()
const sending = ref(false)
const submitted = ref(false)

const globals = getCurrentInstance().appContext.config.globalProperties
const isMobile = computed(() => globals.$isMobile())

const selectFields = info.selectFields || {}
const formConfig = info.formConfig || {}
const locationConfig = info.locationConfig || {}

// ==========================
// 🔥 FORM DATA
// ==========================
const formData = reactive({
  name: "",
  phone: "",
  email: "",
  msg: "",
  city: "",
  area: "",
  gender: "",
  policyChecked: false,
  r_verify: false,

  ...Object.keys(selectFields).reduce((acc, k) => {
    acc[k] = ""
    return acc
  }, {})
})

// ==========================
// 🔥 FIELD LABEL MAP
// ==========================
const fieldLabelMap = {
  name: "姓名",
  phone: "手機",
  email: "信箱",
  gender: "性別",
  city: "居住縣市",
  area: "居住地區",
  policyChecked: "個資聲明",
  r_verify: "我不是機器人",
  ...Object.fromEntries(
    Object.entries(selectFields).map(([k, v]) => [k, v.title])
  )
}

// ==========================
// 🔥 AREA LIST CONTROL
// ==========================
const areaList = ref([])

watch(() => formData.city, (val) => {
  if (!val) {
    formData.area = ""
    areaList.value = []
    return
  }

  areaList.value = renderAreaList(val)
  formData.area = ""
})

// ==========================
// 🔥 REQUIRED RULE ENGINE
// ==========================
const isRequired = (key) => {
  if (key === "name" || key === "phone") return true
  if (key === "policyChecked") return true
  if (key === "r_verify") return true
  if (key === "gender") return formConfig.gender?.required
  if (key === "city") return locationConfig.city?.required
  if (key === "area") return locationConfig.area?.required

  if (selectFields[key]) return selectFields[key].required

  return false
}

// ==========================
// 🔥 RECAPTCHA
// ==========================
const onRecaptchaVerify = (token) => {
  formData.r_verify = token
}

const onRecaptchaExpired = () => {
  formData.r_verify = false
  toast.warning("驗證已過期")
}

// ==========================
// 🔥 SUBMIT (正式發送)
// ==========================
const send = async () => {
  const urlParams = new URLSearchParams(window.location.search)

  const utmSource = urlParams.get("utm_source") || "null"
  const utmMedium = urlParams.get("utm_medium") || "null"
  const utmContent = urlParams.get("utm_content") || "null"
  const utmCampaign = urlParams.get("utm_campaign") || "null"

  const utm = {
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_content: utmContent,
    utm_campaign: utmCampaign
  }

  // 1. 性別標籤處理
  if (formData.gender && formConfig.gender?.enabled) {
    const tag = `(${formData.gender})`
    if (!formData.name.includes(tag)) {
      formData.name += tag
    }
  }

  // 2. 必填欄位驗證
  const unfill = []
  for (const [key, value] of Object.entries(formData)) {
    if (!isRequired(key)) continue
    if (value === "" || value === false) {
      unfill.push(key)
    }
  }

  if (unfill.length) {
    const labels = unfill.map(k => fieldLabelMap[k] || k)
    toast.error(`請填寫：${labels.join(", ")}`)
    return
  }

  const phoneReg = /^(09)[0-9]{8}$/
  if (!phoneReg.test(formData.phone)) {
    toast.error("手機格式錯誤")
    return
  }

  if (sending.value) return
  sending.value = true
  submitted.value = true

  // ====================================================
  // 📦 1. A 系統資料組裝 (leads.lixin - 主要系統)
  // ====================================================
  // 留言：沒填時一律送「無留言」（B 系統留言空白會被擋）
  const msgText = (formData.msg || "").trim() || "無留言"

  const presendA = {
    caseId: info.caseid,
    form: {},
    validation: {
      siteKey: info.recaptcha_site_key_v2,
      recaptchaToken: formData.r_verify
    }
  }

  for (const [k, v] of Object.entries(formData)) {
    if (["policyChecked", "r_verify"].includes(k)) continue
    if (k === "area" && !v) continue
    presendA.form[k] = v
  }
  presendA.form.note = msgText
  delete presendA.form.msg
  Object.assign(presendA.form, utm)

  // ====================================================
  // 📦 2. B 系統資料組裝 (service-sys - 舊系統)
  // ====================================================
  const presendB = new FormData()

  // 基本標準欄位
  presendB.append("name", formData.name || "")
  presendB.append("phone", formData.phone || "")
  if (formData.email) presendB.append("email", formData.email)
  if (formData.gender) presendB.append("gender", formData.gender)
  if (formData.city) presendB.append("city", formData.city)
  if (formData.area) presendB.append("area", formData.area)

  const assignedBFields = {
    room_type: false,
    budget: false
  }
  const extraFieldsForBMessage = []

  // 走訪 selectFields 依據 apiB 歸類，多餘項目放入留言
  for (const [key, fieldConfig] of Object.entries(selectFields)) {
    const val = formData[key]
    if (!val) continue

    const label = fieldConfig.title || key
    const targetBKey = fieldConfig.apiB || key

    if (targetBKey === "room_type" && !assignedBFields.room_type) {
      presendB.append("room_type", val)
      assignedBFields.room_type = true
    } else if (targetBKey === "budget" && !assignedBFields.budget) {
      presendB.append("budget", val)
      assignedBFields.budget = true
    } else {
      extraFieldsForBMessage.push(`${label}：${val}`)
    }
  }

  // 留言組裝 (雙重傳遞 message 與 msg)
  if (extraFieldsForBMessage.length > 0) {
    extraFieldsForBMessage.push(`留言：${msgText}`)
  } else {
    extraFieldsForBMessage.push(msgText)
  }

  const combinedBMessage = extraFieldsForBMessage.join(" / ")
  presendB.append("message", combinedBMessage)
  presendB.append("msg", combinedBMessage)

  // UTM 與案件號
  Object.entries(utm).forEach(([k, v]) => presendB.append(k, v))
  presendB.append(
    "case_code",
    info.case_code || info.caseid_j || info.caseid || ""
  )

  // ====================================================
  // 📦 3. C 系統資料組裝 (Google Apps Script - 備份試算表)
  // ====================================================
  const dynamicMsgParts = []

  for (const [key, fieldConfig] of Object.entries(selectFields)) {
    const val = formData[key]
    if (val) {
      const label = fieldConfig.title || key
      dynamicMsgParts.push(`${label}：${val}`)
    }
  }

  if (dynamicMsgParts.length > 0) {
    dynamicMsgParts.push(`留言：${msgText}`)
  } else {
    dynamicMsgParts.push(msgText)
  }

  const combinedCMsg = dynamicMsgParts.join(" / ")

  const scriptParams = new URLSearchParams()
  scriptParams.append("name", formData.name || "")
  scriptParams.append("phone", formData.phone || "")
  scriptParams.append("email", formData.email || "")
  scriptParams.append("cityarea", `${formData.city || ""}${formData.area || ""}`)
  scriptParams.append("msg", combinedCMsg)
  scriptParams.append("utm_source", utmSource)
  scriptParams.append("utm_medium", utmMedium)
  scriptParams.append("utm_content", utmContent)
  scriptParams.append("utm_campaign", utmCampaign)
  const t = new Date(Date.now() + 8 * 60 * 60 * 1000)
  const pad = (n) => String(n).padStart(2, "0")
  const date = `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}`
  scriptParams.append("date", date)
  scriptParams.append("campaign_name", info.caseName || "")

  const scriptUrl = `https://script.google.com/macros/s/AKfycbyQKCOhxPqCrLXWdxsAaAH06Zwz_p6mZ5swK80USQ/exec?${scriptParams.toString()}`

  // ====================================================
  // 🚀 發送流程：ABC 
  // ====================================================
  try {
    // C：備份，不等待
    fetch(scriptUrl, {
      method: "GET",
      mode: "no-cors",
      keepalive: true
    }).catch(() => { })

    // B：過渡期仍使用，不擋跳轉，但失敗要留紀錄
    fetch("https://service-sys.lixin.com.tw/reserve/" + (info.caseid_j || info.caseid), {
      method: "POST",
      body: presendB,
      keepalive: true
    }).catch((e) => console.warn("B 系統送出失敗", e))

    // A：主要系統，等它成功才跳轉
    const resA = await fetch("https://leads.lixin.com.tw/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(presendA),
      keepalive: true
    })

    if (!resA.ok) throw new Error("A not ok")

    window.location.href = "formThanks"
  } catch (err) {
    console.error("A 系統送出失敗:", err)
    toast.error("送出失敗，請稍後再試")
    sending.value = false
    submitted.value = false
  }
}
</script>