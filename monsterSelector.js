import { parse } from "https://cdn.jsdelivr.net/npm/smol-toml@1.3.1/dist/index.js";

// types of monsters and their images from the wiki
var monsterTypes = {
    "bat":"https://fieldsofmistria.wiki.gg/images/Essence_bat_main.png?b1b68c&format=original",
    "cat":"https://fieldsofmistria.wiki.gg/images/Lava_cat_main.png?9d7685&format=orig  inal",
    "clod":"https://fieldsofmistria.wiki.gg/images/Rockclod_main.png?b68669&format=original",
    "enchantern":"https://fieldsofmistria.wiki.gg/images/Enchantern_yellow.png?8079d9&format=original",
    "mimic":"https://fieldsofmistria.wiki.gg/images/Mimic_main.png?e605a6&format=original",
    "mite":"https://fieldsofmistria.wiki.gg/images/Stalagmite_blue.png?6cce80&format=original",
    "rock_stack":"https://fieldsofmistria.wiki.gg/images/Rock_stack_main.png?e34117&format=original",
    "sap":"https://fieldsofmistria.wiki.gg/images/Sapling_main.png?7b5720&format=original",
    "shroom":"https://fieldsofmistria.wiki.gg/images/Mushroom_red.png?508804&format=original",
    "spirit":"https://fieldsofmistria.wiki.gg/images/Flame_spirit_main.png?8813ae&format=original",
    "statue":"https://fieldsofmistria.wiki.gg/images/Living_griffin_statue_main.png?a3729f&format=original",
    "tome":"https://fieldsofmistria.wiki.gg/images/Flying_tome_main.png?e89ed6&format=original"
};

var defaultMonsters = {
    "bat":"https://fieldsofmistria.wiki.gg/images/Essence_bat_main.png?b1b68c&format=original",
    "bat_blue":"https://fieldsofmistria.wiki.gg/images/Essence_bat_blue.png",
    "cat":"https://fieldsofmistria.wiki.gg/images/Lava_cat_main.png?9d7685&format=orig  inal",
    "cat_void": "https://fieldsofmistria.wiki.gg/images/Void_cat_main.png?1149cc&format=original",
    "rockclod":"https://fieldsofmistria.wiki.gg/images/Rockclod_main.png?b68669&format=original",
    "rockclod_blue":"https://fieldsofmistria.wiki.gg/images/Rockclod_blue.png?399256&format=original",
    "rockclod_green":"https://fieldsofmistria.wiki.gg/images/Rockclod_green.png?524d3e&format=original",
    "rockclod_red":"https://fieldsofmistria.wiki.gg/images/Rockclod_red.png?fe9ec7&format=original",
    "copperclod":"https://fieldsofmistria.wiki.gg/images/Copperclod.png?fdee0a&format=original",
    "ironclod":"https://fieldsofmistria.wiki.gg/images/Ironclod.png?c8ebf2&format=original",
    "silverclod":"https://fieldsofmistria.wiki.gg/images/Silverclod.png?2df1db&format=original",
    "goldclod":"https://fieldsofmistria.wiki.gg/images/Goldclod.png?dcce70&format=original",
    "mimic":"https://fieldsofmistria.wiki.gg/images/Mimic_main.png?e605a6&format=original",
    "enchantern_blue":"https://fieldsofmistria.wiki.gg/images/Enchantern_blue.png?6e884d&format=original",
    "stalagmite":"https://fieldsofmistria.wiki.gg/images/Stalagmite_blue.png?6cce80&format=original",
    "stalagmite_green":"https://fieldsofmistria.wiki.gg/wiki/File:Stalagmite_green.png",
    "stalagmite_purple":"https://fieldsofmistria.wiki.gg/images/Stalagmite_purple.png?4e4252&format=original",
    "sapling":"https://fieldsofmistria.wiki.gg/images/Sapling_main.png?7b5720&format=original",
    "sapling_cool":"https://fieldsofmistria.wiki.gg/images/Sapling_cool.png?3531cb&format=original",
    "sapling_blue":"https://fieldsofmistria.wiki.gg/images/Sapling_blue.png?e28322&format=original",
    "sapling_purple":"https://fieldsofmistria.wiki.gg/images/Sapling_purple.png?f9d29e&format=original",
    "sapling_orange":"https://fieldsofmistria.wiki.gg/images/Sapling_orange.png?11f8d3&format=original",
    "sapling_orange_mini":"https://fieldsofmistria.wiki.gg/images/Sapling_orange_mini.png?694123&format=original",
    "sapling_pink":"https://fieldsofmistria.wiki.gg/images/Sapling_pink_skull.png?d854bc&format=original",
    "mushroom":"https://fieldsofmistria.wiki.gg/images/Mushroom_red.png?508804&format=original",
    "mushroom_green":"https://fieldsofmistria.wiki.gg/images/Mushroom_green.png?741a35&format=original",
    "mushroom_blue":"https://fieldsofmistria.wiki.gg/images/Mushroom_blue.png?1e56cd&format=original",
    "mushroom_purple":"https://fieldsofmistria.wiki.gg/images/Mushroom_purple.png?3230ee&format=original",
    "rock_stack":"https://fieldsofmistria.wiki.gg/images/Rock_stack_main.png?e34117&format=original",
    "spirit":"https://fieldsofmistria.wiki.gg/images/Flame_spirit_main.png?8813ae&format=original",
    "spirit_purple":"https://fieldsofmistria.wiki.gg/images/Flame_spirit_purple.png?b015e2=&format=original",
    "griffin_statue":"https://fieldsofmistria.wiki.gg/images/Living_griffin_statue_main.png?a3729f&format=original",
    "tome":"https://fieldsofmistria.wiki.gg/images/Flying_tome_main.png?e89ed6&format=original"
}
// it's still "griffin statue" in 1.0.4 lol

