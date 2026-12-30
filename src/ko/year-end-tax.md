---
layout: service.njk
permalink: /ko/year-end-tax/
title: 안경 연말정산 안내
seoTitle: "안경 연말정산 안내 | 언커먼아이웨어 그랑서울점"
h1: 안경 연말정산 안내
eyebrow: 언커먼아이웨어 그랑서울점 고객 안내
description: "홈택스에서 안경 구매 내역을 확인하는 방법과, 조회되지 않을 때 카카오톡으로 신청하는 방법을 안내합니다."
answer: "먼저 <strong>홈택스 연말정산 간소화 서비스</strong>에서 구매 내역을 확인해 주세요. 조회되지 않으면 <strong>카카오톡 상담</strong>으로 신청해 주시면 이메일로 보내드립니다."
serviceFaq:
  - q: "안경 구입비는 얼마까지 인정되나요?"
    a: "시력교정용 안경과 콘택트렌즈 구입비는 1인당 연 50만 원까지 의료비 세액공제 대상 금액에 포함됩니다. 실제 공제 여부와 금액은 총급여와 전체 의료비에 따라 다르므로 국세청 안내나 회사 담당자에게 확인해 주세요."
  - q: "도수 없는 선글라스도 되나요?"
    a: "시력교정용이 아닌 도수 없는 선글라스나 미용 목적 콘택트렌즈는 대상이 아닙니다."
  - q: "간소화 서비스는 언제 열리나요?"
    a: "보통 매년 1월 15일 무렵 열립니다. 정확한 날짜는 홈택스 공지를 확인해 주세요."
related:
  - { t: "찾아오시는 길 (사진 안내)", url: "/ko/directions/" }
  - { t: "검사·피팅 기준", url: "/ko/how-we-work/" }
---

## 1. 홈택스에서 먼저 확인해 주세요

매장에서 **개인정보 수집·이용 동의서**를 작성해 개인정보를 등록하셨다면, 홈택스 연말정산 간소화 서비스에서 안경 구매 내역을 확인하실 수 있습니다.

<p><a class="btn btn-outline" href="https://www.hometax.go.kr" target="_blank" rel="noopener">홈택스 열기 <span aria-hidden="true">↗</span></a></p>

## 2. 조회되지 않으면 카카오톡으로 신청해 주세요

**언커먼아이웨어 그랑서울점 카카오톡 상담** 채팅방에 아래 내용을 남겨주시면 이메일로 보내드리겠습니다.

<div class="tax-form">
<ul>
<li>구매자 성함 / 연락처</li>
<li>안경 착용자 성함</li>
<li>이메일 주소</li>
</ul>
<p class="tax-warn">※ 주민등록번호는 남기지 말아 주세요.</p>
<div class="tax-actions">
<button class="btn btn-outline" type="button" id="tax-copy">신청 양식 복사</button>
<a class="btn tax-kakao" href="{{ site.kakao_chat_url }}" target="_blank" rel="noopener">카카오톡으로 신청하기 <span aria-hidden="true">↗</span></a>
</div>
<p class="tax-hint">양식을 복사한 뒤 채팅방에 붙여넣고 내용을 채워 보내주세요.</p>
</div>

※ 홈택스 연말정산 간소화 서비스에서 구매 내역이 조회되는 경우 별도로 신청하지 않으셔도 됩니다.

<script>
(function () {
  var b = document.getElementById("tax-copy");
  var text = ["[연말정산 신청]", "구매자 성함: ", "구매자 연락처: ", "안경 착용자 성함: ", "이메일 주소: "].join("\n");
  function done(ok) {
    b.textContent = ok ? "복사했습니다" : "복사 실패 — 직접 적어 주세요";
    setTimeout(function () { b.textContent = "신청 양식 복사"; }, 2500);
  }
  function fallback() {
    var t = document.createElement("textarea");
    t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    t.remove(); done(ok);
  }
  b.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  });
})();
</script>
