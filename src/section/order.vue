<template>
  <div id="order" class="order relative text-center">
    <img class="order-bg" src="@/section/s1/tree.webp" alt="" srcset="">
    <div class="order-section">
      <!-- Title -->
       <div class="order-title-all relative z-10">
       <!-- <img class="order-title-img" src="@/section/form/ordertitle.svg" alt="" srcset=""> -->
      <div class="order-title text-center font-['Noto_Serif_TC',serif]" v-html="info.order.title" v-if="info.order.title"></div>
      <div class="order-subTitle text-center" v-html="$isMobile()?info.order.subTitle_m:info.order.subTitle" v-if="info.order.subTitle"></div>
    </div>
      <!-- <div class="cus-divider"></div> -->

      <!-- Title Image
      <img class="order-title-img" src="@/section/form/ordertitle.png" alt="" srcset="">
 -->
      <!-- Custom Image -->

      <!-- Form -->
      <div class="form mx-auto relative flex justify-center z-10">
       <!--  <div class="s-order-title">
          <p>
            {{ info.order.title }}
          </p>
          <p>
            {{ info.order.subTitle }}
          </p>
        </div> -->
        <div class="left h-full flex flex-col justify-between items-center">
          <label class="row" v-if="info.budget.length > 0"
            ><span>貴賓身份<span>*</span></span>
            <select
              class="select w-full rounded-none bg-white"
              v-model="formData.budget"
            >
              <option value="" selected disabled>請選擇</option>
              <option
                v-for="budget in info.budget"
                :value="budget"
                v-text="budget"
                :key="budget"
              ></option>
            </select>
          </label>
          <label class="row name"
            ><span>貴賓姓名<span>*</span></span>
            <input
              type="text"
              placeholder="姓名"
              class="input w-full rounded-none placeholder:text-[#999999]"
              :value="formData.name"
              @input="(event) => (formData.name = event.target.value)"
          /></label>
           <!--    --><div class="gender">
          <label><input  type="radio" name="gender" value="男" 
              @input="(event) => (formData.gender = event.target.value)">先生</label>
          <label><input  type="radio" name="gender" value="女" 
              @input="(event) => (formData.gender = event.target.value)">女士</label>
        </div>
          <label class="row"
            ><span>連絡電話<span>*</span></span>
            <input
              type="text"
              placeholder="電話"
              class="input w-full rounded-none placeholder:text-[#999999]"
              :value="formData.phone"
              @input="(event) => (formData.phone = event.target.value)"
          /></label>

          <label class="row" v-if="info.room_type.length > 0"
            ><span>需求房型</span>
            <select
              class="select w-full rounded-none"
              v-model="formData.room_type"
            >
              <option value="" selected disabled>請選擇房型</option>
              <option
                v-for="room in info.room_type"
                :value="room"
                v-text="room"
                :key="room"
              ></option></select
          ></label>
         <!--  <label class="row"
            ><span>居住縣市</span>
            <select class="select w-full rounded-none" v-model="formData.city">
              <option value="" selected disabled>請選擇城市</option>
              <option v-for="city in cityList" :value="city.value" :key="city">
                {{ city.label }}
              </option>
            </select></label
          > -->
          <!-- 
          <label class="row"
            ><span>居住地區</span>
            <select class="select w-full rounded-none" v-model="formData.area">
              <option value="" selected disabled>請選擇地區</option>
              <option v-for="area in areaList" :value="area.value" :key="area">
                {{ area.label }}
              </option>
            </select></label
          >  -->
        </div>
        <div class="right">
          <textarea
            :value="formData.msg"
            @input="(event) => (formData.msg = event.target.value)"
            class="row textarea w-full h-full rounded-none"
            placeholder="請輸入您的留言"
          ></textarea>
        </div>
      </div>

        <div class="flex flex-col w-full items-center">
          <!-- Policy -->
          <div
            class="flex gap-2 items-center justify-start control relative z-10 whitespace-nowrap"
          >
            <input
              type="checkbox"
              v-model="formData.policyChecked"
              :checked="formData.policyChecked"
              class="checkbox bg-white rounded-none"
            />
            <p class="text-[#000]">
              本人知悉並同意
              <a href="https://www.cathay-red.com.tw/tw/Home/Privacy" target="_blank" class="modal-button text-[#c00] cursor-pointer font-bold hover:opacity-70 whitespace-nowrap">「個資告知事項聲明」</a>內容
            </p>
          </div>
          <Policy />

          <!-- Recaptcha -->
          <vue-recaptcha
            class="flex justify-start mt-4 relative z-10 left-0 ml-0"
            ref="recaptcha"
            :sitekey="info.recaptcha_site_key_v2"
            @verify="onRecaptchaVerify"
            @expired="onRecaptchaUnVerify"
          />
        </div>

        <!-- Send -->
        <div class="send btn cursor-pointer relative z-10" @click="send()">
          {{ sending ? "發送中.." : "即刻預約" }}
        </div>

    </div>
    <!-- HouseInfo -->
    <HouseInfo />
      <!-- Contact Info -->
      <ContactInfo />

    <!-- Map -->
    <Map v-if="info.address" />
  <!--div
    class="footer flex items-center justify-center w-full h-[40px] bg-[#302626]"
  >
    <a href="https://www.lixin.com.tw/" target="_blank"
      ><img
        class="hover:opacity-50"
        src="//h35.banner.tw/img//footerLogo.gif"
        alt="立炘數位"
        srcset=""
    /></a>
    <a
      href="https://www.h35.tw/admin/test/login"
      target="_blank"
      class="text-white text-xs"
      >網頁製作</a
    >
  </div-->

  </div>
