/*
정수로 이루어진 문자열 n_str이 주어질 때, n_str의 가장 왼쪽에 처음으로 등장하는 0들을 뗀 문자열을 return하도록 solution 함수를 완성해주세요.

제한사항
2 ≤ n_str ≤ 10
n_str이 "0"으로만 이루어진 경우는 없습니다.
*/

// 본풀이 Number() 사용
// 문자열은 숫자로 변환시 앞에 있는 0이 자도응로 제거되기 때문에 Number(n_str)을 진행하고 이후 String()을 통해서 다시 문자열로 변환한다.
const solution = n_str => String(Number(n_str));
