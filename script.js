function render(list) {
    const container = document.getElementById("animeContainer");
    container.innerHTML = "";

    list.forEach(anime => {
        container.innerHTML += `
            <div class="card" onclick="openDetail(${anime.id})">
                <img src="${anime.coverImage.large}">
                <h2>${anime.title.native}</h2>
                <p>${anime.description? anime.description.slice(0, 50) : ""}</p>
            </div>
        `;
    });
}
function openDetail(id) {
    const anime = animeData.find(a => a.id == id);

    const detail = document.getElementById("detail");
    detail.style.display = "block";

    detail.innerHTML = `
        <div class="detail-card">
            <img src="${anime.coverImage.large}" style="width:300px">

            <h1>${anime.title.native}</h1>

            <p>${anime.description}</p>

            <a href="${anime.siteUrl}" target="_blank">👉 AniList 詳細頁</a>

            <br><br>
            <button onclick="closeDetail()">關閉</button>
        </div>
    `;
}
function closeDetail() {
    document.getElementById("detail").style.display = "none";
}
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
        fetchAnime(searchInput.value);
});

   
let animeData = [];

const query = `
query ($search: String) {
  Page(perPage: 30) {
    media(search: $search, type: ANIME) {
      id
      title {
        romaji
        native
      }
      description(asHtml: false)
      coverImage {
        large
      }
      siteUrl
    }
  }
}
`;

function fetchAnime(search = "") {
  fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      query: query,
      variables: { search: search }
    })
  })
  .then(res => res.json())
  .then(data => {
    animeData = data.data.Page.media;
    render(animeData);
  });
}

fetchAnime();
