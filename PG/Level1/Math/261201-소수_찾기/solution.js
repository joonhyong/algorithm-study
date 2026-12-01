/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 소수 찾기
유형: 수학
날짜: 2026-12-01
Review 여부: false

# 📰 문제 설명
- 1부터 n사이에 있는 소수의 개수를 반환하는 함수 만들기
- n은 2이상 자연수

# 💡 문제 풀이
- 어떤 수의 약수가 존재한다면, 어떤 수가 제곱수일 때 제곱근을 제외하고 각자 짝이 존재
- 따라서 해당 수를 2부터 제곱근(버림 처리)까지 나눴을 때 나눠떨어지는 수가 존재한다면 해당 수는 소수가 아니다.

- answer 변수를 0으로 초기화
- for문으로 2부터 n까지 순회하며 다음 작업을 수행
    - 루프 변수: i
    - 변수 isPrime을 true로 초기화
    - 변수 sqrt를 Math.sqrt(i)로 초기화
    - 내부 for문으로 2부터 sqrt까지 순회하며 다음 작업을 수행
        - 루프 변수: j
        - i % j === 0이라면 isPrime을 false로 변경 후 break
    - isPrime이 true라면 answer 1증가
- answer 반환

# ⏰ 시간복잡도 O(N)
- 외부 for문은 2부터 n까지 반복 -> N회 반복
- 내부 for문은 2부터 sqrt까지 반복 -> sqrt(N)회 반복
- 따라서 전체 시간복잡도는 O(N sqrt(N)) 이다.

# 🚀 알게 된 점

# 💭 아쉬운 점

*/

function solution(n) {
  let answer = 0;

  for (let i = 2; i <= n; i++) {
    let isPrime = true;
    const sqrt = Math.sqrt(i);

    for (let j = 2; j <= sqrt; j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      answer++;
    }
  }

  return answer;
}

console.log(solution(10));
