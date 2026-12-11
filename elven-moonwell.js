// Asset: elven_moonwell | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sanctuary marble moonwell with glowing lunar pool, crescent filigree arch, and asymmetric silver-bark moon-tree.

export const meta = {
    id: 'elven_moonwell',
    name: 'Elven Moonwell',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_glow', 'equippable_sockets', 'sanctuary_fountain'],
    sceneTags: ['elven', 'moonwell', 'fountain', 'shrine', 'fantasy', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_glade', options: ['silver_glade', 'twilight_amethyst', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        archStyle: { type: 'select', group: 'structure', default: 'crescent_arch', options: ['crescent_arch', 'twin_obelisk', 'open_shrine'] },
        hasMoonTree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Glade Moonwell', values: { colorway: 'silver_glade', accentColor: '', basinRadius: 1.55, archStyle: 'crescent_arch', hasMoonTree: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Glade Basin', values: { colorway: 'silver_glade', accentColor: '', basinRadius: 1.25, archStyle: 'open_shrine', hasMoonTree: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded High Sanctuary', values: { colorway: 'autumn_gold', accentColor: '', basinRadius: 1.85, archStyle: 'crescent_arch', hasMoonTree: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Vigil', values: { colorway: 'twilight_amethyst', accentColor: '#00E5FF', basinRadius: 1.70, archStyle: 'crescent_arch', hasMoonTree: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Runic Obelisk Well', values: { colorway: 'twilight_amethyst', accentColor: '#7CE8FF', basinRadius: 1.40, archStyle: 'twin_obelisk', hasMoonTree: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['elven_starlight_spire', 'elven_waystone_arch', 'elven_moon_lantern_post', 'elven_ancient_treehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeBranchingTree, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_glade', 'twilight_amethyst', 'autumn_gold'], 'silver_glade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.25, 1.85, 1.55);
    const archStyle = pick(options.archStyle, ['crescent_arch', 'twin_obelisk', 'open_shrine'], 'crescent_arch');
    const hasMoonTree = options.hasMoonTree !== undefined ? Boolean(options.hasMoonTree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, archStyle, hasMoonTree, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_glade: {
            marble: '#ECE9E2', stoneDark: '#6B7482', moss: '#4E9A4A', bark: '#8D857B',
            foliage: '#58BFA2', brass: '#D6AC52', lotus: '#F6D7EA', glow: '#36E4FF'
        },
        twilight_amethyst: {
            marble: '#E2E0EC', stoneDark: '#595E75', moss: '#3F7D5C', bark: '#736D80',
            foliage: '#8F6FD6', brass: '#CBB27A', lotus: '#E8C4FF', glow: '#4DE8FF'
        },
        autumn_gold: {
            marble: '#F2EADE', stoneDark: '#78716B', moss: '#658F3E', bark: '#826A56',
            foliage: '#DE9242', brass: '#DFAA46', lotus: '#FFE4C4', glow: '#66F0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_glade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlinth = (basinRadius + 1.18) * S;
    const moundH = 0.22 * S;
    const dais1H = 0.18 * S;
    const dais2H = 0.16 * S;
    const dais1TopY = moundH + dais1H;
    const dais2TopY = dais1TopY + dais2H;
    const basinBaseY = dais2TopY - 0.02 * S;
    const basinH = 0.76 * S;
    const waterY = basinBaseY + 0.56 * S;
    const colH = 2.48 * S;
    const archSpanX = rBasin + 0.18 * S;
    const archZ = -0.18 * S;
    const archApexY = dais2TopY + colH + 1.48 * S;

    const L = strictLayout({
        S, rBasin, rPlinth, moundH, dais1H, dais2H, dais1TopY, dais2TopY,
        rDais1: rPlinth * 0.85,
        rDais2: rBasin + 0.44 * S,
        basinBaseY, basinH, waterY,
        rWater: rBasin * 0.83,
        colH, archSpanX, archZ, archApexY,
        orbY: archApexY - 0.52 * S,
        steleZ: -(rBasin + 0.22 * S)
    });

    const matMarble = makeMat('mat_moonwell_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, aoMode: 'cool'
    });
    const matStoneDark = makeMat('mat_moonwell_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.02
    });
    const matMoss = makeMat('mat_moonwell_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, aoBottom: 0.52
    });
    const matBark = makeMat('mat_moonwell_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_moonwell_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02, aoBottom: 0.62
    });
    const matBrass = makeMat('mat_moonwell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLotus = makeMat('mat_moonwell_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_moonwell_glass', 'glass_clear', {
        color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matWater = makeMat('mat_moonwell_water', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_moonwell_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { pulseHz: 0.42, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_glade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moonwell_marble) matByName.mat_moonwell_marble.color.set(p.marble);
        if (matByName.mat_moonwell_stone_dark) matByName.mat_moonwell_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_moonwell_moss) matByName.mat_moonwell_moss.color.set(p.moss);
        if (matByName.mat_moonwell_bark) matByName.mat_moonwell_bark.color.set(p.bark);
        if (matByName.mat_moonwell_foliage) matByName.mat_moonwell_foliage.color.set(p.foliage);
        if (matByName.mat_moonwell_brass) matByName.mat_moonwell_brass.color.set(p.brass);
        if (matByName.mat_moonwell_lotus) matByName.mat_moonwell_lotus.color.set(p.lotus);
        if (matByName.mat_moonwell_water) {
            matByName.mat_moonwell_water.color.set(g);
            setDayEmissive(matByName.mat_moonwell_water, g, 0.28);
            setNightEmissive(matByName.mat_moonwell_water, g, 1.30);
        }
        if (matByName.mat_moonwell_crystal) {
            matByName.mat_moonwell_crystal.color.set(g);
            setDayEmissive(matByName.mat_moonwell_crystal, g, 0.35);
            setNightEmissive(matByName.mat_moonwell_crystal, g, 1.65);
        }
    });

    // 1. Stepped Mossy Mound & Octagonal Marble Dais
    const plinthGroup = makeGroup('moonwell_plinth_group');
    animGroup.add(plinthGroup);

    const moundGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.99, 0], [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.95, L.moundH * 0.85], [L.rPlinth * 0.88, L.moundH], [0, L.moundH]
    ], 16, null, 38);
    const moundMesh = markNamedPart(makeMesh('moonwell_moss_mound', moundGeo, matMoss));
    plinthGroup.add(moundMesh);

    const dais1Geo = makeLatheProfile([
        [0, 0], [L.rDais1, 0], [L.rDais1, L.dais1H * 0.78],
        [L.rDais1 - 0.04 * S, L.dais1H], [0, L.dais1H]
    ], 8, null, 30);
    const dais1Mesh = markNamedPart(makeMesh('moonwell_dais_lower', dais1Geo, matStoneDark));
    dais1Mesh.position.y = L.moundH - 0.02 * S;
    dais1Mesh.rotation.y = Math.PI / 8;
    plinthGroup.add(dais1Mesh);

    const dais2Geo = makeLatheProfile([
        [0, 0], [L.rDais2, 0], [L.rDais2, L.dais2H * 0.78],
        [L.rDais2 - 0.04 * S, L.dais2H], [0, L.dais2H]
    ], 8, null, 30);
    const dais2Mesh = markNamedPart(makeMesh('moonwell_dais_upper', dais2Geo, matMarble));
    dais2Mesh.position.y = L.dais1TopY - 0.02 * S;
    dais2Mesh.rotation.y = Math.PI / 8;
    plinthGroup.add(dais2Mesh);

    // Front ceremonial entrance steps (+Z), strictly clamped inside plinth
    const step1 = makeMesh('moonwell_front_step_1', makeRoundedBox(1.36 * S, L.dais1H + 0.02 * S, 0.42 * S, 0.03 * S, 2, 2.4), matMarble);
    step1.position.set(0, L.moundH + L.dais1H * 0.5 - 0.01 * S, L.rDais1 * 0.92 + 0.08 * S);
    const step2 = makeMesh('moonwell_front_step_2', makeRoundedBox(1.12 * S, L.dais2H + 0.02 * S, 0.36 * S, 0.03 * S, 2, 2.4), matMarble);
    step2.position.set(0, L.dais1TopY + L.dais2H * 0.5 - 0.01 * S, L.rDais2 * 0.90 + 0.10 * S);
    plinthGroup.add(step1, step2);

    // 2. Carved Marble Moonwell Basin & Glowing Lunar Pool
    const basinGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.94, 0],
        [L.rBasin * 1.03, 0.12 * S],
        [L.rBasin * 0.92, 0.30 * S],
        [L.rBasin * 1.03, 0.60 * S],
        [L.rBasin * 1.08, 0.71 * S],
        [L.rBasin * 0.96, L.basinH],
        [L.rBasin * 0.85, 0.70 * S],
        [L.rBasin * 0.81, 0.24 * S],
        [0, 0.22 * S]
    ], 16, null, 34);
    const basinMesh = markNamedPart(makeMesh('moonwell_marble_basin', basinGeo, matMarble));
    basinMesh.position.y = L.basinBaseY;
    animGroup.add(basinMesh);

    const brassBandGeo = makeLatheProfile([
        [0, 0], [L.rBasin * 0.96, 0], [L.rBasin * 0.96, 0.07 * S], [0, 0.07 * S]
    ], 16, null, 28);
    const brassBand = makeMesh('moonwell_basin_brass_band', brassBandGeo, matBrass);
    brassBand.position.y = L.basinBaseY + 0.27 * S;
    animGroup.add(brassBand);

    const waterGeo = makeLatheProfile([
        [0, 0], [L.rWater, 0], [L.rWater, 0.04 * S], [0, 0.04 * S]
    ], 16, null, 30);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.y = L.waterY;
    animGroup.add(waterMesh);

    // Sculpted rim finials around basin perimeter (avoiding rear spout and arch columns)
    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.11 * S, 0.05 * S], [0.06 * S, 0.14 * S], [0.08 * S, 0.20 * S], [0, 0.25 * S]
    ], 8, null, 30);
    for (const deg of [-45, 45, -135, 135]) {
        const rad = deg * Math.PI / 180;
        const fin = makeMesh(`moonwell_rim_finial_${deg < 0 ? 'r' : 'l'}_${Math.abs(deg)}`, finialGeo, matBrass);
        fin.position.set(Math.sin(rad) * L.rBasin * 0.96, L.basinBaseY + L.basinH - 0.02 * S, Math.cos(rad) * L.rBasin * 0.96);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Floating Lily Pads & Moon-Lotus Blossoms
    const padGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.19 * S, 0.025 * S], [0, 0.028 * S]
    ], 10, null, 35);
    const petalGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2 });
    const padCoords = [
        [0.42 * L.rWater, 0.36 * L.rWater, true],
        [-0.48 * L.rWater, 0.24 * L.rWater, true],
        [0.24 * L.rWater, -0.46 * L.rWater, false],
        [-0.30 * L.rWater, -0.42 * L.rWater, false]
    ];
    for (const [idx, [px, pz, hasBloom]] of padCoords.entries()) {
        const pad = makeMesh(`moonwell_lily_pad_${idx + 1}`, padGeo, matMoss);
        pad.position.set(px, L.waterY + 0.028 * S, pz);
        pad.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pad);
        if (hasBloom) {
            const bloom = makeMesh(`moonwell_lotus_${idx + 1}`, petalGeo, matLotus);
            bloom.position.set(px, L.waterY + 0.07 * S, pz);
            animGroup.add(bloom);
        }
    }
    padGeo.dispose(); petalGeo.dispose();

    // 3. Rear Water-Spout Sanctuary Stele & 512px Elven Filigree Medallion (Back-3/4 Focal Polish)
    const steleH = 1.62 * S;
    const steleW = 0.92 * S;
    const steleD = 0.36 * S;
    const steleMesh = markNamedPart(makeMesh('moonwell_rear_stele', makeRoundedBox(steleW, steleH, steleD, 0.06 * S, 2, 2.4, 0.84), matMarble));
    steleMesh.position.set(0, L.dais2TopY + steleH * 0.5 - 0.02 * S, L.steleZ);
    animGroup.add(steleMesh);

    const steleCap = makeMesh('moonwell_stele_cap', makeRoundedBox(steleW * 0.92, 0.16 * S, steleD * 1.18, 0.04 * S, 2, 2.4), matBrass);
    steleCap.position.set(0, L.dais2TopY + steleH - 0.02 * S, L.steleZ);
    animGroup.add(steleCap);

    const spoutShell = makeMesh('moonwell_water_spout', makeRoundedBox(0.32 * S, 0.14 * S, 0.36 * S, 0.04 * S, 2, 2.4), matBrass);
    spoutShell.position.set(0, L.basinBaseY + L.basinH + 0.24 * S, L.steleZ + steleD * 0.5 + 0.12 * S);
    animGroup.add(spoutShell);

    const streamStartZ = L.steleZ + steleD * 0.5 + 0.26 * S;
    const streamStartY = L.basinBaseY + L.basinH + 0.22 * S;
    const streamGeo = makeTaperedTube([
        [0, streamStartY, streamStartZ],
        [0, streamStartY - 0.06 * S, streamStartZ + 0.14 * S],
        [0, L.waterY + 0.18 * S, streamStartZ + 0.26 * S],
        [0, L.waterY - 0.02 * S, streamStartZ + 0.30 * S]
    ], [0.06 * S, 0.055 * S, 0.048 * S, 0.075 * S], 12, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1] });
    const waterStream = makeMesh('moonwell_water_stream', streamGeo, matWater, false);
    animGroup.add(waterStream);

    const filigreeMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.26 });
    mountSurfaceDecal('moonwell_stele_back_crest', steleMesh, filigreeMat, [0.56 * S, 0.56 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.18 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Architectural Structure Variants (archStyle knob adds/removes distinct hero meshes)
    let roofMountY = L.dais2TopY + steleH + 0.14 * S;
    let archGroup = null;

    if (archStyle === 'crescent_arch') {
        archGroup = makeGroup('moonwell_arch_group');
        animGroup.add(archGroup);

        const colGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.28 * S, 0.16 * S], [0.22 * S, 0.24 * S],
            [0.18 * S, L.colH * 0.55], [0.16 * S, L.colH - 0.26 * S],
            [0.24 * S, L.colH - 0.12 * S], [0.27 * S, L.colH], [0, L.colH]
        ], 10, null, 32);
        const collarGeo = makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.21 * S, 0.09 * S], [0, 0.09 * S]
        ], 10, null, 28);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * L.archSpanX;
            const col = markNamedPart(makeMesh(`moonwell_pillar_${sideTag}`, colGeo, matMarble));
            col.position.set(cx, L.dais2TopY - 0.02 * S, L.archZ);
            archGroup.add(col);

            const collar = makeMesh(`moonwell_pillar_collar_${sideTag}`, collarGeo, matBrass);
            collar.position.set(cx, L.dais2TopY + L.colH - 0.28 * S, L.archZ);
            archGroup.add(collar);

            const archPts = [];
            for (let i = 0; i <= 10; i++) {
                const t = i / 10;
                const ang = t * Math.PI * 0.5;
                const ax = sgn * L.archSpanX * Math.cos(ang);
                const ay = L.dais2TopY + L.colH - 0.04 * S + Math.sin(ang) * (1.42 * S) + Math.pow(t, 3) * 0.14 * S;
                archPts.push([ax, ay, L.archZ]);
            }
            const archRibGeo = makeTaperedTube(archPts, [0.16 * S, 0.14 * S, 0.11 * S], 14, 8, {
                profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
            });
            const archRib = markNamedPart(makeMesh(`moonwell_arch_rib_${sideTag}`, archRibGeo, matMarble));
            archGroup.add(archRib);

            const trimPts = archPts.map(([ax, ay, az]) => [ax * 0.94, ay - 0.06 * S, az]);
            const trimGeo = makeTaperedTube(trimPts, [0.045 * S, 0.04 * S, 0.035 * S], 12, 6);
            const trimMesh = makeMesh(`moonwell_arch_filigree_${sideTag}`, trimGeo, matBrass);
            archGroup.add(trimMesh);
        }
        colGeo.dispose(); collarGeo.dispose();

        // Sculpted Crescent Moon Crest at Arch Apex
        const crestPts = [];
        const rOuter = 0.42 * S, rInner = 0.30 * S;
        for (let i = 0; i <= 10; i++) {
            const a = (-135 + (i / 10) * 270) * Math.PI / 180;
            crestPts.push([Math.sin(a) * rOuter, -Math.cos(a) * rOuter]);
        }
        for (let i = 10; i >= 0; i--) {
            const a = (-125 + (i / 10) * 250) * Math.PI / 180;
            crestPts.push([Math.sin(a) * rInner, -Math.cos(a) * rInner + 0.09 * S]);
        }
        const crescentGeo = makeBeveledExtrude(crestPts, 0.12 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
        const crescentMesh = markNamedPart(makeMesh('moonwell_crescent_crest', crescentGeo, matBrass));
        crescentMesh.position.set(0, L.archApexY + 0.32 * S, L.archZ);
        archGroup.add(crescentMesh);

        // Zeroed core_pivot hosting floating Lunar Energy Orb
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, L.archZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.65 }
        });
        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.04 })));
        const orbMesh = markNamedPart(makeMesh('beacon_core', orbGeo, matCrystal, false));
        orbMesh.userData.allowFloat = true;
        corePivot.add(orbMesh);

        const haloRingPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            haloRingPts.push([Math.cos(a) * 0.28 * S, Math.sin(a) * 0.28 * S, 0]);
        }
        const haloRing = makeMesh('moonwell_orb_halo', makeTaperedTube(haloRingPts, 0.022 * S, 16, 6, { closed: true }), matBrass);
        haloRing.rotation.x = 0.42;
        haloRing.userData.allowFloat = true;
        corePivot.add(haloRing);

        roofMountY = L.archApexY + 0.74 * S;
    } else if (archStyle === 'twin_obelisk') {
        archGroup = makeGroup('moonwell_obelisk_group');
        animGroup.add(archGroup);

        const obeliskSpecs = [
            ['l_back', L.rBasin + 0.18 * S, -0.42 * S, 2.55 * S],
            ['r_back', -(L.rBasin + 0.18 * S), -0.42 * S, 2.55 * S],
            ['l_front', L.rBasin + 0.14 * S, 0.82 * S, 1.55 * S],
            ['r_front', -(L.rBasin + 0.14 * S), 0.82 * S, 1.55 * S]
        ];
        const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.12 * S, 0.12 * S], [0, 0.34 * S]
        ], 6, null, 20)));
        for (const [tag, ox, oz, oh] of obeliskSpecs) {
            const shaft = markNamedPart(makeMesh(`moonwell_obelisk_${tag}`, makeRoundedBox(0.38 * S, oh, 0.38 * S, 0.04 * S, 2, 2.4, 0.62), matMarble));
            shaft.position.set(ox, L.dais2TopY + oh * 0.5 - 0.02 * S, oz);
            const band = makeMesh(`moonwell_obelisk_band_${tag}`, makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.02 * S, 1, 2.5), matBrass);
            band.position.set(ox, L.dais2TopY + oh * 0.68, oz);
            const tip = makeMesh(`moonwell_obelisk_crystal_${tag}`, tipGeo, matCrystal, false);
            tip.position.set(ox, L.dais2TopY + oh + 0.08 * S, oz);
            tip.userData.allowFloat = true;
            archGroup.add(shaft, band, tip);
        }
        tipGeo.dispose();
        roofMountY = L.dais2TopY + 2.92 * S;
    } else {
        // open_shrine: 4 low carved lantern bollards around upper dais
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.16 * S, 0.12 * S], [0.13 * S, 0.72 * S],
            [0.18 * S, 0.82 * S], [0, 0.86 * S]
        ], 8, null, 30);
        const capCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleY: 1.4 })));
        for (const deg of [-50, 50, -130, 130]) {
            const rad = deg * Math.PI / 180;
            const bx = Math.sin(rad) * (L.rBasin + 0.24 * S);
            const bz = Math.cos(rad) * (L.rBasin + 0.24 * S);
            const bol = makeMesh(`moonwell_bollard_${deg < 0 ? 'r' : 'l'}_${Math.abs(deg)}`, bollardGeo, matMarble);
            bol.position.set(bx, L.dais2TopY - 0.02 * S, bz);
            const cry = makeMesh(`moonwell_bollard_glow_${deg < 0 ? 'r' : 'l'}_${Math.abs(deg)}`, capCrystalGeo, matCrystal, false);
            cry.position.set(bx, L.dais2TopY + 0.90 * S, bz);
            animGroup.add(bol, cry);
        }
        bollardGeo.dispose(); capCrystalGeo.dispose();
    }

    // 5. Hero Asymmetry A: Silver-Bark Moon-Tree & Hanging Elven Lantern (Left-Rear, clamped inside plinth)
    let treeGroup = null;
    if (hasMoonTree) {
        treeGroup = makeGroup('moonwell_tree_group');
        const treeAng = 132 * Math.PI / 180;
        const treeDist = L.rPlinth * 0.77;
        const treeX = Math.sin(treeAng) * treeDist;
        const treeZ = Math.cos(treeAng) * treeDist;
        treeGroup.position.set(treeX, L.moundH - 0.04 * S, treeZ);
        animGroup.add(treeGroup);

        const treeRes = makeBranchingTree('moonwell_silver_tree', matBark, {
            trunkHeight: 2.35 * S, baseRadius: 0.19 * S, rootFlare: 1.6,
            branchCount: 4, subBranches: 1, lean: 0.22, seed: 407
        });
        // Rotate so trunk leans inward over the basin
        treeRes.group.rotation.y = -Math.PI * 0.72;
        treeGroup.add(treeRes.group);

        const puffSpecs = [
            [0, 2.75 * S, 0, 0.74 * S, 1.25, 0.78, 1.18],
            [-0.58 * S, 2.52 * S, 0.42 * S, 0.56 * S, 1.22, 0.76, 1.15],
            [0.52 * S, 2.48 * S, -0.34 * S, 0.52 * S, 1.18, 0.80, 1.12],
            [-0.36 * S, 3.06 * S, -0.22 * S, 0.48 * S, 1.16, 0.74, 1.16],
            [0.22 * S, 2.36 * S, 0.54 * S, 0.44 * S, 1.15, 0.78, 1.12]
        ];
        for (const [pi, [cx, cy, cz, cr, sx, sy, sz]] of puffSpecs.entries()) {
            const puffGeo = makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + pi * 7 });
            const puff = makeMesh(`moonwell_canopy_puff_${pi + 1}`, puffGeo, matFoliage);
            puff.position.set(cx - 0.36 * S, cy, cz + 0.28 * S);
            treeGroup.add(puff);
        }

        // Hanging Elven Moon-Lantern bridged to branch canopy via solid brass chain
        const lanX = -0.68 * S, lanTopY = 2.18 * S, lanY = 1.66 * S, lanZ = 0.44 * S;
        makeStrutBetween('moonwell_lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanY + 0.16 * S, lanZ], 0.015 * S, matBrass, { parent: treeGroup, embed: 0.02 * S });
        const lanCap = makeMesh('moonwell_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.10 * S, 0.10 * S], [0, 0.15 * S]
        ], 8, null, 28), matBrass);
        lanCap.position.set(lanX, lanY + 0.10 * S, lanZ);
        const lanGlass = makeMesh('moonwell_lantern_glass', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.13 * S, 0.12 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]
        ], 8, null, 28), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.12 * S, lanZ);
        const lanCore = makeMesh('moonwell_lantern_core', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.05 }), matCrystal, false);
        lanCore.position.set(lanX, lanY - 0.01 * S, lanZ);
        const lanBase = makeMesh('moonwell_lantern_base', makeLatheProfile([
            [0, 0], [0.06 * S, 0.05 * S], [0.13 * S, 0.10 * S], [0, 0.10 * S]
        ], 8, null, 28), matBrass);
        lanBase.position.set(lanX, lanY - 0.20 * S, lanZ);
        treeGroup.add(lanCap, lanGlass, lanCore, lanBase);
    }

    // 6. Hero Asymmetry B: Front-Right Runestone Waymarker & Bioluminescent Crystal Cluster
    const runeAng = -44 * Math.PI / 180;
    const runeDist = L.rPlinth * 0.76;
    const runeX = Math.sin(runeAng) * runeDist;
    const runeZ = Math.cos(runeAng) * runeDist;
    const runestone = markNamedPart(makeMesh('moonwell_runestone', makeRoundedBox(0.38 * S, 0.92 * S, 0.22 * S, 0.05 * S, 2, 2.4, 0.72), matStoneDark));
    runestone.position.set(runeX, L.moundH + 0.42 * S, runeZ);
    runestone.rotation.set(0.04, 0.35, -0.05);
    animGroup.add(runestone);

    const crystalSpecs = [
        [runeX - 0.22 * S, runeZ + 0.14 * S, 0.44 * S, 0.14, 0.22],
        [runeX + 0.20 * S, runeZ + 0.16 * S, 0.32 * S, -0.18, -0.16],
        [runeX - 0.10 * S, runeZ - 0.20 * S, 0.28 * S, 0.12, -0.24]
    ];
    for (const [ci, [cx, cz, ch, rx, rz]] of crystalSpecs.entries()) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.11 * S, ch * 0.65], [0, ch]
        ], 6, null, 20)));
        const cry = makeMesh(`moonwell_crystal_${ci + 1}`, cGeo, matCrystal, false);
        cry.position.set(cx, L.moundH - 0.03 * S, cz);
        cry.rotation.set(rx, ci * 1.1, rz);
        animGroup.add(cry);
    }

    // Front-Left & Rear Accent Moss Boulders (clamped strictly inside plinth)
    const rockSpots = [
        [48, 0.78, 0.26 * S],
        [58, 0.80, 0.18 * S],
        [-128, 0.78, 0.28 * S],
        [-142, 0.80, 0.19 * S]
    ];
    for (const [ri, [deg, distFrac, rr]] of rockSpots.entries()) {
        const rad = deg * Math.PI / 180;
        const rGeo = makeSmoothBlob(rr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1, seed: 90 + ri * 13 });
        const rock = makeMesh(`moonwell_accent_rock_${ri + 1}`, rGeo, matStoneDark);
        rock.position.set(Math.sin(rad) * L.rPlinth * distFrac, L.moundH + rr * 0.42, Math.cos(rad) * L.rPlinth * distFrac);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH, L.rPlinth * 0.90], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, archStyle === 'crescent_arch' ? L.archZ : L.steleZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.waterY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_moonwell_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(basinMesh, { name: 'col_moonwell_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_moonwell_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (treeGroup) {
        addAutoCollider(treeGroup, { name: 'col_moonwell_tree', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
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