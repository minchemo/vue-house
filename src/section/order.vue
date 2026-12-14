<template>
  <div id="order" class="order relative text-center">
    <div class="order-section">
      <!-- Title -->
      <img src="./order/title.png" class="title_img pc" alt="都廳大院">
      <img src="./order/titlem.png" class="title_img ph" alt="都廳大院">
      <div class="order-title font-['Noto_Serif_TC',serif] text-center">{{ info.order.title }}</div>
      <div class="order-subTitle text-center">{{ info.order.subTitle }}</div>

      <!-- Form -->
      <div class="form mx-auto relative flex justify-center">
        <div class="left h-full flex flex-col justify-between items-center">
          <label class="row name"><span>姓名<span>(必填)</span></span>
            <input type="text" placeholder="姓名" class="input w-full rounded-none" :value="formData.name"
              @input="(event) => (formData.name = event.target.value)" /></label>

          <!--  男女  -->
          <div class="gender">
            <label><input type="radio" name="gender" value="男"
                @input="(event) => (formData.gender = event.target.value)">先生</label>
            <label><input type="radio" name="gender" value="女"
                @input="(event) => (formData.gender = event.target.value)">女士</label>
          </div>

          <label class="row"><span>手機<span>(必填)</span></span>
            <input type="text" placeholder="手機" class="input w-full rounded-none" :value="formData.phone"
              @input="(event) => (formData.phone = event.target.value)" /></label>

          <!-- 動態 select 欄位產生 預算 用途 等 在index.js控制  -->
          <template v-for="(fieldData, fieldKey) in selectFields" :key="fieldKey">
            <label class="row">
              <span>{{ fieldData.title }}<span v-if="fieldData.required">*</span></span>
              <select class="select w-full rounded-none bg-white" v-model="formData[fieldKey]">
                <option value="" disabled>{{ fieldData.hold }}</option>
                <option v-for="option in fieldData.option" :value="option" :key="option">
                  {{ option }}
                </option>
              </select>
            </label>
          </template>
          <!-- 動態 select end-->
          <label class="row"><span>居住縣市</span>
            <select class="select w-full rounded-none" v-model="formData.city">
              <option value="" selected disabled>請選擇城市</option>
              <option v-for="city in cityList" :value="city.value" :key="city">
                {{ city.label }}
              </option>
            </select></label>
          <label class="row"><span>居住地區</span>
            <select class="select w-full rounded-none" v-model="formData.area">
              <option value="" selected disabled>請選擇地區</option>
              <option v-for="area in areaList" :value="area.value" :key="area">
                {{ area.label }}
              </option>
            </select></label>
        </div>
        <div class="right">
          <textarea :value="formData.msg" @input="(event) => (formData.msg = event.target.value)"
            class="row textarea w-full h-full rounded-none" placeholder="請輸入您的留言"></textarea>
        </div>
      </div>

      <!-- Policy -->
      <div class="flex gap-2 items-center justify-center control">
        <input type="checkbox" v-model="formData.policyChecked" :checked="formData.policyChecked"
          class="checkbox bg-white rounded-md" />
        <p class="text-[#042f75]">
          本人知悉並同意<label for="policy-modal"
            class="modal-button text-[#f08600] cursor-pointer hover:opacity-70">「個資告知事項聲明」</label>內容
        </p>
      </div>
      <Policy />

      <!-- Recaptcha -->
      <vue-recaptcha class="flex justify-center mt-3 z-10" ref="recaptcha" :sitekey="info.recaptcha_site_key_v2"
        @verify="onRecaptchaVerify" @expired="onRecaptchaUnVerify" />

      <!-- Send -->
      <div class="sendall mt-8 mx-auto">
        <button class="send hover:scale-90 btn cursor-pointer" v-if="!submitted" @click="send" :disabled="sending">
          即刻預約
        </button>
        <div v-else class="send-load">
          <svg class="animate-spin h-5 w-5 text-[#042f75]" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
          <span>發送中...</span>
        </div>
      </div>

      <!-- Contact Info -->
      <ContactInfo />
    </div>

    <!-- Map -->
    <Map v-if="info.address" />

    <!-- HouseInfo -->
    <HouseInfo />
  </div>
</template>

<style lang="scss">
@import "@/assets/style/function.scss";

