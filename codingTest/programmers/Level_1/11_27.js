/*
자연수 n이 매개변수로 주어집니다. n을 3진법 상에서 앞뒤로 뒤집은 후, 이를 다시 10진법으로 표현한 수를 return 하도록 solution 함수를 완성해주세요.

제한사항
n은 1 이상 100,000,000 이하인 자연수입니다.
*/

//  본풀이 내징 메서드 사용 방법
/*
toString(3)을 통해서 10진수를 3진수 문자열로 변환한다. 
이후 spilit, reverse, join을 통해서 배열의 순서를 뒤집고 하나의 문자열로 반환한다.
parseInt()를 통해서 3진수 문자열을 10진수 정수로 변환한다.
*/
const solution = n => {
    const reversed = n.toString(3).split('').reverse().join('');
    return parseInt(reversed, 3);
}

// while문을 통해 직접 3진법 구현 방법
const solution = n => {
    const answer = [];

    while (n > 0) {
        answer.push(n % 3);
        n = Math.floor(n / 3);
    }

    return parseInt(answer.join(''), 3);
}
