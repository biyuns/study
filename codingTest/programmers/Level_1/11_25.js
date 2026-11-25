/*
문자열 s가 주어졌을 때, s의 각 위치마다 자신보다 앞에 나왔으면서, 자신과 가장 가까운 곳에 있는 같은 글자가 어디 있는지 알고 싶습니다.
예를 들어, s="banana"라고 할 때,  각 글자들을 왼쪽부터 오른쪽으로 읽어 나가면서 다음과 같이 진행할 수 있습니다.

b는 처음 나왔기 때문에 자신의 앞에 같은 글자가 없습니다. 이는 -1로 표현합니다.
a는 처음 나왔기 때문에 자신의 앞에 같은 글자가 없습니다. 이는 -1로 표현합니다.
n은 처음 나왔기 때문에 자신의 앞에 같은 글자가 없습니다. 이는 -1로 표현합니다.
a는 자신보다 두 칸 앞에 a가 있습니다. 이는 2로 표현합니다.
n도 자신보다 두 칸 앞에 n이 있습니다. 이는 2로 표현합니다.
a는 자신보다 두 칸, 네 칸 앞에 a가 있습니다. 이 중 가까운 것은 두 칸 앞이고, 이는 2로 표현합니다.
따라서 최종 결과물은 [-1, -1, -1, 2, 2, 2]가 됩니다.

문자열 s이 주어질 때, 위와 같이 정의된 연산을 수행하는 함수 solution을 완성해주세요.
*/
// 본풀이 이중 for문 + if문 
const solution = s => {
    const answer = []
    for(let i=0; i<s.length; i++) {
        let defaultValue = -1;
        for(let j=i-1; j>=0; j--) {
            if(s[i] === s[j]) {
                defaultValue = i-j;
                break;
            }
        }
        answer.push(defaultValue);
    }
    return answer;
}

// lastIndexOf 활용
/*
lastIndexOf() = 특정 문자가 마지막으로 등장하는 인덱스를 반환하는 메서드
두번째 인자로 탐색을 시작할 인덱스를 지정할 수 있으며, 해당 위치부터 역순으로 탐색함
*/
const solution = s => {
    const answer = [];

    for (let i = 0; i < s.length; i++) {
        const index = i === 0 ? -1 : s.lastIndexOf(s[i], i - 1);
        answer.push(index === -1 ? -1 : i - index);
    }

    return answer;
}

// Map 활용
/*
has(key) = 해당 키가 존재하는지 확인한다.
get(key) = 해당 키의 값을 가져온다.
set(key, value) = 값 저장 및 갱신
delete(key) = 해당 키와 값 삭제
*/
const solution = s => {
    const answer = [];
    const history = new Map();

    for (let i = 0; i < s.length; i++) {
        const char = s[i];

        answer.push(
            history.has(char) ? i - history.get(char) : -1
        );

        history.set(char, i);
    }

    return answer;
}
