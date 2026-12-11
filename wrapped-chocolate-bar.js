// Asset: wrapped_chocolate_bar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A chunky, stylized chocolate bar partially slid out from a torn, metallic foil wrapper.
// Standard Archetype: loot_pickup (Food/Consumable Loot)

export const meta = {
    id: 'wrapped_chocolate_bar',
    name: 'Wrapped Chocolate Bar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['chocolate', 'candy', 'bar', 'snack', 'food', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        wrapperColor: { type: 'color', group: 'style', default: '' },
        biteTaken: { type: 'boolean', group: 'structure', default: false },
        slideAmount: { type: 'number', group: 'proportion', default: 0.35, min: 0.10, max: 0.65, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Milk Chocolate Bar', values: { rarity: 'rare', wrapperColor: '', biteTaken: false, slideAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Size Nibble', values: { rarity: 'common', wrapperColor: '#D4A24C', biteTaken: true, slideAmount: 0.15, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Golden Bar', values: { rarity: 'legendary', wrapperColor: '', biteTaken: false, slideAmount: 0.50, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Cyber Bar', values: { rarity: 'epic', wrapperColor: '#00E5FF', biteTaken: false, slideAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bitten Classic Bar', values: { rarity: 'rare', wrapperColor: '#C93B4B', biteTaken: true, slideAmount: 0.35, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'candy_fairytale_shrine', 'festive_cookie_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const wrapperColor = typeof options.wrapperColor === 'string' ? options.wrapperColor.trim() : '';
    const biteTaken = Boolean(options.biteTaken);
    const slideAmount = clamp(options.slideAmount, 0.10, 0.65, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, wrapperColor, biteTaken, slideAmount, nightMode, scale: S });

    // Design-First Color Palettes for the Outer Foil Sleeve & the Inside Chocolate Core
    const PALETTES = {
        common: { wrapper: '#C93B4B', chocolate: '#5A3A22', foilInner: '#B8C4D0' },
        rare: { wrapper: '#2F6FD6', chocolate: '#3E2511', foilInner: '#EEF5FB' },
        epic: { wrapper: '#9333EA', chocolate: '#2A180A', foilInner: '#D1D5DB' },
        legendary: { wrapper: '#E6B84C', chocolate: '#53351C', foilInner: '#FFE082' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const wrapHex = resolveHex(wrapperColor, pal.wrapper);

    // Precise physical layouts
    const L = strictLayout({
        S,
        chocW: 0.14 * S,
        chocH: 0.28 * S,
        chocD: 0.035 * S,
        wrapW: 0.152 * S,
        wrapH: 0.20 * S,
        wrapD: 0.045 * S,
        bevel: 0.008 * S
    });

    // PBR Roughness & Metalness setup
    const matChoc = makeMat('mat_chocolate_core', 'organic_skin', {
        color: pal.chocolate,
        roughness: 0.68,
        metalness: 0.04,
        aoShadowTint: 'warm_peach'
    });

    const matOuterWrap = makeMat('mat_wrapper_sleeve', 'primary_surface', {
        color: wrapHex,
        roughness: 0.32,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    const matFoilInner = makeMat('mat_foil_liner', 'metal_hardware', {
        color: pal.foilInner,
        roughness: 0.24,
        metalness: 0.60,
        hdrMetalness: 0.90
    });

    const matEmissiveMark = makeMat('mat_choc_logo', 'emissive_core', {
        color: wrapHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: wrapHex,
        emissiveIntensity: nightMode ? 1.60 : 0.0,
        dayEmissive: wrapHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: wrapHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const w = rHex(applied.wrapperColor, p.wrapper);
        if (matByName.mat_wrapper_sleeve) matByName.mat_wrapper_sleeve.color.set(w);
        if (matByName.mat_foil_liner) matByName.mat_foil_liner.color.set(p.foilInner);
        if (matByName.mat_chocolate_core) matByName.mat_chocolate_core.color.set(p.chocolate);
        if (matByName.mat_choc_logo) {
            matByName.mat_choc_logo.color.set(w);
            setDayEmissive(matByName.mat_choc_logo, w, 0.0);
            setNightEmissive(matByName.mat_choc_logo, w, applied.nightMode ? 1.60 : 0.0);
        }
    });

    // Outer Sleeve Placement (anchored securely flat to the floor pivot)
    const sleeveY = L.wrapH * 0.5;
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wrapW, L.wrapH, L.wrapD, L.bevel, 2, 2));
    const sleeveMesh = makeMesh('choc_wrapper_sleeve', sleeveGeo, matOuterWrap);
    sleeveMesh.position.set(0, sleeveY, 0);
    animGroup.add(markNamedPart(sleeveMesh));
    sleeveGeo.dispose();

    // Inner Metallic Foil Rim (sits inside the sleeve, peaking out of the top slightly)
    const foilGeo = makeRoundedBox(L.wrapW - 0.004 * S, L.wrapH * 1.02, L.wrapD - 0.004 * S, L.bevel, 2, 2);
    const foilMesh = makeMesh('choc_foil_liner', foilGeo, matFoilInner);
    foilMesh.position.set(0, sleeveY + 0.004 * S, 0);
    animGroup.add(foilMesh);
    foilGeo.dispose();

    // Jagged crimped seal details at the bottom of the wrapper
    const crimpH = 0.018 * S;
    const crimpGeo = makeRoundedBox(L.wrapW * 1.02, crimpH, L.wrapD * 0.45, 0.002 * S, 1, 1.5);
    const crimpBottom = makeMesh('choc_crimp_seal', crimpGeo, matOuterWrap);
    crimpBottom.position.set(0, crimpH * 0.5, 0);
    animGroup.add(crimpBottom);
    crimpGeo.dispose();

    // Inside Chocolate Core (slides out along the +Y axis)
    const slideOffset = slideAmount * L.chocH;
    const chocY = (L.chocH * 0.5) + slideOffset - 0.04 * S;

    // Sculpt chocolate bar base geometry
    const baseChocGeo = makeRoundedBox(L.chocW, L.chocH, L.chocD, 0.006 * S, 2, 2);
    const chocBaseMesh = makeMesh('chocolate_bar_core', baseChocGeo, matChoc);
    chocBaseMesh.position.set(0, chocY, 0.002 * S);
    animGroup.add(markNamedPart(chocBaseMesh));
    baseChocGeo.dispose();

    // Stylized segmented chocolate chunks/pieces protruding from the top face
    const chunkW = 0.038 * S;
    const chunkH = 0.056 * S;
    const chunkD = 0.008 * S;
    const chunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(chunkW, chunkH, chunkD, 0.003 * S, 2, 2));

    const rows = 3;
    const cols = 2;
    const xSpacing = 0.052 * S;
    const ySpacing = 0.072 * S;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            // Check if bite option deletes top-right piece
            if (biteTaken && r === 2 && c === 1) {
                continue;
            }

            const x = (c - (cols - 1) * 0.5) * xSpacing;
            const y = chocY + (r - (rows - 1) * 0.5) * ySpacing + 0.02 * S;
            const chunkName = `choc_segment_r${r}_c${c}`;
            const chunkMesh = makeMesh(chunkName, chunkGeo, matChoc);
            chunkMesh.position.set(x, y, L.chocD * 0.5 + chunkD * 0.45);
            animGroup.add(chunkMesh);

            // Emissive brand signifier on middle chunk
            if (r === 1 && c === 0) {
                const markGeo = makeRoundedBox(chunkW * 0.42, chunkH * 0.42, 0.002 * S, 0.001 * S, 1, 1);
                const markMesh = makeMesh('choc_emissive_logo', markGeo, matEmissiveMark);
                markMesh.position.set(x, y, L.chocD * 0.5 + chunkD * 0.95);
                animGroup.add(markMesh);
                markGeo.dispose();
            }
        }
    }
    chunkGeo.dispose();

    // Stylized round bite mark cutout (if biteTaken is active)
    if (biteTaken) {
        const biteW = 0.038 * S;
        const biteH = 0.038 * S;
        const biteD = L.chocD * 1.5;
        const biteGeo = makeRoundedBox(biteW, biteH, biteD, 0.008 * S, 2, 2);

        // Position bite marks cleanly where the missing chunk would have sat
        for (let i = 0; i < 3; i++) {
            const angleOffset = (i - 1) * 0.28;
            const bitePiece = makeMesh(`choc_bite_cutout_${i + 1}`, biteGeo, matChoc);
            bitePiece.position.set(
                L.chocW * 0.5 + Math.sin(angleOffset) * 0.01 * S,
                chocY + L.chocH * 0.38 + Math.cos(angleOffset) * 0.01 * S,
                0.002 * S
            );
            animGroup.add(bitePiece);
        }
        biteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.wrapH * 0.6, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_choc_bar', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}