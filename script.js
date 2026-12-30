
/* 검색할 수 있는 예시 버스 노선 데이터 */
const busRoutes = [
    {
        number: "100번",
        stops: [
            "진주시외버스터미널",
            "중앙시장",
            "경상국립대학교",
            "진주역"
        ]
    },
    {
        number: "120번",
        stops: [
            "진주역",
            "경상국립대학교",
            "진주시청",
            "평거동"
        ]
    },
    {
        number: "200번",
        stops: [
            "진주시외버스터미널",
            "진주시청",
            "평거동",
            "초전동"
        ]
    },
    {
        number: "300번",
        stops: [
            "중앙시장",
            "진주시청",
            "진주역"
        ]
    }
];

/* HTML에 있는 요소 가져오기 */
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

/* 버스 노선 검색 함수 */
function searchBus() {

    // 입력한 출발지와 도착지 가져오기
    const start = startInput.value.trim();
    const end = endInput.value.trim();

    // 아무것도 입력하지 않았을 때
    if (start === "" || end === "") {
        result.innerHTML = `
            <p class="fail">
                출발지와 도착지를 모두 입력해 주세요!
            </p>
        `;
        return;
    }

    // 출발지와 도착지가 같을 때
    if (start === end) {
        result.innerHTML = `
            <p class="fail">
                출발지와 도착지가 같습니다.
                다른 장소를 입력해 주세요.
            </p>
        `;
        return;
    }

    // 출발지와 도착지가 모두 포함된 버스 찾기
    const foundRoutes = busRoutes.filter(function(bus) {

        const startIndex = bus.stops.indexOf(start);
        const endIndex = bus.stops.indexOf(end);

        // 두 장소가 모두 있고 출발지가 먼저 있는지 확인
        return startIndex !== -1 &&
               endIndex !== -1 &&
               startIndex < endIndex;
    });

    // 버스가 없는 경우
    if (foundRoutes.length === 0) {

        result.innerHTML = `
            <h3>검색 결과</h3>
            <p class="fail">
                해당 구간을 운행하는 예시 버스가 없습니다.
            </p>
            <p>다른 장소를 입력하거나 장소 이름을 확인해 주세요.</p>
        `;

        return;
    }

    // 버스가 있는 경우 결과 만들기
    let html = `
        <h3>🚌 검색 결과</h3>
        <p class="success">
            해당 구간을 운행하는 예시 버스를 찾았습니다!
        </p>
    `;

    // 찾은 버스마다 결과 표시
    foundRoutes.forEach(function(bus) {

        const startIndex = bus.stops.indexOf(start);
        const endIndex = bus.stops.indexOf(end);

        // 출발지부터 도착지까지의 정류장만 가져오기
        const routeStops = bus.stops.slice(
            startIndex,
            endIndex + 1
        );

        html += `
            <div class="bus-result">
                <p class="bus-number">${bus.number}</p>

                <p>
                    <strong>출발:</strong> ${start}
                </p>

                <p>
                    <strong>도착:</strong> ${end}
                </p>

                <p>
                    <strong>경유 정류장:</strong>
                    ${routeStops.join(" → ")}
                </p>
            </div>
            <hr>
        `;
    });

    // 화면에 검색 결과 보여주기
    result.innerHTML = html;
}

/* 검색 버튼을 눌렀을 때 함수 실행 */
searchBtn.addEventListener("click", searchBus);

/* 키보드에서 Enter를 눌러도 검색 */
endInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBus();
    }
});

startInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBus();
    }
});
