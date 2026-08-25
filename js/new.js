// DOM 요소가 모두 로드된 후 실행
document.addEventListener('DOMContentLoaded', () => {
    // 상품 카드가 들어갈 컨테이너 선택
    const container = document.querySelector('.banchan.section-grid') || document.querySelector('.container');

    // JSON 데이터 가져오기 (각 HTML에 맞게 파일명 확인: json/vans.json, json/vans1.json, json/vans2.json 등)
    fetch('json/vans.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('네트워크 응답에 문제가 있습니다.');
            }
            return response.json();
        })
        .then(data => {
            renderProducts(data);
        })
        .catch(error => {
            console.error('데이터를 불러오는 중 오류 발생:', error);
        });

    // 화면에 카드 HTML을 생성하여 넣는 함수
    function renderProducts(items) {
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'card-list-wrapper';

        // JSON 데이터를 순회하며 조건부 렌더링
        const cardsHtml = items.map(item => `
            <div class="product-card md-card">
                <!-- 이미지: main_img 우선 적용 -->
                <img src="${item.main_img || item.img || item.image}" alt="${item.name || item.title}">

                <!-- description: 데이터가 있을 때만 h4 태그 생성 -->
                ${item.description ? `<h4>${item.description}</h4>` : ''}

                <!-- 상품명 -->
                <p>${item.name || item.title}</p>

                <!-- 가격: price 데이터가 존재할 때만 h5 태그 생성 및 단위(원) 표시 -->
                ${item.price ? `<h5>${typeof item.price === 'number' ? item.price.toLocaleString() + '원' : item.price + '원'}</h5>` : ''}
            </div>
        `).join('');

        cardWrapper.innerHTML = cardsHtml;
        container.appendChild(cardWrapper);
    }
});