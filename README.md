# Jakkie의 포트폴리오 · 현장과 코드

구매·자재 업무 경험과 AI 학습 프로젝트를 소개하는 한국어 반응형 웹사이트입니다. 공개 GitHub 저장소를 자동으로 읽으며 빌드 과정 없이 실행됩니다.

## 1. VS Code에서 실행하기

1. 압축을 풀고 VS Code의 **파일 → 폴더 열기**에서 index.html이 바로 보이는 jakkie-portfolio 폴더를 선택합니다.
2. 확장 메뉴에서 **Live Server**(게시자 Ritwick Dey)를 설치합니다. WSL로 열었다면 해당 WSL 창에서 설치합니다.
3. 탐색기에서 index.html을 오른쪽 클릭하고 **Open with Live Server**를 선택합니다. Chrome에서 서버가 표시한 로컬 주소를 엽니다.
4. 소개 문구 한 줄을 수정해 저장합니다. 페이지에 변경 내용이 반영되면 실시간 개발 환경 확인이 끝납니다.

## 2. 파일과 역할

| 파일 | 살펴볼 내용 |
|---|---|
| index.html | header와 nav는 공통 탐색, main은 본문, section은 주제별 영역, article은 독립적인 카드, footer는 저작권과 GitHub 링크를 담습니다. |
| css/style.css | 색상·폰트·간격 변수를 정의합니다. Flexbox는 메뉴를 한 줄에 정렬하고 Grid는 카드의 행과 열을 함께 배치합니다. |
| js/app.js | 사용자 입력과 API 응답을 받아 상태를 바꾸고 화면에 반영합니다. |
| images/profile.png | 본인 GitHub 계정의 프로필 이미지입니다. |
| screenshots/ | 데스크톱, 모바일, 다크 모드 전체 화면입니다. |

모바일이 기본이며 768px부터 가로 메뉴와 2열 Hero를 사용합니다. 1024px부터 여백을 넓힙니다. 프로젝트는 auto-fit과 minmax로 카드가 들어갈 열 수를 자동 계산합니다.

## 3. 코드와 화면 연결하기

| 직접 할 일 | 상태 변화 | 화면에서 확인할 결과 |
|---|---|---|
| 테마 버튼 클릭 후 새로고침 | state.dark 변경 후 localStorage에 저장 | data-theme에 따라 화면 색상이 바뀌고 유지됩니다. 첫 방문은 시스템 설정을 따릅니다. |
| 프로젝트 영역 열기 | loadProjects가 loading에서 success 또는 error로 전환 | 로딩 문구, 저장소 카드, 빈 목록 안내 또는 재시도 버튼이 나타납니다. |
| 개발 언어 선택 | state.language 변경 | filter가 조건에 맞는 저장소를 고르고 map이 카드 HTML로 변환합니다. |
| 이메일 입력 후 수정 | validate가 필드별 오류를 state.errors에 기록 | 해당 입력칸 아래에 오류가 나타나고 수정하면 사라집니다. |

DOM은 브라우저가 HTML을 읽어 만든 화면 요소 구조입니다. js/app.js에서 querySelector로 테마 버튼을 찾고 addEventListener로 클릭을 연결합니다. renderTheme는 현재 상태를 읽어 HTML 속성을 바꿉니다. 클릭 하나로 화면 전체의 색이 바뀌는 과정을 이 세 곳에서 따라갈 수 있습니다.

projectCard의 매개변수는 구조분해 할당으로 저장소 객체에서 이름과 언어 등을 꺼냅니다. 템플릿 리터럴은 이 값을 카드 HTML에 끼워 넣습니다. 외부 설명 문구는 HTML 특수문자를 변환한 후 표시합니다. 화살표 함수는 map과 filter에 전달할 변환·선택 규칙을 표현하고, forEach는 여러 입력칸에 이벤트를 연결합니다.

fetch는 GitHub에 데이터를 요청합니다. await는 응답을 기다리는 동안 다른 화면 동작을 허용합니다. response.ok를 검사하므로 403도 catch로 보내 오류 화면을 보여줍니다. 재시도 버튼은 같은 함수를 다시 호출합니다. 인증 없이 호출하므로 짧은 시간에 새로고침을 반복하면 호출 한도에 도달할 수 있습니다.

스크롤 60px부터 내비게이션 배경이 바뀌고 300px부터 맨 위로 버튼이 보입니다. Intersection Observer는 요소가 화면에 들어오는 정도를 관찰하며 20%를 기준으로 등장 효과를 한 번 적용합니다. 동작 줄이기 환경에서는 애니메이션을 생략합니다.

문의 폼에서 preventDefault는 제출할 때 페이지가 이동하는 기본 동작을 막습니다. 이름·이메일·메시지를 검사하고 첫 오류 칸으로 이동하거나 성공 문구를 표시합니다. 입력값은 외부로 전송하지 않습니다.

## 4. GitHub Pages 제출

배포 상태는 계정 로그인 대기입니다. 예정 저장소는 whlee5125740-afk/jakkie-portfolio이며 예정 주소는 https://whlee5125740-afk.github.io/jakkie-portfolio/ 입니다. 실제 배포 후 Settings → Pages가 표시하는 주소로 확인하십시오.

1. GitHub에서 jakkie-portfolio 공개 저장소를 만듭니다.
2. 프로젝트 폴더의 내용물을 저장소 루트에 올리고 main에 커밋합니다. 저장소 첫 화면에서 index.html, css, js, images, screenshots와 README.md가 보이는지 확인합니다.
3. Settings → Pages → Deploy from a branch에서 main과 /(root)를 선택해 저장합니다.
4. 배포 후 Visit site로 열어 프로젝트 카드, 모바일 메뉴, 다크 모드 유지와 문의 폼을 확인합니다. 저장소 주소와 실제 배포 주소를 각각 제출합니다.

## 5. 화면 증거

![데스크톱 전체 화면](screenshots/desktop.png)
![모바일 전체 화면](screenshots/mobile.png)
![다크 모드 전체 화면](screenshots/dark.png)

## 6. 실제 검증 기록

로컬 HTTP 서버에서 Chromium 158.0.8127.0으로 실행했습니다. 화면 폭 320·390·768·1024px에서 문서의 가로 넘침이 없었습니다. 1440px 데스크톱과 390px 모바일에서 캡처했습니다. 메뉴 열기·닫기, 문의 앵커, 맨 위 이동, 스크롤 후 헤더 상태, 테마 새로고침 유지, 언어 선택, 빈 입력 3개·잘못된 이메일·정상 입력 검사를 통과했습니다.

공개 API의 응답은 별도로 내려받았습니다. 검증 브라우저에서는 직접 요청 후 카드 표시를 확인하지 못해 같은 응답을 재생했습니다. mini-npu-mission3, Quiz-Game, workstation 카드가 표시됐습니다. 테스트에서 403을 반환하도록 설정해 로딩과 오류 문구를 확인했고, 재시도에 빈 배열을 반환하자 빈 목록 안내로 바뀌었습니다. 이 테스트 설정은 사이트 소스에 포함되지 않습니다. 사용자 PC의 Live Server와 배포 사이트에서의 실시간 호출은 추가 확인 대상입니다.
