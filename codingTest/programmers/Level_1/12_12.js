/*
2016년 1월 1일은 금요일입니다. 2016년 a월 b일은 무슨 요일일까요? 두 수 a ,b를 입력받아 2016년 a월 b일이 무슨 요일인지 리턴하는 함수, solution을 완성하세요. 요일의 이름은 일요일부터 토요일까지 각각 SUN,MON,TUE,WED,THU,FRI,SAT

입니다. 예를 들어 a=5, b=24라면 5월 24일은 화요일이므로 문자열 "TUE"를 반환하세요.

제한 조건
2016년은 윤년입니다.
2016년 a월 b일은 실제로 있는 날입니다. (13월 26일이나 2월 45일같은 날짜는 주어지지 않습니다)
*/

// 본풀이 for문 사용
/*
윤년이란 2월이 29일까지 있는 해를 의미한다.
days, months를 배열로 정의한다. 2016년에 시작인 1월 1인이 금요일이니 days에 처음 날짜는 FRI로 시작한다. months는 각 월에 날짜를 배열로 작성하고 윤년이기 때문에 2월은 29로 작성한다.
answer의 경우 일이 주어지는 b에서 -1을 해야 현재 요일을 구할 수 있기 때문에 b-1을 진행한다. 
ex) 1월 1일이 출발점이기 때문에 0일이 지난다. 1월 3일은 출발점에서 2일이 지난다. b-1을 할 경우 1월 3일은 days[2] = 일요일이지만 b를 할 경우 출발점을 고려하지 않아 days[3] = 월요일로 나타난ㄷ.ㅏ
for문을 통해서 b일에서 -1 한 값인 answer에 a월 하위 월에 일을 모두 더한다. 이후 월요일부터 일요일까지 일은 총 7일이니 7로 나머지를 구한값을 days배열에 인덱스로 출력한다.
*/
const solution = (a, b) => {
    const days= ["FRI", "SAT", "SUN", "MON", "TUE", "WED", "THU"];
    const months = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let answer = b-1;
    
    for(let i=0; i<a-1; i++) answer += months[i];
    
    
    return days[answer % 7];
}

// Date 객체를 활용
/*
Date객체는 월을 0부터 계산하기 때문에 a-1을 해야 한다.
getDay()는 해당 날짜의 요잉ㄹ을 숫자로 반환한다.
*/
cosnt solution = (a, b) => {
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    let answer = days[new Date(2016, a - 1, b).getDay()];

    return answer;
}
