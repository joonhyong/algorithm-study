# 문자열

## #1. 문자열 기본

### 정의

- 여러개의 문자를 순서대로 나열하여 하나의 값으로 표현한 데이터
- JavaScript에서는 문자열을 String 타입으로 다룸
- 큰따옴표(`"`), 작은따옴표(`'`), 백틱(`)

### 특징

- 문자의 순서가 존재하는 순차적인 데이터
  - 각 문자에는 인덱스가 부여됨
  - 인덱스는 0으로 시작
- `length` 프로퍼티를 통해 문자열의 길이응 확인 가능
- 불변(Immutable) 데이터
  - 생성된 문자열의 개별 문자를 직접 변경할 수 없음
  - 문자열을 변경하는 것처럼 보이는 연산은 기존 문자열을 수정하는 것이 아니라 `새로운 문자열을 생성`하는 것
- 반복 가능 (iterable)
  - `for...of` 등으로 문자 순회 가능

## #2. 상황별 문자열 메서드

### 2-1. 문자열 탐색

- `includes()` 메서드

- ``

- ``

### 2-2. 문자열 변환

### 2-3. 문자열 분할 및 결합

### 2-4. 문자열 추출

### 2-5. 문자열 비교

### 2-6. 문자열 순회

```
### 분할/결합

#### split()

#### join()

### 추출

#### slice()

#### substring()

### 탐색/확인

#### indexOf()

#### includes()

#### startWith()

#### endWith()

### 대소문자/공백

#### toUpperCase()

#### toLowerCase()

#### trim()
```

---

## #3. 정규표현식 (RegExp - Regular Expression)

### 1. 정의

### 2. 형식

### 3. 정규표현식과 자주 쓰이는 메서드

#### replace() 메서드 - 문자열 가공 및 정제

- 패턴과 일치하는 문자열을 다른 문자열로 치환
- 전체 적용할 땐 `g` 플래그 붙이기
- 형식
  - `str.replace(정규식, "바꿀문자")`
  - `str.replace(정규식, (match) => { /* 콜백 함수로 가공 */ })`
- 예시

  ```js
  // 1) 알파벳과 숫자가 아닌 특수문자 제거
  const str1 = "a#b$c1%2!3";
  str1.replace(/[^a-zA-Z0-9]/g, ""); // "abc123"

  // 2) 대소문자 변환
  const str2 = "a1B2c3D";
  str3.replace(/[a-z]/g, (char) => char.toUpperCase()); // "A1B2C3D"
  ```

#### split() 메서드 - 복잡한 구분자로 자르기

- 단순한 문자 하나가 아니라, 여러 종류의 문자/기호나 가변적인 공백을 기준으로 문자열을 잘라 배열로 만듬
- 형식: `str.split(정규식)`
- 예시

  ```js
  // 1) 쉼표, 세미콜론, 콜론 등 여러 구분자로 분할
  const str1 = "apple,banana;orange:grape";
  str1.split(/[,;:]/); // ['apple', 'banana', 'orange', 'grape']

  // 2) 숫자를 기준으로 문자열 분할
  const str2 = "abc123def456ghi";
  str3.split(/\d+/); // ['abc', 'def', 'ghi']
  ```

#### match() 메서드 - 원하는 값만 추출하기

- 패턴에 일치하는 부부능ㄹ 찾아 배열로 추출
- `g`플래그 X: 첫번째 일치항목과 상세정보 객체를 반환
- `g`플래그 O: 매칭된 모든 문자열의 배열을 반환
- 형식: `str.match(정규식)`
- 예시

  ```js
  // 1) 연속된 숫자만 추출
  const str1 = "price: 15000 won, discount: 2000 won";
  const numbers = str1.match(/\d+/g); // ['15000', '2000']

  // 2) 소문자만 추출
  const str2 = "Hello World 123";
  const letters = str2.match(/[a-z]/g); // ['e', 'l', 'l', 'o', 'o', 'r', 'l', 'd']
  ```

#### test() 메서드 - 조건 검사

- 정규식 패턴이 문자열 내에 존재하는지 확인하여 true/false를 반환
- 형식: `정규식.test(문자열)`
- 예시

  ```js
  // 1) 숫자로만 이루어져 있는지 검사 (^: 시작, $: 끝, \d+: 1개 이상 숫자)
  const isOnlyDigits = (s) => /^\d+$/.test(s);
  isOnlyDigits("12345"); // true
  isOnlyDigits("123a5"); // false

  // 2) 모음 포함 여부 검사
  const hasVowel = (s) => /[aeiouAEIOU]/.test(s);
  hasVowel("sky"); // false
  hasVowel("apple"); // true
  ```

### 4. 메타문자와 플래그

#### 정규표현식의 메타문자

1. 위치 지정자 (Anchors)
   - `^` : 문자열의 시작을 의미 (예: /^a/ -> a로 시작하는 문자열)
   - `$` : 문자열의 끝을 의미 (예: /z$/ -> z로 끝나는 문자열)

2. 수량자 (Quantifiers)
   - `+` : 앞의 문자가 1번 이상 반복됨 (최소 1글자 필수)
   - `*` : 앞의 문자가 0번 이상 반복됨 (없어도 됨)
   - `?` : 앞의 문자가 0번 또는 1번만 나옴

3. 문자 클래스 단축어 (Character Classes)
   - `\d` (Digit) : 0~9 사이의 숫자 한 개 ([0-9]와 동일)
   - `\w` (Word) : 알파벳 대소문자, 숫자, 언더바(\_) 중 한 개
   - `\s` (Space) : 공백, 탭, 줄바꿈 문자 중 한 개

#### 정규표현식의 플래그

- `g` (Global) : 일치하는 패턴을 문자열 전체에서 모두 찾음 (기본값은 첫번째 매칭만 찾고 종료)
- `i` (Ignore Case) : 영어 대소문자를 구분하지 않고 찾음
