// KANT 체육센터 수강료 계산기
// 1단계. 회원 정보 출력

const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

// 2단계. 나이 구분과 기본 요금
const age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;
if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}
console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

// 3단계. 주말반과 할인
let weekendFee;
let classType;
switch (day) {
  case "토":
  case "일":
    weekendFee = 5000;
    classType = "주말반";
    break;
  default:
    weekendFee = 0;
    classType = "평일반";
}

let fee = baseFee + weekendFee; // 1, 2순서: 기본 요금 + 주말 추가 요금
if (isMember) {
  fee = Math.round(fee * 0.9); // 3순서: 회원 10% 할인 후 반올림
}
if (isMember && hasCoupon) {
  fee -= 5000; // 4순서: 회원 + 쿠폰 5,000원 할인
}

const memberLabel = isMember ? "회원" : "비회원";
console.log(`${course} ${classType} · ${memberLabel} → 월 수강료 ${fee}원`);

// 4단계. 누적 수강료
let total = 0;
for (let m = 1; m <= 6; m++) {
  total += fee;
  console.log(`${m}개월: ${total}원`);
}

total = 0;
let months = 0;
while (total < 300000) {
  total += fee;
  months++;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);
