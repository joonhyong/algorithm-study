/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 문자열 나누기
유형: 문자열
날짜: 2026-12-05
Review 여부: true

# 📰 문제 설명
- 문자열 s을 여러 문자열로 분해하려고 함
- 첫 글자를 읽으며 이를 x라고 함
- 문자열을 왼쪽에서 오른쪽으로 읽어나가면서 x와 x가 아닌 다른 글자들이 나온 횟수를 각각 셈
- 처음으로 두 횟수가 같아지는 순간 멈추고, 지금까지 읽은 문자열을 분리함
- s에서 분리한 문자열을 빼고 남은 부분에 대해서 이 과정을 반복하고 남은 부분이 없다면 종료
- 만약 두 횟수가 다른 상태에서 더 이상 읽을 글자가 없다면, 지금까지 읽은 문자열을 분리하고 종료
- 위 과정과 같이 문자열들로 분해하고, 분해한 문자열들의 개수를 반환하는 함수 만들기

# 💡 문제 풀이
- answer 변수를 0으로 초기화
- xCnt 변수를 0으로 초기화
- yCnt 변수를 0으로 초기화
- i 변수를 0으로 초기화

- while문으로 s를 순회하며 다음 작업을 수행
    - 루프조건: s.length !== 0
    - xCnt===0 AND yCnt===0 이라면 x 변수를 s[i]으로 초기화 및 xCnt++
    - s[i] === x라면 xCnt++
    - 아니라면 yCnt++
    - xCnt === yCnt 라면 i 및 answer++
---
- answer 변수를 0으로 초기화
- pointer 변수를 0으로 초기화
- len 변수를 s.length로 초기화

- while문으로 다음 작업을 수행
    - 루프조건: pointer < len-1
    - x 변수를 s[pointer]로 초기화
    - xCnt, yCnt 변수를 각각 0으로 초기화
    - for문으로 다음 작업을 수행
        0. 루프범위: pointer ~ len-1
        1. s[i] === x 라면 xCnt++
        2. 아니러면 yCnt++
        3. pointer++
        4. xCnt === yCnt 라면 answer++ 및 break
    - xCnt !== yCnt라면 answer++

- answer 반환

# ⏰ 시간복잡도 O(N)
- s.length: N
- while문은 pointer가 N회 증가하는동안 수행됨
- for문은 시작점이 매번 바뀌며, while문 전체 연산 내에서의 for문의 연산회수는 N회를 넘지 않음
- 따라서 전체 시간복잡도는 O(N)임

# 🚀 알게 된 점

# 💭 아쉬운 점
- 반복문을 중첩하지 않는 풀이법도 있었다. 다시 풀어볼때 해당 방법으로 풀어볼 예정.

*/

function solution(s) {
  let answer = 0;
  let pointer = 0;
  const len = s.length;

  while (pointer < len) {
    const x = s[pointer];
    let xCnt = 0;
    let yCnt = 0;

    for (let i = pointer; i < len; i++) {
      if (s[i] === x) xCnt++;
      else yCnt++;

      pointer++;

      if (xCnt === yCnt) {
        answer++;
        break;
      }
    }

    if (xCnt !== yCnt) answer++;
  }

  return answer;
}

console.log(solution("banana"));
console.log(solution("abracadabra"));
console.log(solution("aaabbaccccabba"));
