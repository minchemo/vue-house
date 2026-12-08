<template>
    <div>
    <div class="flex flex-col md:flex-row items-center justify-between bg-[#fff] house">
        <!-- <div class="map"></div> -->
        <div class="flex-1 items-center justify-center py-4 md:py-10 font-['Noto_sans_TC']">
            <div class="info-box mx-auto mt-4 flex flex-col items-center justify-center">
                <div class="title text-[#fff]">建案資訊</div>
                <!--index.js的houseInfos-->
                <div class="info-items mt-4 w-full grid grid-cols-1 md:grid-cols-2 ">
                    <div class="item font-bold flex items-center w-full whitespace-nowrap"
                        v-for="item in info.houseInfos" :key="item">
                        <p class="mr-5 border-l-4 border-[#FF3EA1] pl-2 text-[#FF3EA1]" v-html="item[0]"></p>
                        <p class="whitespace-pre-line leading-normal text-left text-[#fff] font-normal" v-html="item[1]">
                        </p>
                </div>
                <!--其他-->
                <div class="item font-bold flex items-center w-full whitespace-nowrap align-items-center">
                    <p class="mr-5 border-l-4 border-[#FF3EA1] pl-2 text-[#FF3EA1]" >企劃銷售</p>
                    <p class="whitespace-pre-line leading-normal text-left text-[#fff] font-normal"><img style="width: 60%;" src="../s1/dblogo.svg"></p>
                    
                </div>
                <div class="item font-bold flex items-center w-full whitespace-nowrap"><p class="mr-5 border-l-4 border-[#FF3EA1] pl-2 text-[#FF3EA1]" >接待會館</p>
                    <p class="whitespace-pre-line leading-normal text-left text-[#fff] font-normal">五股區成泰路三段540號</p>
                </div>
                <div class="item font-bold flex items-center w-full whitespace-nowrap"><p class="mr-5 border-l-4 border-[#FF3EA1] pl-2 text-[#FF3EA1]" >賞屋專線</p>
                    <p class="whitespace-pre-line leading-normal text-left text-[#fff] font-normal">02-2295-3888</p></div></div>
            </div>
        </div>
    </div>
    </div>
    <div class="footer flex items-center justify-center w-full h-[40px] bg-[#302626]">
        <a href="https://www.lixin.com.tw/" target="_blank"><img class="hover:opacity-50" width="79" height="15" src="https://h35.banner.tw/img/footerlogo.svg" alt="Lixin" srcset=""></a>

        <a href="https://www.h65.tw/admin/test/login" target="_blank" class="text-white text-xs">網頁製作</a>
    </div>
</template>

<style lang="scss">
@import "@/assets/style/function.scss";

// .map {
//     width: size(772);
//     height: size(642);
//     background-color: #75E3D5;
//     background-image: url('@/section/form/map.png');
//     background-size: contain;
//     background-position: center;
//     background-repeat: no-repeat;
// }
.house {
  background-image: url('@/section/form/bg.webp');
  background-size: 100%;
}
.displaynone{display: none;}
.info-box {
    

    width: size(800);

    .title {
        width: 100%;
        font-size: size(36);
        font-weight: 700;
        margin-bottom: size(36);
    }

    .info-items {
        row-gap: size(20);
        column-gap: size(20);

        .item {
            line-height: size(17);
            font-size: size(17);
            align-items: flex-start;
            line-height: 1.5;
            text-align: left;

            p:first-child {
                width: 4.5em;
            }
        }
    }
}

@media screen and (max-width:768px) {
.house {
  background-image: url('@/section/form/bg_m.webp');
}
    .footer {
        margin-bottom: sizem(0);
        //margin-bottom: sizem(63);
    }

    .info-box {
        width: sizem(313);
        padding: sizem(30) 0;

        .title {
            font-size: sizem(29);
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