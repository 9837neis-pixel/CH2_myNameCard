// KANT 체육센터 수강료 계산기 (2일차: 함수 · 객체 배열 · 콜백 · JSON)

// 5번. 요금 규칙을 함수로 나누기

// 함수 선언문: 연령별 기본 요금
function getBaseFee(age) {
  if (Number.isNaN(age)) return null;
  if (age <= 19) return 40000; // 청소년
  if (age <= 64) return 60000; // 성인
  return 30000; // 경로
}

// 호이스팅 확인: 선언보다 위에서 호출
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

// 함수 표현식: 주말 추가 요금
const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

// 화살표 함수: 회원 할인과 쿠폰 할인
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) return fee; // 비회원은 할인 없음 (쿠폰도 적용 안 함)
  let result = Math.round(fee * 0.9); // 3순서: 회원 10% 할인 후 반올림
  if (hasCoupon) result -= 5000; // 4순서: 회원 + 쿠폰 5,000원 할인
  return result;
};

// 함수 선언문: 위 세 함수를 차례로 호출해 월 수강료 계산
function calcFee(ageText, day, isMember, hasCoupon = false) {
  const baseFee = getBaseFee(Number(ageText));
  if (baseFee === null) return null;

  const fee = baseFee + getWeekendFee(day); // 1, 2순서: 기본 요금 + 주말 추가 요금
  return applyDiscount(fee, isMember, hasCoupon);
}

console.log(`이수영: ${calcFee("17", "토", true, true)}원`);
console.log(`김칸트: ${calcFee("30", "화", true)}원`); // 네 번째 인수 생략
console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`,
);

// 6번. 객체 배열과 콜백으로 수강생 명단 처리하기
console.log("\n=== 수강생 명단 ===");

const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});
members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

// 배열과 콜백을 받아 요소를 하나씩 콜백에 넘기는 함수
function forEachMember(list, action) {
  for (const member of list) {
    action(member);
  }
}

const names = [];
const fees = [];

forEachMember(members, (m) => {
  names.push(m.name);

  const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요`);
    return; // 이 콜백만 끝냅니다
  }

  fees.push(fee);
  console.log(`${m.name}: ${fee}원`);
});

const totalFee = fees.reduce((sum, fee) => sum + fee, 0);
const averageFee = Math.round(totalFee / fees.length);
console.log(
  `계산 완료 ${fees.length}명 · 합계 ${totalFee.toLocaleString("ko-KR")}원 · 평균 ${averageFee.toLocaleString("ko-KR")}원`,
);

console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);

const originalNames = names.slice(1, 5);
console.log(`기존 수강생: ${originalNames}`);

// 7번. 센터 정보를 객체로 관리하고 JSON으로 저장하기
console.log("\n=== 센터 정보 JSON ===");

const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321"; // 수정
delete center.memo; // 삭제
center.openTime = "06:00"; // 추가
center.courses.push("필라테스"); // 배열 속성에 추가
center.monthlyTotal = totalFee; // 6번에서 구한 합계 추가

const json = JSON.stringify(center);
console.log(json);

const saved = JSON.parse(json);
console.log(typeof json, typeof saved);

console.log(
  `${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString("ko-KR")}원`,
);
