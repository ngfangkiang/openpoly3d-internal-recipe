// Asset: sending_gate_stone_arch | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental Elven Stone Arch Sending Gate with rune dais, core_pivot crystal, and toggleable portal vortex & braziers.
export const meta = {
    id: 'sending_gate_stone_arch',
    name: 'Sending Gate Stone Arch',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'portal_gate', 'arcane_beacon', 'equippable_sockets'],
    sceneTags: ['portal', 'sending_gate', 'stone_arch', 'elven', 'fantasy', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_cyan', options: ['moonstone_cyan', 'mossy_emerald', 'obsidian_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasBraziersAndSpire: { type: 'boolean', group: 'structure', default: true },
        hasPortalVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Sending Gate', values: { colorway: 'moonstone_cyan', accentColor: '', archSpan: 3.2, hasBraziersAndSpire: true, hasPortalVortex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wayfarer Shrine Arch', values: { colorway: 'mossy_emerald', accentColor: '', archSpan: 2.6, hasBraziersAndSpire: false, hasPortalVortex: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Grand Gate', values: { colorway: 'moonstone_cyan', accentColor: '', archSpan: 3.8, hasBraziersAndSpire: true, hasPortalVortex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Astral Rift', values: { colorway: 'obsidian_amethyst', accentColor: '#00E5FF', archSpan: 3.5, hasBraziersAndSpire: true, hasPortalVortex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormant Ruin Arch', values: { colorway: 'mossy_emerald', accentColor: '#FF9E2C', archSpan: 2.9, hasBraziersAndSpire: true, hasPortalVortex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_waystone_obelisk', 'arcane_focus_pedestal', 'ancient_ruin_brazier', 'mossy_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, makeShockwaveRingGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, makeVfxAlphaGradient,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_cyan', 'mossy_emerald', 'obsidian_amethyst'], 'moonstone_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const hasBraziersAndSpire = options.hasBraziersAndSpire !== undefined ? Boolean(options.hasBraziersAndSpire) : true;
    const hasPortalVortex = options.hasPortalVortex !== undefined ? Boolean(options.hasPortalVortex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasBraziersAndSpire, hasPortalVortex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        moonstone_cyan: { stone: '#8B95A3', stoneDark: '#5B6472', brass: '#D4A24C', moss: '#4E9A4E', crystal: '#8FD3F4', glow: '#00E5FF' },
        mossy_emerald: { stone: '#7C857E', stoneDark: '#525C56', brass: '#C99642', moss: '#3B8C5A', crystal: '#7FE3B2', glow: '#38F2A6' },
        obsidian_amethyst: { stone: '#585B68', stoneDark: '#3A3E4A', brass: '#D8AC5A', moss: '#4A6E5C', crystal: '#C49BFF', glow: '#D05BFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rArchInner = (archSpan * 0.5) * S;
    const archRingThick = 0.62 * S;
    const rArchOuter = rArchInner + archRingThick;
    const pillarW = 0.78 * S;
    const pillarD = 0.96 * S;
    const pillarX = rArchInner + pillarW * 0.42;
    const plinthH = 0.28 * S;
    const tier2H = 0.18 * S;
    const deckY = plinthH + tier2H - 0.015 * S;
    const pillarH = 2.65 * S;
    const springY = deckY + pillarH;
    const archPeakLift = 0.44 * S;
    const archCrownY = springY + rArchOuter + archPeakLift;

    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.8) * S,
        plinthH,
        plinthD: 3.35 * S,
        tier2W: (archSpan + 2.08) * S,
        tier2H,
        tier2D: 2.55 * S,
        deckY,
        pillarW,
        pillarD,
        pillarH,
        pillarX,
        rArchInner,
        rArchOuter,
        archRingThick,
        archDepth: 0.78 * S,
        springY,
        archPeakLift,
        archCrownY,
        portalCenterY: deckY + (springY - deckY) * 0.54 + rArchInner * 0.34,
        rMedallion: Math.min(rArchInner * 0.84, 1.05 * S),
        hasBraziersAndSpire,
        hasPortalVortex
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder?.primary ?? 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'secondary_trim', {
        color: pal.stoneDark,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_gate_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.02
    });
    const matCrystal = makeMat('mat_gate_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.18,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    const matEmissive = makeMat('mat_gate_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const portalTex = makeVfxAlphaGradient('rune_ring', {
        size: 256,
        wrap: 'repeat',
        colorRamp: ['#FFFFFF', glowHex, '#2F6FD6', '#102038']
    });
    const matPortal = makeMat('mat_gate_portal', 'emissive_core', {
        color: glowHex,
        map: portalTex,
        transparent: true,
        opacity: nightMode ? 0.86 : 0.64,
        depthWrite: false,
        side: THREE.DoubleSide,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matPortal, { scrollUV: [0.06, 0.10], pulseHz: 0.75, pulseAmpRange: [0.72, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_moss) matByName.mat_gate_moss.color.set(p.moss);
        if (matByName.mat_gate_crystal) {
            matByName.mat_gate_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_gate_crystal, g, 0.22);
            setNightEmissive(matByName.mat_gate_crystal, g, 0.85);
        }
        if (matByName.mat_gate_emissive) {
            matByName.mat_gate_emissive.color.set(g);
            setDayEmissive(matByName.mat_gate_emissive, g, 0.38);
            setNightEmissive(matByName.mat_gate_emissive, g, 1.65);
        }
        if (matByName.mat_gate_portal) {
            matByName.mat_gate_portal.color.set(g);
            setDayEmissive(matByName.mat_gate_portal, g, 0.55);
            setNightEmissive(matByName.mat_gate_portal, g, 1.55);
        }
    });

    // 1. Stepped Stone Dais, Stairs & Threshold Rune Medallion
    const daisBase = markNamedPart(makeMesh('gate_dais_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45)), matStoneDark));
    daisBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(daisBase);

    const daisUpper = markNamedPart(makeMesh('gate_dais_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, 2.45)), matStone));
    daisUpper.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.015 * S, 0);
    animGroup.add(daisUpper);

    const stairW1 = L.rArchInner * 1.48;
    const stairW2 = L.rArchInner * 1.72;
    const stairD = 0.36 * S;
    const stepTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(stairW1, L.tier2H * 0.62, stairD, 0.03 * S, 2, 2.5));
    const stepBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(stairW2, L.plinthH * 0.52, stairD * 0.92, 0.03 * S, 2, 2.5));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const s1 = makeMesh(`gate_step_upper_${tag}`, stepTopGeo, matStone);
        s1.position.set(0, L.plinthH + L.tier2H * 0.31 - 0.015 * S, sz * (L.tier2D * 0.5 + stairD * 0.42));
        const s2 = makeMesh(`gate_step_lower_${tag}`, stepBotGeo, matStoneDark);
        s2.position.set(0, L.plinthH * 0.26, sz * (L.plinthD * 0.5 + stairD * 0.34));
        animGroup.add(s1, s2);
    }
    stepTopGeo.dispose();
    stepBotGeo.dispose();

    const medH = 0.055 * S;
    const medGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, medH * 0.55],
        [L.rMedallion * 0.94, medH],
        [0, medH]
    ], 24);
    const floorMedallion = markNamedPart(makeMesh('gate_threshold_medallion', medGeo, matStoneDark));
    floorMedallion.position.set(0, L.deckY - 0.012 * S, 0);
    animGroup.add(floorMedallion);

    const floorRuneMat = makeCanvasDecal('mat_gate_floor_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    const medDecalSize = L.rMedallion * 2 * 0.84;
    mountSurfaceDecal('gate_threshold_rune_decal', floorMedallion, floorRuneMat, [medDecalSize, medDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 2. Twin Sculpted Stone Pillars, Buttresses, Brass Collars & Recessed Rune Channels
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.24 * S, 0.34 * S, L.pillarD + 0.24 * S, 0.06 * S, 2, 2.45));
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.07 * S, 2, 2.4, 0.88));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.22 * S, 0.28 * S, L.pillarD + 0.20 * S, 0.05 * S, 2, 2.45));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.06 * S, 0.12 * S, L.pillarD + 0.06 * S, 0.025 * S, 2, 2.5));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.56, L.pillarH * 0.62, 0.46 * S, 0.05 * S, 2, 2.45, 0.68));
    const runeNicheGeo = makeRecessedPanel(0.28 * S, L.pillarH * 0.56, 0.14 * S, 0.05 * S, 0.08 * S, 0.015 * S);
    const runeStripGeo = makeRoundedBox(0.10 * S, L.pillarH * 0.44, 0.03 * S, 0.01 * S, 1, 2.5);

    const pillarNodesL = [];
    const pillarNodesR = [];
    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pillarX;
        const foot = makeMesh(`gate_pillar_foot_${tag}`, footGeo, matStoneDark);
        foot.position.set(px, L.deckY + 0.15 * S, 0);

        const shaft = markNamedPart(makeMesh(`gate_pillar_shaft_${tag}`, shaftGeo, matStone));
        shaft.position.set(px, L.deckY + L.pillarH * 0.5 - 0.02 * S, 0);

        const cap = markNamedPart(makeMesh(`gate_pillar_cap_${tag}`, capGeo, matStoneDark));
        cap.position.set(px, L.springY - 0.04 * S, 0);

        const bandLow = makeMesh(`gate_pillar_band_low_${tag}`, bandGeo, matBrass);
        bandLow.position.set(px, L.deckY + 0.46 * S, 0);
        const bandHigh = makeMesh(`gate_pillar_band_high_${tag}`, bandGeo, matBrass);
        bandHigh.position.set(px, L.springY - 0.28 * S, 0);
        bandHigh.scale.set(0.92, 1, 0.92);

        const buttress = makeMesh(`gate_pillar_buttress_${tag}`, buttressGeo, matStoneDark);
        buttress.position.set(px, L.deckY + L.pillarH * 0.30, -(L.pillarD * 0.5 + 0.16 * S));

        animGroup.add(foot, shaft, cap, bandLow, bandHigh, buttress);
        const bucket = sx > 0 ? pillarNodesL : pillarNodesR;
        bucket.push(foot, shaft, cap, buttress);

        const taperAtMid = 1 - 0.12 * 0.5;
        const wallZMid = L.pillarD * 0.5 * taperAtMid;
        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`gate_rune_niche_${tag}_${fTag}`, runeNicheGeo, matStoneDark);
            niche.position.set(px, L.deckY + L.pillarH * 0.50, sz * (wallZMid + 0.065 * S));
            if (sz < 0) niche.rotation.y = Math.PI;
            const vein = makeMesh(`gate_rune_vein_${tag}_${fTag}`, runeStripGeo, matEmissive, false);
            vein.position.set(px, L.deckY + L.pillarH * 0.50, sz * (wallZMid + 0.08 * S));
            animGroup.add(niche, vein);
        }
    }
    footGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); bandGeo.dispose();
    buttressGeo.dispose(); runeNicheGeo.dispose(); runeStripGeo.dispose();

    // 3. Sculpted Pointed Elven Stone Arch Ring, Radial Voussoirs & Hero Keystone
    const archSegs = 18;
    const archPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        const lift = Math.pow(Math.sin(a), 1.65) * L.archPeakLift;
        archPts.push([Math.cos(a) * L.rArchOuter, Math.sin(a) * L.rArchOuter + lift]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const a = (i / archSegs) * Math.PI;
        const lift = Math.pow(Math.sin(a), 1.65) * (L.archPeakLift * 0.82);
        archPts.push([Math.cos(a) * L.rArchInner, Math.sin(a) * L.rArchInner + lift]);
    }
    const archGeo = makeBeveledExtrude(archPts, L.archDepth, 0.04 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.24
    });
    const archMesh = markNamedPart(makeMesh('gate_stone_arch_ring', archGeo, matStone));
    archMesh.position.set(0, L.springY - 0.08 * S, 0);
    animGroup.add(archMesh);

    const vousGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.56 * S, L.archDepth + 0.12 * S, 0.045 * S, 2, 2.45));
    for (let v = 0; v < 7; v++) {
        if (v === 3) continue;
        const t = (v + 0.5) / 7;
        const a = 0.14 * Math.PI + t * 0.72 * Math.PI;
        const rMid = (L.rArchInner + L.rArchOuter) * 0.5 + 0.03 * S;
        const lift = Math.pow(Math.sin(a), 1.65) * (L.archPeakLift * 0.94);
        const vx = Math.cos(a) * rMid;
        const vy = L.springY - 0.08 * S + Math.sin(a) * rMid + lift;
        const vous = makeMesh(`gate_voussoir_${v + 1}`, vousGeo, matStoneDark);
        vous.position.set(vx, vy, 0);
        vous.rotation.z = a - Math.PI * 0.5 + (rand() - 0.5) * 0.04;
        animGroup.add(vous);
    }
    vousGeo.dispose();

    const keystoneH = 0.88 * S;
    const keystoneW = 0.68 * S;
    const keystoneD = L.archDepth + 0.24 * S;
    const keystone = markNamedPart(makeMesh('gate_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(keystoneW, keystoneH, keystoneD, 0.06 * S, 2, 2.4, 1.14)), matStoneDark));
    keystone.position.set(0, L.archCrownY - 0.16 * S, 0);
    animGroup.add(keystone);

    const sigilMat = makeCanvasDecal('mat_gate_keystone_sigil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });
    for (const face of ['+z', '-z']) {
        mountSurfaceDecal(`gate_keystone_sigil_${face === '+z' ? 'f' : 'b'}`, keystone, sigilMat, [0.44 * S, 0.44 * S], {
            face, surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    const crownGemGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.16 * S, 0.14 * S], [0.19 * S, 0.30 * S], [0, 0.48 * S]
    ], 6));
    const crownGem = makeMesh('gate_keystone_crystal', crownGemGeo, matCrystal);
    crownGem.position.set(0, L.archCrownY + 0.18 * S, 0);
    animGroup.add(crownGem);

    // 4. Energy Core Pivot (Standard core_pivot) & Optional Sending Portal Vortex
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
    });

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.34 * S], [0.18 * S, -0.06 * S], [0.22 * S, 0.08 * S], [0, 0.38 * S]
    ], 6));
    const coreCrystal = markNamedPart(makeMesh('sending_core_crystal', coreCrystalGeo, matCrystal));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreHaloGeo = makeLatheProfile([
        [0.29 * S, -0.025 * S], [0.34 * S, 0], [0.29 * S, 0.025 * S], [0.25 * S, 0], [0.29 * S, -0.025 * S]
    ], 16);
    const coreHalo = makeMesh('sending_core_ring', coreHaloGeo, matBrass);
    coreHalo.rotation.x = 0.42;
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreHalo);

    if (L.hasPortalVortex) {
        const rPortalOuter = L.rArchInner * 0.90;
        const rPortalMid = L.rArchInner * 0.56;
        const outerVortex = markNamedPart(makeMesh('portal_vortex_outer', makeShockwaveRingGeo(rPortalMid * 0.72, rPortalOuter, 0.02 * S, { radialSeg: 28, ringSeg: 4, waveCount: 6, waveAmp: 0.02 * S, vfxFadeEnds: true }), matPortal, false));
        outerVortex.position.set(0, L.portalCenterY, 0);
        outerVortex.rotation.x = Math.PI * 0.5;
        outerVortex.userData.allowFloat = true;
        animGroup.add(outerVortex);

        const innerVortex = makeMesh('portal_vortex_inner', makeShockwaveRingGeo(0.24 * S, rPortalMid * 0.95, 0.02 * S, { radialSeg: 24, ringSeg: 3, waveCount: 4, waveAmp: 0.015 * S, vfxFadeEnds: true }), matPortal, false);
        innerVortex.position.set(0, L.portalCenterY, 0.02 * S);
        innerVortex.rotation.x = Math.PI * 0.5;
        innerVortex.userData.allowFloat = true;
        animGroup.add(innerVortex);

        const astrolabePts = [];
        const astroSegs = 24;
        const rAstroOut = rPortalOuter * 0.94;
        const rAstroIn = rAstroOut - 0.09 * S;
        for (let i = 0; i <= astroSegs; i++) {
            const a = (i / astroSegs) * Math.PI * 2;
            astrolabePts.push([Math.cos(a) * rAstroOut, Math.sin(a) * rAstroOut]);
        }
        const astrolabeHole = [];
        for (let i = astroSegs; i >= 0; i--) {
            const a = (i / astroSegs) * Math.PI * 2;
            astrolabeHole.push([Math.cos(a) * rAstroIn, Math.sin(a) * rAstroIn]);
        }
        const astroGeo = makeBeveledExtrude(astrolabePts, 0.06 * S, 0.012 * S, { axis: 'z', holes: [astrolabeHole], bevelSegments: 1 });
        const astrolabe = markNamedPart(makeMesh('portal_astrolabe_ring', astroGeo, matBrass));
        astrolabe.position.set(0, L.portalCenterY, 0);
        astrolabe.userData.allowFloat = true;
        animGroup.add(astrolabe);

        const shardGeo = makeFaceted(makeLatheProfile([
            [0, -0.14 * S], [0.065 * S, 0], [0, 0.16 * S]
        ], 5));
        for (const sgn of [-1, 1]) {
            const shard = makeMesh(`portal_orbit_shard_${sgn > 0 ? 'l' : 'r'}`, shardGeo, matEmissive, false);
            shard.position.set(sgn * (rPortalMid * 0.92), sgn * 0.22 * S, 0.04 * S);
            shard.rotation.z = sgn * 0.26;
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 5. Hero Asymmetry: Left Creeping Vine & Moss Puffs + Right Leaning Waystone & Rear Crystal Outcrop
    const vinePts = [
        [L.pillarX + L.pillarW * 0.44, L.deckY + 0.08 * S, 0.26 * S],
        [L.pillarX + L.pillarW * 0.48, L.deckY + 0.85 * S, 0.34 * S],
        [L.pillarX + L.pillarW * 0.42, L.deckY + 1.65 * S, 0.18 * S],
        [L.pillarX + L.pillarW * 0.36, L.springY - 0.12 * S, -0.05 * S],
        [L.pillarX - 0.25 * S, L.springY + 0.58 * S, 0.22 * S]
    ];
    const vineMesh = markNamedPart(makeMesh('gate_elven_vine', makeTaperedTube(vinePts, [0.065 * S, 0.055 * S, 0.048 * S, 0.040 * S, 0.024 * S], 18, 7), matMoss));
    animGroup.add(vineMesh);

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [mi, mx, my, mz, ms] of [
        [1, L.pillarX + L.pillarW * 0.42, L.deckY + 0.16 * S, 0.36 * S, 1.05],
        [2, L.pillarX + L.pillarW * 0.32, L.springY + 0.08 * S, 0.28 * S, 0.78],
        [3, -(L.pillarX + L.pillarW * 0.38), L.deckY + 0.14 * S, -0.34 * S, 0.86]
    ]) {
        const puff = makeMesh(`gate_moss_cluster_${mi}`, mossGeo, matMoss);
        puff.position.set(mx, my, mz);
        puff.scale.setScalar(ms);
        animGroup.add(puff);
    }
    mossGeo.dispose();

    const wayX = -(L.tier2W * 0.5 - 0.36 * S);
    const wayZ = -(L.tier2D * 0.5 - 0.42 * S);
    const waystone = markNamedPart(makeMesh('gate_side_waystone', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 1.12 * S, 0.32 * S, 0.05 * S, 2, 2.45, 0.72)), matStone));
    waystone.position.set(wayX, L.deckY + 0.50 * S, wayZ);
    waystone.rotation.set(-0.05, 0.28, 0.07);
    const wayCap = makeMesh('gate_waystone_rune_cap', makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.08 * S], [0, 0.24 * S]], 6)), matEmissive, false);
    wayCap.position.set(wayX - 0.04 * S, L.deckY + 1.04 * S, wayZ - 0.02 * S);
    animGroup.add(waystone, wayCap);

    const outShardGeo = makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.12 * S], [0.09 * S, 0.34 * S], [0, 0.52 * S]], 6));
    const crBaseX = L.tier2W * 0.5 - 0.34 * S;
    const crBaseZ = -(L.tier2D * 0.5 - 0.36 * S);
    for (const [ci, dx, dz, sc, rx, rz] of [
        [1, 0, 0, 1.0, -0.10, -0.08],
        [2, -0.14 * S, 0.10 * S, 0.74, 0.16, 0.22],
        [3, 0.10 * S, -0.10 * S, 0.62, -0.22, -0.18]
    ]) {
        const cr = makeMesh(`gate_crystal_outcrop_${ci}`, outShardGeo, matCrystal);
        cr.position.set(crBaseX + dx, L.deckY - 0.02 * S, crBaseZ + dz);
        cr.scale.setScalar(sc);
        cr.rotation.set(rx, ci * 0.9, rz);
        animGroup.add(cr);
    }
    outShardGeo.dispose();

    // 6. Toggleable Flanking Sending Braziers & Crown Finial Spire
    if (L.hasBraziersAndSpire) {
        const brazierX = Math.min(L.plinthW * 0.5 - 0.36 * S, L.pillarX + 0.42 * S);
        const brazierZ = L.plinthD * 0.5 - 0.40 * S;
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.64 * S, 0.42 * S, 0.05 * S, 2, 2.45, 0.84));
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.26 * S, 0.16 * S], [0.29 * S, 0.24 * S], [0.22 * S, 0.24 * S], [0.16 * S, 0.12 * S], [0, 0.12 * S]
        ], 16);
        const flameGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.88, scaleY: 1.48, scaleZ: 0.88 });

        for (const sx of [1, -1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * brazierX;
            const ped = markNamedPart(makeMesh(`gate_brazier_ped_${tag}`, pedGeo, matStoneDark));
            ped.position.set(bx, L.plinthH + 0.30 * S, brazierZ);
            const bowl = makeMesh(`gate_brazier_bowl_${tag}`, bowlGeo, matBrass);
            bowl.position.set(bx, L.plinthH + 0.60 * S, brazierZ);
            const flame = makeMesh(`gate_brazier_flame_${tag}`, flameGeo, matEmissive, false);
            flame.position.set(bx, L.plinthH + 0.84 * S, brazierZ);
            animGroup.add(ped, bowl, flame);

            for (let k = 0; k < 4; k++) {
                const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
                makeStrutBetween(
                    `brazier_strut_${tag}_${k + 1}`,
                    [bx + Math.cos(a) * 0.16 * S, L.plinthH + 0.48 * S, brazierZ + Math.sin(a) * 0.16 * S],
                    [bx + Math.cos(a) * 0.25 * S, L.plinthH + 0.78 * S, brazierZ + Math.sin(a) * 0.25 * S],
                    0.022 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
        pedGeo.dispose(); bowlGeo.dispose(); flameGeo.dispose();

        const spireBaseY = L.archCrownY + 0.24 * S;
        const spireBase = makeMesh('gate_crown_spire_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.56 * S, 0.04 * S, 2, 2.45)), matStone);
        spireBase.position.set(0, spireBaseY, 0);
        const spireCollar = makeMesh('gate_crown_spire_collar', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.16 * S], [0, 0.16 * S]], 12), matBrass);
        spireCollar.position.set(0, spireBaseY + 0.09 * S, 0);
        const spireNeedle = markNamedPart(makeMesh('gate_crown_spire_needle', makeFaceted(makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.10 * S, 0.62 * S], [0, 1.18 * S]
        ], 6)), matStoneDark));
        spireNeedle.position.set(0, spireBaseY + 0.20 * S, 0);
        animGroup.add(spireBase, spireCollar, spireNeedle);

        const finPts = [[0, 0], [0.58 * S, 0.24 * S], [0.76 * S, 0.56 * S], [0.40 * S, 0.44 * S], [0, 0.26 * S]];
        const finGeo = makeBeveledExtrude(finPts, 0.10 * S, 0.018 * S, { axis: 'z', bevelSegments: 1 });
        for (const sx of [1, -1]) {
            const fin = makeMesh(`gate_crown_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
            fin.position.set(sx * 0.12 * S, spireBaseY + 0.04 * S, 0);
            if (sx < 0) fin.rotation.y = Math.PI;
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // 7. Standard Sockets & Walk-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.hasBraziersAndSpire ? L.archCrownY + 1.62 * S : L.archCrownY + 0.66 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('portal_center', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addCollider({
        name: 'col_gate_dais',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.deckY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sx of [1, -1]) {
        addCollider({
            name: `col_gate_pillar_${sx > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * L.pillarX, L.deckY + L.pillarH * 0.5, 0],
            halfExtents: [L.pillarW * 0.58, L.pillarH * 0.5, L.pillarD * 0.58],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_gate_arch_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archCrownY - 0.34 * S, 0],
        halfExtents: [L.rArchOuter * 0.96, 0.42 * S, L.archDepth * 0.58],
        layer: 'architecture'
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