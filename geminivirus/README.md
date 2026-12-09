# Geminivirus Observatory

국립경국대학교 바이러스학연구실이 제공하는 제미니바이러스과 학술지 논문 색인입니다. 2020년 1월 1일부터 정식 게재된 논문을 수록하며, 국문·영문 요약과 원문 링크를 제공합니다.

The Virology Laboratory at Gyeongkuk National University maintains this bilingual index of journal publications on *Geminiviridae* from 1 January 2020. Browse the archive, explore research leaders and their indexed publications, or download the same data used for the figures.

[논문 검색 · Browse](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/#archive) · [연구 동향 · Insights](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/insights/) · [주요 연구자 · Featured researchers](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/researchers/) · [연구실 · Laboratory](https://gknu-virology-lab.still-bead-2421.chatgpt.site/)

## 데이터 이용 · Download and reuse

| 자료 · Resource | 용도 · Contents |
| --- | --- |
| [CSV 다운로드](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/data/papers.csv) | Excel·R·Python용 논문당 한 행. One row per paper, including both summaries. UTF-8 with BOM. |
| [JSON 다운로드](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/data/papers.json) | 저자별 소속국·식별자, 키워드 출처를 포함한 공개 원자료. Full records, including byline-level evidence. |
| [Version and checksums](https://viruskil.github.io/Eui-Joon-Kil/geminivirus/data/version.json) · [변경 이력 · History](https://github.com/viruskil/Eui-Joon-Kil/commits/main/geminivirus/data/papers.json) | 검색 기준일, 편수, 파일 해시와 이전 판본. Coverage date, record count, SHA-256 and previous versions. |
| [인용 정보 · Cite](CITATION.cff) | 이 자료판의 인용 정보. Version-specific citation metadata. |

논문 검색에서 연도·학술지·저자·소속국을 고른 뒤 **검색 결과 CSV**를 누르면 선택 조건에 맞는 논문 전체를 화면의 정렬 순서로 저장할 수 있습니다. The filtered export includes matches across all result pages. Click **KO / EN** to switch languages.

### 주요 필드 · Field guide

| JSON | CSV | 의미 · Interpretation |
| --- | --- | --- |
| `asOf`, `coverageStart` | `asOf` | 마지막 전체 검색 기준일과 수록 시작일. The coverage date can stay the same while late-indexed papers or corrections are added. |
| `date`, `year` | Same | 학술지 최초 게재일을 우선하며 연·월까지만 확인된 날짜는 해당 정밀도로 표시합니다. Dates retain the source precision. |
| `title`, `journal`, `authors`, `doi`, `pmid`, `url` | Same | 원제·학술지·게재 순서의 저자·공개 식별자·원문 링크. Some records have no DOI or PMID. |
| `countries` | `affiliationCountries` | 논문에 근거가 있는 저자 소속국. Countries represent affiliations on the paper, which may differ from sampling locations. |
| `authorships[]` | JSON only | 식별 가능한 저자의 이름·게재 당시 소속국·공개 식별자·정보 출처. Use these bylines to associate a person with a country. |
| `authorKeywords`, `authorKeywordSource` | `authorKeywords`, `keywordSourceUrl`, `keywordSourceField` | 출판사·PubMed 제공 저자 키워드 및 확인 가능한 출처. Inferred research themes are calculated separately in Insights. |
| `ko`, `en`, `summaryBasis` | `summaryKo`, `summaryEn`, `summaryBasis` | 국·영문 요약. `abstract` identifies an abstract-based summary and `title` a title-based overview. |
| `source`, `sourceUrl` | Same | 서지정보를 확인한 출처와 해당 레코드의 링크(제공되는 경우). Bibliographic source and record link where available. |

CSV의 복수 값은 ` | `로 구분합니다. 빈 값은 해당 정보가 미확인임을 뜻합니다. 국가별 편수는 한 논문이 여러 국가에 포함될 수 있습니다. In the JSON, an absent field or an empty list indicates unavailable information. International papers count once in each participating country. Insights uses the most recent 36 calendar months through `asOf`.

저자명은 출처의 표기를 유지합니다. 같은 연구자가 이니셜과 전체 이름으로 따로 나타날 수 있고, 일부 과거 서지 레코드에는 저자명 자리에 소속기관 문구가 들어 있습니다. 연구자별 실적을 분석할 때는 `authorships`의 저자별 증거·ORCID와 원문 저자란을 함께 확인하세요.

Byline strings can contain name variants or affiliation text inherited from historical records. For person-level analyses, check the author-specific identifiers and affiliation evidence in `authorships` against the publisher's byline.

### Python 이용 예 · Example

The following example uses Python's standard library to count publications by year and list the titles and original links for papers with an author affiliation in South Korea.

```python
import json
from collections import Counter
from urllib.request import urlopen

url = "https://viruskil.github.io/Eui-Joon-Kil/geminivirus/data/papers.json"
with urlopen(url) as response:
    archive = json.load(response)

print(archive["asOf"], len(archive["papers"]))
print(sorted(Counter(p["year"] for p in archive["papers"]).items()))
for paper in archive["papers"]:
    if "South Korea" in paper.get("countries", []):
        print(paper["title"], paper["url"])
```

## 인용과 정정 · Citation and corrections

웹페이지의 **데이터 인용하기**에서 판본이 포함된 인용문을 복사할 수 있습니다. 재현이 필요한 분석에는 [변경 이력](https://github.com/viruskil/Eui-Joon-Kil/commits/main/geminivirus/data/papers.json)에서 사용한 커밋을 선택해 고정 링크를 남겨 주세요. 논문의 연구 결과·원문·그림을 이용할 때는 해당 논문 DOI와 출판사의 이용 조건을 확인해 주세요.

Choose **Cite this dataset** for a versioned citation. For a reproducible analysis, record the commit or the JSON SHA-256. The version record includes the Git blob ID for retrieving those exact bytes. Cite the original publications for their findings and consult the publisher for reuse of article text and figures.

[누락 논문·서지 오류 제보 / Report a correction](https://github.com/viruskil/Eui-Joon-Kil/issues/new?title=Geminivirus+Observatory+%7C+) 시 DOI 또는 원문 링크, 수정할 항목과 출처를 알려 주세요. Please include the DOI or publisher URL, the affected field, and a supporting source.

## 갱신 · Updates

연구실은 한국 시간 매일 자정에 Europe PMC, OpenAlex, Crossref, PubMed 및 출판사 기록을 확인합니다. 검색이 일부 중단된 날에는 직전 전체 검색 기준일을 유지하며, 그 날짜 안에서 확인한 지연 색인과 서지 정정을 반영할 수 있습니다. GitHub에서 같은 기준일이라도 데이터 해시가 달라지면 별도 판본으로 식별됩니다.

The midnight update also publishes changed JSON, CSV and citation files together. The GitHub copy uses the lab's [published catalog](https://gknu-geminivirus-observatory.still-bead-2421.chatgpt.site/data/papers.json). The public export can be regenerated with Node.js 22 or later using `node geminivirus/sync.mjs` from the repository root. No third-party packages or service credentials are required.
