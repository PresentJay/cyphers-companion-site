<h1 align="center"><img src="./mark.svg" width="34" alt=""> 사이퍼즈 컴</h1>
<p align="center">사이퍼즈 픽 추천, 전적 확인, 전투 복기를 돕는 Windows 앱입니다.</p>
<p align="center">
  <a href="https://github.com/PresentJay/cyphers-companion-site/releases/download/v0.7.10-preview.1/Cyphers-Companion-0.7.10-Setup-x64.exe"><img src="./download.svg" width="336" alt="Windows 설치판 다운로드"></a><br>
  <strong>0.7.10 Preview 1</strong> · Windows x64 · 74.3 MiB
</p>
<p align="center">
  <a href="https://github.com/PresentJay/cyphers-companion-site/releases/download/v0.7.10-preview.1/Cyphers-Companion-0.7.10-Portable-x64.zip">휴대용 ZIP</a> · <a href="https://github.com/PresentJay/cyphers-companion-site/releases/tag/v0.7.10-preview.1">변경 내역</a> · <a href="https://presentjay.github.io/cyphers-companion-site/">웹에서 보기</a>
</p>

> [!IMPORTANT]
> 코드 서명이 없는 시험판입니다. Windows 보안 경고가 뜨면 우회하지 마세요. 실제 게임에서 전체 동작을 검증하지 못했습니다.

## 처음 시작하기

1. **설치하기**: [설치 파일](https://github.com/PresentJay/cyphers-companion-site/releases/download/v0.7.10-preview.1/Cyphers-Companion-0.7.10-Setup-x64.exe)을 받아 실행하세요. Windows 로그인 시 자동 시작은 설치 마지막 단계에서 끌 수 있습니다.
2. **내 캐릭터 고르기**: 트레이 아이콘을 두 번 눌러 **내 전적**을 여세요. 닉네임과 자주 쓰는 캐릭터를 등록할 수 있습니다. 건너뛰어도 됩니다.
3. **사이퍼즈 실행하기**: 트레이에서 기다리다 게임이 켜지면 함께 열립니다. 픽 화면에 들어가면 추천 카드가 나타납니다.

휴대용은 ZIP을 풀고 `CyphersCompanion.exe`를 실행하세요. 자동 시작과 자동 업데이트는 설치판에서만 지원합니다.

## 주요 기능

- **픽 추천**: 픽과 밴에 맞춰 내 캐릭터 중 다음 후보를 보여 줍니다. 밴과 내 차례는 게임에서 확인하세요.
- **내 전적**: 최근 20판과 주력 캐릭터를 봅니다. 경기를 고르면 그전에 같은 캐릭터로 뛴 기록과 비교합니다.
- **전투 복기**: 게임 화면에서 읽은 변화를 최근 12개 구간까지 PC에 기록합니다. 1920×1080 화면이 필요합니다.
- **자동 업데이트**: 대기 중에 업데이트를 확인합니다. 게임 중에는 설치를 미루고, 복기나 듀오 창을 닫은 뒤 설치합니다.
- **일반전 듀오(제한 시험)**: 운영자가 발급한 키가 있어야 쓸 수 있습니다. 다른 기능은 키 없이 사용할 수 있습니다.

[캐릭터별 궁극기 역할](https://presentjay.github.io/cyphers-companion-site/#heroes)은 설치하지 않고 웹에서 검색할 수 있습니다.

## 알아 둘 점

<details>
<summary><strong>추천 카드가 보이지 않을 때</strong></summary>

**내 전적 → 진단**에서 표시 단계를 확인하고, 게임을 전체창 모드로 바꿔 보세요. 화면 가림, 해상도, 표시 배율에 따라 잘못 읽거나 놓칠 수 있습니다.

</details>

<details>
<summary><strong>화면 인식과 서버로 보내는 정보</strong></summary>

- 게임 화면은 PC에서만 읽습니다. 트레이에서 감지를 중지할 수 있습니다.
- 전적 조회에 필요한 내 닉네임, 공개 닉네임, 게임 모드를 서버로 보냅니다. 첫 온라인 실행 때 기기를 등록합니다.
- 일반전은 아군만, 공식전은 조커 이상이 확인될 때만 공개 닉네임을 조회합니다.
- 전적과 듀오는 임시 서버 주소를 사용해 연결이 잠시 끊길 수 있습니다.

</details>

<details>
<summary><strong>일반전 듀오 이용 조건</strong></summary>

- 창을 닫으면 키가 저장되지 않습니다. 다시 연결할 때 같은 키를 입력하세요.
- 모집은 30분, 제안은 최대 2분 동안 유효합니다.
- 제안을 수락하면 서로의 닉네임이 표시됩니다. 게임 초대는 직접 합니다.
- **다시 만나지 않기**를 누르면 양쪽 추천과 제안에서 제외됩니다. 같은 앱 계정에만 유지됩니다.
- 새 계정 승계, 닉네임 소유 인증, 영구 탈퇴는 지원하지 않습니다.

</details>

<details>
<summary><strong>설치 파일 SHA-256 확인</strong></summary>

파일을 받은 폴더에서 PowerShell을 열고 실행하세요.

```powershell
Get-FileHash .\Cyphers-Companion-0.7.10-Setup-x64.exe
```

아래 값과 같아야 합니다.

```text
1cc39c674fd829deae39757891bb16ccf93160ea347c6d95e723a55efbb4afc0
```

ZIP의 값은 [SHA256SUMS.txt](https://github.com/PresentJay/cyphers-companion-site/releases/download/v0.7.10-preview.1/SHA256SUMS.txt)에 있습니다.

</details>

## 출처

[네오플 오픈 API](https://developers.neople.co.kr/)의 [사이퍼즈 캐릭터 정보](https://developers.neople.co.kr/contents/apiDocs/cyphers)를 사용합니다. 초상화는 공식 이미지 서버에서 불러옵니다. 캐릭터와 이미지의 권리는 해당 권리자에게 있습니다.

비공식 팬 프로젝트입니다. 네오플이나 넥슨이 제공하거나 보증하는 서비스가 아닙니다.
