/*
# 🧩 문제 정보
사이트: Programmers
레벨: Level 1
문제명: 옹알이 (2)
유형: 문자열
날짜: 2026-11-08
Review 여부: true

# 📰 문제 설명
- 11개월된 조카는 "aya", "ye", "woo", "ma" 네가지 발음과 네가지 발음을 조합해서 만든 발음만 할 수 있음
- 이 때, 연속해서 같은 발음은 할 수 없음
- 문자열 babbling이 주어질 때, 조카가 발음할 수 있는 단어의 개수를 반환하는 함수 만들기

# 💡 문제 풀이
1. answer 배열을 0으로 초기화
2. for...of문으로 babbling 배열을 순회
  - replace() 메서드를 통해 word에 "aya", "ye", "woo", "ma" 네가지 발음이 포함되어 있는 경우 각각 "1", "2", "3", "4"로 교체 후 재할당
  - word에 "11", "22", "33", "44"가 포함되어 있는 경우 continue
  - word가 숫자로만 이뤄져 있는 경우 answer++
3. for...of문 종료 후 answer 반환 

# ⏰ 시간복잡도 O(N)

# 🚀 알게 된 점
- JavaScript에서 문자열은 불변 객체이므로, 재할당을 해주어야 함
- 정규표현식의 메타문자
  1. 위치 지정자 (Anchors)
    - `^` : 문자열의 시작을 의미 (예: /^a/ -> a로 시작하는 문자열)
    - `$` : 문자열의 끝을 의미 (예: /z$/ -> z로 끝나는 문자열)
  2. 수량자 (Quantifiers)
    - `+` : 앞의 문자가 1번 이상 반복됨 (최소 1글자 필수)
    - `*` : 앞의 문자가 0번 이상 반복됨 (없어도 됨)
    - `?` : 앞의 문자가 0번 또는 1번만 나옴
  3. 문자 클래스 단축어 (Character Classes)
    - `\d` (Digit) : 0~9 사이의 숫자 한 개 ([0-9]와 동일)
    - `\w` (Word) : 알파벳 대소문자, 숫자, 언더바(_) 중 한 개
    - `\s` (Space) : 공백, 탭, 줄바꿈 문자 중 한 개
- 정규표현식의 플래그
  - `g` (Global) : 일치하는 패턴을 문자열 전체에서 모두 찾음 (기본값은 첫번째 매칭만 찾고 종료)
  - `i` (Ignore Case) : 영어 대소문자를 구분하지 않고 찾음

# 💭 아쉬운 점

*/

function solution(babbling) {
  let answer = 0;

  for (let word of babbling) {
    word = word.replace(/aya/g, "1");
    word = word.replace(/ye/g, "2");
    word = word.replace(/woo/g, "3");
    word = word.replace(/ma/g, "4");

    if (word.includes("11")) continue;
    else if (word.includes("22")) continue;
    else if (word.includes("33")) continue;
    else if (word.includes("44")) continue;
    else if (/^\d+$/.test(word)) answer++;

    console.log(word);
  }

  return answer;
}

console.log(solution(["aya", "yee", "u", "maa"]));
