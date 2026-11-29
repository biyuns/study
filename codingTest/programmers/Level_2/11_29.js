/*
JadenCase란 모든 단어의 첫 문자가 대문자이고, 그 외의 알파벳은 소문자인 문자열입니다. 단, 첫 문자가 알파벳이 아닐 때에는 이어지는 알파벳은 소문자로 쓰면 됩니다. (첫 번째 입출력 예 참고)
문자열 s가 주어졌을 때, s를 JadenCase로 바꾼 문자열을 리턴하는 함수, solution을 완성해주세요.

제한 조건
s는 길이 1 이상 200 이하인 문자열입니다.
s는 알파벳과 숫자, 공백문자(" ")로 이루어져 있습니다.
숫자는 단어의 첫 문자로만 나옵니다.
숫자로만 이루어진 단어는 없습니다.
공백문자가 연속해서 나올 수 있습니다.
*/

// 본풀이 chatAt, toUpperCase, slice 함수를 이용한 방법
/*
answer[i][0] = answer[i][0].toUpperCase() 와 같은 방식으로 풀고자 했지만 JS에서 문자열은 불변이기 때문에 인덱스로 접근하여 변경할 수 없었다.
따라서 무낮열 내부의 값을 직접 변경하는 것이 아닌 새로운 문자열을 만들어 할당하는 방식을 사용했다.
answer 변수에 주어진 s값을 " "을 기준으로 분할한뒤 toLowerCase()를 이용해서 모두 소문자로 바꾸었다. 
이후 for문을 통해 chatAt(0)을 사용하여 첫 번째 문자를 반환한뒤 대문자로 변환하고 slice(10을 통해서 첫 번째 문자를 제외한 문자열을 반환하였다.
ex) s가 hello일시 chatAt(0) = "h", chatAt(0).toUpperCase() = "H", slice(1) = "ello" 
마지막으로 answer.join(" ")을 통해 " "(공백)을 기준으로 배열을 결합하였다.
*/
const solution = s => {
    let answer = s.split(" ").map(item => item.toLowerCase());

    for (let i = 0; i < answer.length; i++) {
        answer[i] = answer[i].charAt(0).toUpperCase() + answer[i].slice(1);
    }

    return answer.join(" ");
}

// for문을 사용하지 않고 amp()만 사용
const solution = s => s.toLowerCase().split(" ").map(item => item.charAt(0).toUpperCase() + item.slice(1)).join(" ");
