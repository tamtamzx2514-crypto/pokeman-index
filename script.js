const pokemons = [
    { id: 1, name: "bulbasaur", type: "Grass / Poison" },
    { id: 2, name: "ivysaur", type: "Grass / Poison" },
    { id: 3, name: "venusaur", type: "Grass / Poison" },
    { id: 4, name: "charmander", type: "Fire" },
    { id: 5, name: "charmeleon", type: "Fire" },
    { id: 6, name: "charizard", type: "Fire / Flying" },
    { id: 7, name: "squirtle", type: "Water" },
    { id: 8, name: "wartortle", type: "Water" },
    { id: 9, name: "blastoise", type: "Water" },
    { id: 10, name: "caterpie", type: "Bug" },
    { id: 11, name: "metapod", type: "Bug" },
    { id: 12, name: "butterfree", type: "Bug / Flying" },
    { id: 13, name: "weedle", type: "Bug / Poison" },
    { id: 14, name: "kakuna", type: "Bug / Poison" },
    { id: 15, name: "beedrill", type: "Bug / Poison" },
    { id: 16, name: "pidgey", type: "Normal / Flying" },
    { id: 17, name: "pidgeotto", type: "Normal / Flying" },
    { id: 18, name: "pidgeot", type: "Normal / Flying" },
    { id: 19, name: "rattata", type: "Normal" },
    { id: 20, name: "raticate", type: "Normal" } ,
    { id: 21, name: "spearow", type: "Normal / Flying" },
    { id: 22, name: "fearow", type: "Normal / Flying" },
    { id: 23, name: "ekans", type: "Poison" },
    { id: 24, name: "arbok", type: "Poison" },
    { id: 25, name: "pikachu", type: "Electric" },
    { id: 26, name: "raichu", type: "Electric" },
    { id: 27, name: "sandshrew", type: "Ground" },
    { id: 28, name: "sandslash", type: "Ground" },
    { id: 29, name: "nidoran-f", type: "Poison" },
    { id: 30, name: "nidorina", type: "Poison" },
    { id: 31, name: "nidoqueen", type: "Poison / Ground" },
    { id: 32, name: "nidoran-m", type: "Poison" },
    { id: 33, name: "nidorino", type: "Poison" },
    { id: 34, name: "nidoking", type: "Poison / Ground" },
    { id: 35, name: "clefairy", type: "Fairy" },
    { id: 36, name: "clefable", type: "Fairy" },
    { id: 37, name: "vulpix", type: "Fire" },
    { id: 38, name: "ninetales", type: "Fire" },
    { id: 39, name: "jigglypuff", type: "Normal / Fairy" },
    { id: 40, name: "wigglytuff", type: "Normal / Fairy" },
    { id: 41, name: "zubat", type: "Poison / Flying" },
    { id: 42, name: "golbat", type: "Poison / Flying" },
    { id: 43, name: "oddish", type: "Grass / Poison" },
    { id: 44, name: "gloom", type: "Grass / Poison" },
    { id: 45, name: "vileplume", type: "Grass / Poison" },
    { id: 46, name: "paras", type: "Bug / Grass" },
    { id: 47, name: "parasect", type: "Bug / Grass" },
    { id: 48, name: "venonat", type: "Bug / Poison" },
    { id: 49, name: "venomoth", type: "Bug / Poison" },
    { id: 50, name: "diglett", type: "Ground" },
    { id: 51, name: "dugtrio", type: "Ground" },
    { id: 52, name: "meowth", type: "Normal" },
    { id: 53, name: "persian", type: "Normal" },
    { id: 54, name: "psyduck", type: "Water" },
    { id: 55, name: "golduck", type: "Water" },
    { id: 56, name: "mankey", type: "Fighting" },
    { id: 57, name: "primeape", type: "Fighting" },
    { id: 58, name: "growlithe", type: "Fire" },
    { id: 59, name: "arcanine", type: "Fire" },
    { id: 60, name: "poliwag", type: "Water" },
    { id: 61, name: "poliwhirl", type: "Water" },
    { id: 62, name: "poliwrath", type: "Water / Fighting" },
    { id: 63, name: "abra", type: "Psychic" },
    { id: 64, name: "kadabra", type: "Psychic" },
    { id: 65, name: "alakazam", type: "Psychic" },
    { id: 66, name: "machop", type: "Fighting" },
    { id: 67, name: "machoke", type: "Fighting" },
    { id: 68, name: "machamp", type: "Fighting" },
    { id: 69, name: "bellsprout", type: "Grass / Poison" },
    { id: 70, name: "weepinbell", type: "Grass / Poison" },
    { id: 71, name: "victreebel", type: "Grass / Poison" },
    { id: 72, name: "tentacool", type: "Water / Poison" },
    { id: 73, name: "tentacruel", type: "Water / Poison" },
    { id: 74, name: "geodude", type: "Rock / Ground" },
    { id: 75, name: "graveler", type: "Rock / Ground" },
    { id: 76, name: "golem", type: "Rock / Ground" },
    { id: 77, name: "ponyta", type: "Fire" },
    { id: 78, name: "rapidash", type: "Fire" },
    { id: 79, name: "slowpoke", type: "Water / Psychic" },
    { id: 80, name: "slowbro", type: "Water / Psychic" },
    { id: 81, name: "magnemite", type: "Electric / Steel" },
    { id: 82, name: "magneton", type: "Electric / Steel" },
    { id: 83, name: "farfetchd", type: "Normal / Flying" },
    { id: 84, name: "doduo", type: "Normal / Flying" },
    { id: 85, name: "dodrio", type: "Normal / Flying" },
    { id: 86, name: "seel", type: "Water" },
    { id: 87, name: "dewgong", type: "Water / Ice" },
    { id: 88, name: "grimer", type: "Poison" },
    { id: 89, name: "muk", type: "Poison" },
    { id: 90, name: "shellder", type: "Water" },
    { id: 91, name: "cloyster", type: "Water / Ice" },
    { id: 92, name: "gastly", type: "Ghost / Poison" },
    { id: 93, name: "haunter", type: "Ghost / Poison" },
    { id: 94, name: "gengar", type: "Ghost / Poison" },
    { id: 95, name: "onix", type: "Rock / Ground" },
    { id: 96, name: "drowzee", type: "Psychic" },
    { id: 97, name: "hypno", type: "Psychic" },
    { id: 98, name: "krabby", type: "Water" },
    { id: 99, name: "kingler", type: "Water" },
    { id: 100, name: "voltorb", type: "Electric" },
    { id: 101, name: "electrode", type: "Electric" },
    { id: 102, name: "exeggcute", type: "Grass / Psychic" },
    { id: 103, name: "exeggutor", type: "Grass / Psychic" },
    { id: 104, name: "cubone", type: "Ground" },
    { id: 105, name: "marowak", type: "Ground" },
    { id: 106, name: "hitmonlee", type: "Fighting" },
    { id: 107, name: "hitmonchan", type: "Fighting" },
    { id: 108, name: "lickitung", type: "Normal" },
    { id: 109, name: "koffing", type: "Poison" },
    { id: 110, name: "weezing", type: "Poison" },
    { id: 111, name: "rhyhorn", type: "Ground / Rock" },
    { id: 112, name: "rhydon", type: "Ground / Rock" },
    { id: 113, name: "chansey", type: "Normal" },
    { id: 114, name: "tangela", type: "Grass" },
    { id: 115, name: "kangaskhan", type: "Normal" },
    { id: 116, name: "horsea", type: "Water" },
    { id: 117, name: "seadra", type: "Water" },
    { id: 118, name: "goldeen", type: "Water" },
    { id: 119, name: "seaking", type: "Water" },
    { id: 120, name: "staryu", type: "Water" },
    { id: 121, name: "starmie", type: "Water / Psychic" },
    { id: 122, name: "mr-mime", type: "Psychic / Fairy" },
    { id: 123, name: "scyther", type: "Bug / Flying" },
    { id: 124, name: "jynx", type: "Ice / Psychic" },
    { id: 125, name: "electabuzz", type: "Electric" },
    { id: 126, name: "magmar", type: "Fire" },
    { id: 127, name: "pinsir", type: "Bug" },
    { id: 128, name: "tauros", type: "Normal" },
    { id: 129, name: "magikarp", type: "Water" },
    { id: 130, name: "gyarados", type: "Water / Flying" },
    { id: 131, name: "lapras", type: "Water / Ice" },
    { id: 132, name: "ditto", type: "Normal" },
    { id: 133, name: "eevee", type: "Normal" },
    { id: 134, name: "vaporeon", type: "Water" },
    { id: 135, name: "jolteon", type: "Electric" },
    { id: 136, name: "flareon", type: "Fire" },
    { id: 137, name: "porygon", type: "Normal" },
    { id: 138, name: "omanyte", type: "Rock / Water" },
    { id: 139, name: "omastar", type: "Rock / Water" },
    { id: 140, name: "kabuto", type: "Rock / Water" },
    { id: 141, name: "kabutops", type: "Rock / Water" },
    { id: 142, name: "aerodactyl", type: "Rock / Flying" },
    { id: 143, name: "snorlax", type: "Normal" },
    { id: 144, name: "articuno", type: "Ice / Flying" },
    { id: 145, name: "zapdos", type: "Electric / Flying" },
    { id: 146, name: "moltres", type: "Fire / Flying" },
    { id: 147, name: "dratini", type: "Dragon" },
    { id: 148, name: "dragonair", type: "Dragon" },
    { id: 149, name: "dragonite", type: "Dragon / Flying" },
    { id: 150, name: "mewtwo", type: "Psychic" },
    { id: 151, name: "mew", type: "Psychic" }
];

