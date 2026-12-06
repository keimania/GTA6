# GTA 6 (PS5 한국어판) 해피엔딩 핵심 공략 & 업데이트 가이드

이 프로젝트는 별도의 빌드 도구 없이 순수 HTML/CSS/Vanilla JS로 동작하며, **콘텐츠(`data/*.js`)와 화면 UI(`*.html`, `css/`, `js/`)가 완전히 분리**되어 있어 GitHub Pages에서 즉시 수정·배포할 수 있습니다.

## 1. 새로운 공략/팁 추가하는 방법
1. **메인·사이드 미션 수정/보강**: 챕터별 데이터 파일(`data/missions-ch1-2.js`, `data/missions-ch3.js`, `data/missions-ch4-5.js`)에서 해당 `id`를 찾아 `trigger`, `steps`, `stuckTips`, `summaryBullets`, `happyEndingNote`, `missableNote`, `safeCode`, `reward`를 수정하세요.
2. **새 공략 이미지·지도 추가**:
   - 이미지 파일을 `assets/images/` 또는 `assets/maps/`에 넣은 뒤, `data/missions.js`의 `mapAsset` 필드에 `"./assets/maps/파일명.svg"`처럼 경로를 적으면 자동으로 공략 카드 안에 확대 가능한 썸네일이 표시됩니다.
3. **무스포 팁·금고·한정 무기 추가**: `data/tips.js` 수정.
4. **미국 문화·패러디 해설 추가**: `data/culture.js` 수정.
5. **대문 외부 공략 링크·업데이트 히스토리 추가**: `data/site-config.js`의 `majorGuides` 또는 `updateLogs` 맨 위에 새 항목을 추가하세요.

## 2. GitHub에 반영하는 방법
```powershell
git add .
git commit -m "docs: 미션 공략 및 팁 업데이트"
git push origin main
```
푸시 후 약 1분 뒤 GitHub Actions(`Deploy GitHub Pages`)가 자동으로 실행되어 `https://keimania.github.io/GTA6/`에 반영됩니다.
