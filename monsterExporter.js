import { parse, stringify } from "https://cdn.jsdelivr.net/npm/smol-toml@1.3.1/dist/index.js";

const inputBox = document.getElementById("input");
const exportDiv = document.getElementById("export");
const selector = document.getElementById("selector");
const exportModButton = document.createElement("button");


// will never be referenced in the actual HTML
const exportModLink = document.createElement("a");
exportModLink.setAttribute("download", "dungeons.toml")

function currentMod() {
    var json = JSON.parse(input.innerHTML);
    var dungeons = {"biomes":[]}

    json.dungeons.forEach((dungeon) => {
        var biome = dungeon.name;
        dungeons.biomes.push(
            {
                "MOMIidentify": {"name": biome},
                "votes": {
                    "enemy": Object.keys(dungeon.votes).map(( preset ) => {return {"object": preset, "votes": dungeon.votes[preset]}})
                }
            }
        );
    });
    return stringify(dungeons);

}

inputBox.addEventListener("input", (e) => {
    e.target.defaultValue = e.target.value;
    e.target.style.background = "white";
    e.target.style.background = "inherit";
})

exportModButton.innerHTML = "Export Dungeons";
exportModButton.id = "export-dungeons";
exportModButton.addEventListener("click", () => {
    var mod = currentMod();
    var dataStr = "data:text/toml;charset=utf-8," + encodeURIComponent(mod);
    exportModLink.setAttribute("href", dataStr);
    exportModLink.click()
});
exportDiv.appendChild(exportModButton);


const modZipButton = document.createElement("button");
const modZipLink = document.createElement("a");
modZipButton.id = "mod-zip-button";
modZipButton.innerHTML = "Download Mod Folder (if you don't have it already)";
modZipLink.href = "https://github.com/FoMTinkering/CustomMonsters/releases/download/v1.0-new-engine/Custom.Monsters.zip"
modZipButton.addEventListener("click", () => modZipLink.click())
selector.appendChild(modZipButton);