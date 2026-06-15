function analyze(){

const subjects =
document.getElementById("subjects")
.value
.split(",");

const scores =
document.getElementById("scores")
.value
.split(",")
.map(Number);

const categoryMap = {

語学:[
"英語",
"中国語"
],

経営:[
"経営学",
"マーケティング",
"アカウンティング"
],

数学:[
"解析Ⅱ",
"線形代数Ⅱ",
"経営数学"
]

};

const totals = {};
const counts = {};

for(const category in categoryMap){

totals[category]=0;
counts[category]=0;

}

subjects.forEach((subject,index)=>{

const score=scores[index];

for(const category in categoryMap){

if(categoryMap[category].includes(subject)){

totals[category]+=score;
counts[category]++;

}

}

});

let bestCategory="";
let bestAverage=0;

for(const category in totals){

if(counts[category]===0) continue;

const average=
totals[category]/counts[category];

if(average>bestAverage){

bestAverage=average;
bestCategory=category;

}

}

document.getElementById("result")
.innerText=
`あなたの強みは「${bestCategory}」です。

平均点 ${bestAverage.toFixed(1)} 点`;
}