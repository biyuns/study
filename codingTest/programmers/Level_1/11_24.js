/*
배열 arr가 주어집니다. 배열 arr의 각 원소는 숫자 0부터 9까지로 이루어져 있습니다. 이때, 배열 arr에서 연속적으로 나타나는 숫자는 하나만 남기고 전부 제거하려고 합니다. 단, 제거된 후 남은 수들을 반환할 때는 배열 arr의 원소들의 순서를 유지해야 합니다. 예를 들면,

arr = [1, 1, 3, 3, 0, 1, 1] 이면 [1, 3, 0, 1] 을 return 합니다.
arr = [4, 4, 4, 3, 3] 이면 [4, 3] 을 return 합니다.
배열 arr에서 연속적으로 나타나는 숫자는 제거하고 남은 수들을 return 하는 solution 함수를 완성해 주세요.

제한사항
배열 arr의 크기 : 1,000,000 이하의 자연수
배열 arr의 원소의 크기 : 0보다 크거나 같고 9보다 작거나 같은 정수
*/

// 본풀이 for문 + if문
const solution = arr => {
    const answer = [];
    for(let i=0; i<arr.length; i++) {
        if(arr[i] !== arr[i+1]) answer.push(arr[i]) 
    }
    return answer;
}

// for문 + if문, 이전 원소와 비교
/*
본 풀이와는 달리 answer에 arr의 첫번째 인덱스 값을 넣어두고 이전 for문 시작은 i=1로 진행한다. 또한 if문의 원소비교를 이전 인덱스와 비교하여 본풀이에서 마지막 반복에서 배열의 범위를 벗어하는 문제를 해결함

*/
const solution = arr => {
    const answer = [arr[0]];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== arr[i - 1]) {
            answer.push(arr[i]);
        }
    }

    return answer;
}

// filter 활용
const solution = arr => arr.filter((value, index) => value !== arr[index + 1]);
