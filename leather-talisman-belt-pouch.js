// Asset: leather_talisman_belt_pouch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'leather_talisman_belt_pouch',
    name: 'Leather Talisman Belt Pouch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_accessory'],
    sceneTags: ['pouch', 'leather', 'talisman', 'belt', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        pouchSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        talismanCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasMetalBuckle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Runic Ranger Pouch', values: { rarity: 'rare', pouchSize: 1.0, talismanCount: 3, hasMetalBuckle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Belt Sack', values: { rarity: 'common', pouchSize: 0.80, talismanCount: 1, hasMetalBuckle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'High Sage Mystic Satchel', values: { rarity: 'legendary', pouchSize: 1.25, talismanCount: 5, hasMetalBuckle: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Glowing Talisman Satchel', values: { rarity: 'legendary', pouchSize: 1.0, talismanCount: 4, hasMetalBuckle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rogue Trimmed Pocket', values: { rarity: 'rare', pouchSize: 0.95, talismanCount: 2, hasMetalBuckle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'wooden_relic_box', 'runic_leather_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const pouchSize = clamp(options.pouchSize, 0.8, 1.25, 1.0);
    const talismanCount = Math.round(clamp(options.talismanCount, 1, 5, 3));
    const hasMetalBuckle = options.hasMetalBuckle !== undefined ? Boolean(options.hasMetalBuckle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, pouchSize, talismanCount, hasMetalBuckle, nightMode, scale: S });

    const PALETTES = {
        common: { leather: '#5A3A22', trim: '#6E4726', metal: '#8E99A8', talisman: '#FFF6E5', glow: '#000000' },
        rare: { leather: '#3B8C5A', trim: '#2E6F40', metal: '#D4A24C', talisman: '#FFF6E5', glow: '#00E5FF' },
        legendary: { leather: '#C93B4B', trim: '#5A1A22', metal: '#E6B84C', talisman: '#E2C285', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    const L = strictLayout({
        S,
        pouchW: 0.18 * pouchSize * S,
        pouchH: 0.22 * pouchSize * S,
        pouchD: 0.12 * pouchSize * S,
        beltLoopH: 0.06 * S
    });

    // Materials
    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTrim = makeMat('mat_pouch_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.02 });
    const matMetal = makeMat('mat_pouch_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matTalisman = makeMat('mat_pouch_talisman', 'stone_mineral', { color: pal.talisman, roughness: 0.82, metalness: 0.0 });
    const matGlow = makeMat('mat_pouch_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.15, metalness: 0.1,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.2, nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_pouch_trim) matByName.mat_pouch_trim.color.set(p.trim);
        if (matByName.mat_pouch_metal) matByName.mat_pouch_metal.color.set(p.metal);
        if (matByName.mat_pouch_talisman) matByName.mat_pouch_talisman.color.set(p.talisman);
        if (matByName.mat_pouch_glow) {
            matByName.mat_pouch_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_pouch_glow, p.glow, 0.2);
            setNightEmissive(matByName.mat_pouch_glow, p.glow, 1.5);
        }
    });

    // 1. Pouch Base Structure (Diorama/Vinyl Chibi Style rounded pouch)
    const pouchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.034 * S, 2, 2.0));
    const pouchBaseMesh = markNamedPart(makeMesh('pouch_base', pouchBaseGeo, matLeather));
    pouchBaseMesh.position.set(0, L.pouchH * 0.5, 0);
    animGroup.add(pouchBaseMesh);
    pouchBaseGeo.dispose();

    // 2. Front Flap Cover
    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 1.05, L.pouchH * 0.55, L.pouchD * 0.55, 0.016 * S, 2, 2.0));
    const flapMesh = makeMesh('pouch_front_flap', flapGeo, matTrim);
    // Align at front top and drape downwards
    flapMesh.position.set(0, L.pouchH * 0.72, L.pouchD * 0.3);
    flapMesh.rotation.x = 0.08; // subtle organic tilt
    animGroup.add(flapMesh);
    flapGeo.dispose();

    // 3. Stitched Belt Strap loops (Back)
    const strapGeo = makeRoundedBox(0.024 * S, L.beltLoopH, 0.012 * S, 0.003 * S, 1, 1.5);
    for (const offset of [-L.pouchW * 0.28, L.pouchW * 0.28]) {
        const loop = makeMesh(`pouch_belt_loop_${offset > 0 ? 'r' : 'l'}`, strapGeo, matTrim);
        loop.position.set(offset, L.pouchH * 0.75, -L.pouchD * 0.5);
        animGroup.add(loop);
    }
    strapGeo.dispose();

    // 4. Center Lock / Buckle Hardware
    if (hasMetalBuckle) {
        const buckleOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.0));
        const buckleOuter = makeMesh('pouch_buckle_outer', buckleOuterGeo, matMetal);
        buckleOuter.position.set(0, L.pouchH * 0.44, L.pouchD * 0.56);
        animGroup.add(buckleOuter);
        buckleOuterGeo.dispose();

        const buckleTongueGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.034 * S, 6);
        buckleTongueGeo.rotateX(Math.PI / 2);
        const buckleTongue = makeMesh('pouch_buckle_tongue', buckleTongueGeo, matMetal);
        buckleTongue.position.set(0, L.pouchH * 0.44, L.pouchD * 0.58);
        animGroup.add(buckleTongue);
        buckleTongueGeo.dispose();
    }

    // 5. Hanging Talisman Relics & Threads
    const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const talismanBaseGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.008 * S, 0.002 * S, 1, 1.5);

    for (let i = 0; i < talismanCount; i++) {
        const tIndex = i + 1;
        // Fan out placement along bottom front-edge
        const ratio = talismanCount > 1 ? (i / (talismanCount - 1) - 0.5) : 0;
        const spreadX = ratio * (L.pouchW * 0.65);
        const dropY = L.pouchH * 0.16 + (Math.sin(i * 1.7) * 0.01 * S);
        const outZ = L.pouchD * 0.45 + (Math.cos(ratio * Math.PI * 0.3) * 0.015 * S);

        // Cord ring connection
        const tRing = makeMesh(`talisman_ring_${tIndex}`, ringGeo, matMetal);
        tRing.position.set(spreadX, dropY, outZ);
        tRing.rotation.y = ratio * 0.4;
        tRing.rotation.z = ratio * -0.2;
        animGroup.add(tRing);

        // Thread / Cord string
        const cordPts = [
            [spreadX, dropY, outZ],
            [spreadX + (ratio * 0.01 * S), dropY - 0.04 * S, outZ + 0.01 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 6, 4, { profile: 'round' });
        const tCord = makeMesh(`talisman_cord_${tIndex}`, cordGeo, matTrim);
        animGroup.add(tCord);
        cordGeo.dispose();

        // Wooden/Paper/Stone Talisman Plank
        const boardY = dropY - 0.075 * S;
        const boardZ = outZ + 0.015 * S;
        const tBoard = makeMesh(`talisman_board_${tIndex}`, talismanBaseGeo, matTalisman);
        tBoard.position.set(spreadX + (ratio * 0.01 * S), boardY, boardZ);
        tBoard.rotation.y = ratio * 0.3;
        tBoard.rotation.z = (Math.sin(i * 3) * 5) * (Math.PI / 180); // slight random angle tilt
        animGroup.add(tBoard);

        // Glowing Rune Engraving (Rarer/Magic feeling)
        if (rarity !== 'common') {
            const runeGeo = makeRoundedBox(0.01 * S, 0.042 * S, 0.004 * S, 0.001 * S, 1, 1.2);
            const tRune = makeMesh(`talisman_rune_${tIndex}`, runeGeo, matGlow);
            tRune.position.set(spreadX + (ratio * 0.01 * S), boardY, boardZ + 0.005 * S);
            tRune.rotation.copy(tBoard.rotation);
            animGroup.add(tRune);
            runeGeo.dispose();
        }
    }
    ringGeo.dispose();
    talismanBaseGeo.dispose();

    // Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.pouchH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pouch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}