// links to imgur gifs of the presets
var presetGifs = {
    "bomberclod": "https://i.imgur.com/hWde7H8.gif",
    "hellspirit": "https://i.imgur.com/PBQj4KD.gif",
    "ninja": "https://i.imgur.com/ifSwFZX.gif",
    "sapma": "https://i.imgur.com/M8XQpJa.gif",
    "suicideclod": "https://i.imgur.com/abluHU3.gif",
    "hayden": "https://i.imgur.com/VlS6iBd.gif",
    "celines_house": "https://i.imgur.com/g7jF7pA.gif",
    "noescape": "https://i.imgur.com/nR0rZhm.gif",
    "conchshell": "https://i.imgur.com/IAshcJv.gif",
    "clusterclod": "https://i.imgur.com/EY6s3EO.gif",
    "goldbomber": "https://i.imgur.com/bd6mwc5.gif",
    "cursed_cat": "https://i.imgur.com/fnGuLFC.gif",
    "ziggy": "https://i.imgur.com/7EcbPAU.gif",
    "killerclod": "https://i.imgur.com/mD94K06.gif",
    "knows_where_you_are": "https://i.imgur.com/fYi64Tm.gif",
    "happy_to_see_you": "https://i.imgur.com/pU4tc4Z.gif",
    "goofy_bat": "https://i.imgur.com/Oa2hV4v.gif",
    "tab": "https://i.imgur.com/PTt9jxJ.gif",
    "aggressive_lamp": "https://i.imgur.com/4d30mIE.gif",
    "a_moths_dream": "https://i.imgur.com/Kea3bVP.gif",
    "electric_chicken": "https://i.imgur.com/iS4Q6l5.gif"
}

// actual presets (not needed in the website to actually run but having them could be useful with a "download preset" button or smth)
var monsters = {};
var presets = {};

// div on the right side of the screen, where monsters and their presets are selected
const presetSelectorDiv = document.getElementById("preset-selector");

// Main gif divs
const monsterDesc = document.getElementById("monster-desc");
const monsterGif = document.getElementById("monster-gif");

/* 
The Monster Type Select div is where all the monster types are shown, where the user can click on a monster type to access its presets.
The screens showing these presets are generated in the `createPresets` function, which is called through the `loadMonsterType` function, 
which itself fetches each of the `.toml` files containing both vanilla and modded monster definitions formatted like they would be in the game fiddle.
*/
const monsterTypeSelect = document.createElement("div");
monsterTypeSelect.id = "monster-type-select";

/**
 * Creates the monsters and presets dictionaries with all monster definitions.
 * Also creates the divs relating to monster selection.
 * @param {string} monsterType name of the monster type (example: `sap`)
 */
function loadMonsterType(monsterType) {
    return fetch(`./monsters/default/${monsterType}.toml`)
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.text();
    })
    .then((text) => {
        const data = parse(text);
        monsters[monsterType] = data;
        return fetch(`./monsters/presets/${monsterType}.toml`);
    })
    
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        return response.text();
    })
    .then((text) => {
        const data = parse(text);
        presets[monsterType] = data;
    })

    .then(() => {
        createPresets(monsterType); 
    });

}

/**
 * Overwrites the main gif div with the div of the given preset. 
 * Also sets the div's abbreviation title to that preset (so hovering over it shows the preset name).
 * @param {string} preset name of the monster preset (example: `sapling`)
 */
function loadGif(preset) {
    navigator.clipboard.writeText(preset);
    if (Object.keys(presetGifs).includes(preset)) {
        monsterDesc.setAttribute("title", preset);
        monsterGif.src = presetGifs[preset];
    }
    else {
        monsterDesc.setAttribute("title", '');
        monsterGif.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    }
}

