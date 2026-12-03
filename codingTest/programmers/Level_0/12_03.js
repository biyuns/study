/*
어떤 자연수를 제곱했을 때 나오는 정수를 제곱수라고 합니다. 정수 n이 매개변수로 주어질 때, n이 제곱수라면 1을 아니라면 2를 return하도록 solution 함수를 완성해주세요.

제한사항
1 ≤ n ≤ 1,000,000
*/

// 본풀이 Math, 삼항 연산자
// 제곱수일 경우 Math.sqrt를 수행했을때 정수가 나오기 때문에 Number.isInteger을 통해 정수인지 판별하여 맞다면 1을 아니라면 2를 리턴한다.
const solution = n => Number.isInteger(Math.sqrt(n)) === true ? 1 : 2
