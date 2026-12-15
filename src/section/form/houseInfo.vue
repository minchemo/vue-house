<template>
    <div class="house" v-if="info.houseInfos.length > 0">
        <div class="flex h-full flex-col md:flex-row items-center justify-between">
            <div class="flex-1 items-center justify-center py-10">
                <div class="h-full info-box mx-auto flex flex-col items-center justify-center">
                    <div class="title font-['Noto_serif_TC',serif]">建案資訊</div>
                    <div class="info-items mt-4 w-full grid grid-cols-1 md:grid-cols-2 ">
                        <div class="item font-bold flex items-center w-full whitespace-nowrap"
                            v-for="item in info.houseInfos" :key="item">
                            <p class="mr-5 border-l-2 border-[#C9912B] pl-2 text-[#C9912B] font-[700]" v-html="item[0]"></p>
                            <p class="whitespace-pre-line leading-normal text-left text-[#333] font-normal"
                                v-html="item[1]">
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="ho bg-[#B7A999] flex items-center justify-center text-[#000]">
    <img src="@/section/form/logobottom.svg" class="logo" alt="logo" srcset="">
    <span><span>連絡電話/<span>06 269-0111</span></span>
    <span>通訊地址/<span>臺南市安平區平通路71號3樓</span></span></span>
    </div>
    <div class="footer flex items-center justify-center w-full h-[40px] bg-[#302626]">
        <a href="https://www.lixin.com.tw/" target="_blank"><img class="hover:opacity-50" width="79" height="15" src="https://h35.banner.tw/img/footerlogo.svg" alt="Lixin" srcset=""></a>
        <a href="https://www.h65.tw/admin/test/login" target="_blank" class="text-white text-xs">網頁製作</a>
    </div>
</template>

<style lang="scss">
@import "@/assets/style/function.scss";
.ho{padding: 1.5vw 4vw;font-size: size(17);font-weight: 400;
    letter-spacing: 0.06em;
    .logo{margin: 0 auto 0 0;width: size(235);}
    span{margin:0;
    span{margin: 0 0 0 3vw;
    span{margin: 0 0 0 .5vw;font-size: 1.4em;font-weight: 500;
    letter-spacing: 0.08em;
    }
    }
    }
}
.displaynone{display: none;}
.house {
   // height: auto;
    font-size: size(22);
    background: #FFF;
   // height:4em;
    img{height: 1.3em;vertical-align: middle;}
}
.info-box {
    width: size(800);

    .title {
        font-size: size(40);
        font-weight: 700;
        color: #C9912B;
        margin: 0 auto 1em auto;
    }

    .info-items {
        row-gap: size(20);
        column-gap: size(20);

        .item {
            line-height: size(17);
            font-size: size(16);
            align-items: flex-start;
            line-height: 1.5;
            text-align: left;
        }
    }
}
@media screen and (max-width:768px) {
.ho{padding:8vw 7vw; flex-direction:column;font-size: sizem(15);
    .logo{margin: 0 auto 8vw 0;width:sizem(200);}
    span{margin: 0 auto 0 0;display: block;
        text-align: left;
    span{margin: 0 0 1.5vw 0;
    span{margin: 0 0 0 2vw;font-size: 1.1em;display:inline;
    }
    }
    }
}
.house {
    font-size: sizem(14);
}
    .footer {
        margin-bottom: sizem(0);
    }

    .info-box {
        width: sizem(313);
        padding: 0;

        .title {
            font-size: sizem(29);
            width: auto;
        }

        .info-items {
            row-gap: sizem(20);

            .item {
                font-size: sizem(14);
            }
        }
    }

}
</style>

<script setup>
import info from "@/info"


</script>