// ===== DOM =====
const pokemonContainer = document.getElementById("pokemonContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const typeFilters = document.getElementById("typeFilters");

const pokemonModal = document.getElementById("pokemonModal");
const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalTypes = document.getElementById("modalTypes");
const modalHeight = document.getElementById("modalHeight");
const modalWeight = document.getElementById("modalWeight");
const modalMoves = document.getElementById("modalMoves");
const modalStats = document.getElementById("modalStats");
const closeModal = document.getElementById("closeModal");

let favorites = [];
try {
    const stored = JSON.parse(localStorage.getItem("pokemonFavorites") || "[]");
    favorites = Array.isArray(stored) ? stored : [];
} catch (error) {
    console.warn("ไม่สามารถอ่านรายการโปรดเดิมได้", error);
}

let selectedType = "All";
const pokemonTypes = [
    "All", "Fire", "Water", "Grass", "Electric", "Rock", "Ground",
    "Flying", "Bug", "Poison", "Normal", "Fighting", "Psychic",
    "Ghost", "Ice", "Dragon", "Dark", "Steel", "Fairy"
];

function getTypeClass(type) {
    return `type-${type.trim().toLowerCase()}`;
}

function createTypeBadges(types) {
    return types.split("/").map(type => {
        const cleanType = type.trim();
        return `<span class="pokemon-type ${getTypeClass(cleanType)}">${cleanType}</span>`;
    }).join("");
}

// ===== การ์ด Pokémon =====
function displayPokemons(pokemonList) {
    pokemonContainer.innerHTML = "";
    if (pokemonList.length === 0) {
        pokemonContainer.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#aaa">ไม่พบ Pokémon ที่ค้นหา</p>';
        return;
    }

    pokemonList.forEach(pokemon => {
        const card = document.createElement("div");
        card.className = "pokemon-card";
        const isFavorite = favorites.includes(pokemon.id);
        card.innerHTML = `
            <button class="favorite-btn ${isFavorite ? "active" : ""}"
                data-id="${pokemon.id}" aria-label="เพิ่มหรือลบรายการโปรด" title="รายการโปรด">♥</button>
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <p>#${String(pokemon.id).padStart(3, "0")}</p>
            <div class="pokemon-types">${createTypeBadges(pokemon.type)}</div>
        `;

        card.addEventListener("click", () => openPokemonModal(pokemon));
        card.querySelector(".favorite-btn").addEventListener("click", event => {
            event.stopPropagation(); // กดหัวใจแล้วไม่เปิด Popup
            toggleFavorite(pokemon.id);
        });
        pokemonContainer.appendChild(card);

        

    });
}

function toggleFavorite(pokemonId) {
    favorites = favorites.includes(pokemonId)
        ? favorites.filter(id => id !== pokemonId)
        : [...favorites, pokemonId];
    try {
        localStorage.setItem("pokemonFavorites", JSON.stringify(favorites));
    } catch (error) {
        console.warn("ไม่สามารถบันทึกรายการโปรดได้", error);
    }
    searchPokemon();
}

// ===== ค้นหา + กรองธาตุ =====
function searchPokemon() {
    const searchText = searchInput.value.trim().toLowerCase();
    const filtered = pokemons.filter(pokemon => {
        const matchesSearch =
            pokemon.name.toLowerCase().includes(searchText) ||
            pokemon.id.toString() === searchText ||
            pokemon.type.toLowerCase().includes(searchText);
        const matchesType = selectedType === "All" ||
            pokemon.type.split("/").some(type => type.trim().toLowerCase() === selectedType.toLowerCase());
        return matchesSearch && matchesType;
    });
    displayPokemons(filtered);
}

function displayTypeFilters() {
    typeFilters.innerHTML = "";
    pokemonTypes.forEach(type => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = type;
        button.className = `type-filter-btn ${type === "All" ? "type-all" : getTypeClass(type)}`;
        if (selectedType === type) button.classList.add("active");
        button.addEventListener("click", () => {
            selectedType = type;
            displayTypeFilters();
            searchPokemon();
        });
        typeFilters.appendChild(button);
    });
}

