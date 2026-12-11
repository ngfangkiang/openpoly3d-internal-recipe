// Asset: ash_covered_stone_throne | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ash_covered_stone_throne',
    name: 'Ash Covered Stone Throne',
    pack: 'dungeon_pack',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'surface_placement'],
    sceneTags: ['throne', 'furniture', 'stone', 'ash', 'fantasy', 'dungeon', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_basalt', options: ['dark_basalt', 'decayed_limestone', 'crimson_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        throneWidth: { type: 'number', group: 'proportion', default: 1.30, min: 1.10, max: 1.60, step: 0.10 },
        seatHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.42, max: 0.54, step: 0.04 },
        hasEmbers: { type: 'boolean', group: 'structure', default: true },
        ashIntensity: { type: 'number', group: 'proportion', default: 0.60, min: 0.20, max: 1.0, step: 0.20 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ash Basalt Throne', values: { colorway: 'dark_basalt', accentColor: '', throneWidth: 1.30, seatHeight: 0.46, hasEmbers: true, ashIntensity: 0.60, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fallen Overlord Seat', values: { colorway: 'decayed_limestone', accentColor: '', throneWidth: 1.10, seatHeight: 0.42, hasEmbers: false, ashIntensity: 0.40, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Imperial Ash Seat', values: { colorway: 'crimson_obsidian', accentColor: '', throneWidth: 1.60, seatHeight: 0.54, hasEmbers: true, ashIntensity: 1.00, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Smoldering Ruins', values: { colorway: 'dark_basalt', accentColor: '#FF5500', throneWidth: 1.30, seatHeight: 0.46, hasEmbers: true, ashIntensity: 0.80, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep Crypt Throne', values: { colorway: 'decayed_limestone', accentColor: '#00FFCC', throneWidth: 1.40, seatHeight: 0.50, hasEmbers: true, ashIntensity: 0.60, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ash_covered_pillar', 'burnt_charcoal_pile', 'smoldering_brazier', 'ancient_stone_sarcophagus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dark_basalt', 'decayed_limestone', 'crimson_obsidian'], 'dark_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const throneWidth = clamp(options.throneWidth, 1.10, 1.60, 1.30);
    const seatHeight = clamp(options.seatHeight, 0.42, 0.54, 0.46);
    const hasEmbers = options.hasEmbers !== undefined ? Boolean(options.hasEmbers) : true;
    const ashIntensity = clamp(options.ashIntensity, 0.20, 1.0, 0.60);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, throneWidth, seatHeight, hasEmbers, ashIntensity, nightMode, scale: S });

    const PALETTES = {
        dark_basalt: { stone: '#3A3D40', ash: '#CCCCCC', ember: '#FF5500', trim: '#232528', lava: '#8B2500' },
        decayed_limestone: { stone: '#7D766C', ash: '#E3E0DA', ember: '#FF8800', trim: '#554E44', lava: '#9E5B00' },
        crimson_obsidian: { stone: '#251A1E', ash: '#D0C3CF', ember: '#FF1155', trim: '#140E10', lava: '#6E0D25' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_basalt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        tw: throneWidth * S,
        th: 1.55 * S,
        td: 1.25 * S,
        sh: seatHeight * S,
        sw: throneWidth * 0.72 * S,
        sd: 0.65 * S,
        armW: 0.18 * S,
        armH: 0.32 * S,
        backH: 1.15 * S,
        backW: throneWidth * 0.78 * S,
        plinthH: 0.10 * S
    });

    const matStone = makeMat('mat_throne_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: 'heavy' });
    const matAsh = makeMat('mat_throne_ash', 'stone_mineral', { color: pal.ash, roughness: 0.92, metalness: 0.02, opacity: 0.95 });
    const matTrim = makeMat('mat_throne_trim', 'stone_mineral', { color: pal.trim, roughness: 0.82, metalness: 0.05 });
    const matEmber = makeMat('mat_throne_glow', 'emissive_core', {
        color: emberHex, roughness: 0.15, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 2.20 : 0.40,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.40, nightEmissive: emberHex, nightEmissiveIntensity: 2.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_basalt;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_throne_stone) matByName.mat_throne_stone.color.set(p.stone);
        if (matByName.mat_throne_ash) matByName.mat_throne_ash.color.set(p.ash);
        if (matByName.mat_throne_trim) matByName.mat_throne_trim.color.set(p.trim);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(e);
            setDayEmissive(matByName.mat_throne_glow, e, 0.40);
            setNightEmissive(matByName.mat_throne_glow, e, 2.20);
        }
    });

    const plinth = markNamedPart(makeMesh('throne_plinth', makeRoundedBox(L.tw + 0.15 * S, L.plinthH, L.td + 0.15 * S, 0.024 * S, 2, 2.4), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const seatBase = markNamedPart(makeMesh('throne_seat_base', makeRoundedBox(L.sw, L.sh - L.plinthH, L.sd, 0.022 * S, 2, 2.5), matStone));
    seatBase.position.set(0, L.plinthH + (L.sh - L.plinthH) * 0.5, 0.05 * S);
    animGroup.add(seatBase);

    const seatCushionGeo = makeRoundedBox(L.sw - 0.04 * S, 0.06 * S, L.sd - 0.04 * S, 0.016 * S, 2, 2.5);
    const seatCushion = makeMesh('throne_seat_cushion', seatCushionGeo, matTrim);
    seatCushion.position.set(0, L.sh + 0.02 * S, 0.05 * S);
    animGroup.add(seatCushion);

    const ashCapSeat = makeMesh('throne_seat_ash', makeRoundedBox(L.sw - 0.06 * S, 0.012 * S * ashIntensity, L.sd - 0.06 * S, 0.008 * S, 1, 2.5), matAsh);
    ashCapSeat.position.set(0, L.sh + 0.05 * S, 0.05 * S);
    animGroup.add(ashCapSeat);

    const backrestY = L.sh + L.backH * 0.5 - 0.05 * S;
    const backrest = markNamedPart(makeMesh('throne_backrest', makeRecessedPanel(L.backW, L.backH, 0.18 * S, 0.045 * S, L.backW * 0.65, 0.035 * S), matStone));
    backrest.position.set(0, backrestY, -L.sd * 0.5 + 0.04 * S);
    animGroup.add(backrest);

    const backrestAsh = makeMesh('throne_backrest_ash_drift', makeRoundedBox(L.backW * 0.84, L.backH * 0.25 * ashIntensity, 0.04 * S, 0.012 * S, 2, 2.4), matAsh);
    backrestAsh.position.set(0, L.sh + 0.16 * S, -L.sd * 0.5 + 0.14 * S);
    animGroup.add(backrestAsh);

    const crownPoint = makeMesh('throne_crest_crown', makeRoundedBox(L.backW * 0.35, 0.15 * S, 0.15 * S, 0.018 * S, 2, 2.5), matTrim);
    crownPoint.rotation.z = Math.PI / 4;
    crownPoint.position.set(0, L.sh + L.backH - 0.04 * S, -L.sd * 0.5 + 0.04 * S);
    animGroup.add(crownPoint);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.sw * 0.5 + L.armW * 0.5 - 0.02 * S);
        const armrest = markNamedPart(makeMesh(`throne_armrest_${tag}`, makeRoundedBox(L.armW, L.armH, L.sd + 0.10 * S, 0.02 * S, 2, 2.5), matStone));
        armrest.position.set(armX, L.sh + L.armH * 0.5, 0.02 * S);
        animGroup.add(armrest);

        const armAsh = makeMesh(`throne_armrest_ash_${tag}`, makeRoundedBox(L.armW - 0.02 * S, 0.015 * S * ashIntensity, L.sd + 0.06 * S, 0.008 * S, 1, 2.5), matAsh);
        armAsh.position.set(armX, L.sh + L.armH + 0.008 * S, 0.02 * S);
        animGroup.add(armAsh);

        const pillarBlock = makeMesh(`throne_front_pillar_${tag}`, makeRoundedBox(L.armW + 0.04 * S, L.sh + L.armH, L.armW + 0.04 * S, 0.012 * S, 2, 2.5), matTrim);
        pillarBlock.position.set(armX, (L.sh + L.armH) * 0.5, L.sd * 0.5 + 0.05 * S);
        animGroup.add(pillarBlock);
    }

    if (hasEmbers) {
        const torchBaseGeo = makeLatheProfile([[0.025 * S, 0], [0.038 * S, 0.04 * S], [0.016 * S, 0.28 * S], [0, 0.28 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * (L.tw * 0.5 + 0.08 * S);
            const tz = -L.td * 0.10 * S;
            const ty = L.plinthH;

            const torchBase = makeMesh(`throne_torch_holder_${tag}`, torchBaseGeo, matTrim);
            torchBase.position.set(tx, ty, tz);

            const torchFlame = makeMesh(`throne_torch_flame_${tag}`, new THREE.SphereGeometry(0.042 * S, 8, 6), matEmber, false);
            torchFlame.position.set(tx, ty + 0.31 * S, tz);

            animGroup.add(torchBase, torchFlame);
        }
        torchBaseGeo.dispose();
    }

    const driftBack = makeMesh('throne_drift_rear', makeRoundedBox(L.tw * 0.90, 0.18 * S * ashIntensity, 0.26 * S, 0.024 * S, 2, 2.3), matAsh);
    driftBack.position.set(-0.05 * S, L.plinthH, -L.td * 0.5 - 0.04 * S);
    driftBack.rotation.y = 0.05;
    animGroup.add(driftBack);

    const driftFrontL = makeMesh('throne_drift_front_left', makeRoundedBox(0.48 * S, 0.11 * S * ashIntensity, 0.36 * S, 0.018 * S, 2, 2.3), matAsh);
    driftFrontL.position.set(-L.tw * 0.40, L.plinthH, L.td * 0.46);
    driftFrontL.rotation.y = -0.12;
    animGroup.add(driftFrontL);

    const rubbleR = makeMesh('throne_collapsed_rubble_right', makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.020 * S, 2, 2.5), matStone);
    rubbleR.position.set(L.tw * 0.42, L.plinthH + 0.04 * S, L.td * 0.36);
    rubbleR.rotation.set(0.18, -0.22, 0.12);
    animGroup.add(rubbleR);

    addSocket('seat_point', animGroup, [0, L.sh + 0.06 * S, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.sh + 0.06 * S, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_throne_structure', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}