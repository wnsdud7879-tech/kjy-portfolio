배포 안내

1) GitHub에 리포지토리 생성
- 리포지토리 이름: `kjy-portfolio`
- 소유자: `wnsdud7879-tech`

2) 로컬에서 설치 및 빌드
```bash
# 프로젝트 루트에서 실행 (현재 경로: src)
npm install
npm run build
```

3) gh-pages로 배포
```bash
# 깃이 설치되어 있고 origin이 GitHub 리포지토리를 가리키는 경우
npm run deploy
```

참고: 이 환경에서는 `git` 명령이 없어 자동 배포를 완료할 수 없었습니다. 로컬 PC에 Git이 설치된 상태에서 아래 명령을 실행해 주세요.

```bash
# 예시: 리포지토리 초기화(한 번만)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/wnsdud7879-tech/kjy-portfolio.git
git push -u origin main
# 그 다음 npm run deploy 실행
```

배포가 완료되면 사이트는 다음 URL에서 접속 가능합니다:
https://wnsdud7879-tech.github.io/kjy-portfolio