</template>

<style lang="scss">
@import "@/assets/style/function.scss";

.order-section {
  @apply bg-cover bg-bottom;
  position: relative;
  overflow: hidden;
  padding: 0 0;
  padding-top: size(150);
  font-size: 0.875rem;
//  background-image: url("@/section/orderbg.jpg");
@media screen and (min-width: 768px) {
&::before{content: "";
display: block;
background: #fffc;
top: 5rem;
left: 0;right: 0;
height: calc(18.5vw + 470px);position: absolute;margin: auto;
width: size(1100);
min-width: 950px;
border-radius: 5rem;
box-shadow:0 40px 40px -15px #0009;
}

}

}

.order {
  @apply font-['Noto_Sans_TC'];
  position: relative;
  width: 100%;
  padding-top: 0;
@keyframes tree{
  to{transform: skewX(-1deg);}
}
  .order-bg {
    position: absolute;
    top: size(190);
    left: size(70);
    width: size(2720);
    //z-index: 2;
    user-select: none; // opacity: .7;
    pointer-events: none;
    transform: skewX(2deg);transform-origin:50% 90%;
    animation:5s tree ease-in-out alternate infinite;
  }
  .order-title-all{
    width: size(900);
    min-width: 750px;
    text-align: left;
    border-left: 2px solid #B28247;
    padding: 0 0 0 1em;
    margin: auto;}
.order-title-img{
 width: 20.3em;
  margin: auto auto auto 0;}
  .order-title {
    font-size: size(37);
    font-weight: 600;
    color: #B28247;
    text-align: left;
    line-height: 1.2;
   // padding-top:2em;
    margin: 0;
  }

  .order-subTitle{
    color: #666;
    padding:.8em 0 0;
    letter-spacing: 0em;
    font-weight: 500;
    margin: 0;
    text-align: left;
  }

  .cus-divider {
    margin: 0 auto;
    width: size(300);
    height: size(2);
    margin-bottom: size(50);
    background-color: #055f76;
  }

  .form {
    gap: size(80);
    margin-bottom: size(50);
    z-index: 50;
    align-items: stretch;
    margin: size(45) auto;
    width: size(900);
    min-width: 750px;
    flex-wrap: wrap;

    .left {position: relative;
      flex: 1;
      gap: size(20);
      align-items: flex-start;
      //   width: size(419);
    }

    .right {
      flex: 1;
      height: auto;
      //  width: size(419);
    }

    &::after {
      content: "";
      width: size(1);
      height: 100%;
      background-color: #B28247;
      position: absolute;
    }
    .row {
      background: #FFF;
      border:1px solid #B28247;
     // color: #231815;
      display: flex;
      width: 100%;
      align-items: center;
      > span {
        width: 6em;
        text-align: left;
        padding-left: 1em;
        font-weight: 700;
        > span {
          color: #f00;
          // font-size: 12px;
        }
      }
      input,
      select {
        @apply font-bold;
        background: none;
        flex: 1;
        font-weight: 500;
      }
      option {
        color: #231815;
      }
      select {
        background: url("//h35.banner.tw/img//select.svg") no-repeat calc(100% - 0.5em)
          100%;
        background-size: auto 200%;
        transition: background 0.3s;
        // filter: brightness(0) invert(1);

        &:focus {
          background-position: calc(100% - 0.5em) 0%;
        }
      }
      &::placeholder {
        color: #231815;
      }
      textarea {
        @apply text-[#231815];
      }
      //有性別時這格開啟
      &.name{width: calc(100% - 3.8em);
      // .input{height: 5em;}
      }
    }
    .gender{display: flex;position: absolute;right: 0;top: calc(1.15vw + 48px);
      flex-direction:column;color: #a67c52;
      label:first-child{margin-bottom: .3em;}
      input{margin-right: .3em;}
    }
  }
  .form-send {
    margin: 0 auto size(45) auto;
    width: size(900);
  }
  .send {
    font-size: 1.43em;
    letter-spacing: 0.9em;
    text-indent: 0.9em;
    color: #fff;
    background: #B28247;
    border-radius: 10px;
    border: 0;
    margin: 1.2em auto 7em;
    width:17em;
    height: 4em;
    line-height: 3.3;
    z-index: 10;
    font-weight: 700;
    position: relative;


    @apply hover:bg-[#6D5E50] hover:text-white;
  }

  .control {
  //  font-size: size(16);
    color: #000;
    position: relative;
  }
}

@media screen and (max-width: 768px) {
  .order-section {
    @apply bg-cover;
    min-height: sizem(800);
    position: relative;
    padding: 0 sizem(30);
    padding-top: sizem(0);


  }

  .order {
    width: 100%;margin-top: sizem(42);
    .order-bg {
    position: absolute;
    top: sizem(550);
    left: sizem(-183);
    width: sizem(1280);
    //z-index: 2;
    user-select: none; // opacity: .7;
    pointer-events: none;
  }
  .order-title-all{
    width: sizem(310);
    padding: 0 0 0 sizem(15);
    min-width:0;}

.order-title-img{
 width:sizem(127);
  margin: auto auto auto 0;}
    .order-title {
      font-size: sizem(25);
      // padding-top:4.5em;
    }
    .order-subTitle {
     // font-size: sizem(13);
      font-size: .94em;
     // padding: sizem(10) 0 sizem(10) 0;margin: 0 -1em;
    }
    .cus-divider {
      margin: 0 auto;
      width: sizem(117);
      height: sizem(2);
      margin-bottom: sizem(25);
      background-color: #055f76;
    }

    .form {
      width: sizem(310);
      min-width: 0;
      height: auto;
      gap: 0;
     //margin-bottom: sizem(20);
      flex-direction: column;
      margin: sizem(30) auto;
     // margin-top: sizem(150);

      .left {
        width: 100%;
        gap: 0;
        .row {
          margin: 0 0 sizem(15);
        }
      }

      .right {
        width: 100%;
        height: sizem(100);
        .row {
          height: 7em;
        }
      }

      &::after {
        display: none;
      }
      .gender{top: calc(3vw + 55px);}
    }

    .send {
     // font-size: sizem(21);
      width: sizem(310);
      height: 3.6em;
      background-size: cover;
      margin-top: 1em;
    }

    .control {
     //font-size: sizem(14.6);
    }
  }
}
</style>

<script setup>
import Policy from "@/section/form/policy.vue"
import ContactInfo from "@/section/form/contactInfo.vue"
import Map from "@/section/form/map.vue"
import HouseInfo from "@/section/form/houseInfo.vue"
// import orderIntro from "@/section/order_intro.vue"
// import orderBadge from "@/section/order_badge.vue"

import info from "@/info"

import { cityList, renderAreaList } from "@/info/address.js"
import { ref, reactive, watch, onMounted, isMemoSame ,computed, getCurrentInstance} from "vue"
import { VueRecaptcha } from "vue-recaptcha"

import { useToast } from "vue-toastification"
const globals = getCurrentInstance().appContext.config.globalProperties
const isMobile = computed(() => globals.$isMobile())


const toast = useToast()

const sending = ref(false)

const formData = reactive({
  name: "",
  phone: "",
  room_type: "",
  budget: "",
  gender: "",
  project: "",
  people: "",
  email: "",
  city: "",
  area: "",
  msg: "",
  policyChecked: false,
  r_verify: false,
})

//非必填
const bypass = [
  "project",
  "msg",
  "gender",
  "people",
  "email",
  "room_type",
  // "budget",
  "city",
  "area",
]

//中文對照
const formDataRef = {
  name: "姓名",
  phone: "手機",
  room_type: "房型",
  budget: "貴賓身分",
  gender: "性別",
  project: "建案",
  people: "服務專員",
  email: "信箱",
  city: "居住縣市",
  area: "居住地區",
  msg: "備註訊息",
  policyChecked: "個資告知事項聲明",
  r_verify: "機器人驗證",
}

const areaList = ref([])

watch(
  () => formData.city,
  (newVal, oldVal) => {
    areaList.value = renderAreaList(newVal)
    formData.area = areaList.value[0].value
  }
)

// 新系統：A 系統需要 reCAPTCHA token
const onRecaptchaVerify = (token) => {
  formData.r_verify = token
}
const onRecaptchaUnVerify = () => {
  formData.r_verify = false
}

const send = async () => {
  if (sending.value) return

  const urlParams = new URLSearchParams(window.location.search)
  const utm = {
    utm_source: urlParams.get("utm_source") || "null",
    utm_medium: urlParams.get("utm_medium") || "null",
    utm_content: urlParams.get("utm_content") || "null",
    utm_campaign: urlParams.get("utm_campaign") || "null",
  }

  //驗證
  const unfill = []
  for (const [key, value] of Object.entries(formData)) {
    if (bypass.includes(key)) continue
    if (value === "" || value === false) unfill.push(formDataRef[key])
  }

  //有未填寫
  if (unfill.length > 0) {
    toast.error(`「${unfill.join(", ")}」為必填或必選`)
    return
  }

  //手機驗證
  const MobileReg = /^(09)[0-9]{8}$/
  if (!formData.phone.match(MobileReg)) {
    toast.error(`手機格式錯誤 ( 09開頭10位數字 )`)
    return
  }

  sending.value = true

  // 姓名加上性別（例如：王小明(先生)）
  const fullName = formData.gender ? `${formData.name}(${formData.gender})` : formData.name

  // 留言：沒填時一律送「無留言」（B 系統留言空白會被擋）
  const msgText = (formData.msg || "").trim() || "無留言"

  // 貴賓身分 / 房型 組成留言用
  const extraParts = []
  if (formData.budget) extraParts.push(`${formDataRef.budget}：${formData.budget}`)
  if (formData.room_type) extraParts.push(`${formDataRef.room_type}：${formData.room_type}`)
  const combinedMsg = extraParts.length > 0
    ? [...extraParts, `留言：${msgText}`].join(" / ")
    : msgText

  // ====================================================
  // 📦 1. A 系統資料組裝 (leads.lixin - 主要系統)
  // ====================================================
  const presendA = {
    caseId: info.caseid,
    form: {
      name: fullName,
      phone: formData.phone,
      note: msgText,
      ...utm,
    },
    validation: {
      siteKey: info.recaptcha_site_key_v2,
      recaptchaToken: formData.r_verify,
    },
  }
  if (formData.gender) presendA.form.gender = formData.gender
  if (formData.city) presendA.form.city = formData.city
  if (formData.area) presendA.form.area = formData.area
  if (formData.room_type) presendA.form.room_type = formData.room_type
  if (formData.budget) presendA.form.budget = formData.budget

  // ====================================================
  // 📦 2. B 系統資料組裝 (service-sys - 舊系統)
  // ====================================================
  const presendB = new FormData()
  presendB.append("name", fullName)
  presendB.append("phone", formData.phone || "")
  if (formData.gender) presendB.append("gender", formData.gender)
  if (formData.city) presendB.append("city", formData.city)
  if (formData.area) presendB.append("area", formData.area)
  if (formData.room_type) presendB.append("room_type", formData.room_type)
  if (formData.budget) presendB.append("budget", formData.budget)
  presendB.append("message", combinedMsg)
  presendB.append("msg", combinedMsg)
  Object.entries(utm).forEach(([k, v]) => presendB.append(k, v))
  presendB.append(
    "case_code",
    info.case_code || info.caseid_j || info.caseid || ""
  )

  // ====================================================
  // 📦 3. C 系統資料組裝 (Google Apps Script - 備份試算表)
  // ====================================================
  const scriptParams = new URLSearchParams()
  scriptParams.append("name", fullName)
  scriptParams.append("phone", formData.phone || "")
  scriptParams.append("email", formData.email || "")
  scriptParams.append("cityarea", `${formData.city || ""}${formData.area || ""}`)
  scriptParams.append("msg", combinedMsg)
  Object.entries(utm).forEach(([k, v]) => scriptParams.append(k, v))
  // 日期固定台灣時間 (UTC+8)，格式 YYYY-MM-DD HH:mm:ss
  const t = new Date(Date.now() + 8 * 60 * 60 * 1000)
  const pad = (n) => String(n).padStart(2, "0")
  const date = `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}`
  scriptParams.append("date", date)
  scriptParams.append("campaign_name", info.caseNameC || info.caseName || "")

  const scriptUrl = `https://script.google.com/macros/s/AKfycbyQKCOhxPqCrLXWdxsAaAH06Zwz_p6mZ5swK80USQ/exec?${scriptParams.toString()}`

  // ====================================================
  // 🚀 發送流程：ABC
  // ====================================================
  try {
    // C：備份，不等待
    fetch(scriptUrl, {
      method: "GET",
      mode: "no-cors",
      keepalive: true,
    }).catch(() => { })

    // B：過渡期仍使用，不擋跳轉，但失敗要留紀錄
    fetch("https://service-sys.lixin.com.tw/reserve/" + (info.caseid_j || info.caseid), {
      method: "POST",
      body: presendB,
      keepalive: true,
    }).catch((e) => console.warn("B 系統送出失敗", e))

    // A：主要系統，等它成功才跳轉
    const resA = await fetch("https://leads.lixin.com.tw/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(presendA),
      keepalive: true,
    })

    if (!resA.ok) throw new Error("A not ok")

    window.location.href = "formThanks"
  } catch (err) {
    console.error("A 系統送出失敗:", err)
    toast.error("送出失敗，請稍後再試")
    sending.value = false
  }
}
</script>
