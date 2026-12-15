/*
자연수 n이 매개변수로 주어집니다. n을 3진법 상에서 앞뒤로 뒤집은 후, 이를 다시 10진법으로 표현한 수를 return 하도록 solution 함수를 완성해주세요.

제한사항
n은 1 이상 100,000,000 이하인 자연수입니다.
*/

// 본풀이 toString, parseInt 사용 -> 내장 메서드 사용 방식
/*
toString()에 숫자를 전달하게 되면 해당 진법의 문자열로 변환한다. ex) (45).toString(3) -> 45를 3진법으로 변환 -> 1200 
toString()을 진행한뒤 split을 통해 문자열을 배열로 변환한다.
이후 배열의 원소 순서를 reverse()를 통해서 뒤집는다
join을 통해서 뒤집은 원소를 합친다.
parseInt()의 두번째 매개변수는 첫 번째 매개변수를 몇 진법으로 해석할 것인지 지정한다.
answer을 실행하여 뒤집은 원소를 가진 값을 첫번째 매개변수로 둔다.
*/
const solution = n => {
    let answer = n.toString(3).split("").reverse().join("");

    return parseInt(answer, 3);
}

// 나머지와 몫을 이용한 방법
const solution = n => {
    let answer = 0;

    while (n > 0) {
        answer = answer * 3 + n % 3;
        n = Math.floor(n / 3);
    }

    return answer;
}