/**
 * Creates all the flexbox divs relating to the monster type `monsterType`.
 * This *does not include* the eventListeners for the gif update, and doesn't handle the `monsterType` div itself.
 * @param {string} monsterType name of the monster type (example: `sap`)
 */
function createPresets(monsterType) {
    var monsterPresetsDivWrapper = document.createElement("div");
    monsterPresetsDivWrapper.id = `monster-presets-${monsterType}-wrapper`;
    monsterPresetsDivWrapper.className = `monster-presets-wrapper`;
    var back = document.createElement("div");
    back.className = 'back-button';
    back.addEventListener("click", () => {
        monsterPresetsDivWrapper.style.display = 'none';
        monsterTypeSelect.style.display = 'flex';
    })
    monsterPresetsDivWrapper.appendChild(back);
    var monsterPresetsDiv = document.createElement("div");
    monsterPresetsDiv.id = `monster-presets-${monsterType}-select`;
    monsterPresetsDiv.setAttribute("monsterType", monsterType);
    monsterPresetsDiv.className = `monster-presets`;
    // default monsters
    Object.keys(monsters[monsterType]).forEach((monster) => {
        if (monster != "default") {
            var monsterPreset = document.createElement("abbr");
            monsterPreset.id = `monster-preset-${monster}`;
            monsterPreset.className = `monster-preset default-monster`;
            monsterPreset.setAttribute("title", monster);
            monsterPresetsDiv.appendChild(monsterPreset);

        }
    });
    // preset monsters
    Object.keys(presets[monsterType]).forEach((monster) => {
        var monsterPreset = document.createElement("abbr");
        monsterPreset.id = `monster-preset-${monster}`;
        monsterPreset.className = `monster-preset`;
        monsterPreset.setAttribute("title", monster);
        monsterPresetsDiv.appendChild(monsterPreset);
    });
    monsterPresetsDivWrapper.appendChild(monsterPresetsDiv);
    presetSelectorDiv.appendChild(monsterPresetsDivWrapper);
}

/**
 * Hides the Monster Type Select screen and shows the Preset Select screen specific to the monster type that was clicked on.
 * @param {Event} e click event
 */
function loadPresets(e) {
    var monsterType = e.target.getAttribute("monsterName");
    monsterTypeSelect.style.display = 'none';
    var monsterPresetsDiv = document.getElementById(`monster-presets-${monsterType}-wrapper`);
    monsterPresetsDiv.style.display = 'flex';
}



// Load all the monster types defined at the start of the file and add the click event listeners + background gifs as they get loaded in
Object.keys(monsterTypes).forEach((monsterType) => {
    loadMonsterType(monsterType).then(() => {
        for (var monsterPreset of document.getElementsByClassName('monster-preset')) {
            var presetName = monsterPreset.getAttribute("title");
            var monsterType = monsterPreset.parentElement.getAttribute("monsterType");
            monsterPreset.addEventListener("click", (e) => { loadGif(e.target.getAttribute("title")) });
            if (Object.keys(presetGifs).includes(presetName)) {
                monsterPreset.style.backgroundImage = `url("${presetGifs[presetName]}")`
                monsterPreset.style.backgroundSize = "200px";
            } else if (Object.keys(defaultMonsters).includes(presetName)) {
                monsterPreset.style.backgroundImage = `url("${defaultMonsters[presetName]}")`
                if (["bat", "cat", "rock_stack", "spirit", "tome"].includes(monsterType))
                    monsterPreset.style.backgroundSize = '100px';
            } else {
                monsterPreset.style.backgroundImage = `url("${monsterTypes[monsterType]}")`
                if (["bat", "cat", "rock_stack", "spirit", "tome"].includes(monsterType))
                    monsterPreset.style.backgroundSize = '100px';

            }
        }
    });
});




// logging to make sure nothing is broken
console.log(monsters);
console.log(presets);


// Create Monster Preset select screens for each monster type
Object.keys(monsterTypes).forEach((monsterType) => {
    var monsterTypeDiv = document.createElement("div");
    monsterTypeDiv.id = `monster-type-${monsterType}-select`;
    monsterTypeDiv.className = `monster-type`;
    monsterTypeDiv.setAttribute("monsterName", monsterType);
    monsterTypeDiv.style.backgroundImage = `url("${monsterTypes[monsterType]}")`;
    monsterTypeDiv.addEventListener("click", loadPresets);
    // for some reason the bat, cat, spirit and tome sprites on the wiki are a bit small
    if (["bat", "cat", "rock_stack", "spirit", "tome"].includes(monsterType))
        monsterTypeDiv.style.backgroundSize = '100px';
    monsterTypeSelect.appendChild(monsterTypeDiv);
});


// add everything to preset-selector div
presetSelectorDiv.appendChild(monsterTypeSelect);

