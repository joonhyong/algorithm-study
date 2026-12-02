/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 소수 만들기
유형: 수학
날짜: 2026-12-02
Review 여부: true

# 📰 문제 설명
- 숫자 배열 nums가 주어짐
- 서로 다른 3개의 수를 더했을 때 소수가 되는 경우의 수를 구하려고 함
- 소수가 되는 경우의 개수를 반환하는 함수 만들기

# 💡 문제 풀이
- answer 변수를 0으로 초기화
- 3중 for문을 통해 조합의 경우의 수를 고른 상황 만들기
    - isPrime 변수를 true로 초기화
    - 루프 변수: i, j, k
    - i + j + k가 소수인지 확인 -> 참고 확인
    - isPrime이 true라면 answer 1증가

- 3중 for문 종료 후 answer 반환

- 참고) 소수인지 확인하기
    - n 변수를 i + j + k 한 값으로 초기화
    - n을 2부터 Math.sqrt(n)이하의 수로 나눠보기
    - 나누어 떨어지는 경우 isPrime을 false로 변경 및 break

# ⏰ 시간복잡도 O(N^3 * sqrt(M))
- nums 배열의 길이: N
- nums[i] + nums[j] + nums[k]의 최대값: M
- 총 4중 for문이며, 
    - 바깥쪽 3중 for문은 N*(N-1)*(N-2)/6 회 반복 -> O(N^3)
    - 가장 안쪽 for문은 최대 sqrt(M)회 반복 -> O(sqrt(M))
- 두 연산이 중첩되므로 전체 시간복잡도는 O(N^3 * sqrt(M))이다.

# 🚀 알게 된 점

# 💭 아쉬운 점

*/

function solution(nums) {
  let answer = 0;

  for (let i = 0; i <= nums.length - 3; i++) {
    for (let j = i + 1; j <= nums.length - 2; j++) {
      for (let k = j + 1; k <= nums.length - 1; k++) {
        let isPrime = true;
        const n = nums[i] + nums[j] + nums[k];
        const sqrt = Math.sqrt(n);

        for (let l = 2; l <= sqrt; l++) {
          if (n % l === 0) {
            isPrime = false;
            break;
          }
        }

        if (isPrime) answer++;
      }
    }
  }

  return answer;
}

console.log(solution([1, 2, 3, 4]));
console.log(solution([1, 2, 7, 6, 4]));
