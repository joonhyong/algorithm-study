/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 로또의 최고 순위와 최저 순위
유형: 구현
날짜: 2026-12-07
Review 여부: false

# 📰 문제 설명
- 로또를 구매하였으나 일부 번호를 볼 수 없는 상황
- 로또 당첨 내용
- 1위: 6개 번호 모두 일치
- 2위: 5개 번호가 일치
- 3위: 4개 번호가 일치
- 4위: 3개 번호가 일치
- 5위: 2개 번호가 일치
- 6위(낙첨): 그 외
- 구매한 로또 번호를 담은 배열 lottos와 당첨 번호를 담은 배열 win_nums가 주어짐
    - lottos의 모든 원소는 0이상 45이하
    - 알아볼 수 없는 번호를 0으로 표기
    - 0을 제외한 숫자들은 lottos에 2개 이상 담겨있지 않음
    - 원소들은 정렬 되어 있지 않을 수 있음

- 당첨 가능한 최고 순위와 최적 순위를 차례대로 배열에 담아서 반환하는 함수 만들기



# 💡 문제 풀이
- winSet 변수를 new Set(...win_nums)로 초기화
- winCnt 변수를 0으로 초기화

- for문으로 lottos를 순회
    - lottos[i]가 0이라면 continue
    - lottos[i]가 winSet에 존재한다면 winCnt++
- for문 종료 후 winCnt 확인
    - 

# ⏰ 시간복잡도 O(N)

# 🚀 알게 된 점

# 💭 아쉬운 점

*/

function solution(lottos, win_nums) {
  const winSet = new Set([...win_nums]);
  const rankArr = [6, 6, 5, 4, 3, 2, 1];
  let winCnt = 0;
  let zeroCnt = 0;

  for (let i = 0; i < lottos.length; i++) {
    if (lottos[i] === 0) zeroCnt++;
    if (winSet.has(lottos[i])) winCnt++;
  }

  console.log(winCnt, zeroCnt);

  return [maxRank, minRank];
}

console.log(solution([44, 1, 0, 0, 31, 25], [31, 10, 45, 1, 6, 19]));
console.log(solution([0, 0, 0, 0, 0, 0], [38, 19, 20, 40, 15, 25]));
console.log(solution([45, 4, 35, 20, 3, 9], [20, 9, 3, 45, 4, 35]));
