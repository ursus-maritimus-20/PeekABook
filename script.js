const seedBooks = [
{
    title: "Aku Penjaga Hebat",
    author: "Laksmi Manohara",
    category: "Community Nature Animals",
    cover: "aku penjaga hebat.png",
    image: "",
    description: "-",

    publisher: "The Asia Foundatio",
    publishYear: "-",
    pages: "17 Halaman",
    language: "Indonesia",
    subject: "",
    format: "E-Book",

    synopsis: "Goda adalah anjing penjaga. Dia tinggal di pulau Alor bersama Ana. Apakah Goda dapat menjaga Ana?",
    age: "0-3 tahun",
    pdf: "Aku Penjaga Hebat.pdf"
},
{
    title: "Di Rumah Pohon",
    author: "Tyas KW",
    category: "Family & Friendship",
    cover: "cover-1",
    image: "-",
    description: "-",

    publisher: "The Asia Foudation",
    publishYear: "-",
    pages: "28 halaman",
    language: "Indonesia",
    subject: "-",
    format: "E-Book",

    synopsis: "Kiara senang sekali dibuatkan rumah pohon oleh Ayah. Kiara bisa mengamati burung dari situ. Namun, bagaimana caranya Kiara membawa barang-barangnya ke atas?",
    age: "4-6 tahun",
    pdf: "Di Rumah Pohon.pdf"
},
{
    title: "Aku Takut",
    author: "Muninggar Herdianing",
    category: "Adventure Animals",
    cover: "cover-1",
    image: "",
    description: "-",

    publisher: "The Asia Foundation",
    publishYear: "-",
    pages: "20 Halaman",
    language: "Indonesia",
    subject: "-",
    format: "E-Book",

    synopsis: "Ada taman bermain di tengah hutan! Tiki ingin bermain ayunan, tetapi ada hewan menakutkan di sana. Permainan apa yang bisa Tiki mainkan? Dan, bagaimana caranya Tiki nanti pulang?",
    age: "7-8 tahun",
    pdf: "Aku Takut.pdf"
},
{
    title: "Si Pejuang Air",
    author: "Ervina Hasibuan",
    category: "Family  Friendship",
    cover: "cover-1",
    image: "",
    description: "-",

    publisher: "The Asia Foundation",
    publishYear: "-",
    pages: "24",
    language: "Indonesia",
    subject: "-",
    format: "E-Book",

    synopsis: "Nesa baru saja pindah ke sebuah desa di Timur Sumba. Di sana, saat musim kemarau air sulit didapatkan. Biasanya Ibu yang mengambil air, tapi Ibu sedang sakit. Nesa memberanikan diri untuk mengikuti anak-anak di desa itu mencari air. Tempat mengambil air ternyata jauh sekali. Panas menyengat, debu, jalanan yang berbatu dan menurun terjal membuat Nesa begitu lelah. Apakah Nesa berhasil menjadi pejuang air?",
    age: "5–12 tahun",
    pdf: "pdf/petualangan-awan.pdf"
}];
const storedBooks=JSON.parse(localStorage.getItem("peekABooks_customBooks")||"[]");
const books=[...seedBooks,...storedBooks];
const grid=document.getElementById("bookGrid"),searchInput=document.getElementById("searchInput"),filterRow=document.getElementById("filterRow"),emptyState=document.getElementById("emptyState"),bookCount=document.getElementById("bookCount");
let activeCategory="Semua";
function safeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function renderBooks() {
    if (!grid) return;

    const query = (searchInput?.value || "")
        .trim()
        .toLocaleLowerCase("id");

    const visible = books.filter(b =>
        (activeCategory === "Semua" ||
         b.category === activeCategory) &&
        `${b.title} ${b.author} ${b.category} ${b.description}`
            .toLocaleLowerCase("id")
            .includes(query)
    );

    grid.innerHTML = visible.map(book => {
        const index = books.indexOf(book);

        const cover = book.image
            ? `<img src="${book.image}"
                alt="Sampul ${safeText(book.title)}"
                style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0">`
            : "";

        return `
            <article class="book-card"
                tabindex="0"
                role="button"
                data-index="${index}">

                <div class="cover ${safeText(book.cover || "cover-1")}">
                    ${cover}
                    <span class="cover-art">
                        ${safeText(book.image ? "" : book.emoji || "📚")}
                    </span>
                    <span class="cover-label">
                        ${safeText(book.title)}
                    </span>
                </div>

                <div class="book-meta">
                    <span class="book-category">
                        ${safeText(book.category)}
                    </span>

                    <h3>${safeText(book.title)}</h3>

                    <p>${safeText(book.description)}</p>
                </div>

            </article>
        `;
    }).join("");

    if (emptyState) {
        emptyState.hidden = visible.length !== 0;
    }

    if (bookCount) {
        bookCount.textContent =
            `Menampilkan ${visible.length} dari ${books.length} koleksi`;
    }
}

const dialog=document.getElementById("bookDialog");

function openBook(index) {
    const b = books[index];

    if (!b || !dialog) return;

    // Gambar cover
    const cover = document.getElementById("dialogCover");

    cover.className = "dialog-cover " + (b.cover || "cover-1");
    cover.textContent = b.image ? "" : (b.emoji || "📚");

    cover.style.backgroundImage = b.image
        ? `url("${b.image}")`
        : "";

    cover.style.backgroundSize = "cover";
    cover.style.backgroundPosition = "center";

    // Judul dan kategori
    document.getElementById("dialogCategory").textContent =
        b.category || "-";

    document.getElementById("dialogTitle").textContent =
        b.title || "-";

    // Metadata buku
    const metadata = [
        ["Penulis", b.author],
        ["Penerbit", b.publisher],
        ["Tahun Terbit", b.publishYear],
        ["ISBN", b.isbn],
        ["Jumlah Halaman", b.pages ? b.pages + " halaman" : "-"],
        ["Bahasa", b.language],
        ["Subjek", b.subject],
        ["Format", b.format]
    ];

    document.getElementById("bookMetadata").innerHTML =
        metadata.map(([label, value]) => `
            <div class="metadata-item">
                <span>${safeText(label)}</span>
                <strong>${safeText(value || "-")}</strong>
            </div>
        `).join("");

    // Sinopsis
    document.getElementById("dialogSynopsis").textContent =
        b.synopsis || b.description || "-";

    // Rekomendasi usia
    document.getElementById("dialogAge").textContent =
        `Direkomendasikan untuk pembaca usia ${b.age || "5–12 tahun"}`;

    // Tombol download PDF
    const downloadButton =
        document.getElementById("downloadPdf");

    if (b.pdf) {
        downloadButton.href = b.pdf;
        downloadButton.style.display = "inline-block";
    } else {
        downloadButton.style.display = "none";
        downloadButton.removeAttribute("href");
    }

    // Tampilkan pop-up
    dialog.showModal();
}
grid?.addEventListener("click",e=>{const card=e.target.closest(".book-card");if(card)openBook(Number(card.dataset.index));});
grid?.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".book-card")){e.preventDefault();openBook(Number(e.target.dataset.index));}});
document.getElementById("dialogClose")?.addEventListener("click",()=>dialog.close());
dialog?.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput?.focus();}});
renderBooks();
