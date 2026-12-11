// Asset: spiral_stone_turret_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular spiral stone turret staircase with central newel, helical treads, cutaway drum, iron handrail, and optional crenellated parapet / wall sconces.

export const meta = {
    id: 'spiral_stone_turret_stairs',
    name: 'Spiral Stone Turret Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'tiling_wall', 'stackable_turret'],
    sceneTags: ['dungeon', 'castle', 'turret', 'spiral', 'stairs', 'stone', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_keep', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 16, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated_parapet', options: ['crenellated_parapet', 'iron_railing', 'open_landing'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Turret Spiral',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, stepCount: 12, topTrimStyle: 'crenellated_parapet', hasWallSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Turret',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, stepCount: 10, topTrimStyle: 'open_landing', hasWallSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Keep',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, stepCount: 16, topTrimStyle: 'crenellated_parapet', hasWallSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Night Spiral',
            values: { colorway: 'castle_granite', accentColor: '#FF9E2C', wallHeight: 3.0, stepCount: 14, topTrimStyle: 'crenellated_parapet', hasWallSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Iron Gallery',
            values: { colorway: 'mossy_citadel', accentColor: '#3FB950', wallHeight: 3.2, stepCount: 12, topTrimStyle: 'iron_railing', hasWallSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'medieval_stone_watchtower', 'iron_dungeon_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_keep', 'mossy_citadel'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 16, 12);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated_parapet', 'iron_railing', 'open_landing'], 'crenellated_parapet');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stepCount, topTrimStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        castle_granite: {
            stone: '#737B86',
            trim: '#525A66',
            tread: '#828A96',
            wood: '#6E4A2D',
            iron: '#333942',
            brass: '#C99848',
            flame: '#FF9E2C'
        },
        sandstone_keep: {
            stone: '#C2A67C',
            trim: '#917856',
            tread: '#CEB48C',
            wood: '#754C28',
            iron: '#3B3F46',
            brass: '#D4A24C',
            flame: '#FF9E2C'
        },
        mossy_citadel: {
            stone: '#617066',
            trim: '#46544B',
            tread: '#6F7E73',
            wood: '#543D2B',
            iron: '#2E353C',
            brass: '#B8924C',
            flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        stepCount,
        pierW: 0.24,
        pierD: 0.36,
        dadoH: 0.42,
        corniceH: 0.20,
        parapetH: topTrimStyle === 'crenellated_parapet' ? 0.44 : (topTrimStyle === 'iron_railing' ? 0.56 : 0.0),
        archClearH: Math.min(2.12, wallHeight - 0.62),
        rDrumOuter: 0.94,
        rDrumInner: 0.74,
        rNewel: 0.19,
        rTreadInner: 0.14,
        rTreadOuter: 0.79,
        rHandrail: 0.67,
        openingHalfDeg: 44,
        spiralStartDeg: -40,
        spiralSweepDeg: 256,
        smoothness: roleProfile.smoothness || 2.5
    });

    const totalAoTop = L.wallH + Math.max(L.parapetH, 0.24);

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, totalAoTop]
    });
    const matTrim = makeMat('mat_turret_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, totalAoTop]
    });
    const matTread = makeMat('mat_turret_tread', 'stone_mineral', {
        color: pal.tread,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, totalAoTop]
    });
    const matWood = makeMat('mat_turret_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_turret_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_turret_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: '#EEF2F6',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.25, alphaTest: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_tread) matByName.mat_turret_tread.color.set(p.tread);
        if (matByName.mat_turret_wood) matByName.mat_turret_wood.color.set(p.wood);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_flame) {
            matByName.mat_turret_flame.color.set(f);
            setDayEmissive(matByName.mat_turret_flame, f, 0.32);
            setNightEmissive(matByName.mat_turret_flame, f, 1.55);
        }
    });

    const degToRad = (deg) => (deg * Math.PI) / 180;
    const makeArcPoints = (radius, yVal, startDeg, endDeg, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = degToRad(startDeg + ((endDeg - startDeg) * i) / segs);
            pts.push([Math.sin(a) * radius, yVal, Math.cos(a) * radius]);
        }
        return pts;
    };
    const makeChamferRectProfile = (halfH, halfT, bev) => [
        [-halfH + bev, -halfT],
        [halfH - bev, -halfT],
        [halfH, -halfT + bev],
        [halfH, halfT - bev],
        [halfH - bev, halfT],
        [-halfH + bev, halfT],
        [-halfH, halfT - bev],
        [-halfH, -halfT + bev]
    ];

    // 1. Seamless 2.000m Mating Flank Piers, Dado Plinths & Cornice Caps (strictly x in [-1.000, +1.000])
    const pierBodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierBodyH, L.pierD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.pierD + 0.05, 0.014, 1, L.smoothness);
    const flankCorniceGeo = makeRoundedBox(L.pierW, L.corniceH, L.pierD + 0.07, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierBodyH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const flankCornice = makeMesh(`wall_cornice_${tag}`, flankCorniceGeo, matTrim);
        flankCornice.position.set(pierX, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(flankCornice);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    flankCorniceGeo.dispose();

    // 2. Turret Base Plinth & Central Sculpted Newel Column
    const plinthPairs = [
        [0, 0],
        [L.rDrumOuter + 0.035, 0],
        [L.rDrumOuter + 0.035, 0.09],
        [L.rDrumOuter + 0.012, 0.14],
        [L.rDrumInner - 0.02, 0.14],
        [0, 0.14]
    ];
    const basePlinthGeo = makeLatheProfile(plinthPairs, 24, null, 28);
    const basePlinth = markNamedPart(makeMesh('turret_base_plinth', basePlinthGeo, matTrim));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const newelTopY = L.wallH + Math.max(L.parapetH * 0.65, 0.34);
    const newelPairs = [
        [0, 0.08],
        [L.rNewel + 0.055, 0.08],
        [L.rNewel + 0.055, 0.24],
        [L.rNewel + 0.025, 0.32],
        [L.rNewel, 0.36],
        [L.rNewel, L.wallH - 0.26],
        [L.rNewel + 0.028, L.wallH - 0.20],
        [L.rNewel + 0.052, L.wallH - 0.06],
        [L.rNewel + 0.048, L.wallH + 0.04],
        [L.rNewel * 0.86, L.wallH + 0.10],
        [L.rNewel * 0.82, newelTopY - 0.16],
        [L.rNewel * 1.12, newelTopY - 0.11],
        [L.rNewel * 0.56, newelTopY - 0.05],
        [L.rNewel * 0.68, newelTopY],
        [0, newelTopY + 0.06]
    ];
    const newelGeo = makeLatheProfile(newelPairs, 16, null, 32);
    const newelColumn = markNamedPart(makeMesh('turret_newel_column', newelGeo, matTrim));
    animGroup.add(newelColumn);
    newelGeo.dispose();

    const brassBandGeo = makeLatheProfile([
        [0, -0.024],
        [L.rNewel + 0.016, -0.024],
        [L.rNewel + 0.022, 0],
        [L.rNewel + 0.016, 0.024],
        [0, 0.024]
    ], 16, null, 35);
    for (const [bi, by] of [[1, L.wallH * 0.36], [2, L.wallH * 0.72]]) {
        const band = makeMesh(`newel_iron_band_${bi}`, brassBandGeo, matIron);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    brassBandGeo.dispose();

    // 3. Curved Cutaway Turret Drum (3 Stacked Courses wrapping -Z back from +44° to +316°)
    const rDrumMid = (L.rDrumOuter + L.rDrumInner) * 0.5;
    const drumWallT = L.rDrumOuter - L.rDrumInner;
    const drumStartDeg = L.openingHalfDeg;
    const drumEndDeg = 360 - L.openingHalfDeg;

    const drumTiers = [
        { name: 'turret_drum_dado', y0: 0.12, y1: L.dadoH, rOffset: 0.012, thickBoost: 0.022, mat: matTrim },
        { name: 'turret_drum_mid', y0: L.dadoH, y1: L.wallH - L.corniceH, rOffset: 0.0, thickBoost: 0.0, mat: matStone },
        { name: 'turret_drum_cornice', y0: L.wallH - L.corniceH, y1: L.wallH, rOffset: 0.016, thickBoost: 0.032, mat: matTrim }
    ];

    for (const tier of drumTiers) {
        const tierH = tier.y1 - tier.y0;
        const tierY = (tier.y0 + tier.y1) * 0.5;
        const prof = makeChamferRectProfile(tierH * 0.5, (drumWallT + tier.thickBoost) * 0.5, 0.012);
        const arcPath = makeArcPoints(rDrumMid + tier.rOffset, tierY, drumStartDeg, drumEndDeg, 20);
        const drumGeo = makeLoftSurface(arcPath, [
            { t: 0, profile: prof, scaleX: 1, scaleY: 1 },
            { t: 1, profile: prof, scaleX: 1, scaleY: 1 }
        ], { tubularSeg: 22, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false });
        const drumMesh = markNamedPart(makeMesh(tier.name, drumGeo, tier.mat));
        animGroup.add(drumMesh);
        drumGeo.dispose();
    }

    // 4. Front Entry Archway Jambs, Lintel, Keystone & Heraldry Plaque (+Z Face)
    const openRad = degToRad(L.openingHalfDeg);
    const jambX = Math.sin(openRad) * rDrumMid;
    const jambZ = Math.cos(openRad) * rDrumMid;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.archClearH + 0.10, 0.28, 0.014, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * jambX, (L.archClearH + 0.10) * 0.5 + 0.10, jambZ);
        jamb.rotation.y = sgn * openRad;
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const archSpanW = jambX * 2.0 + 0.16;
    const archHeaderH = Math.max(0.28, L.wallH - L.corniceH - L.archClearH);
    const archHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpanW, archHeaderH, 0.26, 0.014, 1, L.smoothness));
    const archHeader = markNamedPart(makeMesh('arch_front_header', archHeaderGeo, matStone));
    archHeader.position.set(0, L.archClearH + archHeaderH * 0.5, jambZ);
    animGroup.add(archHeader);
    archHeaderGeo.dispose();

    const archCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpanW + 0.06, L.corniceH, 0.32, 0.016, 1, L.smoothness));
    const archCornice = makeMesh('arch_front_cornice', archCorniceGeo, matTrim);
    archCornice.position.set(0, L.wallH - L.corniceH * 0.5, jambZ + 0.01);
    animGroup.add(archCornice);
    archCorniceGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.09, -0.15], [-0.09, -0.15]],
        0.31,
        0.012,
        { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('arch_front_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archClearH + 0.08, jambZ + 0.02);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_heraldry_decal', keystone, decalHeraldry, [0.17, 0.19], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    // 5. Rear Arrow-Slit Embrasures & Deterministic Ashlar Relief Stones (Rich Back-3/4 Detail)
    const embrasureAngles = [142, 218];
    const embrasureGeo = makeRecessedPanel(0.24, 0.64, 0.08, 0.055, 0.055, 0.010, { face: '+z' });
    for (let i = 0; i < embrasureAngles.length; i++) {
        const rad = degToRad(embrasureAngles[i]);
        const emb = markNamedPart(makeMesh(`turret_embrasure_${i + 1}`, embrasureGeo, matTrim));
        const rEmb = L.rDrumOuter - 0.012;
        emb.position.set(Math.sin(rad) * rEmb, L.wallH * 0.56, Math.cos(rad) * rEmb);
        emb.rotation.y = rad;
        animGroup.add(emb);
    }
    embrasureGeo.dispose();

    const ashlarSpecs = [
        { deg: 112, yFrac: 0.34, w: 0.24, h: 0.13 },
        { deg: 165, yFrac: 0.72, w: 0.26, h: 0.14 },
        { deg: 196, yFrac: 0.40, w: 0.22, h: 0.13 },
        { deg: 248, yFrac: 0.66, w: 0.25, h: 0.14 },
        { deg: 128, yFrac: 0.78, w: 0.20, h: 0.12 },
        { deg: 232, yFrac: 0.28, w: 0.23, h: 0.13 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const rad = degToRad(sp.deg);
        const rBlock = L.rDrumOuter - 0.004;
        const aGeo = makeRoundedBox(sp.w, sp.h, 0.036, 0.009, 1, L.smoothness);
        const block = makeMesh(`turret_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matTread);
        block.position.set(Math.sin(rad) * rBlock, L.wallH * sp.yFrac, Math.cos(rad) * rBlock);
        block.rotation.set((rand() - 0.5) * 0.04, rad, (rand() - 0.5) * 0.04);
        animGroup.add(block);
        aGeo.dispose();
    }

    // 6. Helical Spiral Stone Treads (Beveled Sector Wedges Embedded into Newel & Outer Drum)
    const usableRise = L.wallH - 0.22;
    const riserH = usableRise / L.stepCount;
    const treadThick = Math.min(riserH * 0.60, 0.135);
    const stepArcRad = degToRad(L.spiralSweepDeg / L.stepCount);
    const wedgeHalfRad = stepArcRad * 0.58;

    const wedgePts = [
        [L.rTreadInner * Math.cos(-wedgeHalfRad), L.rTreadInner * Math.sin(-wedgeHalfRad)],
        [L.rTreadOuter * Math.cos(-wedgeHalfRad), L.rTreadOuter * Math.sin(-wedgeHalfRad)],
        [L.rTreadOuter * Math.cos(0), L.rTreadOuter * Math.sin(0)],
        [L.rTreadOuter * Math.cos(wedgeHalfRad), L.rTreadOuter * Math.sin(wedgeHalfRad)],
        [L.rTreadInner * Math.cos(wedgeHalfRad), L.rTreadInner * Math.sin(wedgeHalfRad)]
    ];
    const treadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, treadThick, 0.010, {
        axis: 'z',
        cornerRadius: 0.012,
        bevelSegments: 2
    }));

    const stairGroup = makeGroup('spiral_stair_flight');
    animGroup.add(stairGroup);

    for (let i = 0; i < L.stepCount; i++) {
        const yawDeg = L.spiralStartDeg + (i + 0.5) * (L.spiralSweepDeg / L.stepCount);
        const stepY = 0.14 + (i + 0.5) * riserH;
        const stepHolder = makeGroup(`stair_step_holder_${i + 1}`);
        stepHolder.position.set(0, stepY, 0);
        stepHolder.rotation.y = degToRad(yawDeg);

        const treadMesh = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread));
        treadMesh.rotation.set(-Math.PI * 0.5 + (rand() - 0.5) * 0.018, 0, (rand() - 0.5) * 0.018);
        stepHolder.add(treadMesh);
        stairGroup.add(stepHolder);
    }
    treadGeo.dispose();

    // 7. Upper Landing Deck Slab & Machicolation Corbels
    const landingThick = 0.14;
    const landingStartDeg = L.spiralStartDeg + L.spiralSweepDeg - 12;
    const landingEndDeg = landingStartDeg + 88;
    const landingPts = [[0, 0]];
    for (let i = 0; i <= 8; i++) {
        const a = degToRad(landingStartDeg + ((landingEndDeg - landingStartDeg) * i) / 8);
        landingPts.push([Math.cos(a) * L.rTreadOuter, Math.sin(a) * L.rTreadOuter]);
    }
    const landingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landingPts, landingThick, 0.012, {
        axis: 'z',
        cornerRadius: 0.014,
        bevelSegments: 2
    }));
    const landingMesh = markNamedPart(makeMesh('turret_upper_landing', landingGeo, matTread));
    landingMesh.position.set(0, L.wallH - landingThick * 0.5 - 0.01, 0);
    landingMesh.rotation.x = -Math.PI * 0.5;
    animGroup.add(landingMesh);
    landingGeo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.11, 0.010, 1, L.smoothness));
    const corbelCount = 7;
    for (let i = 0; i < corbelCount; i++) {
        const deg = drumStartDeg + 18 + ((drumEndDeg - drumStartDeg - 36) * i) / (corbelCount - 1);
        const rad = degToRad(deg);
        const rCorb = L.rDrumOuter - 0.018;
        const corbel = makeMesh(`turret_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(Math.sin(rad) * rCorb, L.wallH - L.corniceH - 0.07, Math.cos(rad) * rCorb);
        corbel.rotation.y = rad;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 8. Helical Wrought-Iron Handrail & Wall Brackets
    const railSamples = 20;
    const railPts = [];
    for (let i = 0; i <= railSamples; i++) {
        const t = i / railSamples;
        const deg = L.spiralStartDeg + 14 + t * (L.spiralSweepDeg - 26);
        const rad = degToRad(deg);
        const yPos = 0.78 + t * (L.wallH - 0.42);
        railPts.push([Math.cos(rad) * L.rHandrail, yPos, -Math.sin(rad) * L.rHandrail]);
    }
    const railGeo = makeTaperedTube(railPts, 0.022, 26, 8);
    const handrail = markNamedPart(makeMesh('stair_iron_handrail', railGeo, matIron));
    animGroup.add(handrail);
    railGeo.dispose();

    const bracketFracs = [0.14, 0.40, 0.66, 0.90];
    for (let i = 0; i < bracketFracs.length; i++) {
        const t = bracketFracs[i];
        const deg = L.spiralStartDeg + 14 + t * (L.spiralSweepDeg - 26);
        const rad = degToRad(deg);
        const yPos = 0.78 + t * (L.wallH - 0.42);
        const pWall = [Math.cos(rad) * (L.rDrumInner + 0.04), yPos - 0.05, -Math.sin(rad) * (L.rDrumInner + 0.04)];
        const pRail = [Math.cos(rad) * L.rHandrail, yPos, -Math.sin(rad) * L.rHandrail];
        makeStrutBetween(`handrail_bracket_${i + 1}`, pWall, pRail, [0.016, 0.012], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    // 9. Structure Knob: Top Trim Style (Crenellated Parapet vs Iron Railing vs Open Landing)
    if (topTrimStyle === 'crenellated_parapet') {
        const merlonCount = 5;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.parapetH - 0.07, 0.19, 0.012, 1, L.smoothness));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.07, 0.23, 0.012, 1, L.smoothness));
        for (let i = 0; i < merlonCount; i++) {
            const deg = drumStartDeg + 22 + ((drumEndDeg - drumStartDeg - 44) * i) / (merlonCount - 1);
            const rad = degToRad(deg);
            const rMerl = rDrumMid + 0.01;
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(Math.sin(rad) * rMerl, L.wallH + (L.parapetH - 0.07) * 0.5, Math.cos(rad) * rMerl);
            merlon.rotation.y = rad;

            const cap = makeMesh(`parapet_cap_${i + 1}`, capGeo, matTrim);
            cap.position.set(Math.sin(rad) * rMerl, L.wallH + L.parapetH - 0.035, Math.cos(rad) * rMerl);
            cap.rotation.y = rad;
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'iron_railing') {
        const postCount = 6;
        const postGeo = makeRoundedBox(0.044, L.parapetH, 0.044, 0.008, 1, L.smoothness);
        const rPost = rDrumMid;
        for (let i = 0; i < postCount; i++) {
            const deg = drumStartDeg + 14 + ((drumEndDeg - drumStartDeg - 28) * i) / (postCount - 1);
            const rad = degToRad(deg);
            const post = makeMesh(`parapet_iron_post_${i + 1}`, postGeo, matIron);
            post.position.set(Math.sin(rad) * rPost, L.wallH + L.parapetH * 0.5 - 0.02, Math.cos(rad) * rPost);
            post.rotation.y = rad;
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRailPts = makeArcPoints(rPost, L.wallH + L.parapetH - 0.04, drumStartDeg + 12, drumEndDeg - 12, 18);
        const topRailGeo = makeTaperedTube(topRailPts, 0.024, 22, 8);
        const topRail = markNamedPart(makeMesh('parapet_iron_top_rail', topRailGeo, matWood));
        animGroup.add(topRail);
        topRailGeo.dispose();

        const midRailPts = makeArcPoints(rPost, L.wallH + L.parapetH * 0.50, drumStartDeg + 12, drumEndDeg - 12, 18);
        const midRailGeo = makeTaperedTube(midRailPts, 0.015, 22, 6);
        const midRail = makeMesh('parapet_iron_mid_rail', midRailGeo, matIron);
        animGroup.add(midRail);
        midRailGeo.dispose();
    }

    // 10. Structure Knob: Front Archway Wall Sconces & Torch Flames
    if (hasWallSconces) {
        const plateGeo = makeRoundedBox(0.08, 0.22, 0.032, 0.008, 1, L.smoothness);
        const cupGeo = makeLatheProfile([
            [0, -0.05],
            [0.022, -0.05],
            [0.058, 0.04],
            [0.046, 0.055],
            [0, 0.055]
        ], 10, null, 28);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (jambX + 0.08);
            const sy = 1.66;
            const sz = jambZ + 0.14;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sy, sz);
            animGroup.add(plate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.04, sz], [sx, sy + 0.05, sz + 0.11], [0.014, 0.012], matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.07, sz + 0.12);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, sy + 0.17, sz + 0.12);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        plateGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // 11. Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.rDrumOuter], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    addCollider({
        name: 'col_turret_newel',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        radius: L.rNewel + 0.02,
        height: L.wallH,
        axis: 'y',
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_turret_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}