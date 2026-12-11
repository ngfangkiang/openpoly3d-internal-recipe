// Asset: amber_resin_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi porous granite boulder with glowing translucent amber resin veins, fossil inclusion, roots & forest moss.

export const meta = {
    id: 'amber_resin_boulder',
    name: 'Amber Resin Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_deposit', 'night_glow', 'organic_cover', 'equippable_sockets'],
    sceneTags: ['boulder', 'amber', 'resin', 'rock', 'nature', 'crystal', 'moss', 'fossil', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sap', options: ['golden_sap', 'honey_moss', 'crimson_copal', 'frosted_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderWidth: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        resinVeins: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMossAndFerns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Sap Boulder',
            values: { colorway: 'golden_sap', accentColor: '', boulderWidth: 1.55, resinVeins: 4, hasMossAndFerns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Amber Rock',
            values: { colorway: 'honey_moss', accentColor: '', boulderWidth: 1.15, resinVeins: 2, hasMossAndFerns: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Resin Monolith',
            values: { colorway: 'golden_sap', accentColor: '#FFB833', boulderWidth: 2.05, resinVeins: 6, hasMossAndFerns: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Glowing Copal Vein',
            values: { colorway: 'crimson_copal', accentColor: '#FF8C1A', boulderWidth: 1.65, resinVeins: 5, hasMossAndFerns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Frosted Amber Crag',
            values: { colorway: 'frosted_amber', accentColor: '#FFD166', boulderWidth: 1.85, resinVeins: 6, hasMossAndFerns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_ancient_stump', 'glowing_amber_lantern', 'forest_resin_harvester_kit', 'crystal_quartz_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sap', 'honey_moss', 'crimson_copal', 'frosted_amber'], 'golden_sap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderWidth = clamp(options.boulderWidth, 1.15, 2.05, 1.55);
    const resinVeins = clampInt(options.resinVeins, 2, 6, 4);
    const hasMossAndFerns = options.hasMossAndFerns !== undefined ? Boolean(options.hasMossAndFerns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderWidth, resinVeins, hasMossAndFerns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sap: {
            stone: '#767D87', strata: '#565D68', earth: '#634A34',
            amberShell: '#F5A623', amberCore: '#FF9E2C', amberDrip: '#E68A1E',
            moss: '#529E42', bark: '#6E4726', shroom: '#F2DEC0', fernBase: '#3A7D34', fernTip: '#76BF54'
        },
        honey_moss: {
            stone: '#7E8278', strata: '#595E55', earth: '#5B4631',
            amberShell: '#F7C137', amberCore: '#FFB732', amberDrip: '#E29D24',
            moss: '#5AB046', bark: '#684426', shroom: '#F5E4C8', fernBase: '#3F8A38', fernTip: '#84CC5C'
        },
        crimson_copal: {
            stone: '#66636C', strata: '#484550', earth: '#523B32',
            amberShell: '#E85D2A', amberCore: '#FF6B2B', amberDrip: '#CC471F',
            moss: '#4A8248', bark: '#583724', shroom: '#EBD3BA', fernBase: '#36693A', fernTip: '#6BA35A'
        },
        frosted_amber: {
            stone: '#8C97A4', strata: '#636E7C', earth: '#6D665E',
            amberShell: '#F7CA59', amberCore: '#FFD166', amberDrip: '#E3AD3B',
            moss: '#6A9C7A', bark: '#6A5342', shroom: '#F0ECE4', fernBase: '#4B7D66', fernTip: '#8AC2A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sap;
    const glowHex = resolveHex(accentColor, pal.amberCore);

    const wRatio = boulderWidth / 1.55;
    const L = strictLayout({
        S,
        wRatio,
        plinthRx: (0.98 * wRatio) * S,
        plinthRz: (0.86 * wRatio) * S,
        plinthH: 0.22 * S,
        rockW: boulderWidth * S,
        rockH: (1.28 + (wRatio - 1) * 0.34) * S,
        rockD: (1.32 * wRatio) * S,
        baseY: 0.14 * S,
        cavityX: (0.28 * wRatio) * S,
        cavityY: 0.72 * S,
        cavityZ: (0.38 * wRatio) * S,
        rCore: 0.21 * S,
        rDome: 0.27 * S
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matStrata = makeMat('mat_boulder_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matEarth = makeMat('mat_earth_bed', 'primary_surface', {
        color: pal.earth, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoBottom: 0.56, aoMode: 'warm'
    });
    const matAmberShell = makeMat('mat_amber_shell', 'glass_clear', {
        color: pal.amberShell, roughness: 0.11, metalness: 0.06,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide,
        clearcoat: 0.85, clearcoatRoughness: 0.08, renderOrder: 2
    });
    const matAmberCore = makeMat('mat_amber_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matAmberDrip = makeMat('mat_amber_drip', 'organic_skin', {
        color: pal.amberDrip, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.72, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.58 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.58,
        nightUseAccent: true
    });
    const matFossil = makeMat('mat_fossil_inlay', 'metal_hardware', {
        color: '#3B2010', roughness: 0.34, metalness: 0.24, hdrMetalness: 0.42
    });
    const matBark = makeMat('mat_bark_root', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matMoss = makeMat('mat_moss_pad', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matShroom = makeMat('mat_shroom_cap', 'organic_skin', {
        color: pal.shroom, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_fern_card', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sap;
        const g = rHex(applied.accentColor, p.amberCore);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_strata) matByName.mat_boulder_strata.color.set(p.strata);
        if (matByName.mat_earth_bed) matByName.mat_earth_bed.color.set(p.earth);
        if (matByName.mat_amber_shell) matByName.mat_amber_shell.color.set(p.amberShell);
        if (matByName.mat_bark_root) matByName.mat_bark_root.color.set(p.bark);
        if (matByName.mat_moss_pad) matByName.mat_moss_pad.color.set(p.moss);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.shroom);
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(g);
            setDayEmissive(matByName.mat_amber_core, g, 0.28);
            setNightEmissive(matByName.mat_amber_core, g, 1.35);
        }
        if (matByName.mat_amber_drip) {
            matByName.mat_amber_drip.color.set(p.amberDrip);
            setDayEmissive(matByName.mat_amber_drip, g, 0.12);
            setNightEmissive(matByName.mat_amber_drip, g, 0.58);
        }
    });

    // 1. Grounded Forest Earth Plinth & Perimeter Cobbles
    const earthGeo = makeSmoothBlob(1.0, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.2,
        scaleX: L.plinthRx, scaleY: L.plinthH * 0.65, scaleZ: L.plinthRz, seed: 11
    });
    const earthBase = markNamedPart(makeMesh('boulder_earth_base', earthGeo, matEarth));
    earthBase.position.set(0, L.plinthH * 0.55, 0);
    animGroup.add(earthBase);

    const cobbleSpecs = [
        [-0.64 * L.wRatio * S, 0.13 * S, 0.44 * L.wRatio * S, 0.18 * S, 1.25, 0.72, 1.05, 0.3],
        [0.62 * L.wRatio * S, 0.12 * S, -0.38 * L.wRatio * S, 0.20 * S, 1.15, 0.78, 1.20, -0.5],
        [-0.46 * L.wRatio * S, 0.11 * S, -0.54 * L.wRatio * S, 0.16 * S, 1.30, 0.68, 0.95, 0.8],
        [0.14 * L.wRatio * S, 0.11 * S, 0.62 * L.wRatio * S, 0.14 * S, 1.20, 0.64, 1.10, -0.2]
    ];
    for (const [idx, cSpec] of cobbleSpecs.entries()) {
        const [cx, cy, cz, rCob, sx, sy, sz, ry] = cSpec;
        const rawCob = makeSmoothBlob(rCob, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + idx });
        const cobGeo = bakeConvexEdgeHighlight(makeFaceted(rawCob), 0.12);
        const cob = makeMesh(`boulder_cobble_${idx + 1}`, cobGeo, idx % 2 === 0 ? matStrata : matStone);
        cob.position.set(cx, cy, cz);
        cob.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(cob);
    }

    // 2. Primary Sculpted Porous Boulder Mass (makeImplicitBlob + makeFaceted)
    const rawHeroGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.baseY + L.rockH * 0.44, 0], rx: L.rockW * 0.44, ry: L.rockH * 0.48, rz: L.rockD * 0.42 },
        { op: 'add', pos: [-L.rockW * 0.22, L.baseY + L.rockH * 0.34, L.rockD * 0.14], rx: L.rockW * 0.30, ry: L.rockH * 0.36, rz: L.rockD * 0.30 },
        { op: 'add', pos: [L.rockW * 0.20, L.baseY + L.rockH * 0.28, -L.rockD * 0.16], rx: L.rockW * 0.32, ry: L.rockH * 0.34, rz: L.rockD * 0.32 },
        { op: 'add', pos: [-L.rockW * 0.08, L.baseY + L.rockH * 0.68, -L.rockD * 0.08], rx: L.rockW * 0.28, ry: L.rockH * 0.30, rz: L.rockD * 0.26 },
        { op: 'sub', pos: [L.cavityX + 0.08 * S, L.cavityY + 0.04 * S, L.cavityZ + 0.10 * S], r: L.rDome * 1.12, blend: 0.06 * S },
        { op: 'sub', pos: [-L.rockW * 0.26, L.baseY + L.rockH * 0.48, -L.rockD * 0.30], r: 0.22 * S, blend: 0.05 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 2.8, seed: 42 });
    const heroBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(rawHeroGeo), 0.14);
    const heroBoulder = markNamedPart(makeMesh('boulder_hero_mass', heroBoulderGeo, matStone));
    animGroup.add(heroBoulder);

    // Secondary Layered Strata Ledges & Rear Buttress (4-View Silhouette)
    const strataLGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rockW * 0.44, L.rockH * 0.38, L.rockD * 0.42, 0.08 * S, 2, 2.35, 0.82), 0.12);
    const strataL = markNamedPart(makeMesh('boulder_strata_ledge_l', strataLGeo, matStrata));
    strataL.position.set(-L.rockW * 0.30, L.baseY + L.rockH * 0.24, -L.rockD * 0.06);
    strataL.rotation.set(0.06, 0.34, 0.16);
    animGroup.add(strataL);

    const strataRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rockW * 0.38, L.rockH * 0.30, L.rockD * 0.36, 0.07 * S, 2, 2.35, 0.84), 0.12);
    const strataR = markNamedPart(makeMesh('boulder_strata_ledge_r', strataRGeo, matStrata));
    strataR.position.set(L.rockW * 0.31, L.baseY + L.rockH * 0.20, L.rockD * 0.08);
    strataR.rotation.set(-0.08, -0.42, -0.14);
    animGroup.add(strataR);

    const rearButtressRaw = makeSmoothBlob(0.36 * S, {
        wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.15 * L.wRatio, scaleY: 1.35, scaleZ: 0.95 * L.wRatio, seed: 77
    });
    const rearButtressGeo = bakeConvexEdgeHighlight(makeFaceted(rearButtressRaw), 0.13);
    const rearButtress = markNamedPart(makeMesh('boulder_rear_buttress', rearButtressGeo, matStone));
    rearButtress.position.set(L.rockW * 0.12, L.baseY + L.rockH * 0.36, -L.rockD * 0.30);
    rearButtress.rotation.set(-0.18, 0.25, -0.10);
    animGroup.add(rearButtress);

    // 3. Hero Amber Resin Heart, Prehistoric Fossil Inclusion & Translucent Outer Dome
    const amberCoreGeo = makeSmoothBlob(L.rCore, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.10, scaleX: 1.08, scaleY: 1.16, scaleZ: 0.96, seed: 101
    });
    const amberCore = markNamedPart(makeMesh('amber_heart_core', amberCoreGeo, matAmberCore, false));
    amberCore.position.set(L.cavityX - 0.02 * S, L.cavityY, L.cavityZ - 0.03 * S);
    animGroup.add(amberCore);

    const fossilBodyGeo = makeLatheProfile([
        [0, -0.055 * S], [0.028 * S, -0.042 * S], [0.038 * S, 0.0],
        [0.030 * S, 0.040 * S], [0.018 * S, 0.062 * S], [0, 0.070 * S]
    ], 8, [1.0, 1.0, 0.65]);
    const fossilBody = markNamedPart(makeMesh('amber_fossil_inclusion', fossilBodyGeo, matFossil, false));
    fossilBody.position.set(L.cavityX + 0.04 * S, L.cavityY + 0.03 * S, L.cavityZ + 0.08 * S);
    fossilBody.rotation.set(0.32, 0.45, -0.48);
    animGroup.add(fossilBody);

    const fossilWingGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.012 * S, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`amber_fossil_wing_${sgn > 0 ? 'l' : 'r'}`, fossilWingGeo, matFossil, false);
        wing.position.set(L.cavityX + 0.04 * S + sgn * 0.034 * S, L.cavityY + 0.04 * S, L.cavityZ + 0.075 * S);
        wing.rotation.set(0.28, 0.45 + sgn * 0.22, -0.48 + sgn * 0.42);
        animGroup.add(wing);
    }
    fossilWingGeo.dispose();

    const amberDomeGeo = makeSmoothBlob(L.rDome, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(12, 8), amp: 0.08, scaleX: 1.12, scaleY: 1.24, scaleZ: 1.04, seed: 109
    });
    const amberDome = markNamedPart(makeMesh('amber_hero_dome', amberDomeGeo, matAmberShell, false));
    amberDome.position.set(L.cavityX + 0.02 * S, L.cavityY + 0.01 * S, L.cavityZ + 0.02 * S);
    animGroup.add(amberDome);

    // Solidified Glossy Amber Pool at Base of Hero Cavity
    const poolGeo = makeSmoothBlob(0.24 * S, {
        wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.24, scaleZ: 1.18, seed: 122
    });
    const amberPool = markNamedPart(makeMesh('amber_ground_pool', poolGeo, matAmberDrip));
    amberPool.position.set(L.cavityX + 0.12 * S, L.baseY + 0.04 * S, L.cavityZ + 0.20 * S);
    animGroup.add(amberPool);

    // Main Viscous Resin Cascade from Hero Dome to Ground Pool
    const mainDripPts = [
        [L.cavityX + 0.06 * S, L.cavityY - 0.14 * S, L.cavityZ + 0.12 * S],
        [L.cavityX + 0.11 * S, L.cavityY - 0.30 * S, L.cavityZ + 0.22 * S],
        [L.cavityX + 0.13 * S, L.baseY + 0.22 * S, L.cavityZ + 0.24 * S],
        [L.cavityX + 0.12 * S, L.baseY + 0.03 * S, L.cavityZ + 0.20 * S]
    ];
    const mainDripGeo = makeTaperedTube(mainDripPts, [0.068 * S, 0.044 * S, 0.052 * S, 0.072 * S], 10, 8, { capEnds: true });
    const mainDrip = markNamedPart(makeMesh('amber_main_cascade', mainDripGeo, matAmberDrip));
    animGroup.add(mainDrip);

    // 4. Parametric Amber Resin Crystal Veins & Teardrops (Driven by resinVeins: 2..6)
    const veinAnchors = [
        { pos: [-0.26 * L.wRatio * S, L.baseY + L.rockH * 0.56, 0.34 * L.wRatio * S], rot: [0.36, -0.45, 0.38], h: 0.34 * S, r: 0.082 * S, dripDir: [-0.08 * S, -0.26 * S, 0.12 * S] },
        { pos: [-0.04 * L.wRatio * S, L.baseY + L.rockH * 0.86, 0.06 * L.wRatio * S], rot: [0.16, 0.24, -0.18], h: 0.38 * S, r: 0.090 * S, dripDir: [0.06 * S, -0.22 * S, 0.14 * S] },
        { pos: [-0.28 * L.wRatio * S, L.baseY + L.rockH * 0.50, -0.30 * L.wRatio * S], rot: [-0.42, 0.52, 0.32], h: 0.32 * S, r: 0.078 * S, dripDir: [-0.10 * S, -0.24 * S, -0.10 * S] },
        { pos: [0.32 * L.wRatio * S, L.baseY + L.rockH * 0.58, -0.16 * L.wRatio * S], rot: [-0.26, -0.60, -0.42], h: 0.30 * S, r: 0.074 * S, dripDir: [0.12 * S, -0.24 * S, -0.06 * S] },
        { pos: [0.08 * L.wRatio * S, L.baseY + L.rockH * 0.72, -0.26 * L.wRatio * S], rot: [-0.48, 0.18, -0.16], h: 0.28 * S, r: 0.070 * S, dripDir: [0.04 * S, -0.20 * S, -0.12 * S] },
        { pos: [-0.42 * L.wRatio * S, L.baseY + L.rockH * 0.36, 0.14 * L.wRatio * S], rot: [0.22, -0.82, 0.56], h: 0.26 * S, r: 0.068 * S, dripDir: [-0.10 * S, -0.18 * S, 0.08 * S] }
    ];

    for (let i = 0; i < resinVeins; i++) {
        const va = veinAnchors[i];
        const rC = va.r;
        const hC = va.h;
        const outerCrystalRaw = makeLatheProfile([
            [0, -0.08 * S],
            [rC * 0.92, -0.04 * S],
            [rC, hC * 0.28],
            [rC * 0.84, hC * 0.72],
            [rC * 0.32, hC * 0.94],
            [0, hC]
        ], 6);
        const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(outerCrystalRaw), 0.10);
        const outerCrystal = markNamedPart(makeMesh(`amber_crystal_vein_${i + 1}`, outerCrystalGeo, i % 2 === 0 ? matAmberShell : matAmberDrip, false));
        outerCrystal.position.set(va.pos[0], va.pos[1], va.pos[2]);
        outerCrystal.rotation.set(va.rot[0], va.rot[1], va.rot[2]);
        animGroup.add(outerCrystal);

        if (i % 2 === 0) {
            const innerCrystalRaw = makeLatheProfile([
                [0, -0.05 * S],
                [rC * 0.56, 0],
                [rC * 0.60, hC * 0.32],
                [rC * 0.42, hC * 0.70],
                [0, hC * 0.86]
            ], 6);
            const innerCrystal = makeMesh(`amber_crystal_core_${i + 1}`, makeFaceted(innerCrystalRaw), matAmberCore, false);
            innerCrystal.position.copy(outerCrystal.position);
            innerCrystal.rotation.copy(outerCrystal.rotation);
            animGroup.add(innerCrystal);
        }

        const p0 = va.pos;
        const pMid = [p0[0] + va.dripDir[0] * 0.55, p0[1] + va.dripDir[1] * 0.52, p0[2] + va.dripDir[2] * 0.55];
        const pEnd = [p0[0] + va.dripDir[0], Math.max(L.baseY + 0.04 * S, p0[1] + va.dripDir[1]), p0[2] + va.dripDir[2]];
        const dripGeo = makeTaperedTube([p0, pMid, pEnd], [rC * 0.48, rC * 0.30, rC * 0.44], 8, 6, { capEnds: true });
        const dripMesh = makeMesh(`amber_vein_drip_${i + 1}`, dripGeo, matAmberDrip);
        animGroup.add(dripMesh);
    }

    // 5. Gnarled Wrapping Forest Roots (Hero Asymmetry)
    const rootMainPts = [
        [-L.rockW * 0.16, L.baseY + L.rockH * 0.78, -L.rockD * 0.18],
        [-L.rockW * 0.36, L.baseY + L.rockH * 0.56, -L.rockD * 0.24],
        [-L.rockW * 0.48, L.baseY + L.rockH * 0.30, -L.rockD * 0.08],
        [-L.rockW * 0.54, L.baseY + 0.08 * S, 0.16 * L.wRatio * S],
        [-L.rockW * 0.60, L.baseY - 0.02 * S, 0.30 * L.wRatio * S]
    ];
    const rootMainGeo = makeTaperedTube(rootMainPts, [0.048 * S, 0.072 * S, 0.082 * S, 0.068 * S, 0.036 * S], 14, 8, { capEnds: true });
    const rootMain = markNamedPart(makeMesh('boulder_grip_root_main', rootMainGeo, matBark));
    animGroup.add(rootMain);

    const rootBranchPts = [
        [-L.rockW * 0.34, L.baseY + L.rockH * 0.54, -L.rockD * 0.22],
        [-L.rockW * 0.12, L.baseY + L.rockH * 0.34, -L.rockD * 0.42],
        [L.rockW * 0.16, L.baseY + 0.14 * S, -L.rockD * 0.48],
        [L.rockW * 0.36, L.baseY - 0.01 * S, -L.rockD * 0.44]
    ];
    const rootBranchGeo = makeTaperedTube(rootBranchPts, [0.056 * S, 0.052 * S, 0.044 * S, 0.024 * S], 10, 7, { capEnds: true });
    const rootBranch = markNamedPart(makeMesh('boulder_grip_root_branch', rootBranchGeo, matBark));
    animGroup.add(rootBranch);

    // 6. Optional Moss Cushions, Shelf Mushrooms & Understory Ferns
    if (hasMossAndFerns) {
        const mossSpecs = [
            [-0.18 * L.wRatio * S, L.baseY + L.rockH * 0.78, -0.02 * L.wRatio * S, 0.24 * S, 1.35, 0.48, 1.15, 0.14, 0.12],
            [0.24 * L.wRatio * S, L.baseY + L.rockH * 0.40, -0.32 * L.wRatio * S, 0.20 * S, 1.25, 0.52, 1.05, -0.22, -0.16],
            [-0.44 * L.wRatio * S, L.baseY + L.rockH * 0.36, 0.06 * L.wRatio * S, 0.19 * S, 1.15, 0.46, 1.22, 0.12, 0.26]
        ];
        for (const [mi, mSpec] of mossSpecs.entries()) {
            const [mx, my, mz, rM, sx, sy, sz, rx, rz] = mSpec;
            const mossGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 200 + mi });
            const moss = markNamedPart(makeMesh(`boulder_moss_pad_${mi + 1}`, mossGeo, matMoss));
            moss.position.set(mx, my, mz);
            moss.rotation.set(rx, mi * 0.9, rz);
            animGroup.add(moss);
        }

        const shroomSpecs = [
            [-0.48 * L.wRatio * S, L.baseY + 0.24 * S, 0.20 * L.wRatio * S, 0.11 * S, 0.14 * S, 0.12, -0.25],
            [-0.56 * L.wRatio * S, L.baseY + 0.18 * S, 0.28 * L.wRatio * S, 0.08 * S, 0.11 * S, 0.20, -0.40],
            [-0.42 * L.wRatio * S, L.baseY + 0.16 * S, 0.34 * L.wRatio * S, 0.065 * S, 0.09 * S, 0.16, 0.18]
        ];
        for (const [si, sSpec] of shroomSpecs.entries()) {
            const [sx, sy, sz, rCap, hStem, rx, rz] = sSpec;
            const stemGeo = makeLatheProfile([
                [0, -0.02 * S], [rCap * 0.30, 0], [rCap * 0.24, hStem * 0.65], [rCap * 0.28, hStem], [0, hStem + 0.01 * S]
            ], 7);
            const capGeo = makeLatheProfile([
                [0, 0], [rCap * 0.85, 0.005 * S], [rCap, rCap * 0.22],
                [rCap * 0.72, rCap * 0.56], [rCap * 0.28, rCap * 0.74], [0, rCap * 0.78]
            ], 9);
            const stem = makeMesh(`boulder_shroom_stem_${si + 1}`, stemGeo, matShroom);
            stem.position.set(sx, sy, sz);
            stem.rotation.set(rx, si * 1.1, rz);
            const cap = makeMesh(`boulder_shroom_cap_${si + 1}`, capGeo, matAmberDrip);
            cap.position.set(sx, sy + hStem * 0.92, sz);
            cap.rotation.set(rx, si * 1.1, rz);
            animGroup.add(stem, cap);
        }

        const fernSpecs = [
            [-0.62 * L.wRatio * S, L.baseY + 0.02 * S, -0.22 * L.wRatio * S, 0.34 * S, 0.30 * S, 0.4],
            [0.54 * L.wRatio * S, L.baseY + 0.02 * S, 0.36 * L.wRatio * S, 0.30 * S, 0.26 * S, -1.1],
            [0.36 * L.wRatio * S, L.baseY + 0.02 * S, -0.56 * L.wRatio * S, 0.32 * S, 0.28 * S, 2.2]
        ];
        for (const [fi, fSpec] of fernSpecs.entries()) {
            const [fx, fy, fz, fw, fh, fry] = fSpec;
            const fern = makeGroundFoliageClump(`boulder_fern_clump_${fi + 1}`, matFern, {
                blades: 5, width: fw, height: fh, tiltDeg: 28, shadow: false
            });
            fern.position.set(fx, fy, fz);
            fern.rotation.y = fry;
            animGroup.add(fern);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.cavityX + 0.12 * S, L.baseY + 0.08 * S, L.plinthRz + 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [-0.06 * L.wRatio * S, L.baseY + L.rockH * 0.96, -0.04 * L.wRatio * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([heroBoulder, strataL, strataR, rearButtress], {
        name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(earthBase, {
        name: 'col_boulder_base', type: 'box', parentNode: animGroup, layer: 'terrain'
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