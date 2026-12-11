/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: [1차] 다트 게임
유형: 구현
날짜: 2026-12-11
Review 여부: true

# 📰 문제 설명
- 다트 게임의 점수 계산 방식
  1. [점수] 총 3번의 기회가 주어지며, 각 기회마다 0-10점 얻을 수 있음
  2. [보너스] 점수와 함께, S, D, T 영역이 존재
    - 각 영역 당 1제곱, 2제곱, 3제곱으로 계산
    - 각 영역은 점수 마다 1개씩 존재
  3. [옵션] 스타상("*"), 아차상("#") 존재
    - 스타상
      - 해당 점수와 바로 전에 얻은 점수를 각 2배
      - 스타상은 첫번쨰 기회에서도 나올 수 있음
      - 스타상의 효과는 다른 스타상과 중첩될 수 있음
      - 스타상의 효과는 아차상의 효과와 중첩 가능
    - 아차상: 해당 점수는 마이너스
  4. 스타상, 아차상은 점수마다 둘 중 하나만 존재하며, 존재하지 않을 수도 있음

- "점수 | 보너스 | 옵션"으로 이루어진 문자열이 매개변수 dartResult로 주어짐
  - 점수: 0-10 사이의 정수
  - 보너스: S, D, T 중 하나
  - 옵션: *, # 중 하나 (없을 수 있음)

- 주어진 3번의 기회에서 점수 합계에 해당하는 정수값을 반환하는 함수 만들기

# 💡 문제 풀이
1. 변수 초기화
  - scoreArr 변수를 [0, 0, 0]으로 초기화
  - nth 변수를 0으로 초기화
  - isTen 변수를 false로 초기화

2. for문으로 dartResult를 순회하며 다음 작업을 수행
  2-0. item 변수를 dartResult[i]로 초기화

  2-1. Number(item)이 NaN이 아닌 숫자인 경우
    - isTen이 참인 경우
      - isTen을 false로 변경 후 continue
    - dartResult[i]가 "1"이면서 dartResult[i+1]이 "0"인 경우
      - nth++
      - scoreArr에 10추가
    - item이 숫자이면서 다음 자리수가 "0"이 아닌 경우 
      - nth++
      - scoreArr[i]에 Number(item) 추가

  2-2. Number(item)이 NaN인 경우
    - "S"인 경우: continue
    - "D"인 경우: scoreArr[nth]의 값을 제곱한 값으로 변경
    - "T"인 경우: scoreArr[nth]의 값을 세제곱한 값으로 변경
    - "*"인 경우: scoreArr[nth-1]과 socre[nth]의 값을 각각 두배한 값으로 변경
    - "#"인 경우: scoreArr[nth]의 값을 부호를 -한 값으로 변경 

3. for문 종료 후 scoreArr의 요소들의 합을 반환

# ⏰ 시간복잡도 O(N)
- for문은 dartResult의 길이만큼 반복함
- for문 내부에서 이루어지는 연산과정들은 각각 O(1)의 시간복잡도를 가짐
- 따라서 전체 시간복잡도는 O(N)이다.

# 🚀 알게 된 점
- 숫자인지 확인하는 방법
  - 조건식에 단순히 Number(값) 형태로 작성하면 0인 경우에 논리적 오류가 발생한다.
  - 이때는 Number.isNaN() 함수를 통해 인수로 전달된 값이 NaN인지 확인할 수 있다.

# 💭 아쉬운 점
- 점수 확인 시 0점 처리
  - 숫자인지 확인할 때 0도 범위에 포함되어 기존의 `Number(값)` 형태에서 논리적 오류가 발생했다.
  - `!Number.isNaN(값)` 형태로 수정하여 오류를 해결하였다.

- 점수 확인 시 10점 처리
  - for문으로 탐색 시 10은 두자리를 확인해야한다.
  - 기존에는 해당 요소가 1인 경우, 다음 인덱스의 요소가 0인지 확인하여 10으로 처리하였는데,
  - 이 경우에는 다음 탐색 시 건너뛰어 줘야하는 과정이 필요했다.
  - 그러지 않는 경우 다음 탐색에서의 0을 새로운 점수로 인식할 수 있기 때문이다.

- 정규표현식을 사용하면 코드의 가독성이 더 올라가는 걸 알게되었다.
- 다음 풀이에서는 정규표현식을 활용하여 풀어볼 예정이다.

*/

function solution(dartResult) {
  const scoreArr = new Array(3).fill(0);
  let nth = -1;
  let isTen = false;

  for (let i = 0; i < dartResult.length; i++) {
    const item = dartResult[i];

    if (!Number.isNaN(+item)) {
      if (isTen) {
        isTen = false;
        continue;
      }

      nth++;

      if (item === "1" && dartResult[i + 1] === "0") {
        scoreArr[nth] = 10;
        isTen = true;
      } else {
        scoreArr[nth] = Number(item);
      }
    } else {
      switch (item) {
        case "S":
          continue;
        case "D":
          scoreArr[nth] = scoreArr[nth] ** 2;
          break;
        case "T":
          scoreArr[nth] = scoreArr[nth] ** 3;
          break;
        case "*":
          scoreArr[nth - 1] = scoreArr[nth - 1] * 2;
          scoreArr[nth] = scoreArr[nth] * 2;
          break;
        case "#":
          scoreArr[nth] = -scoreArr[nth];
          break;
      }
    }
  }

  return scoreArr.reduce((acc, cur) => (acc += cur), 0);
}

console.log(solution("1S2D*3T"));
console.log(solution("1T2D3D#"));
console.log(solution("1D2S#10S"));
console.log(solution("1D2S0T"));
