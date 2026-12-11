// Asset: fantasy_elven_crystal | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted elven marble plinth, filigree cradle, levitating mana crystal, satellite cluster, and astrolabe rings.

export const meta = {
    id: 'fantasy_elven_crystal',
    name: 'Elven Mana Crystal Spire',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['energy_core', 'rotary_runes', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fantasy', 'elven', 'crystal', 'mana', 'shrine', 'magic', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_cyan', options: ['moonlight_cyan', 'sylvan_emerald', 'starlight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.15 },
        clusterCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasRuneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonlight Spire',
            values: { colorway: 'moonlight_cyan', accentColor: '', spireHeight: 2.35, clusterCount: 5, hasRuneRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forest Shard',
            values: { colorway: 'sylvan_emerald', accentColor: '', spireHeight: 1.85, clusterCount: 3, hasRuneRings: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Arcane Obelisk',
            values: { colorway: 'starlight_amethyst', accentColor: '', spireHeight: 2.95, clusterCount: 7, hasRuneRings: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Astral Night Bloom',
            values: { colorway: 'moonlight_cyan', accentColor: '#00E5FF', spireHeight: 2.50, clusterCount: 6, hasRuneRings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Raw Sylvan Cluster',
            values: { colorway: 'sylvan_emerald', accentColor: '#56F09B', spireHeight: 2.20, clusterCount: 7, hasRuneRings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_moonwell_fountain', 'elven_archway_gate', 'elven_lantern_post', 'elven_mana_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_cyan', 'sylvan_emerald', 'starlight_amethyst'], 'moonlight_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.85, 2.95, 2.35);
    const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
    const hasRuneRings = options.hasRuneRings !== undefined ? Boolean(options.hasRuneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterCount, hasRuneRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        moonlight_cyan: {
            stone: '#E5E1D6',
            stoneDark: '#B8B6AE',
            moss: '#4D9458',
            bark: '#8E7B68',
            gold: '#D8AE52',
            crystal: '#67E2F8',
            satCrystal: '#38B8DC',
            glow: '#00E5FF',
            plaqueBg: '#2B3E4D'
        },
        sylvan_emerald: {
            stone: '#E6E2D3',
            stoneDark: '#ABA89B',
            moss: '#468E49',
            bark: '#7D664D',
            gold: '#D4A24C',
            crystal: '#62F0A8',
            satCrystal: '#2DC47E',
            glow: '#46FF9A',
            plaqueBg: '#254234'
        },
        starlight_amethyst: {
            stone: '#E4DFEA',
            stoneDark: '#ABA4B8',
            moss: '#528A6C',
            bark: '#74667A',
            gold: '#DFB664',
            crystal: '#C87BFF',
            satCrystal: '#984CE0',
            glow: '#E066FF',
            plaqueBg: '#3A284E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 1.22 * S,
        moundH: 0.22 * S,
        rTier1: 0.98 * S,
        tier1H: 0.34 * S,
        rTier2: 0.74 * S,
        tier2H: 0.22 * S,
        rCollar: 0.78 * S,
        collarH: 0.08 * S,
        spireH: spireHeight * S,
        rCore: 0.31 * S,
        coreTopH: spireHeight * 0.44 * S,
        coreBotH: spireHeight * 0.22 * S,
        coreY: (0.22 + 0.34 + 0.22) * S + spireHeight * 0.36 * S,
        rRingOuter: 0.74 * S,
        rRingInner: 0.56 * S,
        clusterCount,
        hasRuneRings
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_elven_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matMoss = makeMat('mat_elven_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02
    });
    const matBark = makeMat('mat_elven_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCrystalShell = makeMat('mat_elven_crystal_shell', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });
    const matCrystalSat = makeMat('mat_elven_crystal_sat', 'secondary_trim', {
        color: pal.satCrystal,
        roughness: 0.18,
        metalness: 0.16,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.52 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.52,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_elven_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });

    const matPlaqueDecal = makeCanvasDecal('mat_elven_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.plaqueBg,
            primaryColor: pal.gold,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_stone_dark) matByName.mat_elven_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_elven_moss) matByName.mat_elven_moss.color.set(p.moss);
        if (matByName.mat_elven_bark) matByName.mat_elven_bark.color.set(p.bark);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_crystal_shell) {
            matByName.mat_elven_crystal_shell.color.set(p.crystal);
            setDayEmissive(matByName.mat_elven_crystal_shell, g, 0.10);
            setNightEmissive(matByName.mat_elven_crystal_shell, g, 0.45);
        }
        if (matByName.mat_elven_crystal_sat) {
            matByName.mat_elven_crystal_sat.color.set(p.satCrystal);
            setDayEmissive(matByName.mat_elven_crystal_sat, g, 0.12);
            setNightEmissive(matByName.mat_elven_crystal_sat, g, 0.52);
        }
        if (matByName.mat_elven_core) {
            matByName.mat_elven_core.color.set(g);
            setDayEmissive(matByName.mat_elven_core, g, 0.48);
            setNightEmissive(matByName.mat_elven_core, g, 1.65);
        }
        if (matByName.mat_elven_plaque_decal) {
            setDayEmissive(matByName.mat_elven_plaque_decal, g, 0.08);
            setNightEmissive(matByName.mat_elven_plaque_decal, g, 0.55);
        }
    });

    // ---- 1. Grounded Stepped Elven Plinth & Mossy Dais ----
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound, 0],
        [L.rMound * 0.98, L.moundH * 0.42],
        [L.rMound * 0.89, L.moundH * 0.88],
        [L.rMound * 0.84, L.moundH],
        [0, L.moundH]
    ], 16);
    const moundMesh = markNamedPart(makeMesh('elven_base_mound', moundGeo, matStoneDark));
    animGroup.add(moundMesh);

    const tier1BaseY = L.moundH - 0.02 * S;
    const tier1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rTier1, 0],
        [L.rTier1 * 0.97, L.tier1H * 0.18],
        [L.rTier1 * 0.90, L.tier1H * 0.84],
        [L.rTier1 * 0.84, L.tier1H],
        [0, L.tier1H]
    ], 8)), 0.12);
    const tier1Mesh = markNamedPart(makeMesh('elven_plinth_tier1', tier1Geo, matStone));
    tier1Mesh.position.y = tier1BaseY;
    tier1Mesh.rotation.y = Math.PI / 8;
    animGroup.add(tier1Mesh);

    const tier2BaseY = tier1BaseY + L.tier1H - 0.02 * S;
    const tier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rTier2, 0],
        [L.rTier2 * 0.96, L.tier2H * 0.25],
        [L.rTier2 * 0.88, L.tier2H * 0.82],
        [L.rTier2 * 0.80, L.tier2H],
        [0, L.tier2H]
    ], 8)), 0.12);
    const tier2Mesh = markNamedPart(makeMesh('elven_plinth_tier2', tier2Geo, matStone));
    tier2Mesh.position.y = tier2BaseY;
    tier2Mesh.rotation.y = Math.PI / 8;
    animGroup.add(tier2Mesh);

    const collarY = tier2BaseY + L.tier2H - 0.025 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTier2 * 0.62, 0],
        [L.rCollar, 0.015 * S],
        [L.rCollar * 1.03, L.collarH * 0.52],
        [L.rCollar * 0.94, L.collarH],
        [L.rTier2 * 0.60, L.collarH * 0.88],
        [L.rTier2 * 0.62, 0]
    ], 16), 0.14);
    const collarMesh = markNamedPart(makeMesh('elven_brass_collar', collarGeo, matGold));
    collarMesh.position.y = collarY;
    animGroup.add(collarMesh);

    const focalBowlGeo = makeLatheProfile([
        [0, 0],
        [L.rTier2 * 0.56, 0],
        [L.rTier2 * 0.50, 0.055 * S],
        [L.rTier2 * 0.34, 0.075 * S],
        [0, 0.075 * S]
    ], 12);
    const focalBowl = makeMesh('elven_mana_well', focalBowlGeo, matCore, false);
    focalBowl.position.y = tier2BaseY + L.tier2H - 0.01 * S;
    animGroup.add(focalBowl);

    // Front & Back Carved Rune Tablets (front_34 + back_34 visual anchors)
    const plaqueFrameGeo = makeRecessedPanel(0.46 * S, 0.28 * S, 0.11 * S, 0.045 * S, 0.045 * S, 0.012 * S);
    for (const [tag, faceDir, rotY] of [['front', '+z', 0], ['back', '-z', Math.PI]]) {
        const frame = markNamedPart(makeMesh(`elven_rune_tablet_${tag}`, plaqueFrameGeo, matStone));
        frame.rotation.y = rotY;
        mountOnBounds(frame, tier1Mesh, faceDir, 0.045 * S, [0, -0.01 * S, 0], animGroup);
        mountSurfaceDecal(`elven_filigree_plaque_${tag}`, frame, matPlaqueDecal, [0.34 * S, 0.18 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.045 * S,
            surfaceOffset: 0.0045 * S,
            parent: frame
        });
    }
    plaqueFrameGeo.dispose();

    // 4 Sweeping Golden Filigree Cradle Prongs
    const prongBaseY = collarY + L.collarH * 0.45;
    const prongPeakY = L.coreY + L.coreTopH * 0.18;
    const gemOrbGeo = makeLatheProfile([
        [0, -0.045 * S],
        [0.042 * S, -0.015 * S],
        [0.042 * S, 0.015 * S],
        [0, 0.045 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rStart = L.rCollar * 0.88;
        const rMid = L.rCollar * 1.12;
        const rTip = L.rCore * 1.55;
        const pts = [
            [c * rStart, prongBaseY - 0.03 * S, s * rStart],
            [c * (rStart + 0.08 * S), prongBaseY + (prongPeakY - prongBaseY) * 0.30, s * (rStart + 0.08 * S)],
            [c * rMid, prongBaseY + (prongPeakY - prongBaseY) * 0.68, s * rMid],
            [c * rTip, prongPeakY, s * rTip]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [0.055 * S, 0.048 * S, 0.038 * S, 0.020 * S], 18, 8, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [c, 0.25, s]
        }), 0.12);
        const prong = markNamedPart(makeMesh(`elven_cradle_prong_${i + 1}`, prongGeo, matGold));
        animGroup.add(prong);

        const tipGem = makeMesh(`elven_prong_gem_${i + 1}`, gemOrbGeo, matCore, false);
        tipGem.position.set(c * (rMid * 0.98), prongBaseY + (prongPeakY - prongBaseY) * 0.72, s * (rMid * 0.98));
        animGroup.add(tipGem);
    }
    gemOrbGeo.dispose();

    // ---- 2. Levitating Primary Elven Mana Crystal (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    }));

    const coreShellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreBotH],
        [L.rCore * 0.68, -L.coreBotH * 0.42],
        [L.rCore, 0.04 * S],
        [L.rCore * 0.86, L.coreTopH * 0.56],
        [L.rCore * 0.34, L.coreTopH * 0.86],
        [0, L.coreTopH]
    ], 7)), 0.18);
    const coreShell = markNamedPart(makeMesh('elven_crystal_core', coreShellGeo, matCrystalShell));
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    const innerHeartGeo = makeFaceted(makeLatheProfile([
        [0, -L.coreBotH * 0.62],
        [L.rCore * 0.46, -0.02 * S],
        [L.rCore * 0.42, L.coreTopH * 0.44],
        [0, L.coreTopH * 0.74]
    ], 6));
    const innerHeart = markNamedPart(makeMesh('elven_crystal_inner_heart', innerHeartGeo, matCore, false));
    innerHeart.userData.allowFloat = true;
    corePivot.add(innerHeart);

    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.72, -L.coreBotH * 0.36],
        [L.rCore * 1.04, -L.coreBotH * 0.20],
        [L.rCore * 1.08, -L.coreBotH * 0.06],
        [L.rCore * 0.96, 0.02 * S],
        [L.rCore * 0.72, -L.coreBotH * 0.36]
    ], 7), 0.14);
    const coreGirdle = markNamedPart(makeMesh('elven_crystal_girdle', girdleGeo, matGold));
    coreGirdle.userData.allowFloat = true;
    corePivot.add(coreGirdle);

    // ---- 3. Grounded Satellite Crystal Cluster (clusterCount = 3..7) ----
    const satBaseY = tier2BaseY + L.tier2H - 0.06 * S;
    for (let i = 0; i < L.clusterCount; i++) {
        const ang = (i / L.clusterCount) * Math.PI * 2 + 0.18;
        const rPlace = L.rTier2 * (0.56 + (i % 2) * 0.14);
        const satH = (0.48 + (i % 3) * 0.17 + rand() * 0.08) * S;
        const rSat = (0.105 + (i % 2) * 0.028) * S;
        const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.06 * S],
            [rSat * 0.92, 0.04 * S],
            [rSat, satH * 0.42],
            [rSat * 0.78, satH * 0.76],
            [0, satH]
        ], 6)), 0.14);
        const sat = markNamedPart(makeMesh(`elven_sat_crystal_${i + 1}`, satGeo, matCrystalSat));
        sat.position.set(Math.cos(ang) * rPlace, satBaseY, Math.sin(ang) * rPlace);
        const tiltAmt = 0.16 + (i % 3) * 0.07;
        sat.rotation.set(Math.sin(ang) * tiltAmt, -ang, -Math.cos(ang) * tiltAmt);
        animGroup.add(sat);
    }

    // ---- 4. Mossy Diorama Stones, Cloud-Puff Moss & Hero Asymmetry ----
    const mossPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15 });
    const mossSpots = [
        [0.64 * S, L.moundH + 0.03 * S, 0.62 * S, 1.05],
        [-0.70 * S, L.moundH + 0.02 * S, 0.54 * S, 0.92],
        [0.58 * S, L.moundH + 0.02 * S, -0.66 * S, 1.12],
        [-0.62 * S, L.moundH + 0.03 * S, -0.60 * S, 0.96],
        [0.44 * S, tier2BaseY + L.tier2H * 0.25, -0.48 * S, 0.74]
    ];
    for (const [idx, [mx, my, mz, ms]] of mossSpots.entries()) {
        const puff = makeMesh(`elven_moss_tuft_${idx + 1}`, mossPuffGeo, matMoss);
        puff.position.set(mx, my, mz);
        puff.scale.setScalar(ms);
        animGroup.add(puff);
    }
    mossPuffGeo.dispose();

    // Hero Asymmetry 1: Ancient Twisted Elven Vine climbing left-rear (-X, -Z)
    const vinePts = [
        [-L.rMound * 0.76, 0.04 * S, -L.rMound * 0.36],
        [-L.rTier1 * 0.96, tier1BaseY + L.tier1H * 0.55, -L.rTier1 * 0.30],
        [-L.rTier2 * 0.98, tier2BaseY + L.tier2H * 0.85, -L.rTier2 * 0.10],
        [-L.rCollar * 0.96, collarY + L.collarH + 0.22 * S, 0.16 * S],
        [-L.rCollar * 0.78, collarY + L.collarH + 0.44 * S, 0.30 * S]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.068 * S, 0.056 * S, 0.044 * S, 0.030 * S, 0.016 * S], 20, 8, { profile: 'round' });
    const vineMesh = markNamedPart(makeMesh('elven_asymmetric_vine', vineGeo, matBark));
    animGroup.add(vineMesh);

    const blossomGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.10 });
    for (const [bi, bp] of [
        [1, [-L.rCollar * 0.94, collarY + L.collarH + 0.24 * S, 0.18 * S]],
        [2, [-L.rCollar * 0.78, collarY + L.collarH + 0.45 * S, 0.31 * S]]
    ]) {
        const bud = makeMesh(`elven_mana_blossom_${bi}`, blossomGeo, matCore, false);
        bud.position.set(bp[0], bp[1], bp[2]);
        animGroup.add(bud);
    }
    blossomGeo.dispose();

    // Hero Asymmetry 2: Tilted Miniature Runic Waystone on front-right (+X, +Z) inside plinth bounds
    const steleH = 0.54 * S;
    const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, steleH, 0.14 * S, 0.03 * S, 2, 2.4, 0.82), 0.10);
    const steleMesh = markNamedPart(makeMesh('elven_waystone_stele', steleGeo, matStone));
    steleMesh.position.set(L.rMound * 0.62, L.moundH + steleH * 0.42, L.rMound * 0.46);
    steleMesh.rotation.set(0.06, -0.52, -0.09);
    animGroup.add(steleMesh);

    const steleGem = makeMesh('elven_waystone_gem', makeLatheProfile([
        [0, -0.05 * S], [0.035 * S, 0], [0, 0.05 * S]
    ], 6), matCore, false);
    mountOnBounds(steleGem, steleMesh, '+z', 0.012 * S, [0, 0.04 * S, 0], steleMesh);

    // ---- 5. Kinetic Filigree Astrolabe Rings & Orbiting Shards (hasRuneRings) ----
    if (L.hasRuneRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y' }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.22, 0, -0.14] });

        const outerRingPts = [];
        for (let k = 0; k < 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            outerRingPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerRingPts, 0.026 * S, 32, 8, {
            closed: true,
            profile: 'd_trim',
            aspect: 1.65,
            normalHint: [0, 1, 0]
        }), 0.14);
        const outerRingMesh = markNamedPart(makeMesh('elven_astrolabe_ring_outer', outerRingGeo, matGold));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);

        const finialGeo = makeFaceted(makeLatheProfile([
            [0, -0.065 * S], [0.042 * S, 0], [0, 0.065 * S]
        ], 6));
        for (let f = 0; f < 4; f++) {
            const fa = (f * Math.PI) * 0.5;
            const fin = makeMesh(`elven_ring_finial_${f + 1}`, finialGeo, matGold);
            fin.position.set(Math.cos(fa) * L.rRingOuter, 0, Math.sin(fa) * L.rRingOuter);
            fin.userData.allowFloat = true;
            ringOuterOffset.add(fin);
        }
        finialGeo.dispose();

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY + 0.14 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        }));
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.18, 0, 0.20] });

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.14 * S],
            [0.055 * S, -0.02 * S],
            [0.046 * S, 0.08 * S],
            [0, 0.18 * S]
        ], 6)), 0.16);
        for (let k = 0; k < 3; k++) {
            const sa = (k / 3) * Math.PI * 2;
            const shard = markNamedPart(makeMesh(`elven_orbit_shard_${k + 1}`, shardGeo, matCrystalShell));
            shard.position.set(Math.cos(sa) * L.rRingInner, (k - 1) * 0.06 * S, Math.sin(sa) * L.rRingInner);
            shard.rotation.set(0.14, -sa, 0.18);
            shard.userData.allowFloat = true;
            ringInnerOffset.add(shard);
        }
        shardGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.moundH, L.rMound + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('roof_mount', corePivot, [0, L.coreTopH + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([moundMesh, tier1Mesh, tier2Mesh], {
        name: 'col_elven_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider(corePivot, {
        name: 'col_elven_crystal_core',
        type: 'capsule',
        parentNode: corePivot,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}