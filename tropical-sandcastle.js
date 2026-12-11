// Asset: tropical_sandcastle | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi coastal sandcastle diorama with moat, bucket-molded keep, skinned pennant, corner turrets & beach props.
export const meta = {
    id: 'tropical_sandcastle',
    name: 'Tropical Beach Sandcastle',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['sandcastle', 'beach', 'tropical', 'castle', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_beach', options: ['golden_beach', 'coral_sunset', 'moonlit_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasCornerTurrets: { type: 'boolean', group: 'structure', default: true },
        hasBeachProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Beach Fortress', values: { colorway: 'golden_beach', accentColor: '', towerHeight: 1.0, hasCornerTurrets: true, hasBeachProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Bucket Keep', values: { colorway: 'golden_beach', accentColor: '', towerHeight: 0.8, hasCornerTurrets: false, hasBeachProps: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Royal Coral Citadel', values: { colorway: 'coral_sunset', accentColor: '', towerHeight: 1.25, hasCornerTurrets: true, hasBeachProps: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Pearl Keep', values: { colorway: 'moonlit_pearl', accentColor: '#00E5FF', towerHeight: 1.05, hasCornerTurrets: true, hasBeachProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sculpted Spire Mound', values: { colorway: 'coral_sunset', accentColor: '#FF9E2C', towerHeight: 1.15, hasCornerTurrets: false, hasBeachProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_tree', 'beach_umbrella_lounger', 'wooden_surfboard_rack', 'pirate_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_beach', 'coral_sunset', 'moonlit_pearl'], 'golden_beach');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.8, 1.25, 1.0);
    const hasCornerTurrets = options.hasCornerTurrets !== undefined ? Boolean(options.hasCornerTurrets) : true;
    const hasBeachProps = options.hasBeachProps !== undefined ? Boolean(options.hasBeachProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasCornerTurrets, hasBeachProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_beach: {
            sand: '#E2C285', wetSand: '#B99259', water: '#34C6D4', shell: '#F7E7DA',
            flag: '#E04856', plastic: '#2F84DC', plasticAccent: '#F2C14E',
            wood: '#8C623D', starfish: '#E86A42', glow: '#FF9E2C'
        },
        coral_sunset: {
            sand: '#E6B98A', wetSand: '#B98258', water: '#2CAFB8', shell: '#FBE3DE',
            flag: '#E85D75', plastic: '#FF7B54', plasticAccent: '#FFD166',
            wood: '#7D5436', starfish: '#D94350', glow: '#FFAE42'
        },
        moonlit_pearl: {
            sand: '#D8C9A8', wetSand: '#9B8D72', water: '#1F9FB8', shell: '#EBF4F8',
            flag: '#4B7BE5', plastic: '#39A2DB', plasticAccent: '#E0F2FE',
            wood: '#6B5848', starfish: '#E67E66', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_beach;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        towerHeight,
        hasCornerTurrets,
        hasBeachProps,
        rPlinth: 1.26 * S,
        plinthH: 0.16 * S,
        rMoatOuter: 1.02 * S,
        rCourtyard: 0.82 * S,
        courtyardH: 0.18 * S,
        keepW: 0.86 * S,
        keepH: 0.62 * S * towerHeight,
        keepD: 0.78 * S,
        rDrum: 0.28 * S,
        drumH: 0.36 * S * towerHeight,
        spireH: 0.34 * S * towerHeight,
        rTurret: 0.175 * S,
        turretH: 0.56 * S * towerHeight,
        turretX: 0.50 * S,
        turretZ: 0.44 * S,
        wallTaper: roleProfile.wallTaper || 0.90
    });

    const matSand = makeMat('mat_sand_dry', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matWetSand = makeMat('mat_sand_wet', 'stone_mineral', {
        color: pal.wetSand, roughness: 0.68, metalness: 0.04, microKind: 'stone'
    });
    const matWater = makeMat('mat_moat_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matShell = makeMat('mat_seashell', 'organic_skin', {
        color: pal.shell, roughness: 0.40, metalness: 0.06
    });
    const matFlag = makeMat('mat_pennant_cloth', 'cloth_accent', {
        color: pal.flag, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matPlastic = makeMat('mat_toy_plastic', 'primary_surface', {
        color: pal.plastic, roughness: 0.32, metalness: 0.05
    });
    const matPlasticAccent = makeMat('mat_toy_trim', 'secondary_trim', {
        color: pal.plasticAccent, roughness: 0.34, metalness: 0.05
    });
    const matWood = makeMat('mat_driftwood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matStarfish = makeMat('mat_starfish', 'organic_skin', {
        color: pal.starfish, roughness: 0.54, metalness: 0.04
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_seaglass_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_beach;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_dry) matByName.mat_sand_dry.color.set(p.sand);
        if (matByName.mat_sand_wet) matByName.mat_sand_wet.color.set(p.wetSand);
        if (matByName.mat_moat_water) matByName.mat_moat_water.color.set(p.water);
        if (matByName.mat_seashell) matByName.mat_seashell.color.set(p.shell);
        if (matByName.mat_pennant_cloth) matByName.mat_pennant_cloth.color.set(p.flag);
        if (matByName.mat_toy_plastic) matByName.mat_toy_plastic.color.set(p.plastic);
        if (matByName.mat_toy_trim) matByName.mat_toy_trim.color.set(p.plasticAccent);
        if (matByName.mat_driftwood) matByName.mat_driftwood.color.set(p.wood);
        if (matByName.mat_starfish) matByName.mat_starfish.color.set(p.starfish);
        if (matByName.mat_seaglass_glow) {
            matByName.mat_seaglass_glow.color.set(g);
            setDayEmissive(matByName.mat_seaglass_glow, g, 0.18);
            setNightEmissive(matByName.mat_seaglass_glow, g, 1.55);
        }
    });

    // 1. Sculpted Beach Mound, Moat & Courtyard Island
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.99, L.plinthH * 0.45],
        [L.rPlinth * 0.93, L.plinthH * 0.88],
        [L.rMoatOuter + 0.08 * S, L.plinthH],
        [L.rMoatOuter, L.plinthH * 0.94],
        [L.rMoatOuter - 0.06 * S, L.plinthH * 0.48],
        [0, L.plinthH * 0.48]
    ], lodSeg(24, 16), [1.04, 1.0, 0.96], 42);
    const moundBase = markNamedPart(makeMesh('sand_mound_base', moundGeo, matSand));
    animGroup.add(moundBase);

    const moatBedGeo = makeLatheProfile([
        [0, L.plinthH * 0.46],
        [L.rMoatOuter - 0.02 * S, L.plinthH * 0.46],
        [L.rMoatOuter - 0.02 * S, L.plinthH * 0.56],
        [0, L.plinthH * 0.56]
    ], lodSeg(20, 14), [1.04, 1.0, 0.96], 40);
    const moatBed = makeMesh('sand_moat_bed', moatBedGeo, matWetSand);
    animGroup.add(moatBed);

    const waterGeo = makeLatheProfile([
        [0, L.plinthH * 0.58],
        [L.rMoatOuter - 0.03 * S, L.plinthH * 0.58],
        [L.rMoatOuter - 0.03 * S, L.plinthH * 0.80],
        [0, L.plinthH * 0.80]
    ], lodSeg(20, 14), [1.04, 1.0, 0.96], 35);
    const moatWater = markNamedPart(makeMesh('moat_water_ring', waterGeo, matWater, false));
    animGroup.add(moatWater);

    const islandBaseY = L.plinthH * 0.52;
    const islandTopY = islandBaseY + L.courtyardH;
    const islandGeo = makeLatheProfile([
        [0, islandBaseY],
        [L.rCourtyard + 0.04 * S, islandBaseY],
        [L.rCourtyard + 0.02 * S, islandBaseY + L.courtyardH * 0.45],
        [L.rCourtyard - 0.04 * S, islandTopY - 0.02 * S],
        [L.rCourtyard - 0.10 * S, islandTopY],
        [0, islandTopY]
    ], lodSeg(20, 14), [1.04, 1.0, 0.96], 42);
    const courtyardIsland = markNamedPart(makeMesh('sand_courtyard_island', islandGeo, matSand));
    animGroup.add(courtyardIsland);

    // 2. Central Hero Keep, Bucket-Molded Drum, Merlons & Conical Spire
    const keepBaseY = islandTopY - 0.025 * S;
    const keepBody = markNamedPart(makeMesh(
        'keep_main_body',
        makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.065 * S, 2, 2.45, 0.90),
        matSand
    ));
    keepBody.position.set(0, keepBaseY + L.keepH * 0.5, 0);
    animGroup.add(keepBody);

    const keepRoofY = keepBaseY + L.keepH;
    const keepParapetCollar = makeMesh(
        'keep_parapet_collar',
        makeRoundedBox(L.keepW * 0.92, 0.075 * S, L.keepD * 0.92, 0.024 * S, 2, 2.45),
        matWetSand
    );
    keepParapetCollar.position.set(0, keepRoofY - 0.01 * S, 0);
    animGroup.add(keepParapetCollar);

    const drumBaseY = keepRoofY + 0.01 * S;
    const drumTopY = drumBaseY + L.drumH;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.00, L.drumH * 0.35],
        [L.rDrum * 0.94, L.drumH * 0.80],
        [L.rDrum * 1.04, L.drumH * 0.88],
        [L.rDrum * 1.04, L.drumH],
        [0, L.drumH]
    ], lodSeg(18, 12), null, 40);
    const keepDrum = markNamedPart(makeMesh('keep_upper_drum', drumGeo, matSand));
    keepDrum.position.set(0, drumBaseY, 0);
    animGroup.add(keepDrum);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.09 * S, 0.075 * S, 0.02 * S, 1, 2.45));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const m = makeMesh(`keep_merlon_${i + 1}`, merlonGeo, matSand);
        m.position.set(Math.sin(ang) * L.rDrum * 0.94, drumTopY + 0.028 * S, Math.cos(ang) * L.rDrum * 0.94);
        m.rotation.y = ang;
        animGroup.add(m);
    }
    merlonGeo.dispose();

    const spireBaseY = drumTopY - 0.02 * S;
    const spireTopY = spireBaseY + L.spireH;
    const spireGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 0.82, 0],
        [L.rDrum * 0.62, L.spireH * 0.38],
        [L.rDrum * 0.32, L.spireH * 0.74],
        [0.032 * S, L.spireH],
        [0, L.spireH]
    ], lodSeg(16, 12), null, 38);
    const keepSpire = markNamedPart(makeMesh('keep_spire_cone', spireGeo, matWetSand));
    keepSpire.position.set(0, spireBaseY, 0);
    animGroup.add(keepSpire);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.015 * S], [0.052 * S, 0.045 * S], [0.026 * S, 0.08 * S], [0, 0.095 * S]
    ], lodSeg(12, 8), null, 36);
    const spireFinial = makeMesh('keep_spire_finial', finialGeo, matBrass);
    spireFinial.position.set(0, spireTopY - 0.02 * S, 0);
    animGroup.add(spireFinial);

    // 3. Driftwood Flagpole & Skinned Billowing Pennant
    const poleH = 0.42 * S;
    const poleGeo = makeTaperedTube([[0, -0.04 * S, 0], [0.008 * S, poleH * 0.5, 0], [0, poleH, 0]], [0.018 * S, 0.014 * S, 0.012 * S], 6, 8);
    const flagpole = markNamedPart(makeMesh('keep_flagpole', poleGeo, matWood));
    flagpole.position.set(0, spireTopY + 0.04 * S, 0);
    animGroup.add(flagpole);

    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [0, spireTopY + poleH - 0.06 * S, 0], {
        role: 'cloth_flag',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-35, 35] },
        idleMotion: { swayAmpDeg: 12, swayHz: 0.85 }
    });
    const flagW = 0.36 * S;
    const flagH = 0.17 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
        pleatAmp: 0.016 * S, pleatCount: 2, centered: false
    });
    flagGeo.translate(flagW * 0.5 - 0.006 * S, 0, 0);
    const flagRig = bindAutoSkinByAxis('flag_pennant', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);

    // 4. Front Gatehouse (+Z), Recessed Archway, Maritime Crest & Driftwood Bridge
    const gateW = 0.42 * S;
    const gateH = L.keepH * 0.86;
    const gateD = 0.24 * S;
    const gateZ = L.keepD * 0.5 + gateD * 0.30;
    const gatehouse = markNamedPart(makeMesh(
        'gatehouse_block',
        makeRoundedBox(gateW, gateH, gateD, 0.04 * S, 2, 2.45, 0.92),
        matSand
    ));
    gatehouse.position.set(0, keepBaseY + gateH * 0.5, gateZ);
    animGroup.add(gatehouse);

    const archRecess = markNamedPart(makeMesh(
        'gatehouse_arch_recess',
        makeRecessedPanel(0.24 * S, 0.30 * S, 0.10 * S, 0.036 * S, 0.068 * S, 0.012 * S),
        matWetSand
    ));
    archRecess.position.set(0, keepBaseY + 0.16 * S, gateZ + gateD * 0.48 + 0.012 * S);
    animGroup.add(archRecess);

    const archPts = [];
    for (let k = 0; k <= 8; k++) {
        const a = Math.PI * (k / 8);
        archPts.push([Math.cos(a) * 0.125 * S, Math.sin(a) * 0.105 * S, 0]);
    }
    const archBrow = makeMesh('gatehouse_arch_brow', makeTaperedTube(archPts, 0.026 * S, 10, 8), matShell);
    archBrow.position.set(0, keepBaseY + 0.275 * S, gateZ + gateD * 0.52);
    animGroup.add(archBrow);

    const crestMat = makeCanvasDecal('mat_sandcastle_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.wetSand, primaryColor: '#F7E7DA', accentColor: pal.flag
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('gatehouse_crest_decal', gatehouse, crestMat, [0.14 * S, 0.14 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, gateH * 0.27], surfaceOffset: 0.008 * S, parent: animGroup
    });

    const sconceGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
    for (const sgn of [-1, 1]) {
        const sx = sgn * 0.165 * S;
        const sy = keepBaseY + 0.24 * S;
        const sz = gateZ + gateD * 0.50;
        makeStrutBetween(`sconce_peg_${sgn > 0 ? 'l' : 'r'}`, [sx, sy, sz - 0.04 * S], [sx, sy, sz + 0.045 * S], 0.011 * S, matWood, { parent: animGroup, embed: 0.012 * S });
        const pearl = makeMesh(`sconce_${sgn > 0 ? 'l' : 'r'}`, sconceGeo, matGlow, false);
        pearl.position.set(sx, sy + 0.018 * S, sz + 0.042 * S);
        animGroup.add(pearl);
    }
    sconceGeo.dispose();

    const bridgeStartZ = L.rCourtyard * 0.90;
    const bridgeEndZ = L.rMoatOuter + 0.08 * S;
    const bridgeY = islandTopY - 0.02 * S;
    const plankGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.085 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const t = (i + 0.5) / 3;
        const pz = bridgeStartZ + (bridgeEndZ - bridgeStartZ) * t;
        const py = bridgeY - t * (islandTopY - L.plinthH) * 0.72;
        const plank = makeMesh(`driftwood_bridge_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, py, pz);
        plank.rotation.set(0.18 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
        animGroup.add(plank);
    }
    plankGeo.dispose();
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bridge_rail_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.13 * S, bridgeY - 0.01 * S, bridgeStartZ - 0.04 * S],
            [sgn * 0.13 * S, L.plinthH - 0.01 * S, bridgeEndZ + 0.03 * S],
            0.018 * S, matWood, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 5. Back-3/4 & Side Architectural Details
    const rearButtress = makeMesh(
        'rear_buttress',
        makeRoundedBox(0.38 * S, L.keepH * 0.78, 0.18 * S, 0.036 * S, 2, 2.45, 0.86),
        matSand
    );
    rearButtress.position.set(0, keepBaseY + L.keepH * 0.39, -(L.keepD * 0.5 + 0.04 * S));
    animGroup.add(rearButtress);

    const rearWin = makeMesh(
        'rear_window_recess',
        makeRecessedPanel(0.18 * S, 0.22 * S, 0.08 * S, 0.03 * S, 0.05 * S, 0.01 * S),
        matWetSand
    );
    rearWin.position.set(0, keepBaseY + L.keepH * 0.54, -(L.keepD * 0.5 + 0.12 * S));
    rearWin.rotation.y = Math.PI;
    animGroup.add(rearWin);

    const rearGlow = makeMesh('rear_window_glow', makeRoundedBox(0.10 * S, 0.14 * S, 0.025 * S, 0.008 * S, 1, 2.4), matGlow, false);
    rearGlow.position.set(0, keepBaseY + L.keepH * 0.54, -(L.keepD * 0.5 + 0.13 * S));
    animGroup.add(rearGlow);

    for (let st = 0; st < 3; st++) {
        const stepW = (0.34 - st * 0.03) * S;
        const stepH = 0.048 * S;
        const step = makeMesh(`rear_sand_step_${st + 1}`, makeRoundedBox(stepW, stepH, 0.09 * S, 0.012 * S, 1, 2.4), matWetSand);
        step.position.set(0, keepBaseY + stepH * (0.5 + (2 - st) * 0.82), -(L.keepD * 0.5 + 0.14 * S + st * 0.082 * S));
        animGroup.add(step);
    }

    const slitGeo = makeRecessedPanel(0.13 * S, 0.22 * S, 0.07 * S, 0.026 * S, 0.045 * S, 0.009 * S);
    const sillShellGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.keepW * 0.48 + 0.015 * S);
        const sy = keepBaseY + L.keepH * 0.56;
        const slit = makeMesh(`side_slit_${tag}`, slitGeo, matWetSand);
        slit.position.set(sx, sy, 0);
        slit.rotation.y = sgn * Math.PI * 0.5;
        const sill = makeMesh(`side_shell_sill_${tag}`, sillShellGeo, matShell);
        sill.position.set(sx + sgn * 0.028 * S, sy - 0.11 * S, 0);
        animGroup.add(slit, sill);
    }
    slitGeo.dispose();
    sillShellGeo.dispose();

    // 6. Optional 4 Corner Bucket-Molded Turrets & Connecting Curtain Walls
    if (hasCornerTurrets) {
        const turretGeo = makeLatheProfile([
            [0, 0],
            [L.rTurret * 1.08, 0],
            [L.rTurret * 1.02, L.turretH * 0.34],
            [L.rTurret * 1.06, L.turretH * 0.38],
            [L.rTurret * 0.96, L.turretH * 0.72],
            [L.rTurret * 1.06, L.turretH * 0.84],
            [L.rTurret * 1.06, L.turretH],
            [0, L.turretH]
        ], lodSeg(14, 10), null, 40);
        const tMerlonGeo = makeRoundedBox(0.072 * S, 0.074 * S, 0.062 * S, 0.016 * S, 1, 2.45);
        const shellBadgeGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.42 });

        const corners = [
            ['fl', 1, 1, 1.0],
            ['fr', -1, 1, 1.0],
            ['bl', 1, -1, 1.04],
            ['br', -1, -1, 1.14]
        ];
        for (const [cid, sx, sz, hMul] of corners) {
            const tx = sx * L.turretX;
            const tz = sz * L.turretZ;
            const th = L.turretH * hMul;
            const tur = markNamedPart(makeMesh(`turret_${cid}`, turretGeo, matSand));
            tur.position.set(tx, keepBaseY, tz);
            tur.scale.set(1, hMul, 1);
            animGroup.add(tur);

            for (let m = 0; m < 4; m++) {
                const ang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
                const mer = makeMesh(`turret_${cid}_merlon_${m + 1}`, tMerlonGeo, matSand);
                mer.position.set(tx + Math.sin(ang) * L.rTurret * 0.90, keepBaseY + th + 0.022 * S, tz + Math.cos(ang) * L.rTurret * 0.90);
                mer.rotation.y = ang;
                animGroup.add(mer);
            }

            if (sz > 0) {
                const badge = makeMesh(`turret_${cid}_shell_badge`, shellBadgeGeo, matShell);
                badge.position.set(tx, keepBaseY + th * 0.56, tz + L.rTurret * 0.98);
                animGroup.add(badge);
            }
            if (cid === 'br') {
                const capGeo = makeLatheProfile([
                    [0, 0], [L.rTurret * 0.88, 0], [L.rTurret * 0.45, 0.14 * S], [0, 0.24 * S]
                ], lodSeg(12, 8), null, 38);
                const cap = makeMesh('turret_br_cone_cap', capGeo, matWetSand);
                cap.position.set(tx, keepBaseY + th - 0.015 * S, tz);
                animGroup.add(cap);
            }
        }
        turretGeo.dispose();
        tMerlonGeo.dispose();
        shellBadgeGeo.dispose();

        const cwH = L.turretH * 0.62;
        const cwT = 0.115 * S;
        const sideWallGeo = makeRoundedBox(cwT, cwH, L.turretZ * 1.92, 0.026 * S, 1, 2.45, 0.92);
        for (const sgn of [-1, 1]) {
            const sw = makeMesh(`curtain_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matSand);
            sw.position.set(sgn * L.turretX, keepBaseY + cwH * 0.5, 0);
            animGroup.add(sw);
        }
        sideWallGeo.dispose();

        const backWall = makeMesh('curtain_wall_back', makeRoundedBox(L.turretX * 1.92, cwH, cwT, 0.026 * S, 1, 2.45, 0.92), matSand);
        backWall.position.set(0, keepBaseY + cwH * 0.5, -L.turretZ);
        animGroup.add(backWall);

        const frontWallGeo = makeRoundedBox(L.turretX * 0.58, cwH, cwT, 0.026 * S, 1, 2.45, 0.92);
        for (const sgn of [-1, 1]) {
            const fw = makeMesh(`curtain_wall_front_${sgn > 0 ? 'l' : 'r'}`, frontWallGeo, matSand);
            fw.position.set(sgn * (L.turretX * 0.66), keepBaseY + cwH * 0.5, L.turretZ);
            animGroup.add(fw);
        }
        frontWallGeo.dispose();
    }

    // 7. Optional Hero Asymmetric Beach Props (Bucket, Spade, Starfish, Shells, Pebbles & Lantern)
    if (hasBeachProps) {
        const bx = -0.78 * S;
        const bz = 0.72 * S;
        const by = L.plinthH - 0.025 * S;
        const rBucket = 0.125 * S;
        const bucketH = 0.24 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0],
            [rBucket * 0.78, 0],
            [rBucket * 0.98, bucketH * 0.88],
            [rBucket * 1.08, bucketH * 0.92],
            [rBucket * 1.08, bucketH],
            [rBucket * 0.92, bucketH],
            [rBucket * 0.72, 0.03 * S],
            [0, 0.03 * S]
        ], lodSeg(16, 10), null, 38);
        const bucket = markNamedPart(makeMesh('beach_bucket_body', bucketGeo, matPlastic));
        bucket.position.set(bx, by, bz);
        bucket.rotation.set(0.14, 0.42, -0.16);
        animGroup.add(bucket);

        const handlePts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI * (k / 8);
            handlePts.push([Math.cos(a) * rBucket * 1.06, Math.sin(a) * rBucket * 0.95, 0]);
        }
        const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 10, 8);
        const bucketHandle = makeMesh('beach_bucket_handle', handleGeo, matPlasticAccent);
        bucketHandle.position.set(bx, by + bucketH * 0.86, bz);
        bucketHandle.rotation.set(0.35, 0.42, -0.16);
        animGroup.add(bucketHandle);

        const spX = 0.82 * S;
        const spZ = 0.68 * S;
        const spY = L.plinthH - 0.02 * S;
        const spadeShaft = markNamedPart(makeMesh(
            'beach_spade_shaft',
            makeTaperedTube([[0, 0, 0], [0, 0.34 * S, 0]], [0.016 * S, 0.014 * S], 6, 8),
            matPlasticAccent
        ));
        spadeShaft.position.set(spX, spY, spZ);
        spadeShaft.rotation.set(-0.22, -0.45, 0.24);
        animGroup.add(spadeShaft);

        const spadeGrip = makeMesh('beach_spade_grip', makeRoundedBox(0.095 * S, 0.032 * S, 0.028 * S, 0.01 * S, 1, 2.4), matPlastic);
        spadeGrip.position.set(spX - 0.08 * S, spY + 0.32 * S, spZ - 0.055 * S);
        spadeGrip.rotation.set(-0.22, -0.45, 0.24);
        animGroup.add(spadeGrip);

        const bladePts = [[-0.052 * S, 0], [-0.062 * S, 0.09 * S], [0, 0.14 * S], [0.062 * S, 0.09 * S], [0.052 * S, 0]];
        const spadeBlade = makeMesh('beach_spade_blade', makeBeveledExtrude(bladePts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S }), matPlastic);
        spadeBlade.position.set(spX + 0.015 * S, spY - 0.01 * S, spZ + 0.015 * S);
        spadeBlade.rotation.set(Math.PI - 0.22, -0.45, 0.24);
        animGroup.add(spadeBlade);

        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            const r = (k % 2 === 0 ? 0.095 : 0.042) * S;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.024 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const star1 = markNamedPart(makeMesh('beach_starfish_1', starGeo, matStarfish));
        star1.position.set(0.46 * S, L.plinthH - 0.006 * S, 0.98 * S);
        star1.rotation.set(0.08, 0.65, -0.05);
        const star2 = makeMesh('beach_starfish_2', starGeo, matStarfish);
        star2.position.set(-0.66 * S, L.plinthH - 0.006 * S, -0.82 * S);
        star2.rotation.set(-0.06, 1.45, 0.08);
        animGroup.add(star1, star2);
        starGeo.dispose();

        const shellGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15 });
        const pebbleGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.95 });
        for (const [idx, px, pz, ry] of [
            [1, -0.44 * S, 1.02 * S, 0.4],
            [2, 0.72 * S, -0.78 * S, 1.8],
            [3, -0.96 * S, 0.14 * S, -0.9]
        ]) {
            const sh = makeMesh(`beach_shell_${idx}`, shellGeo, matShell);
            sh.position.set(px, L.plinthH - 0.006 * S, pz);
            sh.rotation.y = ry;
            animGroup.add(sh);
        }
        for (const [idx, px, pz] of [
            [1, 0.94 * S, -0.22 * S],
            [2, -0.24 * S, -1.04 * S],
            [3, 0.34 * S, -0.98 * S]
        ]) {
            const pb = makeMesh(`beach_pebble_${idx}`, pebbleGeo, matWetSand);
            pb.position.set(px, L.plinthH - 0.008 * S, pz);
            pb.rotation.y = rand() * Math.PI;
            animGroup.add(pb);
        }
        shellGeo.dispose();
        pebbleGeo.dispose();

        // Asymmetric Sea-Glass Lantern Post by the Bridge Approach
        const lx = -0.32 * S;
        const lz = L.rMoatOuter + 0.04 * S;
        const ly = L.plinthH - 0.02 * S;
        const lPostH = 0.44 * S;
        const lanternPost = markNamedPart(makeMesh(
            'beach_lantern_post',
            makeTaperedTube([[0, 0, 0], [-0.012 * S, lPostH * 0.6, 0], [0.01 * S, lPostH, 0]], [0.022 * S, 0.018 * S, 0.016 * S], 6, 8),
            matWood
        ));
        lanternPost.position.set(lx, ly, lz);
        animGroup.add(lanternPost);

        makeStrutBetween('beach_lantern_arm', [lx, ly + lPostH - 0.04 * S, lz], [lx + 0.12 * S, ly + lPostH - 0.02 * S, lz], 0.012 * S, matWood, { parent: animGroup, embed: 0.015 * S });
        const lCap = makeMesh('beach_lantern_cap', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.028 * S, 0.042 * S], [0, 0.052 * S]], 10, null, 36), matBrass);
        lCap.position.set(lx + 0.11 * S, ly + lPostH - 0.072 * S, lz);
        const lCore = makeMesh('beach_lantern_core', makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.05 }), matGlow, false);
        lCore.position.set(lx + 0.11 * S, ly + lPostH - 0.105 * S, lz);
        animGroup.add(lCap, lCore);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('beach_prop_slot', animGroup, [-0.62 * S, L.plinthH, 0.72 * S], [0, 0.35, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_sandcastle_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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