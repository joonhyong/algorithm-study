/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 실패율
유형: 구현
날짜: 2026-12-04
Review 여부: false

# 📰 문제 설명
- 실패율: 스테이지에 도달했으나 아직 클러이하지 못한 플레이어 수 / 스테이지에 도달한 플레이어 수
- 전체 스테이지 개수: N
- 게임을 이용하는 사용자가 현재 멈춰있는 스테이지의 번호가 담긴 배열: stages -> stages의 길이: 사용자 수
- 실패율이 높은 스테이지부터 내림차순으로 스테이지의 번호가 담겨있는 배열을 반환하는 함수 만들기

# 💡 문제 풀이
- arrive, fail 변수를 각각 길이가 N이고 모든 요소가 0인 배열로 초기화
    - 두 배열의 인덱스는 스테이지 - 1 이다.
    - arraive 배열: 각 요소가 스테이지에 도달한 사용자 수
    - fail 배열: 각 요소가 스테이지에서 도달하였으나 클리어하지 못한 사용자 수
- rate 변수를 new Map()으로 초기화

- for문으로 stages를 순회하며 다음 작업을 수행 -> 사용자들의 스테이지 현황 확인
    1. stage 변수를 0으로 초기화 -> arrive, fail 배열의 인덱스(스테이지)로 쓰일 예정
    2-1. stages[i]가 0인 경우
        - stage 변수를 stages[i] - 2로 초기화
        - 모든 스테이지를 클리어한 사용자이므로 fail 배열에 접근하지 않음
    2-2. stages[i]가 0이 아닌 경우
        - stage 변수를 stages[i] - 1로 초기화
        - fail 배열의 stage 인덱스 요소를 1 증가     
    3. for문으로 arrive 배열을 순회
        - 루프 범위: 0 ~ stage
        - arrive 배열의 해당 인덱스 요소를 1증가 

- for문으로 0부터 N-1까지 순회
    - 루프 변수: k
    - arrive[k]가 0인 경우
        - rate 해시에 (k+1, 0)을 키값쌍으로 추가
    - arrive[k]가 0이 아닌 경우
        - rate 해시에 (k+1, fail[k]/arrive[k])를 키값쌍으로 추가 
        - k는 배열의 인덱스이므로 1증가하여 스테이지 번호로 맞춰준다.

- [...rate]배열에 sort()로 오름차순 정렬 및 map()으로 0번째 인덱스를 요소로 갖는 배열로 변환하여 반환한다.

# ⏰ 시간복잡도 O(M*N + N*logN)
- 스테이지의 개수: N
- stages의 길이: M

- 중첩 for문
    - 외부 for문은 M회 반복
    - 내부 for문은 최대 N-1회 반복
    - 따라서 시간복잡도는 O(N*M)

- rate 해시를 채우는 for문
    - N회 반복
    - 따라서 시간복잡도는 O(N)

- sort() 메서드
    - 해당 메서드를 적용시키는 대상 배열의 길이가 N
    - 따라서 시간복잡도는 O(N logN)

- 전체 시간복잡도는 O(M*N + N*logN)


# 🚀 알게 된 점

# 💭 아쉬운 점

*/

function solution(N, stages) {
  const arrive = new Array(N).fill(0);
  const fail = new Array(N).fill(0);
  const rate = new Map();

  for (let i = 0; i < stages.length; i++) {
    let stage = 0;
    if (stages[i] === N + 1) stage = stages[i] - 2;
    else {
      stage = stages[i] - 1;
      fail[stage] = fail[stage] + 1;
    }

    for (let j = 0; j <= stage; j++) {
      arrive[j] = arrive[j] + 1;
    }
  }

  for (let k = 0; k < N; k++) {
    if (arrive[k] === 0) rate.set(k + 1, 0);
    else rate.set(k + 1, fail[k] / arrive[k]);
  }

  return [...rate].sort((a, b) => b[1] - a[1]).map((item) => item[0]);
}

console.log(solution(5, [2, 1, 2, 6, 2, 4, 3, 3]));
