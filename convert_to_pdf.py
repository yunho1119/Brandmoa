#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from weasyprint import HTML
import os

def convert_html_to_pdf():
    """HTML 파일을 PDF로 변환"""
    
    html_file = "BrandMoa_App_Guide.html"
    pdf_file = "BrandMoa_App_Guide_v2.pdf"
    
    if not os.path.exists(html_file):
        print(f"❌ 오류: {html_file} 파일을 찾을 수 없습니다.")
        return
    
    print(f"📄 HTML 파일 읽는 중: {html_file}")
    
    try:
        # HTML을 PDF로 변환
        HTML(html_file).write_pdf(pdf_file)
        print(f"✅ PDF 생성 완료: {pdf_file}")
        print(f"📍 위치: {os.path.abspath(pdf_file)}")
        print("\n✨ 이 PDF는 한글이 제대로 표시되며, 외부 공유가 가능합니다!")
    except Exception as e:
        print(f"❌ PDF 변환 오류: {e}")

if __name__ == "__main__":
    convert_html_to_pdf()







