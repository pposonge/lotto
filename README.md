# lotto

로또 번호 분석 추첨기 (lotto.chakan.pe.kr). main에 push하면 Vercel이 자동 배포합니다.

당첨번호 1~1248회는 `index.html`에, 그 뒤 회차는 `draws.json`에 있습니다. `draws.json`은 GitHub Actions(`.github/workflows/update-draws.yml`)가 매일 확인해 새 회차를 추가합니다.
