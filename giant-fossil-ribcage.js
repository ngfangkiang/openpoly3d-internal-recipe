// Asset: giant_fossil_ribcage | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Monumental half-buried leviathan ribcage arch on a sculpted desert sandstone plinth with optional dig-site camp.
export const meta = {
    id: 'giant_fossil_ribcage',
    name: 'Giant Fossil Ribcage',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'desert_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['fossil', 'ribcage', 'bones', 'desert', 'skeleton', 'dinosaur', 'landmark', 'arch', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'red_canyon', 'petrified_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribPairs: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        archHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasExcavationGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun-Bleached Dig Site', values: { colorway: 'sun_bleached', accentColor: '', ribPairs: 5, archHeight: 1.0, hasExcavationGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Buried Relic Arch', values: { colorway: 'sun_bleached', accentColor: '', ribPairs: 4, archHeight: 0.8, hasExcavationGear: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Titan Red Canyon', values: { colorway: 'red_canyon', accentColor: '', ribPairs: 7, archHeight: 1.3, hasExcavationGear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Fossil Camp', values: { colorway: 'petrified_ash', accentColor: '#00E5FF', ribPairs: 5, archHeight: 1.1, hasExcavationGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low Wild Ribcage', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', ribPairs: 6, archHeight: 0.9, hasExcavationGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_excavation_tent', 'fossilized_titan_skull', 'sandstone_obelisk_ruin', 'arid_cactus_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'red_canyon', 'petrified_ash'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribPairs = clampInt(options.ribPairs, 4, 7, 5);
    const archHeight = clamp(options.archHeight, 0.8, 1.3, 1.0);
    const hasExcavationGear = options.hasExcavationGear !== undefined ? Boolean(options.hasExcavationGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribPairs, archHeight, hasExcavationGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sun_bleached: {
            bone: '#EAE0CC', boneDark: '#BDA988', sand: '#E2C285',
            rock: '#B87A52', scrub: '#5A8C52', wood: '#7D5330',
            glow: '#FF9E2C', plaqueBg: '#A66A43'
        },
        red_canyon: {
            bone: '#E4D4BA', boneDark: '#AD8D68', sand: '#D68D5E',
            rock: '#9E4D36', scrub: '#4E7D4A', wood: '#6A4224',
            glow: '#FF9E2C', plaqueBg: '#8A422E'
        },
        petrified_ash: {
            bone: '#CFCAC2', boneDark: '#8F8A82', sand: '#B8AE9E',
            rock: '#6C6F78', scrub: '#4D7362', wood: '#574436',
            glow: '#00E5FF', plaqueBg: '#5A5E68'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spineSpan = (3.4 + ribPairs * 0.56) * S;
    const L = strictLayout({
        S,
        ribPairs,
        archHeight,
        hasExcavationGear,
        plinthW: 5.4 * S,
        plinthH: 0.34 * S,
        plinthD: spineSpan + 1.8 * S,
        spineLen: spineSpan,
        spineY: 0.42 * S,
        ribSpanX: 2.05 * S,
        ribPeakY: 3.15 * archHeight * S,
        rSpine: 0.24 * S,
        rRibBase: 0.19 * S,
        rRibMid: 0.16 * S,
        rRibTip: 0.08 * S,
        weathering: roleProfile.weatheringPreset
    });

    const matBone = makeMat('mat_fossil_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.72, metalness: 0.02,
        microKind: 'horn_bone', weathering: 'subtle', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_fossil_bone_marrow', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.84, metalness: 0.02,
        microKind: 'horn_bone', weathering: 'subtle', aoMode: 'warm'
    });
    const matSand = makeMat('mat_desert_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm'
    });
    const matRock = makeMat('mat_sandstone_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matScrub = makeMat('mat_desert_scrub', 'primary_surface', {
        color: pal.scrub, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matWood = makeMat('mat_camp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_camp_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_fossil_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fossil_bone) matByName.mat_fossil_bone.color.set(p.bone);
        if (matByName.mat_fossil_bone_marrow) matByName.mat_fossil_bone_marrow.color.set(p.boneDark);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_sandstone_rock) matByName.mat_sandstone_rock.color.set(p.rock);
        if (matByName.mat_desert_scrub) matByName.mat_desert_scrub.color.set(p.scrub);
        if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
        if (matByName.mat_fossil_glow) {
            matByName.mat_fossil_glow.color.set(g);
            setDayEmissive(matByName.mat_fossil_glow, g, 0.24);
            setNightEmissive(matByName.mat_fossil_glow, g, 1.55);
        }
    });

    // 1. Desert Sandstone Plinth & Sculpted Drifting Dunes
    const plinth = markNamedPart(makeMesh(
        'fossil_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.4, 0.96),
        matRock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandCap = makeMesh(
        'fossil_sand_deck',
        makeRoundedBox(L.plinthW - 0.18 * S, 0.14 * S, L.plinthD - 0.18 * S, 0.08 * S, 2, 2.35),
        matSand
    );
    sandCap.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(sandCap);

    const duneSpecs = [
        { name: 'fossil_dune_l', pos: [-L.plinthW * 0.24, L.plinthH + 0.02 * S, -L.plinthD * 0.08], sx: 1.45, sy: 0.38, sz: 2.35, r: 0.92 * S },
        { name: 'fossil_dune_r', pos: [L.plinthW * 0.25, L.plinthH + 0.04 * S, L.plinthD * 0.10], sx: 1.38, sy: 0.42, sz: 2.20, r: 0.88 * S },
        { name: 'fossil_dune_rear', pos: [0.15 * S, L.plinthH + 0.06 * S, -L.plinthD * 0.30], sx: 1.85, sy: 0.44, sz: 1.25, r: 0.86 * S }
    ];
    for (const ds of duneSpecs) {
        const duneGeo = makeSmoothBlob(ds.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: ds.sx, scaleY: ds.sy, scaleZ: ds.sz });
        const dune = makeMesh(ds.name, duneGeo, matSand);
        dune.position.set(ds.pos[0], ds.pos[1], ds.pos[2]);
        animGroup.add(dune);
    }

    // 2. Articulated Spine & Vertebral Column
    const spineCurveX = (u) => Math.sin((u - 0.5) * Math.PI * 1.15) * 0.26 * S;
    const spineCurveY = (u) => L.spineY + Math.sin(u * Math.PI) * 0.16 * S;
    const zStart = -L.spineLen * 0.5;
    const zEnd = L.spineLen * 0.5;

    const spinePts = [];
    const spineRadii = [];
    const spineSamples = 9;
    for (let i = 0; i <= spineSamples; i++) {
        const u = i / spineSamples;
        const z = zStart + u * L.spineLen;
        const archScale = 0.72 + 0.34 * Math.sin(u * Math.PI);
        spinePts.push([spineCurveX(u), spineCurveY(u), z]);
        spineRadii.push(L.rSpine * archScale);
    }
    const spineCore = markNamedPart(makeMesh(
        'fossil_spine_column',
        makeTaperedTube(spinePts, spineRadii, lodSeg(18, 10), lodSeg(8, 6), { profile: 'round', capEnds: true }),
        matBoneDark
    ));
    animGroup.add(spineCore);

    const ribCollidersL = [];
    const ribCollidersR = [];

    const neuralSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.22 * S, 0.04 * S, 1, 2.4, 0.78));
    const condyleGeo = makeSmoothBlob(0.19 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 1.25, scaleY: 1.05, scaleZ: 1.1 });

    for (let i = 0; i < L.ribPairs; i++) {
        const u = L.ribPairs === 1 ? 0.5 : (i + 0.45) / (L.ribPairs - 0.1);
        const zV = zStart + (0.10 + 0.80 * (i / Math.max(1, L.ribPairs - 1))) * L.spineLen;
        const xV = spineCurveX(u);
        const yV = spineCurveY(u);
        const bellyWeight = 0.74 + 0.32 * Math.sin(Math.PI * ((i + 0.5) / L.ribPairs));

        // Sculpted vertebra centrum + dorsal neural process
        const vertW = 0.56 * bellyWeight * S;
        const vertH = 0.46 * bellyWeight * S;
        const vertD = 0.36 * S;
        const vert = markNamedPart(makeMesh(
            `spine_vertebra_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(vertW, vertH, vertD, 0.08 * S, 2, 2.35)),
            matBone
        ));
        vert.position.set(xV, yV, zV);
        vert.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
        animGroup.add(vert);

        const neural = makeMesh(`spine_neural_crest_${i + 1}`, neuralSpineGeo, matBoneDark);
        neural.position.set(xV, yV + vertH * 0.52, zV - 0.05 * S);
        neural.rotation.x = -0.32;
        animGroup.add(neural);

        // Sweeping Left & Right Giant Ribs
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const isBrokenRib = (sgn === 1 && i === L.ribPairs - 1) || (sgn === -1 && i === 1 && L.ribPairs >= 5);
            const spanX = L.ribSpanX * bellyWeight * (0.94 + rand() * 0.12);
            const peakY = L.ribPeakY * bellyWeight * (0.95 + rand() * 0.10);
            const sweepZ = (i - (L.ribPairs - 1) * 0.5) * 0.12 * S + (rand() - 0.5) * 0.10 * S;

            const condyle = makeMesh(`rib_condyle_${sideTag}_${i + 1}`, condyleGeo, matBoneDark);
            condyle.position.set(xV + sgn * (vertW * 0.46), yV + 0.04 * S, zV);
            animGroup.add(condyle);

            const fullRibPts = [
                [xV + sgn * (vertW * 0.34), yV + 0.02 * S, zV],
                [xV + sgn * (spanX * 0.52), yV + peakY * 0.16, zV + sweepZ * 0.25],
                [xV + sgn * (spanX * 0.94), yV + peakY * 0.46, zV + sweepZ * 0.55],
                [xV + sgn * (spanX * 0.88), yV + peakY * 0.78, zV + sweepZ * 0.82],
                [xV + sgn * (spanX * 0.54), yV + peakY * 0.97, zV + sweepZ],
                [xV + sgn * (spanX * 0.24), yV + peakY * 0.92, zV + sweepZ * 1.12]
            ];
            const fullRibRadii = [
                L.rRibBase * bellyWeight,
                L.rRibBase * 0.96 * bellyWeight,
                L.rRibMid * bellyWeight,
                L.rRibMid * 0.88 * bellyWeight,
                L.rRibTip * 1.25 * bellyWeight,
                L.rRibTip * 0.82 * bellyWeight
            ];

            const ribPts = isBrokenRib ? fullRibPts.slice(0, 4) : fullRibPts;
            const ribRads = isBrokenRib ? fullRibRadii.slice(0, 4) : fullRibRadii;
            const ribGeo = makeTaperedTube(ribPts, ribRads, lodSeg(14, 8), lodSeg(8, 6), {
                profile: 'd_trim',
                aspect: 1.38,
                dFlat: 0.72,
                capEnds: true,
                normalHint: [0, 0, 1]
            });
            const ribMesh = markNamedPart(makeMesh(`fossil_rib_${sideTag}_${i + 1}`, ribGeo, matBone));
            animGroup.add(ribMesh);

            if (sgn > 0) ribCollidersL.push(ribMesh);
            else ribCollidersR.push(ribMesh);
        }
    }
    neuralSpineGeo.dispose();
    condyleGeo.dispose();

    // 3. Asymmetric Hero Accents: Half-Buried Scapula & Fallen Broken Rib Shard
    const scapulaPts = [
        [-0.42 * S, 0], [-0.56 * S, 0.58 * S], [-0.32 * S, 1.32 * S],
        [0.18 * S, 1.46 * S], [0.54 * S, 0.88 * S], [0.46 * S, 0.22 * S], [0.22 * S, 0]
    ];
    const scapulaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scapulaPts, 0.16 * S, 0.04 * S, { cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const scapula = markNamedPart(makeMesh('fossil_buried_scapula', scapulaGeo, matBone));
    scapula.position.set(-L.plinthW * 0.30, L.plinthH - 0.04 * S, L.plinthD * 0.28);
    scapula.rotation.set(0.22, 0.62, -0.34);
    animGroup.add(scapula);

    const fallenPts = [
        [0.65 * S, L.plinthH + 0.06 * S, L.plinthD * 0.24],
        [1.12 * S, L.plinthH + 0.18 * S, L.plinthD * 0.18],
        [1.56 * S, L.plinthH + 0.10 * S, L.plinthD * 0.04]
    ];
    const fallenRib = makeMesh(
        'fossil_fallen_rib_shard',
        makeTaperedTube(fallenPts, [0.11 * S, 0.13 * S, 0.07 * S], lodSeg(10, 6), lodSeg(7, 5), { profile: 'd_trim', aspect: 1.3, capEnds: true }),
        matBone
    );
    animGroup.add(fallenRib);

    // 4. Chiseled Sandstone Outcrops & Desert Agave Scrub (Front & Back-3/4 Polish)
    const boulderSpecs = [
        { name: 'sandstone_outcrop_fl', pos: [-L.plinthW * 0.34, L.plinthH + 0.22 * S, L.plinthD * 0.34], scale: 0.54 * S, seed: 11 },
        { name: 'sandstone_outcrop_br', pos: [L.plinthW * 0.33, L.plinthH + 0.26 * S, -L.plinthD * 0.32], scale: 0.62 * S, seed: 23 },
        { name: 'sandstone_outcrop_bl', pos: [-L.plinthW * 0.32, L.plinthH + 0.18 * S, -L.plinthD * 0.34], scale: 0.44 * S, seed: 37 }
    ];
    for (const bs of boulderSpecs) {
        const bRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], rx: bs.scale * 1.1, ry: bs.scale * 0.72, rz: bs.scale * 0.95 },
            { op: 'add', pos: [bs.scale * 0.45, -bs.scale * 0.18, bs.scale * 0.25], r: bs.scale * 0.55 },
            { op: 'sub', pos: [-bs.scale * 0.35, bs.scale * 0.42, bs.scale * 0.3], r: bs.scale * 0.38 }
        ], { resolution: 16, blend: 0.18, noiseAmp: 0.04, seed: bs.seed });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(bRaw));
        const bMesh = makeMesh(bs.name, bGeo, matRock);
        bMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        animGroup.add(bMesh);
    }

    const leafGeo = makeRoundedBox(0.14 * S, 0.52 * S, 0.07 * S, 0.03 * S, 1, 2.3, 0.48);
    const scrubCenters = [
        [-L.plinthW * 0.35, L.plinthH + 0.04 * S, L.plinthD * 0.14],
        [L.plinthW * 0.34, L.plinthH + 0.04 * S, -L.plinthD * 0.16],
        [-L.plinthW * 0.26, L.plinthH + 0.05 * S, -L.plinthD * 0.36]
    ];
    for (let si = 0; si < scrubCenters.length; si++) {
        const [cx, cy, cz] = scrubCenters[si];
        for (let bi = 0; bi < 4; bi++) {
            const ang = (bi / 4) * Math.PI * 2 + si * 0.6;
            const leaf = makeMesh(`desert_agave_${si + 1}_${bi + 1}`, leafGeo, matScrub);
            leaf.position.set(cx + Math.cos(ang) * 0.12 * S, cy + 0.18 * S, cz + Math.sin(ang) * 0.12 * S);
            leaf.rotation.set(0.52 * Math.sin(ang), ang, -0.52 * Math.cos(ang));
            animGroup.add(leaf);
        }
    }
    leafGeo.dispose();

    // 5. Optional Excavation Dig-Site Camp, Lantern Post, Survey Plaque & Amber Crystals
    if (L.hasExcavationGear) {
        const campX = L.plinthW * 0.30;
        const campZ = L.plinthD * 0.32;

        // Expedition supply crate clamped inside plinth
        const crate = markNamedPart(makeMesh(
            'dig_supply_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.48 * S, 0.54 * S, 0.04 * S, 2, 2.45)),
            matWood
        ));
        crate.position.set(campX, L.plinthH + 0.24 * S, campZ);
        crate.rotation.y = -0.32;
        animGroup.add(crate);

        const crateStrap = makeMesh(
            'dig_crate_iron_band',
            makeRoundedBox(0.71 * S, 0.08 * S, 0.57 * S, 0.015 * S, 1, 2.5),
            matIron
        );
        crateStrap.position.set(campX, L.plinthH + 0.24 * S, campZ);
        crateStrap.rotation.y = -0.32;
        animGroup.add(crateStrap);

        // Wooden lantern post + iron bracket + bridged hanging chain + glowing lantern
        const postX = campX - 0.58 * S;
        const postZ = campZ + 0.12 * S;
        const postTopY = L.plinthH + 1.82 * S;
        const lanternPost = markNamedPart(makeMesh(
            'dig_lantern_post',
            makeRoundedBox(0.13 * S, 1.88 * S, 0.13 * S, 0.03 * S, 1, 2.4, 0.86),
            matWood
        ));
        lanternPost.position.set(postX, L.plinthH + 0.90 * S, postZ);
        animGroup.add(lanternPost);

        const armEndX = postX - 0.46 * S;
        makeStrutBetween('dig_lantern_bracket', [postX, postTopY - 0.10 * S, postZ], [armEndX, postTopY - 0.06 * S, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('dig_lantern_brace', [postX, postTopY - 0.44 * S, postZ], [postX - 0.28 * S, postTopY - 0.08 * S, postZ], 0.022 * S, matWood, { parent: animGroup, embed: 0.03 * S });

        const lanternY = postTopY - 0.42 * S;
        makeStrutBetween('dig_lantern_chain', [armEndX, postTopY - 0.06 * S, postZ], [armEndX, lanternY + 0.16 * S, postZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('dig_lantern_cap', makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.4, 0.72), matIron);
        lanternCap.position.set(armEndX, lanternY + 0.14 * S, postZ);
        const lanternBase = makeMesh('dig_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.4), matIron);
        lanternBase.position.set(armEndX, lanternY - 0.14 * S, postZ);
        const lanternGlass = markNamedPart(makeMesh('dig_lantern_core', makeRoundedBox(0.17 * S, 0.22 * S, 0.17 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanternGlass.position.set(armEndX, lanternY, postZ);
        animGroup.add(lanternCap, lanternBase, lanternGlass);

        // Sandstone Dig-Site Survey Tablet with 512px Motif Decal
        const tablet = markNamedPart(makeMesh(
            'fossil_survey_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.94 * S, 0.18 * S, 0.05 * S, 2, 2.4, 0.90)),
            matRock
        ));
        tablet.position.set(-L.plinthW * 0.20, L.plinthH + 0.44 * S, L.plinthD * 0.36);
        tablet.rotation.y = 0.22;
        animGroup.add(tablet);

        const plaqueMat = makeCanvasDecal('mat_fossil_survey_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.plaqueBg,
                primaryColor: pal.bone,
                accentColor: glowHex
            });
            ctx2d.fillStyle = pal.bone;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SITE 04', w * 0.5, h * 0.88, w * 0.78);
        }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });
        mountSurfaceDecal('fossil_survey_decal', tablet, plaqueMat, [0.58 * S, 0.58 * S], {
            face: '+z',
            surfaceOffset: 0.010 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Localized Glowing Fossil Amber Crystal Cluster nestled beside center spine
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.48 * S, 0.16 * S, 0.04 * S, 1, 2.2, 0.36)));
        for (const [ci, dx, dz, rx, rz, sc] of [
            [1, -0.44 * S, -0.18 * S, 0.16, 0.24, 1.0],
            [2, -0.58 * S, -0.04 * S, -0.18, 0.38, 0.76],
            [3, -0.34 * S, -0.30 * S, 0.28, -0.16, 0.68]
        ]) {
            const cry = makeMesh(`fossil_amber_crystal_${ci}`, crystalGeo, matGlow, false);
            cry.position.set(dx, L.plinthH + 0.20 * S * sc, dz);
            cry.rotation.set(rx, ci * 0.9, rz);
            cry.scale.setScalar(sc);
            animGroup.add(cry);
        }
        crystalGeo.dispose();
    }

    // 6. Standard Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.plinthD * 0.44], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.spineY + L.ribPeakY * 0.98, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.spineY + 0.36 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_fossil_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    if (ribCollidersL.length > 0) {
        addCollider({
            name: 'col_fossil_ribwall_l',
            type: 'box',
            parentNode: animGroup,
            center: [L.ribSpanX * 0.62, L.spineY + L.ribPeakY * 0.48, 0],
            halfExtents: [L.ribSpanX * 0.38, L.ribPeakY * 0.50, L.spineLen * 0.50],
            layer: 'architecture'
        });
    }
    if (ribCollidersR.length > 0) {
        addCollider({
            name: 'col_fossil_ribwall_r',
            type: 'box',
            parentNode: animGroup,
            center: [-L.ribSpanX * 0.62, L.spineY + L.ribPeakY * 0.48, 0],
            halfExtents: [L.ribSpanX * 0.38, L.ribPeakY * 0.50, L.spineLen * 0.50],
            layer: 'architecture'
        });
    }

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