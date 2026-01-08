//base by DGXeon (Xeon Bot Inc.)
//re-upload? recode? copy code? give credit ya :)
//YouTube: @DGXeon
//Instagram: unicorn_xeon13
//Telegram: t.me/xeonbotinc
//GitHub: @DGXeon
//WhatsApp: +919366316018
//want more free bot scripts? subscribe to my youtube channel: https://youtube.com/@DGXeon

//contact details
global.ownernomer = "201030825867"
global.dev = ["201505925867","201030825867"]
global.ownername = "DC:𝗠𝗔𝗟𝗜𝗞𝗦𝗣𝗔𝗠"
global.ytname = "DC:𝗠𝗔𝗟𝗜𝗞𝗦𝗣𝗔𝗠"
global.socialm = "GitHub: dcmalik"
global.location = "Egypt, cairo, shopra"

global.ownernumber = '201030825867'  //creator number
global.ownername = 'DC:𝗠𝗔𝗟𝗜𝗞𝗦𝗣𝗔𝗠' //owner name
global.botname = '♰𝕏𝕊ℙ𝔸𝕄 𝔸 𝕎ℍ 𝔻ℂ♰' //name of the bot

//sticker details
global.packname = '\n\n\n\n\n\n\nSticker By'
global.author = 'DC:𝗠𝗔𝗟𝗜𝗞𝗦𝗣𝗔𝗠 🏴‍☠️\n\nDiscord: @malik888Xx'

//console view/theme
global.themeemoji = '🪀'
global.wm = "DC:𝗠𝗔𝗟𝗜𝗞𝗦𝗣𝗔𝗠."

//theme link
global.link = 'https://whatsapp.com/channel/0029Vb76oZzBKfi3bSpM322F'
global.idch = '120363418252516666@newsletter'

global.baileysDB = 'baileysDB.json'
global.botDb = 'database.json'

//prefix
global.prefa = ['','!','.',',','🐤','🗿'] 

global.limitawal = {
    premium: "Infinity",
    free: 20
}

//menu type 
//v1 is image menu, 
//v2 is link + image menu,
//v3 is video menu,
//v4 is call end menu
global.typemenu = 'v1'

// Global Respon
global.mess = {
    success: 'Done✓',
    admin: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا من قبل مسؤولي المجموعة !`,
    botAdmin: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا عندما يصبح الروبوت مسؤولاً عن المجموعة !`,
    OnlyOwner: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا بواسطة المستخدم المتميز ! \n\nهل تريد الاشتراك المميز؟ مطور دردشة.\nتيليجرام: @MALIK_SPAM\nديسكورد: malik888Xx`,
    OnlyGrup: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا في الدردشة الجماعية !`,
    private: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا في الدردشة الخاصة !`,
    wait: `\`[ 𖤍 ]\` انتظر انتظر دقيقة واحدة`,
    notregist: `\`[ 𖤍 ]\` أنت غير مسجل في قاعدة بيانات الروبوتات. يُرجى التسجيل أولاً..`,
    premium: `\`[ 𖤍 ]\` لا يمكن استخدام هذا الأمر إلا بواسطة المستخدم المتميز ! \n\nهل تريد اشتراكًا مميزًا؟ دردشة المطور.\nيوتيوب: @malik888Xx\nبرقية: @MALIK_SPAM\nديسكورد: malik888Xx`,
}

global.banner = ["447893985392@s.whatsapp.net","995544996873@s.whatsapp.net","916909137213","919366316018@s.whatsapp.net","919485490229@s.whatsapp.net","919402104403@s.whatsapp.net"]

let fs = require('fs')
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)
})