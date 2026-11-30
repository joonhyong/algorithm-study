/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 과일 장수
유형: 구현
날짜: 2026-11-30
Review 여부: true

# 📰 문제 설명
- 사과의 점수는 1 ~ k점
- 한 상자에 사과를 m개씩 담아 포장
- 상자에 담긴 사과 중 가장 낮은 점수가 p점인 경우, 해당 상자의 가격은 p * m
- 과일 장수는 가능한 많은 사과를 팔았을 때 얻을 수 있는 최대 이익을 계산하려 함
- 사과는 상자 단위로 판매하고 남는 사과는 버림

# 💡 문제 풀이
- answer 변수를 0으로 초기화
- score 배열을 오름차순으로 정렬
- while문으로 다음 작업을 수행
    - 루프조건: score.length >= m
    - box 변수를 빈배열로 초기화
    - score배열의 가장 마지막 요소를 빼내어 box배열에 추가 -> m회 반복
    - box[box.length-1] * m의 값을 answer에 더하기
- while문 종료 후 answer 반환

# ⏰ 시간복잡도 O(N)
- score / m의 몫: N 
- m: M
- while문의 반복 횟수는 N회이며, 반복 당 M회의 연산을 함
- 따라서 전체 시간복잡도는 O(N * M)이다.

# 🚀 알게 된 점
- while문이 아닌 for문으로 score 배열의 인덱스에 바로 접근하면 box 배열을 생성하지 않고 풀 수 있었다.

# 💭 아쉬운 점
- 경계값 조건
    - while문의 루프 조건에서 >=를 >로 표기하여 통과하지 못하는 케이스가 있었음
    - 즉, 정확히 같을 때도 한 상자를 만들 수 있었음

*/

function solution(k, m, score) {
  let answer = 0;
  score.sort((a, b) => a - b);

  while (score.length >= m) {
    const box = [];
    for (let i = 0; i < m; i++) {
      box.push(score.pop());
    }
    answer += box[box.length - 1] * m;
  }

  return answer;
}

console.log(solution(4, 3, [4, 1, 2, 2, 4, 4, 4, 4, 1, 2, 4, 2]));
