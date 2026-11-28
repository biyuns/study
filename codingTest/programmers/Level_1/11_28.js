/*
문자열 s에 나타나는 문자를 큰것부터 작은 순으로 정렬해 새로운 문자열을 리턴하는 함수, solution을 완성해주세요.
s는 영문 대소문자로만 구성되어 있으며, 대문자는 소문자보다 작은 것으로 간주합니다.

제한 사항
str은 길이 1 이상인 문자열입니다.
*/

// 본풀이 split, sort, revese, join 사용
// sort()는 비교 함수를 전달하지 않으면 오름차순으로 정렬함
const solution = s => s.split("").sort().reverse().join("");

// 비교 함수 사용
/* 
chartCodeAt() = 문자의 코드값을 숫자로 반환한다.
기존 sort((a,b) => b-a)) 와 같은 코드는 a와 b가 숫자가 아닌 무자열이기 때문에 정렬이 되지 않지만 charCodeAt을 사용하게 되면 문자를 숫자로 변환했기 때문에 b-a 와 같은 내림차순 정렬이 가능하다.

*/
const solution = s => s.split("").sort((a, b) => b.charCodeAt(0) - a.charCodeAt(0)).join("");