searchBtn.addEventListener("click", searchPokemon);
searchInput.addEventListener("input", searchPokemon);
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") searchPokemon();
});

// ===== PokéAPI + Popup =====
async function getPokemonDetails(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!response.ok) throw new Error(`PokéAPI HTTP ${response.status}`);
    return await response.json();
}

const statNames = {
    hp: "HP", attack: "Attack", defense: "Defense",
    "special-attack": "Sp. Atk", "special-defense": "Sp. Def", speed: "Speed"
};

function displayPokemonStats(stats) {
    modalStats.innerHTML = "";
    stats.forEach(item => {
        const value = item.base_stat;
        const percentage = Math.min((value / 255) * 100, 100);
        const row = document.createElement("div");
        row.className = "stat-row";
        row.innerHTML = `
            <span class="stat-name">${statNames[item.stat.name] || item.stat.name}</span>
            <div class="stat-bar"><div class="stat-fill" style="width:${percentage}%"></div></div>
            <span class="stat-value">${value}</span>
        `;
        modalStats.appendChild(row);
    });
}

// ป้องกันคำตอบ API เก่าทับข้อมูลตัวใหม่ หากกดสลับเร็ว ๆ
let modalRequestId = 0;
async function openPokemonModal(pokemon) {
    const requestId = ++modalRequestId;
    pokemonModal.classList.add("show");
    pokemonModal.setAttribute("aria-hidden", "false");
    modalName.textContent = pokemon.name;
    modalNumber.textContent = `No.${String(pokemon.id).padStart(4, "0")}`;
    modalImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
    modalImage.alt = pokemon.name;
    modalTypes.innerHTML = createTypeBadges(pokemon.type);
    modalHeight.textContent = "Loading...";
    modalWeight.textContent = "Loading...";
    modalMoves.textContent = "Loading moves...";
    modalStats.textContent = "Loading stats...";

    let data;
    try {
        data = await getPokemonDetails(pokemon.id);
        if (requestId !== modalRequestId) return;
        modalHeight.textContent = `${data.height / 10} m`;
        modalWeight.textContent = `${data.weight / 10} kg`;
        displayPokemonStats(data.stats);
    } catch (error) {
        if (requestId !== modalRequestId) return;
        console.error("โหลดข้อมูล Pokémon ไม่สำเร็จ:", error);
        modalHeight.textContent = "-";
        modalWeight.textContent = "-";
        modalMoves.textContent = "โหลดข้อมูลไม่สำเร็จ";
        modalStats.textContent = "โหลดค่าสถานะไม่สำเร็จ";
        return;
    }

    // เลือกท่าที่เรียนจากการเพิ่มเลเวลในเกม Red/Blue ก่อน
    // ถ้าไม่มีข้อมูลเวอร์ชันนี้ จะใช้ท่า level-up จากเวอร์ชันอื่น
    const getLevel = (item, versionOnly) => {
        const entries = item.version_group_details.filter(detail =>
            detail.move_learn_method.name === "level-up" &&
            (!versionOnly || detail.version_group.name === "red-blue")
        );
        return entries.length ? Math.max(...entries.map(d => d.level_learned_at)) : null;
    };
    let candidates = data.moves.map(item => ({ item, level: getLevel(item, true) }))
        .filter(entry => entry.level !== null);
    if (candidates.length === 0) {
        candidates = data.moves.map(item => ({ item, level: getLevel(item, false) }))
            .filter(entry => entry.level !== null);
    }
    candidates.sort((a, b) => b.level - a.level);
    // จำกัดจำนวนคำขอ ไม่ต้องโหลดท่าทั้งหมดของ Pokémon
    const shortlist = candidates.slice(0, 16);
    const pokemonMoveTypes = data.types.map(entry => entry.type.name);

    try {
        const details = await Promise.all(shortlist.map(async ({item, level}) => {
            const response = await fetch(item.move.url);
            if (!response.ok) throw new Error(`โหลดท่า ${item.move.name} ไม่สำเร็จ`);
            return { ...(await response.json()), learnedLevel: level };
        }));
        if (requestId !== modalRequestId) return;

        // ให้ท่าธาตุตรงกับ Pokémon มาก่อน แต่ยังคงเป็นท่าที่เรียนได้จริง

const selectedMoves = [...details]
    .sort((a, b) => {
        const priorityA = pokemonMoveTypes.indexOf(a.type.name);
        const priorityB = pokemonMoveTypes.indexOf(b.type.name);

        const scoreA = priorityA === -1 ? 99 : priorityA;
        const scoreB = priorityB === -1 ? 99 : priorityB;

        return scoreA - scoreB || b.learnedLevel - a.learnedLevel;
    })
    .slice(0, 4);


        modalMoves.innerHTML = "";
        if (selectedMoves.length === 0) {
            modalMoves.textContent = "ไม่พบข้อมูลท่าที่เรียนจากการเพิ่มเลเวล";
            return;
        }
        selectedMoves.forEach(move => {
            const moveName = move.name.split("-")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
            const moveType = move.type.name;
            const moveButton = document.createElement("div");
            moveButton.classList.add("move-item");
            moveButton.dataset.type = moveType;
            moveButton.innerHTML = `
                <div class="move-top">
                    <span class="move-icon"><i data-lucide="${moveIcons[moveType] || 'circle'}"></i></span>
                    <span class="move-name">${moveName}</span>
                </div>
                <div class="move-bottom">
                    <span class="move-type">${moveType}</span>
                    <span class="move-arrow">↗</span>
                </div>`;
            modalMoves.appendChild(moveButton);
        });
        if (window.lucide) lucide.createIcons({ nodes: [modalMoves] });
    } catch (error) {
        if (requestId !== modalRequestId) return;
        console.error("โหลด Moves ไม่สำเร็จ:", error);
        modalMoves.textContent = "ไม่สามารถโหลดท่าโจมตีได้";
    }
}

function closePokemonModal() {
    modalRequestId++;
    pokemonModal.classList.remove("show");
    pokemonModal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", closePokemonModal);
pokemonModal.querySelector(".modal-backdrop").addEventListener("click", closePokemonModal);
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePokemonModal();
});

const moveIcons = {
    normal: "circle",
    fire: "flame",
    water: "droplets",
    electric: "zap",
    grass: "leaf",
    ice: "snowflake",
    fighting: "swords",
    poison: "flask-conical",
    ground: "mountain",
    flying: "wind",
    psychic: "brain",
    bug: "bug",
    rock: "gem",
    ghost: "ghost",
    dragon: "flame",
    dark: "moon",
    steel: "shield",
    fairy: "sparkles"
};

displayTypeFilters();
searchPokemon();
