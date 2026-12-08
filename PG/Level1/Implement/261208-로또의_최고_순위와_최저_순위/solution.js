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
- rankArr 변수를 [6, 6, 5, 4, 3, 2, 1] 배열로 초기화
  - 인덱스는 당첨된 번호의 개수를 의미
  - rankArr[당첨된 번호의 개수]는 해당 개수에 해당하는 순위
  - 0번, 1번 인덱스는 당첨 번호가 0-1개인 경우로, 모두 6위(낙첨)로 본다

- winCnt 변수를 0으로 초기화 -> 당첨된 번호 개수
- zeroCnt 변수를 0으로 초기화 -> 안보이는 번호 개수

- for문으로 lottos를 순회
  - lottos[i]가 0이라면 zeroCnt++
  - lottos[i]가 winSet에 존재한다면 winCnt++

- 최고 순위 구하기
  - 0이 모두 당첨 번호인 경우이므로, winCnt + zeroCnt를 당첨된 번호의 개수로 본다.
  - maxRank = rankArr[winCnt + zeroCnt]
- 최저 순위 구하기
  - 0이 모두 당첨 번호가 아닌 경우이므로, winCnt를 당첨된 번호의 개수로 본다.
  - minRank = rankArr[winCnt]

- [maxRank, minRank]를 반환

# ⏰ 시간복잡도 O(1)
- lottos의 길이 === win_nums의 길이 -> N
- winSet을 생성할 때, win_nums의 길이가 N이므로 시간복잡도는 O(N)이다.
- for문으로 lottos의 길이 만큼 순회하므로 시간복잡도는 O(N)이다.
  - for문 내부에서 winSet에 lottos[i]가 있는지 확인하는 연산의 시간복잡도는 O(1)이다.
- 하지만 문제에서 lottos와 win_nums의 길이는 6으로 고정되어 있으므로, N은 상수 6이다.
- 따라서 최종 시간복잡도는 O(1)로 볼 수 있다.

# 🚀 알게 된 점

# 💭 아쉬운 점
- winSet(Set)을 생성할 때, win_nums는 이미 배열이므로 스프레드 연산자를 사용할 필요가 없었다.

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

  const maxRank = rankArr[winCnt + zeroCnt];
  const minRank = rankArr[winCnt];

  return [maxRank, minRank];
}

console.log(solution([44, 1, 0, 0, 31, 25], [31, 10, 45, 1, 6, 19]));
console.log(solution([0, 0, 0, 0, 0, 0], [38, 19, 20, 40, 15, 25]));
console.log(solution([45, 4, 35, 20, 3, 9], [20, 9, 3, 45, 4, 35]));
