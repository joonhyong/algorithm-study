/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 둘만의 암호
유형: 구현
날짜: 2026-12-04
Review 여부: true

# 📰 문제 설명
- 두 문자열 s와 skip 그리고 자연수 index가 주어짐
- 암호의 규칙
    1. 문자열 s의 각 알파벳을 index만큼 뒤의 알파벳으로 바꿈
    2. index만큼의 뒤의 알파벳이 z를 넘어갈 경우 다시 a로 돌아감
    3. skip에 있는 알파벳은 제외하고 건너뜀
- 규칙대로 s를 변환한 결과를 반환하는 함수 만들기

# 💡 문제 풀이
- 방식1. skip에 속한 문자는 통과
  - answer 배열을 빈배열로 초기화
  - a부터 z까지의 알파벳을 요소로 갖는 alphabet 배열을 생성
  - skipArr 변수를 skip의 각 문자들을 alphabet 배열에서 몇번째 인덱스인지를 요소로 갖는 배열로 초기화
  - for문으로 s를 순회하며 다음 작업을 수행
      - 내부 for문으로 index회 반복하며 다음 작업 수행
          1. idx 변수를 alphabet.indexOf(s[i])로 초기화
          2. idx를 1 증가 후 26으로 나눈 나머지로 변경
          3. while문으로 idx가 skipArr에 존재한다면 idx를 1증가 후 26으로 나눈 나머지로 변경하는 작업을 반복 수행
      - alphabet[idx]를 answer 배열에 추가
  - answer 배열을 문자열로 변환하여 반환

- 방식2. alphabet 문자열에서 skip 문자열의 문자들을 필터링하기

# ⏰ 시간복잡도 O(N*M*K)
- s의 길이: M
- skip의 길이: N
- index의 크기: K
- for문 2개와 while문으로 순서대로 중첩되어있다. -> 3중 반복문
  1. 외부 for문은 M회 반복
  2. 내부 for문은 K회 반복
  3. while문은 최대 N회 반복
- 따라서 전체 시간복잡도는 O(N*M*K)이다.

# 🚀 알게 된 점

# 💭 아쉬운 점
- 내부 for문에서 idx를 증가시킨 후 %26 연산을 해주지 않아 
- 0-25를 벗어나는 인덱스는 skipArr에서 확인이 불가능했다.

- skipArr 대신 skipSet을 이용하여 시간복잡도를 낮출 수 있었다.
- Array의 includes()는 O(N)이며, Set의 has()은 O(1)이기 때문이다.

- s의 문자에 index를 더하는 과정에서 연속으로 skip에 속한 문자인 경우를 while문을 통해 해결했어야함

*/

function solution(s, skip, index) {
  // 방식1. skip에 속한 문자는 통과하기
  const answer = [];
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
  const skipArr = skip.split("").map((item) => alphabet.indexOf(item));

  for (let i = 0; i < s.length; i++) {
    let idx = alphabet.indexOf(s[i]);

    for (let j = 0; j < index; j++) {
      idx = (idx + 1) % 26;

      while (skipArr.includes(idx)) {
        idx = (idx + 1) % 26;
      }
    }

    answer.push(alphabet[idx]);
  }

  return answer.join("");
}

console.log(solution("aukks", "wbqd", 5));
