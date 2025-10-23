#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import os

def create_brandmoa_guide():
    """BrandMoa 앱 가이드 PDF 생성"""
    
    # PDF 파일 생성
    pdf_file = "BrandMoa_App_Guide.pdf"
    c = canvas.Canvas(pdf_file, pagesize=A4)
    width, height = A4
    
    # 한글 폰트 설정 (시스템 기본 폰트 사용)
    try:
        pdfmetrics.registerFont(TTFont('NanumGothic', 'C:/Windows/Fonts/malgun.ttf'))
        font_name = 'NanumGothic'
    except:
        font_name = 'Helvetica'
    
    # 앱 화면 설명 데이터
    screens = [
        {
            "title": "1. 홈 화면 (Home)",
            "description": [
                "• 현재 적립금: 8,134P 표시",
                "• 나의 브랜드: 개인화된 브랜드 관리",
                "• 주간미션: 브랜드 관련 미션 수행",
                "• 제품 촬영: 실제 제품 사진 촬영",
                "• 일일미션: 매일 갱신되는 미션",
                "• 24시간 브랜드 미션: 시간대별 브랜드 수집",
                "• 나의 종합 분석 보기: AI 기반 브랜드 분석",
                "• 네이버페이 포인트 전환하기",
                "• 브랜드 타자게임: 게임으로 포인트 획득"
            ]
        },
        {
            "title": "2. 회원가입 (Signup)",
            "description": [
                "• Life Brand 선택",
                "• 플랫폼 기반 브랜드 선택:",
                "  - Tech: Apple, Google, Microsoft",
                "  - Social: Facebook, Instagram, Twitter",
                "  - 개발: GitHub, LinkedIn, Discord",
                "  - 미디어: TikTok, Youtube, Snapchat",
                "  - 스트리밍: Spotify, Netflix, Twitch",
                "  - 기타: Uber, Airbnb 등",
                "• 선택한 브랜드의 상품, 관련 용어가 나옴"
            ]
        },
        {
            "title": "3. 제품 촬영 및 브랜드 평가",
            "description": [
                "• 실제 제품 사진 촬영",
                "• AI 자동 브랜드 인식",
                "• 제품명 자동 추출",
                "• 브랜드 만족도 별점 평가 (5점 척도)",
                "• 재구매 의사 평가",
                "• 종합 리뷰 작성",
                "• 구매일자 선택",
                "• 구매금액 입력 (원)",
                "• 평가 완료 후 포인트 지급",
                "• Brand 관련 상품 광고 보러가기 (50P 추가적립)"
            ]
        },
        {
            "title": "4. 나의 브랜드 (MyBrand)",
            "description": [
                "• DNA 버튼: 브랜드 DNA 분석 접근",
                "• 내가 찍은 브랜드:",
                "  - 실제 촬영한 제품 이미지",
                "  - 클리오, 디프티크, 커피기계 등",
                "• 내가 팔로우한 브랜드:",
                "  - Nike, Apple, Adidas, Starbucks 등",
                "  - 팔로잉 상태 체크마크 표시",
                "• 최근 활동 타임라인:",
                "  - 날짜별 그룹화 (오늘, 어제)",
                "  - 활동 타입별 아이콘",
                "  - 획득 포인트 표시",
                "  - 더보기/접기 기능"
            ]
        },
        {
            "title": "5. 나의 브랜드 DNA 분석",
            "description": [
                "• 가격 성향 x 브랜드 성향 종합 리포트",
                "• 가격 성향:",
                "  - 스마트 소비형 (78점)",
                "• 브랜드 성향:",
                "  - 트렌디 라이프 (85점)",
                "• 내게 딱 맞는 통합 추천:",
                "  - 트렌디한 스포츠 브랜드와 프리미엄 카페를 선호",
                "  - 브랜드 가치를 중시하며 디자인과 품질 추구",
                "• 꾸준히 이용중인 브랜드:",
                "  - 스타벅스 (카페) - 이번 달 15회",
                "  - 나이키 (스포츠) - 이번 달 8회",
                "  - 유니클로 (패션) - 이번 달 6회",
                "  - 맥도날드 (패스트푸드) - 이번 달 12회",
                "• 추천 브랜드:",
                "  - 나이키 (95% 매치, 스포츠)"
            ]
        },
        {
            "title": "6. MBTI 성향 기반 브랜드 분석",
            "description": [
                "• MBTI 성향: ENFP",
                "• 내 소핑 DNA 기반 제품/브랜드 선호 분석:",
                "  - 선호 카테고리: 스포츠·카페",
                "  - 가격 민감도: 중",
                "  - 구매 트리거: 디자인/리뷰",
                "  - 브랜드 충성: 높음",
                "  - 쇼핑 속도: 빠른 의사결정",
                "  - 활발/교환: 낮음",
                "• 가격 성향 분석:",
                "  - 자주 지출 금액대: 5,000원 - 15,000원",
                "  - 상세 지출 내역:",
                "    * 아메리카노 (스타벅스) - 4,500원",
                "    * 에어포스 (나이키) - 129,000원",
                "    * 기본 티셔츠 (유니클로) - 9,900원",
                "    * 빅맥 세트 (맥도날드) - 6,500원",
                "    * 라떼 (스타벅스) - 5,000원",
                "• 브랜드 성향 오각형 차트:",
                "  - 트렌디: 86점",
                "  - 디자인: 74점",
                "  - 실용성: 67점",
                "  - 가성비: 61점",
                "  - 럭셔리: 93점"
            ]
        },
        {
            "title": "7. 내가 찍은 브랜드 갤러리",
            "description": [
                "• 카테고리 필터:",
                "  - 전체, 음료, 일반, 가전, 테크, 모빌리티 등",
                "• 전체 브랜드: 17개",
                "• 브랜드별 촬영 사진:",
                "  - Oriental Brewery (CAS) - 음료 1장",
                "  - 자르는선 inno.N - 대한민국 숙취해소 1장",
                "  - 기타 제품들 (헤드폰, 화장품 등)",
                "• 각 브랜드 클릭 시 상세 평가 화면 이동",
                "• 새 브랜드 촬영 버튼 (하단 고정)"
            ]
        },
        {
            "title": "8. 24시간 브랜드 미션",
            "description": [
                "• 현재 시간대 표시: 10:44 (현재 아침 시간대)",
                "• 시간대별 미션:",
                "  1. 모닝 브랜드 컬렉션 (6:00-12:00)",
                "     - 진행 가능 상태",
                "     - 하루를 시작하는 브랜드들을 수집",
                "     - 0/3 완료",
                "     - 체크리스트:",
                "       * 아침 식료품/음료 촬영",
                "       * 출근길 교통수단 브랜드 촬영",
                "       * 사무용품 브랜드 촬영",
                "     - +300P",
                "  2. 런치타임 브랜드 헌트 (12:00-18:00)",
                "     - 대기 중",
                "     - 활동적인 오후의 브랜드들을 찾아보세요",
                "     - 0/3 완료",
                "     - +350P",
                "  3. 이브닝 라이프스타일 (18:00-22:00)",
                "     - +400P",
                "  4. 나이트 엔터테인먼트 (22:00-6:00)",
                "     - +450P"
            ]
        },
        {
            "title": "9. Brand 사진찍고 상품 받기",
            "description": [
                "• 브랜드 선택 그리드:",
                "  - 스타벅스 (카페) - 50P",
                "  - 나이키 (스포츠) - 50P",
                "  - 아디다스 (스포츠) - 50P",
                "  - 맥도날드 (패스트푸드) - 50P",
                "  - 애플 (테크) - 50P",
                "  - 샤넬 (뷰티) - 50P",
                "• 브랜드 로고와 카테고리 표시",
                "• 획득 포인트 명시",
                "• 하단 안내: '브랜드를 선택해주세요'"
            ]
        },
        {
            "title": "10. 팔로우한 브랜드",
            "description": [
                "• 카테고리별 브랜드 분류:",
                "  1. 스포츠:",
                "     - Nike, Adidas, Under Armour",
                "  2. 카페/푸드:",
                "     - Starbucks, Twosome, McDonald's",
                "  3. 전자/테크:",
                "     - Apple, Samsung, Sony",
                "  4. 패션/뷰티:",
                "     - ZARA, UNIQLO, Chanel",
                "  5. 모빌리티:",
                "     - 기타 브랜드들",
                "• 각 브랜드 원형 아이콘",
                "• 브랜드명 표시",
                "• 카테고리별 스크롤 가능"
            ]
        },
        {
            "title": "11. 주간미션",
            "description": [
                "• Brand가 요청하는 미션",
                "• 미션 완료 시 추첨을 통해 브랜드 상품 증정",
                "• 기간: 2025.01.15 - 2025.02.15",
                "• 미션 목록:",
                "  1. 스타벅스 신메뉴 사진 업로드",
                "     - 💎 150P",
                "     - 🎁 텀블러 5개 추첨",
                "  2. 나이키 신발 리뷰 작성",
                "     - 💎 180P",
                "     - 🎁 에어맥스 3짝 추첨",
                "  3. 샤넬 향수 체험기",
                "     - 💎 250P",
                "     - 🎁 미니 향수 2개 추첨",
                "  4. 카카오게임 체험하기",
                "     - 달팽이 레이싱 게임 체험",
                "• 각 미션별 '시작하기' 버튼"
            ]
        },
        {
            "title": "12. 일일미션",
            "description": [
                "• 오늘의 Brand 진행률",
                "• 2/4 완료 (50%)",
                "• 완료된 미션: 2개",
                "• 남은 미션: 2개",
                "• 획득 포인트: 150P",
                "• 오늘의 미션 목록:",
                "  1. ✅ 아침에 자주먹는 커피브랜드와 메뉴찍기",
                "     - 💎 50P (완료)",
                "  2. ✅ 오늘 편의점에 갔었나요? 편의점 메뉴찍고 인증샷",
                "     - 💎 100P (완료)",
                "  3. ⭕ CU 에 있는 언제우유빵 사서 사진찍으면",
                "     - 💎 300P",
                "  4. ⭕ 오늘은 스즈가 생각 나는 날~ 자주 먹는 스즈",
                "     - 💎 400P"
            ]
        },
        {
            "title": "13. 이번 주 진행률",
            "description": [
                "• 주간 통계:",
                "  - 완료한 미션: 9개",
                "  - 남은 미션: 31개",
                "  - 획득 포인트: 2440P",
                "• 진행률: 9/40 완료 (23%)",
                "• 프로그레스 바 시각화 (로켓 아이콘)",
                "• 카테고리별 미션:",
                "  - 음식: 5 미션",
                "  - 패션: 5 미션",
                "  - 뷰티: 5 미션",
                "  - 가전: 5 미션",
                "  - 스포츠: 5 미션",
                "  - 여행: 5 미션",
                "  - 자동차: 5 미션",
                "  - 도서: 5 미션",
                "• 각 카테고리 아이콘과 미션 개수 표시"
            ]
        },
        {
            "title": "14. 브랜드 타자게임",
            "description": [
                "• 키워드 입력 게임",
                "• 스타벅스 타자 게임 예시:",
                "  - 점수: 0",
                "  - 생명: 3",
                "  - 시간: 17초",
                "  - 타이핑: 0개",
                "• 이벤트: '할인쿠폰' 입력 시 보너스 포인트",
                "• 화면에 떨어지는 키워드 입력:",
                "  - 사이렌오더",
                "  - 카페라떼",
                "  - 사이렌오더 (여러 개)",
                "• 키워드 입력 필드 (예: 아메리카노)",
                "• 실시간 점수 및 생명 표시"
            ]
        },
        {
            "title": "15. 플레이할 브랜드 선택",
            "description": [
                "• 그리드 레이아웃 브랜드 선택:",
                "  - 스타벅스",
                "  - 나이키",
                "  - 아디다스",
                "  - 맥도날드",
                "  - 애플",
                "  - 샤넬",
                "• 각 브랜드 로고 표시",
                "• 깔끔한 카드 UI",
                "• 하단 안내:",
                "  '선택한 브랜드의 상품명, 관련 용어가 나옵니다.'"
            ]
        },
        {
            "title": "16. AI 종합 분석 - 종합 요약",
            "description": [
                "• 📊 종합 요약:",
                "  - 촬영한 제품: 18장",
                "  - 완료한 미션: 9개",
                "  - 다양한 브랜드: 17개",
                "  - 브랜드 다양성: 94%",
                "• 📸 촬영한 브랜드 분석:",
                "  - Oriental Brewery, 자르는선 inno.N,",
                "    POWER RING 20kg, VIRTUAL 71, Ortuseight",
                "  - 가장 많이 촬영한 브랜드: 애플 (2회)",
                "  - 브랜드 탐험가 점수: 94점",
                "  - 총 활동 횟수: 사진 18장 + 미션 9회 + 활동 23회",
                "  - 평균 인식 신뢰도: 85.4%"
            ]
        },
        {
            "title": "17. AI 종합 분석 - 트렌드 분석",
            "description": [
                "• 📈 브랜드 트렌드 분석:",
                "  - 현재 인기 트렌드:",
                "    'AI 기반 개인화, 메타버스 브랜딩'",
                "  - 성장 브랜드:",
                "    '친환경 브랜드, 로컬 브랜드'",
                "  - 사용자 트렌드 적합도: 85%",
                "• 🛒 쇼핑 성향 분석:",
                "  - 구매 성향:",
                "    '계획성 70% VS 충동구매 30%'",
                "  - 브랜드 충성도:",
                "    '높음 (동일 브랜드 재구매 선호)'",
                "  - 가격 민감도:",
                "    '중간 (품질과 가격의 균형 추구)'",
                "• 💫 라이프스타일 분석:",
                "  - 라이프스타일 유형:",
                "    '프리미엄 라이프스타일러'",
                "  - 관심 카테고리:",
                "    '다양한 카테고리, 브랜드 탐험'",
                "  - 소비 패턴:",
                "    '합리적 소비, 트렌드 민감'"
            ]
        },
        {
            "title": "18. AI 종합 분석 - 추천",
            "description": [
                "• ⭐ AI 추천 Brand:",
                "  - 아디다스:",
                "    '스포츠 브랜드 선호도가 높아 추천'",
                "  - 투썸플레이스:",
                "    '프리미엄 카페 브랜드 관심도 높음'",
                "  - 자라:",
                "    '패션 트렌드에 민감한 성향으로 추천'",
                "  - 맥도날드:",
                "    '패스트푸드 카테고리 관심도 높음'",
                "• 🪄 Wish Brand:",
                "  - 애플:",
                "    '가장 많이 촬영한 브랜드로 높은 관심도 보임'",
                "  - 삼성:",
                "    '다양한 카테고리 관심도 높음'",
                "  - LG:",
                "    '브랜드 다양성 추구'",
                "  - 구찌:",
                "    '적극적인 브랜드 탐색 성향'",
                "• AI Wish 성향 분석:",
                "  '사용자는 적극적인 브랜드 탐색 성향을 보이며,",
                "  선호 카테고리의 브랜드들을 꾸준히 탐색하고 있습니다.'"
            ]
        }
    ]
    
    # 표지 페이지
    c.setFont(font_name, 32)
    c.setFillColor(HexColor('#4A90E2'))
    c.drawCentredString(width/2, height - 150, "BrandMoa")
    
    c.setFont(font_name, 24)
    c.setFillColor(HexColor('#333333'))
    c.drawCentredString(width/2, height - 200, "앱 가이드")
    
    c.setFont(font_name, 12)
    c.setFillColor(HexColor('#666666'))
    c.drawCentredString(width/2, height - 250, "나와 함께하는 브랜드들과 소통하세요")
    
    c.setFont(font_name, 10)
    c.drawCentredString(width/2, 50, "© 2025 BrandMoa. All rights reserved.")
    
    # 다음 페이지
    c.showPage()
    
    # 각 화면 설명 페이지 생성
    for screen in screens:
        c.setFont(font_name, 16)
        c.setFillColor(HexColor('#4A90E2'))
        c.drawString(50, height - 80, screen['title'])
        
        # 설명 텍스트
        y_position = height - 120
        c.setFont(font_name, 10)
        c.setFillColor(HexColor('#333333'))
        
        for line in screen['description']:
            if y_position < 100:  # 페이지 하단에 도달하면 새 페이지
                c.showPage()
                y_position = height - 80
                c.setFont(font_name, 16)
                c.setFillColor(HexColor('#4A90E2'))
                c.drawString(50, y_position, screen['title'] + " (계속)")
                y_position -= 40
                c.setFont(font_name, 10)
                c.setFillColor(HexColor('#333333'))
            
            c.drawString(60, y_position, line)
            y_position -= 20
        
        # 구분선
        y_position -= 10
        c.setStrokeColor(HexColor('#E0E0E0'))
        c.line(50, y_position, width - 50, y_position)
        
        # 다음 페이지
        c.showPage()
    
    # 마지막 페이지 - 요약
    c.setFont(font_name, 20)
    c.setFillColor(HexColor('#4A90E2'))
    c.drawCentredString(width/2, height - 100, "주요 기능 요약")
    
    summary = [
        "✓ 실제 제품 사진 촬영 및 AI 브랜드 인식",
        "✓ 브랜드 평가 및 리뷰 작성으로 포인트 획득",
        "✓ 개인 브랜드 DNA 분석 (MBTI, 가격성향, 브랜드성향)",
        "✓ 24시간 시간대별 브랜드 미션",
        "✓ 일일/주간 미션을 통한 포인트 적립",
        "✓ AI 기반 종합 브랜드 분석 및 추천",
        "✓ 브랜드 타자게임 등 게임화 요소",
        "✓ 네이버페이 포인트 전환",
        "✓ 촬영한 브랜드 갤러리 관리",
        "✓ 팔로우한 브랜드 관리 및 트래킹"
    ]
    
    y_pos = height - 150
    c.setFont(font_name, 12)
    c.setFillColor(HexColor('#333333'))
    for item in summary:
        c.drawString(80, y_pos, item)
        y_pos -= 30
    
    c.setFont(font_name, 10)
    c.setFillColor(HexColor('#666666'))
    c.drawCentredString(width/2, 50, "BrandMoa와 함께 브랜드를 발견하고 소통하세요!")
    
    # PDF 저장
    c.save()
    print(f"✅ PDF 생성 완료: {pdf_file}")
    return pdf_file

if __name__ == "__main__":
    create_brandmoa_guide()