.order {
  width: 100%;
  padding-top: size(115);
  background: url("./order/bg.jpg");
  background-size: auto 70%;
  position: relative;
  overflow: hidden;


  .leaf-left {
    width: size(465);
    position: absolute;
    top: 0;
    left: 0;
  }

  @keyframes an {
    to {
      transform: translate(0)
    }
  }

  .order-section {
    background-image: url(./order/bg.png);
    background-size: auto 100%;
    position: relative;
    overflow: hidden;
    min-height: size(500);
  }

  //都廳大院
  .title_img {
    width: size(930);
    margin-bottom: size(50);
  }

  .order-title {
    font-size: size(45);
    font-weight: 800;
    color: #042f75;

    .line {
      width: size(439);
    }
  }

  .order-title-img {
    width: size(1186);
    margin: size(80) auto size(35);
  }

  .order-subTitle {
    font-size: size(17);
    padding-top: .4em;
    letter-spacing: .1em;
    color: #042f75;
  }

  .cus-divider {
    margin: 0 auto;
    width: size(300);
    height: size(2);
    margin-bottom: size(50);
  }

  .form {
    width: size(920);
    min-width: 700px;
    gap: size(80);
    margin-top: size(30);
    margin-bottom: size(40);
    z-index: 50;
    align-items: stretch;

    .left {
      position: relative;
      flex: 1;
      gap: size(15);
      align-items: flex-start;
    }

    .right {
      flex: 1;
      height: auto;
    }

    &::after {
      content: "";
      width: size(1);
      height: 100%;
      background-color: #042f75;
      position: absolute;
    }

    .row {
      background: rgba(217, 217, 217, 0);
      color: #042f75;
      display: flex;
      width: 100%;
      align-items: center;
      border: #042f75 1px solid;

      >span {
        width: 5.5em;
        text-align: left;
        padding-left: 1em;
        font-weight: 600;

        >span {
          color: #f08600;
          font-size: 12px;
        }
      }

      input,
      select {
        background: inherit;
        flex: 1;
        font-weight: 400;
        color: hsla(217, 93%, 24%, 0.8);
        background: none;

        //姓名、手機、備註的註解文字
        &::placeholder {
          font-weight: 400;
          color: hsla(217, 93%, 24%, 0.8);
        }
      }

      option {
        font-weight: 400;
        color: hsla(217, 93%, 24%, 0.8);
      }

      select {
        background: url("//h35.banner.tw/img//select.svg") no-repeat calc(100% - .5em) 100%;
        background-size: auto 200%;
        transition: background .3s;

        &:focus {
          background-position: calc(100% - .5em) 0%;
        }
      }

      &.name {
        width: calc(100% - 3.8em);
      }

      //沒有性別的話這條槓掉
    }

    .gender {
      color: #042f75;
      font-weight: 600;
      display: flex;
      position: absolute;
      right: 0;
      flex-direction: column;

      label:first-child {
        margin-bottom: .3em;
      }

      input {
        margin-right: .3em;
      }
    }
  }

  //備註
  textarea {
    color: hsla(217, 93%, 24%, 0.8) !important;

    &::placeholder {
      font-weight: 400;
      color: hsla(217, 93%, 24%, 0.8);
    }
  }

  .sendall {
    font-size: 20px;
    font-weight: 400;
    line-height: 3.3;
    color: #042f75;
    height: 3.3em;
  }

  .send {
    font-size: 20px;
    letter-spacing: 0.9em;
    text-indent: 0.9em;
    color: #042f75;
    background-color: #919f9200;
    border: 1px solid #042f75;
    width: sizem(75);
    height: 3.3em;
    line-height: 3.3;
    z-index: 10;
    font-weight: 600;
    position: relative;
    border-radius: 0;
  }

  .send-load {
    letter-spacing: 0.9em;
    text-indent: 0.9em;
    height: 100%;
  }

  .animate-spin {
    display: inline-block;
    margin: 0 .5em;
    animation: spin 1s linear infinite;
  }

  .control {
    font-size: size(16);
    color: #042f75;
    position: relative;
  }
}

//立昕
.footer {
  width: 100%;
  height: 40px;
  background: #000;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
}

.pc {
  display: block;
}

.ph {
  display: none;
}

@media screen and (max-width:768px) {
  .order-section {
    min-height: sizem(800);
    position: relative;
  }

  .order {
    min-height: sizem(2300);
    background: url("./order/bgm.jpg");
    background-size: 100%;

    .leaf-left {
      width: 100%;
      position: absolute;
      top: 0;
      left: 0;
    }

    .leaf-right {
      width: size(1300);
      position: absolute;
      bottom: calc(17% + #{size(440 - 1080 * .5)});
    }

    //都廳大院
    .title_img {
      width: size(1500);
      margin-top: size(300);
      margin-bottom: 0;
    }

    .order-title-img {
      width: sizem(250);
      margin: sizem(50) auto sizem(30);
    }

    .order-title {
      font-size: sizem(27);
      margin-top: size(150);

      .line {
        width: sizem(258);
      }
    }

    .order-subTitle {
      font-size: sizem(12);
      padding-top: size(50);
    }

    .form {
      width: sizem(310);
      min-width: 0;
      height: auto;
      gap: sizem(10);
      margin-bottom: sizem(10);
      flex-direction: column;
      margin-top: sizem(20);

      .row {
        &>span {
          font-size: size(65);

          >span {
            font-size: 10px;
          }
        }

        select {
          font-size: size(65);
        }

        input {
          font-size: size(65);
        }
      }

      .left {
        width: 100%;
        gap: sizem(15);

        label {
          height: sizem(50);
        }
      }

      //男女
      .gender label {
        margin-top: size(10);
        font-size: size(65);
        height: sizem(20);
      }

      .right {
        width: 100%;
        height: sizem(100);

        .row {
          height: 10em;
        }
      }

      &::after {
        display: none;
      }
    }

    .sendall {
      font-size: sizem(21);
    }

    .send {
      width: sizem(310);
      height: sizem(72);
      font-size: size(100);
    }

    .control {
      font-size: sizem(14.6);
    }
  }

  //備註
  textarea {
    font-size: size(65) !important;
  }

  .pc {
    display: none;
  }

  .ph {
    display: block;
  }
}
</style>

<script setup>
// 2026-10-28 修正版（2026-12-03 換新發信系統 ABC）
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
  formData.area = areaList.value[0]?.value || ""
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
const onRecaptchaUnVerify = onRecaptchaExpired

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