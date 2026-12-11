// Asset: arena_god_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental Greco-Roman Arena God Statue on a columned dais with spear, aegis shield, optional radiant halo, and corner braziers.

export const meta = {
    id: 'arena_god_statue',
    name: 'Arena God Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['statue', 'monument', 'arena', 'greco_roman', 'temple', 'colosseum', 'deity', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'obsidian_bronze', 'sandstone_laurel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasRadiantHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara & Gilded Bronze',
            values: { colorway: 'carrara_gold', accentColor: '', statueHeightRatio: 1.0, hasBraziersAndBanner: true, hasRadiantHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Arena Relic',
            values: { colorway: 'sandstone_laurel', accentColor: '', statueHeightRatio: 0.88, hasBraziersAndBanner: false, hasRadiantHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Champion Shrine',
            values: { colorway: 'carrara_gold', accentColor: '', statueHeightRatio: 1.14, hasBraziersAndBanner: true, hasRadiantHalo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nocturnal Obsidian Deity',
            values: { colorway: 'obsidian_bronze', accentColor: '#00E5FF', statueHeightRatio: 1.06, hasBraziersAndBanner: true, hasRadiantHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Radiant Basalt Sentinel',
            values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', statueHeightRatio: 1.06, hasBraziersAndBanner: false, hasRadiantHalo: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['greco_roman_arena_arch', 'gladiator_weapon_rack', 'olympian_brazier_pillar', 'laurel_victory_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
        makeSmoothBlob, makeDiamondBlade, makeVinylHead, makeHelmetShell,
        makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'obsidian_bronze', 'sandstone_laurel'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeightRatio = clamp(options.statueHeightRatio, 0.88, 1.14, 1.0);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasRadiantHalo = options.hasRadiantHalo !== undefined ? Boolean(options.hasRadiantHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeightRatio, hasBraziersAndBanner, hasRadiantHalo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { stone: '#C9C2B6', marble: '#EFECE6', bronze: '#D4A24C', darkBronze: '#6B5232', cloth: '#B8333E', glow: '#FF9E2C' },
        obsidian_bronze: { stone: '#383E4A', marble: '#4D5563', bronze: '#C49A52', darkBronze: '#2F3640', cloth: '#2B5EA8', glow: '#00E5FF' },
        sandstone_laurel: { stone: '#C9AD82', marble: '#E4CEAA', bronze: '#B88940', darkBronze: '#5C4529', cloth: '#347A4F', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueHeightRatio;
    const baseH = 0.44 * S;
    const midH = 0.40 * S;
    const pedH = 2.08 * S;
    const pedBaseY = baseH + midH - 0.04 * S;
    const pedTopY = pedBaseY + pedH;
    const subPlinthH = 0.26 * S;
    const feetY = pedTopY + subPlinthH - 0.02 * S;
    const legH = 1.92 * H;
    const waistY = feetY + legH;
    const torsoH = 1.72 * H;
    const shoulderY = waistY + torsoH;
    const headH = 0.92 * H;
    const headCenterY = shoulderY + 0.16 * H + headH * 0.46;

    const L = strictLayout({
        S, H,
        baseW: 5.5 * S, baseH, baseD: 5.5 * S,
        midW: 4.55 * S, midH, midD: 4.55 * S,
        pedW: 3.15 * S, pedH, pedD: 3.15 * S,
        pedBaseY, pedTopY,
        subPlinthW: 2.38 * S, subPlinthH, subPlinthD: 2.18 * S,
        feetY, legH, waistY, torsoH, shoulderY, headH, headCenterY,
        torsoW: 1.56 * S, torsoD: 0.96 * S,
        rCol: 0.24 * S, rShield: 1.18 * S, rSpear: 0.062 * S, rHalo: 1.48 * S,
        rBowl: 0.42 * S,
        hasBraziersAndBanner, hasRadiantHalo
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matMarble = makeMat('mat_arena_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.60, metalness: 0.03, aoMode: 'warm', aoBottom: 0.78
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkBronze = makeMat('mat_arena_dark_bronze', 'metal_hardware', {
        color: pal.darkBronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_marble) matByName.mat_arena_marble.color.set(p.marble);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_dark_bronze) matByName.mat_arena_dark_bronze.color.set(p.darkBronze);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.42);
            setNightEmissive(matByName.mat_arena_glow, g, 1.75);
        }
    });

    // ---- 1. Stepped Arena Dais & Columned Pedestal ----
    const plinthBase = markNamedPart(makeMesh(
        'arena_dais_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.10 * S, 2, 2.45),
        matStone
    ));
    plinthBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthMid = markNamedPart(makeMesh(
        'arena_dais_mid',
        makeRoundedBox(L.midW, L.midH, L.midD, 0.09 * S, 2, 2.45, 0.96),
        matStone
    ));
    plinthMid.position.set(0, L.baseH + L.midH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthMid);

    // Front ceremonial stairs (non-overlapping stepped slabs + cheek walls)
    for (let si = 0; si < 3; si++) {
        const sw = (2.36 - si * 0.16) * S;
        const sh = (0.26 * S);
        const sd = 0.42 * S;
        const step = makeMesh(`arena_front_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.5), matStone);
        step.position.set(0, (si + 0.5) * sh, L.midD * 0.5 + (0.62 - si * 0.28) * S);
        animGroup.add(step);
    }
    const cheekGeo = makeRoundedBox(0.28 * S, 0.72 * S, 0.96 * S, 0.04 * S, 1, 2.5, 0.92);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`arena_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBronze);
        cheek.position.set(sx * 1.28 * S, 0.36 * S, L.midD * 0.5 + 0.24 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pedestalCore = markNamedPart(makeMesh(
        'arena_pedestal_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.09 * S, 2, 2.5, 0.93)),
        matStone
    ));
    pedestalCore.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestalCore);

    const pedBaseTrim = makeMesh(
        'arena_pedestal_base_trim',
        makeRoundedBox(L.pedW + 0.30 * S, 0.26 * S, L.pedD + 0.30 * S, 0.05 * S, 2, 2.5),
        matDarkBronze
    );
    pedBaseTrim.position.set(0, L.pedBaseY + 0.13 * S, 0);
    const pedCornice = markNamedPart(makeMesh(
        'arena_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.38 * S, 0.28 * S, L.pedD + 0.38 * S, 0.06 * S, 2, 2.5)),
        matBronze
    ));
    pedCornice.position.set(0, L.pedTopY - 0.12 * S, 0);
    animGroup.add(pedBaseTrim, pedCornice);

    // Front & rear recessed inscription alcoves (strictly proud of tapered pedestal faces)
    const frontAlcove = markNamedPart(makeMesh(
        'arena_front_plaque_frame',
        makeRecessedPanel(1.72 * S, 1.18 * S, 0.22 * S, 0.14 * S, 0.11 * S, 0.025 * S),
        matDarkBronze
    ));
    frontAlcove.position.set(0, L.pedBaseY + L.pedH * 0.52, L.pedD * 0.5 + 0.05 * S);
    animGroup.add(frontAlcove);

    const rearAlcove = makeMesh(
        'arena_rear_relief_frame',
        makeRecessedPanel(1.62 * S, 1.10 * S, 0.20 * S, 0.14 * S, 0.10 * S, 0.025 * S),
        matDarkBronze
    );
    rearAlcove.position.set(0, L.pedBaseY + L.pedH * 0.52, -(L.pedD * 0.5 + 0.05 * S));
    rearAlcove.rotation.y = Math.PI;
    animGroup.add(rearAlcove);

    // 512px Arena Plaque Decal (mounted inside front alcove recess)
    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        // Laurel wreath arc
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, h * 0.26, Math.PI * 0.18, Math.PI * 0.82);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F5E8C8';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTORIA ARENA', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 320, roughness: 0.34, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('arena_plaque_emblem', frontAlcove, matPlaqueDecal, [1.34 * S, 0.84 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.11 * S, surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 4 Engaged Fluted Corner Columns (watertight LatheProfile)
    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.28, 0], [L.rCol * 1.28, 0.14 * S], [L.rCol * 1.08, 0.24 * S],
        [L.rCol * 0.98, 0.32 * S], [L.rCol * 1.02, L.pedH * 0.45], [L.rCol * 0.88, L.pedH - 0.32 * S],
        [L.rCol * 1.18, L.pedH - 0.16 * S], [L.rCol * 1.26, L.pedH], [0, L.pedH]
    ], 12);
    const capRingGeo = makeRoundedBox(L.rCol * 2.55, 0.14 * S, L.rCol * 2.55, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`arena_corner_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matMarble);
            col.position.set(sx * (L.pedW * 0.45), L.pedBaseY + 0.02 * S, sz * (L.pedD * 0.45));
            animGroup.add(col);
            const capRing = makeMesh(`arena_col_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capRingGeo, matBronze);
            capRing.position.set(sx * (L.pedW * 0.45), L.pedTopY - 0.24 * S, sz * (L.pedD * 0.45));
            animGroup.add(capRing);
        }
    }
    colGeo.dispose(); capRingGeo.dispose();

    const statueSubPlinth = markNamedPart(makeMesh(
        'statue_sub_plinth',
        makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthD, 0.06 * S, 2, 2.45, 0.94),
        matDarkBronze
    ));
    statueSubPlinth.position.set(0, L.pedTopY + L.subPlinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(statueSubPlinth);

    // ---- 2. Colossal Arena God Statue Figure ----
    // Heroic contrapposto legs + bronze greaves + sandals
    const legSpecs = [
        { tag: 'l', x: 0.40 * S, zFoot: 0.22 * S, zHip: 0.04 * S },
        { tag: 'r', x: -0.40 * S, zFoot: -0.18 * S, zHip: -0.02 * S }
    ];
    for (const ls of legSpecs) {
        const legPts = [
            [ls.x, L.feetY - 0.04 * S, ls.zFoot],
            [ls.x * 1.04, L.feetY + L.legH * 0.48, (ls.zFoot + ls.zHip) * 0.55 + 0.08 * S],
            [ls.x * 0.94, L.waistY + 0.12 * H, ls.zHip]
        ];
        const legMesh = makeMesh(
            `statue_leg_${ls.tag}`,
            makeTaperedTube(legPts, [0.22 * S, 0.25 * S, 0.30 * S], 12, 10, { capEnds: true }),
            matMarble
        );
        animGroup.add(legMesh);

        const greavePts = [
            [ls.x, L.feetY + 0.14 * S, ls.zFoot + 0.03 * S],
            [ls.x * 1.04, L.feetY + L.legH * 0.44, (ls.zFoot + ls.zHip) * 0.55 + 0.09 * S]
        ];
        const greave = makeMesh(
            `statue_greave_${ls.tag}`,
            makeTaperedTube(greavePts, [0.24 * S, 0.27 * S], 8, 10, { capEnds: true }),
            matBronze
        );
        animGroup.add(greave);

        const sandal = makeMesh(
            `statue_sandal_${ls.tag}`,
            makeRoundedBox(0.46 * S, 0.24 * S, 0.72 * S, 0.07 * S, 2, 2.4),
            matDarkBronze
        );
        sandal.position.set(ls.x, L.feetY + 0.10 * S, ls.zFoot + 0.10 * S);
        animGroup.add(sandal);
    }

    // Flared pleated pteruges armored skirt & gilded waist belt
    const skirtGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.82 * S, 0.12 * H], [0.74 * S, 0.46 * H],
        [0.64 * S, 0.82 * H], [0, 0.82 * H]
    ], 14, [1.08, 1.0, 0.86]);
    const skirt = markNamedPart(makeMesh('statue_pteruges_skirt', skirtGeo, matMarble));
    skirt.position.set(0, L.waistY - 0.54 * H, 0);
    animGroup.add(skirt);
    skirtGeo.dispose();

    const belt = makeMesh('statue_waist_belt', makeRoundedBox(1.42 * S, 0.24 * H, 1.02 * S, 0.06 * S, 2, 2.45), matBronze);
    belt.position.set(0, L.waistY + 0.14 * H, 0);
    const buckle = makeMesh('statue_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * H, 0.16 * S, 0.05 * S, 2, 2.5)), matBronze);
    buckle.position.set(0, L.waistY + 0.14 * H, 0.50 * S);
    animGroup.add(belt, buckle);

    // Broad V-tapered muscle cuirass + sculpted pectoral plates + shoulder pauldrons
    const cuirass = markNamedPart(makeMesh(
        'statue_torso_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.88, L.torsoH, L.torsoD * 0.92, 0.16 * S, 2, 2.45, 1.18)),
        matMarble
    ));
    cuirass.position.set(0, L.waistY + L.torsoH * 0.5, 0);
    animGroup.add(cuirass);

    const pecGeo = makeCurvedPatch(0.56 * S, 0.44 * H, 0.14 * S, 0.45, 0.35, { oval: 0.75 });
    for (const sx of [-1, 1]) {
        const pec = makeMesh(`statue_pectoral_${sx > 0 ? 'l' : 'r'}`, pecGeo, matBronze);
        pec.position.set(sx * 0.32 * S, L.waistY + L.torsoH * 0.68, L.torsoD * 0.48);
        animGroup.add(pec);
    }
    pecGeo.dispose();

    const pauldronGeo = makeCurvedPatch(0.68 * S, 0.56 * H, 0.12 * S, 0.85, 0.65, { oval: 0.82 });
    for (const sx of [-1, 1]) {
        const pauldron = makeMesh(`statue_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matBronze);
        pauldron.position.set(sx * (L.torsoW * 0.58), L.shoulderY - 0.14 * H, 0);
        pauldron.rotation.set(0, sx * Math.PI * 0.46, -sx * 0.28);
        animGroup.add(pauldron);
    }
    pauldronGeo.dispose();

    // Hero Asymmetric Accent #1: Sweeping draped chlamys cloak over left shoulder (+X) cascading down back
    const cloakGeo = makeSubdividedSheet(1.56 * S, 2.75 * H, 0.08 * S, {
        segX: 10, segY: 12, topWidthRatio: 0.68, bottomWidthRatio: 1.24,
        curveZ: -0.34 * S, slopeZ: -0.22 * S, wrapCurvX: 0.75, pleatAmp: 0.06 * S, pleatCount: 5, centered: false
    });
    const chlamysCloak = markNamedPart(makeMesh('statue_chlamys_cloak', cloakGeo, matCloth));
    chlamysCloak.position.set(0.14 * S, L.shoulderY - 0.04 * H, -L.torsoD * 0.42);
    animGroup.add(chlamysCloak);
    cloakGeo.dispose();

    const sashPts = [
        [L.torsoW * 0.44, L.shoulderY - 0.06 * H, 0.34 * S],
        [0.08 * S, L.waistY + L.torsoH * 0.56, L.torsoD * 0.54],
        [-L.torsoW * 0.44, L.waistY + 0.18 * H, 0.32 * S]
    ];
    const chestSash = makeMesh('statue_diagonal_sash', makeTaperedTube(sashPts, [0.16 * S, 0.18 * S, 0.15 * S], 10, 8, { profile: 'strap', capEnds: true }), matCloth);
    const fibulaClasp = makeMesh('statue_shoulder_fibula', new THREE.SphereGeometry(0.14 * S, 10, 8), matBronze);
    fibulaClasp.position.set(L.torsoW * 0.42, L.shoulderY - 0.04 * H, 0.38 * S);
    animGroup.add(chestSash, fibulaClasp);

    // Sculpted Head, Heroic Beard & Crested Corinthian War-Helm
    const neck = makeMesh('statue_neck', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.28 * H], [0, 0.28 * H]], 10), matMarble);
    neck.position.set(0, L.shoulderY - 0.06 * H, 0);
    animGroup.add(neck);

    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matMarble));
    headMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(headMesh);

    const beardMesh = makeMesh(
        'statue_sculpted_beard',
        makeSmoothBlob(L.headH * 0.28, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.78 }),
        matMarble
    );
    beardMesh.position.set(0, L.headCenterY - L.headH * 0.34, L.headH * 0.22);
    animGroup.add(beardMesh);

    const helmMesh = markNamedPart(makeMesh(
        'statue_corinthian_helm',
        makeHelmetShell(L.headH, {
            style: 'combat_helm', expand: 0.085, crownExpand: 0.12, wallThick: 0.055 * S,
            faceOpenHalfWDeg: 50, faceTopElevDeg: 26, faceBotElevDeg: -32, browPeak: 0.05 * S
        }),
        matBronze
    ));
    helmMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(helmMesh);

    // Sweeping Corinthian Plume Crest (front-to-back along Z, visible from all 4 views)
    const crestPts = [
        [0.08 * S, 0.0], [0.42 * S, 0.14 * H], [0.36 * S, 0.44 * H],
        [0.02 * S, 0.56 * H], [-0.46 * S, 0.46 * H], [-0.72 * S, 0.06 * H],
        [-0.68 * S, -0.46 * H], [-0.46 * S, -0.52 * H], [-0.42 * S, -0.06 * H],
        [-0.18 * S, 0.18 * H]
    ];
    const plumeGeo = makeBeveledExtrude(crestPts, 0.14 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S });
    const helmPlume = markNamedPart(makeMesh('statue_helm_plume', plumeGeo, matCloth));
    helmPlume.position.set(0, L.headCenterY + L.headH * 0.50, 0);
    animGroup.add(helmPlume);
    plumeGeo.dispose();

    const crestHolder = makeMesh('statue_crest_holder', makeRoundedBox(0.18 * S, 0.24 * H, 0.56 * S, 0.03 * S, 1, 2.5), matDarkBronze);
    crestHolder.position.set(0, L.headCenterY + L.headH * 0.54, 0);
    animGroup.add(crestHolder);

    // Right Arm (-X) Raised Holding Grounded War-Spear
    const rHandPos = [-1.22 * S, L.shoulderY + 0.10 * H, 0.48 * S];
    const armRPts = [
        [-L.torsoW * 0.54, L.shoulderY - 0.14 * H, 0.02 * S],
        [-1.12 * S, L.shoulderY - 0.48 * H, 0.18 * S],
        rHandPos
    ];
    const armR = makeMesh('statue_arm_r', makeTaperedTube(armRPts, [0.24 * S, 0.21 * S, 0.18 * S], 12, 10, { capEnds: true }), matMarble);
    const bracerR = makeMesh('statue_bracer_r', makeTaperedTube([armRPts[1], rHandPos], [0.23 * S, 0.20 * S], 6, 10, { capEnds: true }), matBronze);
    const fistR = makeMesh('statue_fist_r', makeRoundedBox(0.26 * S, 0.28 * S, 0.28 * S, 0.08 * S, 2, 2.4), matMarble);
    fistR.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    animGroup.add(armR, bracerR, fistR);

    // Grounded Gilded War-Spear (bottom embedded into sub-plinth, zero floating)
    const spearX = rHandPos[0];
    const spearZ = rHandPos[2];
    const spearLen = (L.headCenterY + 2.35 * H) - (L.feetY - 0.06 * S);
    const spearShaftGeo = makeLatheProfile([
        [0, 0], [L.rSpear * 1.45, 0], [L.rSpear * 1.35, 0.22 * S],
        [L.rSpear, 0.34 * S], [L.rSpear, spearLen - 0.28 * S],
        [L.rSpear * 1.55, spearLen - 0.14 * S], [L.rSpear * 1.25, spearLen], [0, spearLen]
    ], 10);
    const spearShaft = markNamedPart(makeMesh('statue_war_spear_shaft', spearShaftGeo, matDarkBronze));
    spearShaft.position.set(spearX, L.feetY - 0.06 * S, spearZ);
    animGroup.add(spearShaft);
    spearShaftGeo.dispose();

    const spearTopY = L.feetY - 0.06 * S + spearLen;
    const spearBlade = markNamedPart(makeMesh('statue_war_spear_blade', bakeConvexEdgeHighlight(makeDiamondBlade(1.08 * H, 0.16 * S, 0.28 * S, 0.09 * S, 0.62)), matBronze));
    spearBlade.position.set(spearX, spearTopY - 0.06 * S, spearZ);
    const spearCross = makeMesh('statue_spear_crossguard', makeRoundedBox(0.46 * S, 0.10 * S, 0.12 * S, 0.03 * S, 1, 2.5), matBronze);
    spearCross.position.set(spearX, spearTopY - 0.08 * S, spearZ);
    animGroup.add(spearBlade, spearCross);

    // Left Arm (+X) Bracing Massive Hoplite Aegis Shield
    const lHandPos = [1.08 * S, L.waistY + L.torsoH * 0.44, 0.44 * S];
    const armLPts = [
        [L.torsoW * 0.54, L.shoulderY - 0.14 * H, 0.02 * S],
        [1.14 * S, L.waistY + L.torsoH * 0.36, 0.12 * S],
        lHandPos
    ];
    const armL = makeMesh('statue_arm_l', makeTaperedTube(armLPts, [0.24 * S, 0.21 * S, 0.18 * S], 12, 10, { capEnds: true }), matMarble);
    const bracerL = makeMesh('statue_bracer_l', makeTaperedTube([armLPts[1], lHandPos], [0.23 * S, 0.20 * S], 6, 10, { capEnds: true }), matBronze);
    animGroup.add(armL, bracerL);

    const shieldGeo = makeLatheProfile([
        [0, 0], [L.rShield, 0], [L.rShield, 0.09 * S], [L.rShield * 0.88, 0.13 * S],
        [L.rShield * 0.58, 0.22 * S], [L.rShield * 0.22, 0.28 * S], [0, 0.30 * S]
    ], 20);
    shieldGeo.rotateX(Math.PI * 0.5);
    const aegisShield = markNamedPart(makeMesh('statue_aegis_shield', bakeConvexEdgeHighlight(shieldGeo), matBronze));
    aegisShield.position.set(1.16 * S, L.waistY + L.torsoH * 0.38, 0.58 * S);
    aegisShield.rotation.set(-0.08, 0.42, 0);
    animGroup.add(aegisShield);
    shieldGeo.dispose();

    // Circular 512px Sunburst Aegis Shield Decal (clipCircle + shape: 'circle')
    const matShieldDecal = makeCanvasDecal('mat_aegis_shield_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = pal.darkBronze;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang - 0.12) * rad * 0.34, cy + Math.sin(ang - 0.12) * rad * 0.34);
            ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.78, cy + Math.sin(ang) * rad * 0.78);
            ctx2d.lineTo(cx + Math.cos(ang + 0.12) * rad * 0.34, cy + Math.sin(ang + 0.12) * rad * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.44, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('statue_shield_crest', aegisShield, matShieldDecal, [L.rShield * 1.48, L.rShield * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.014 * S, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 3. Optional Structure #1: Radiant Sun-Ray Halo Arch ----
    let roofMountY = L.headCenterY + L.headH * 1.15;
    if (L.hasRadiantHalo) {
        const haloCenterY = L.headCenterY + 0.06 * H;
        const haloZ = -0.52 * S;
        const haloPts = [];
        for (let hi = 0; hi <= 14; hi++) {
            const ang = -Math.PI * 0.18 + (hi / 14) * (Math.PI * 1.36);
            haloPts.push([Math.cos(ang) * L.rHalo, haloCenterY + Math.sin(ang) * L.rHalo, haloZ]);
        }
        const haloArch = markNamedPart(makeMesh(
            'statue_radiant_halo_arch',
            makeTaperedTube(haloPts, 0.085 * S, 20, 8, { profile: 'd_trim', capEnds: true }),
            matBronze
        ));
        animGroup.add(haloArch);

        // Twin back struts physically anchoring halo arch into torso cuirass
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `statue_halo_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.42 * S, L.shoulderY - 0.24 * H, -L.torsoD * 0.34],
                [sx * L.rHalo * 0.88, haloCenterY + 0.12 * H, haloZ],
                0.055 * S, matDarkBronze, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // 7 Radiating Bronze Sun-Rays + Localized Crown Glow Gems
        const rayGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.68 * S, 0.11 * S, 0.15 * S, 0.05 * S, 0.72));
        const gemGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);
        for (let ri = 0; ri < 7; ri++) {
            const ang = Math.PI * 0.08 + (ri / 6) * (Math.PI * 0.84);
            const rx = Math.cos(ang) * (L.rHalo - 0.04 * S);
            const ry = haloCenterY + Math.sin(ang) * (L.rHalo - 0.04 * S);
            const ray = makeMesh(`statue_halo_ray_${ri + 1}`, rayGeo, matBronze);
            ray.position.set(rx, ry, haloZ);
            ray.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(ray);

            if (ri === 1 || ri === 3 || ri === 5) {
                const gem = makeMesh(`statue_halo_gem_${ri + 1}`, gemGeo, matGlow, false);
                gem.position.set(Math.cos(ang) * (L.rHalo + 0.02 * S), haloCenterY + Math.sin(ang) * (L.rHalo + 0.02 * S), haloZ + 0.06 * S);
                animGroup.add(gem);
            }
        }
        rayGeo.dispose(); gemGeo.dispose();
        roofMountY = Math.max(roofMountY, haloCenterY + L.rHalo + 0.72 * S);
    }

    // ---- 4. Optional Structure #2: Twin Flaming Braziers + Asymmetric Arena Banner ----
    if (L.hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.74, 0], [L.rBowl * 0.62, 0.16 * S],
            [L.rBowl * 0.34, 0.32 * S], [L.rBowl * 0.30, 0.88 * S],
            [L.rBowl * 0.88, 1.06 * S], [L.rBowl, 1.24 * S],
            [L.rBowl * 0.78, 1.26 * S], [0, 1.08 * S]
        ], 12);
        const flameGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.92 });
        for (const [bi, xRatio] of [[1, 0.76], [2, -0.76]]) {
            const brazier = markNamedPart(makeMesh(`arena_brazier_${bi}`, bowlGeo, matDarkBronze));
            placeOnPlinth(brazier, plinthBase, { xRatio, zRatio: 0.76, margin: 0.30 * S, embed: 0.03 * S });
            animGroup.add(brazier);

            const flame = makeMesh(`arena_brazier_flame_${bi}`, flameGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 1.28 * S, brazier.position.z);
            animGroup.add(flame);
        }
        bowlGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetric Accent #2: Gladiator Victory Standard on right-rear plinth corner
        const poleH = 4.25 * S;
        const poleGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.18 * S, 0.24 * S], [0.065 * S, 0.36 * S],
            [0.055 * S, poleH - 0.18 * S], [0.12 * S, poleH], [0, poleH]
        ], 10);
        const bannerPole = markNamedPart(makeMesh('arena_standard_pole', poleGeo, matBronze));
        placeOnPlinth(bannerPole, plinthBase, { xRatio: -0.76, zRatio: -0.68, margin: 0.30 * S, embed: 0.04 * S });
        animGroup.add(bannerPole);
        poleGeo.dispose();

        const bx = bannerPole.position.x;
        const by = bannerPole.position.y;
        const bz = bannerPole.position.z;
        const crossBar = makeMesh('arena_standard_crossbar', makeRoundedBox(1.12 * S, 0.09 * S, 0.09 * S, 0.025 * S, 1, 2.5), matBronze);
        crossBar.position.set(bx, by + poleH - 0.38 * S, bz);
        animGroup.add(crossBar);

        const bannerGeo = makeSubdividedSheet(0.92 * S, 2.15 * S, 0.04 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.14 * S, pleatAmp: 0.035 * S, pleatCount: 4, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('arena_standard_banner', bannerGeo, matCloth));
        bannerCloth.position.set(bx, by + poleH - 0.40 * S, bz + 0.03 * S);
        animGroup.add(bannerCloth);
        bannerGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.baseH + L.midH, L.baseD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_arena_pedestal',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.pedTopY * 0.5, 0],
        halfExtents: [L.baseW * 0.5, L.pedTopY * 0.5, L.baseD * 0.5],
        layer: 'architecture'
    });
    const figH = roofMountY - L.pedTopY;
    addCollider({
        name: 'col_arena_statue_figure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.pedTopY + figH * 0.5, 0],
        halfExtents: [1.65 * S, figH * 0.5, 1.35 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}