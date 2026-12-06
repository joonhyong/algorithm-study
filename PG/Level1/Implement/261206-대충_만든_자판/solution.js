/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 대충 만든 자판
유형: 구현
날짜: 2026-12-06
Review 여부: true

# 📰 문제 설명
- 어떤 휴대폰 자판이 있음
- 자판 설명
    - 키의 개수가 1-100개임
    - 하나의 키에 여러개의 문자가 할당될 수 있음
    - 키를 연속해서 누르면 할당된 순서대로 문자가 바뀜
    - 특정 키를 눌렀을 때 입력되는 문자들도 무작위로 배열됨
    - 같은 문자가 자판 전체에 여러번 할당된 경우 있음
    - 키 하나에 같은 문자가 여러번 할당된 경우 있음
    - 키에 문자가 아예 할당되지 않은 경우도 있음
- keymap과 targets가 주어짐
    - keymap: 1번 키부터 차례대로 할당된 문자들이 순서대로 담긴 문자열 배열
    - targets: 입력하려는 문자열들이 담긴 문자열 배열
- 해당 자판를 통해 특정 문자열을 작성할 때 키를 최소 몇번 눌러야 하는지 반환하는 함수 만들기
- 목표 문자열을 작성할 수 없을 때는 -1 반환

# 💡 문제 풀이
1. answer 변수를 []로 초기화
2. for문으로 targets를 순회하며 다음 작업을 수행 -> 단어 확인
    2-1. target 변수를 targets[i]로 초기화
    2-2. input 변수를 []로 초기화
    2-3. cnt 변수를 0으로 초기화 
    2-4. for문으로 target를 순회하며 다음 작업을 수행 -> 문자 확인
        1) char 변수를 target[j]로 초기화
        2) isFound 변수를 false로 초기화
        3) for문으로 keymap을 순회하며 다음 작업을 수행 -> 키 확인
            (1) key 변수를 kaymap[k]로 초기화
            (2) key 변수를 for문으로 순회하며 다음 작업을 수행 -> 문자 매칭
                - key[l]이 char와 같다면 cnt += l+1
                - input 배열에 key[l] 추가
                - isFound 변수를 true로 변경
                - break로 for문(key 순회) 탈출
            (3)) isFound가 true라면 for문(keymap 순회) break
    2-5. input.join("") === target 라면 cnt를 answer 배열에 추가
    2-6. 아니라면 answer 배열에 -1 추가
3. for문 종료 후 answer 반환

# ⏰ 시간복잡도 O(N*M*K*L)
- 해당 코드는 4중첩 for문으로 구성되어 있음
    - 1번째 for문: targets의 길이 만큼 반복 -> N
    - 2번쨰 for문: target의 길이 만큼 반복 -> M
    - 3번째 for문: keymap의 길이 만큼 반복 -> K
    - 4번째 for문: keymap 내 문자열(key)의 최대 길이 만큼 반복 -> L
- 따라서 전체 시간복잡도는 O(N*M*K*L)이다.

- Math.min(...matchArr)의 연산이 있음에도 시간복잡도가 차수가 동일한 이유
    - Math.min(...matchArr) 연산은 최대 K * L 회 수행
    - 3,4번째 for문과 Math.min(...matchArr)은 순차적으로 진행되므로 해당 구간의 연산량은 최대 2 * K * L
    - 빅오표기법에서는 상수인 2는 생략할 수 있으므로 시간복잡도는 동일하다.

# 🚀 알게 된 점

# 💭 아쉬운 점

*/

function solution(keymap, targets) {
  const answer = [];

  // 1. 단어 배열 순회 -> 내부 작업: 단어 확인
  for (let i = 0; i < targets.length; i++) {
    const target = targets[i];
    let cnt = 0;

    // 2. 단어 순회 -> 내부 작업: 각 자리 문자 확인
    for (let j = 0; j < target.length; j++) {
      const char = target[j];
      const matchArr = [];

      // 3. 자판 순회 -> 내부 작업: 할당된 키 확인
      for (let k = 0; k < keymap.length; k++) {
        const key = keymap[k];

        // 4. 키 순회 -> 내부 작업: 문자 매칭
        for (let l = 0; l < key.length; l++) {
          if (key[l] === char) matchArr.push(l + 1);
        }
      }

      if (matchArr.length !== 0) {
        cnt += Math.min(...matchArr);
      } else {
        cnt = -1;
        break;
      }
    }
    answer.push(cnt);
  }

  return answer;
}

console.log(solution(["ABACD", "BCEFD"], ["ABCD", "AABB"]));
console.log(solution(["AA"], ["B"]));
console.log(solution(["AGZ", "BSSS"], ["ASA", "BGZ"]));
