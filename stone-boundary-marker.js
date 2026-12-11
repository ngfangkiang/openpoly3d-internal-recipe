// Asset: stone_boundary_marker | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stone_boundary_marker',
    name: 'Stone Boundary Marker',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_marker', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['stone', 'boundary', 'marker', 'milestone', 'cairn', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'weathered_sandstone', 'nordic_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        hasLanternAndCairn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Mossy Granite Marker', values: { colorway: 'mossy_granite', accentColor: '', pillarHeight: 1.15, hasLanternAndCairn: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Trail Stone', values: { colorway: 'mossy_granite', accentColor: '', pillarHeight: 0.85, hasLanternAndCairn: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Border Obelisk', values: { colorway: 'weathered_sandstone', accentColor: '', pillarHeight: 1.45, hasLanternAndCairn: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Lit Border', values: { colorway: 'nordic_basalt', accentColor: '#FF9E2C', pillarHeight: 1.3, hasLanternAndCairn: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Sandstone Pillar', values: { colorway: 'weathered_sandstone', accentColor: '#00E5FF', pillarHeight: 1.3, hasLanternAndCairn: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_trail_cairn', 'timber_milepost_sign', 'carved_runestone_shrine', 'cobblestone_low_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'weathered_sandstone', 'nordic_basalt'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 0.85, 1.45, 1.15);
    const hasLanternAndCairn = options.hasLanternAndCairn !== undefined ? Boolean(options.hasLanternAndCairn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasLanternAndCairn, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: { stone: '#7C8591', trim: '#98A1AC', moss: '#4E9A44', iron: '#3A414A', brass: '#D4A24C', plaqueBg: '#5C6470', glow: '#FF9E2C' },
        weathered_sandstone: { stone: '#C9AD82', trim: '#DEC69E', moss: '#6E9448', iron: '#4B3E36', brass: '#D9A84E', plaqueBg: '#9E8158', glow: '#FFAE38' },
        nordic_basalt: { stone: '#4D5561', trim: '#6A7380', moss: '#3B7D54', iron: '#2C313A', brass: '#C89B4C', plaqueBg: '#3A414C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.14 * S;
    const stepH = 0.12 * S;
    const shaftBaseY = plinthH + stepH - 0.03 * S;
    const shaftH = pillarHeight * S;
    const capH = 0.18 * S;
    const capBaseY = shaftBaseY + shaftH - 0.03 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S, plinthH, plinthD: 0.68 * S,
        stepW: 0.56 * S, stepH, stepD: 0.48 * S,
        shaftW: 0.42 * S, shaftH, shaftD: 0.34 * S, shaftBaseY, shaftTaper: 0.82,
        capW: 0.45 * S, capH, capD: 0.37 * S, capBaseY,
        rFinial: 0.068 * S,
        plaqueW: 0.28 * S, plaqueH: 0.32 * S, plaqueD: 0.064 * S, plaqueRecess: 0.026 * S,
        collarY: shaftBaseY + shaftH * 0.72,
        collarH: 0.075 * S,
        rRivet: 0.017 * S,
        rCompass: 0.11 * S,
        topY: capBaseY + capH + 0.06 * S,
        smooth: roleProfile.smoothness || 2.38
    });

    const matStone = makeMat('mat_marker_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_marker_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.03, weathering: 'subtle' });
    const matMoss = makeMat('mat_marker_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_marker_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_marker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_marker_glass', 'glass_clear', { color: '#9BD8F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_marker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const tuftTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: '#3A7336', tipColor: pal.moss });
    const matTuft = makeMat('mat_marker_grass', 'primary_surface', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.84, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marker_stone) matByName.mat_marker_stone.color.set(p.stone);
        if (matByName.mat_marker_trim) matByName.mat_marker_trim.color.set(p.trim);
        if (matByName.mat_marker_moss) matByName.mat_marker_moss.color.set(p.moss);
        if (matByName.mat_marker_iron) matByName.mat_marker_iron.color.set(p.iron);
        if (matByName.mat_marker_brass) matByName.mat_marker_brass.color.set(p.brass);
        if (matByName.mat_marker_glow) {
            matByName.mat_marker_glow.color.set(g);
            setDayEmissive(matByName.mat_marker_glow, g, 0.18);
            setNightEmissive(matByName.mat_marker_glow, g, 1.55);
        }
    });

    const evalShaftHalfW = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };
    const evalShaftHalfD = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };

    const plinth = markNamedPart(makeMesh(
        'marker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, L.smooth, 0.94)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepPlinth = markNamedPart(makeMesh(
        'marker_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.036 * S, 2, L.smooth, 0.92)),
        matTrim
    ));
    stepPlinth.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
    animGroup.add(stepPlinth);

    const shaft = markNamedPart(makeMesh(
        'marker_monolith_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.042 * S, 2, L.smooth, L.shaftTaper)),
        matStone
    ));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const cap = markNamedPart(makeMesh(
        'marker_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.038 * S, 2, 2.45, 0.72)),
        matTrim
    ));
    cap.position.set(0, L.capBaseY + L.capH * 0.5, 0);
    animGroup.add(cap);

    const capFinialGeo = makeLatheProfile([
        [0, 0],
        [L.rFinial * 1.15, 0],
        [L.rFinial * 0.95, 0.025 * S],
        [L.rFinial * 0.58, 0.055 * S],
        [L.rFinial * 0.25, 0.085 * S],
        [0, 0.095 * S]
    ], 12);
    const capFinial = markNamedPart(makeMesh('marker_cap_finial', bakeConvexEdgeHighlight(capFinialGeo), matBrass));
    capFinial.position.set(0, L.capBaseY + L.capH - 0.018 * S, 0);
    animGroup.add(capFinial);

    const compassMat = makeCanvasDecal('mat_marker_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.iron });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('marker_top_compass', cap, compassMat, [L.rCompass * 2, L.rCompass * 2], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const collarHalfW = evalShaftHalfW(L.collarY - L.collarH * 0.5);
    const collarHalfD = evalShaftHalfD(L.collarY - L.collarH * 0.5);
    const collarMesh = markNamedPart(makeMesh(
        'marker_iron_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(collarHalfW * 2 + 0.036 * S, L.collarH, collarHalfD * 2 + 0.036 * S, 0.016 * S, 2, 2.55)),
        matIron
    ));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-collarHalfW * 0.62, L.collarY, collarHalfD + 0.018 * S],
        [collarHalfW * 0.62, L.collarY, collarHalfD + 0.018 * S],
        [-collarHalfW * 0.62, L.collarY, -(collarHalfD + 0.018 * S)],
        [collarHalfW * 0.62, L.collarY, -(collarHalfD + 0.018 * S)],
        [collarHalfW + 0.018 * S, L.collarY, 0],
        [-(collarHalfW + 0.018 * S), L.collarY, 0]
    ];
    for (const [idx, [rx, ry, rz]] of rivetCoords.entries()) {
        const rv = makeMesh(`collar_rivet_${idx + 1}`, rivetGeo, matBrass);
        rv.position.set(rx, ry, rz);
        animGroup.add(rv);
    }

    const plaqueY = L.shaftBaseY + L.shaftH * 0.44;
    const zFrontAtPlaqueBot = evalShaftHalfD(plaqueY - L.plaqueH * 0.5);
    const plaqueFrame = markNamedPart(makeMesh(
        'marker_front_plaque',
        makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.034 * S, L.plaqueRecess, 0.008 * S, { face: '+z' }),
        matTrim
    ));
    plaqueFrame.position.set(0, plaqueY, zFrontAtPlaqueBot + L.plaqueD * 0.5 - 0.012 * S);
    animGroup.add(plaqueFrame);

    const plaqueDecalMat = makeCanvasDecal('mat_marker_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.plaqueBg, primaryColor: pal.brass, accentColor: pal.moss });
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.55)';
        ctx2d.fillRect(w * 0.14, h * 0.68, w * 0.72, h * 0.20);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.14, h * 0.68, w * 0.72, h * 0.20);
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.font = 'bold 64px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII · N', w * 0.5, h * 0.785, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('marker_plaque_crest', plaqueFrame, plaqueDecalMat, [L.plaqueW - 0.08 * S, L.plaqueH - 0.08 * S], {
        face: '+z', insideRecess: true, recessDepth: L.plaqueRecess, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const runeBar = makeMesh('marker_rune_inlay', makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false);
    runeBar.position.set(0, plaqueY + L.plaqueH * 0.5 + 0.028 * S, evalShaftHalfD(plaqueY + L.plaqueH * 0.5) + 0.008 * S);
    animGroup.add(runeBar);

    const backPlateY = L.shaftBaseY + L.shaftH * 0.48;
    const zBackAtPlate = evalShaftHalfD(backPlateY - 0.08 * S);
    const backPlate = markNamedPart(makeMesh(
        'marker_back_survey_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
        matIron
    ));
    backPlate.position.set(0, backPlateY, -(zBackAtPlate + 0.006 * S));
    animGroup.add(backPlate);

    const backBoss = makeMesh('marker_back_survey_boss', rivetGeo, matBrass);
    backBoss.scale.set(1.6, 1.6, 1.0);
    backBoss.position.set(0, backPlateY, -(zBackAtPlate + 0.022 * S));
    animGroup.add(backBoss);

    const mossPadGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.25 });
    const mossPadA = makeMesh('marker_moss_pad_cap', mossPadGeo, matMoss);
    mossPadA.position.set(-L.capW * 0.24, L.capBaseY + L.capH - 0.012 * S, -L.capD * 0.18);
    mossPadA.rotation.set(0.04, 0.35, 0.08);
    const mossPadB = makeMesh('marker_moss_pad_step', mossPadGeo, matMoss);
    mossPadB.position.set(L.stepW * 0.34, L.plinthH + L.stepH - 0.012 * S, L.stepD * 0.30);
    mossPadB.rotation.set(-0.04, -0.5, -0.05);
    animGroup.add(mossPadA, mossPadB);
    mossPadGeo.dispose();

    const tuftPositions = [
        [-L.plinthW * 0.42, 0.005 * S, L.plinthD * 0.36],
        [L.plinthW * 0.40, 0.005 * S, -L.plinthD * 0.34]
    ];
    for (const [ti, [tx, ty, tz]] of tuftPositions.entries()) {
        const tuft = makeGroundFoliageClump(`marker_grass_tuft_${ti + 1}`, matTuft, {
            blades: 6, width: 0.16 * S, height: 0.18 * S, tiltDeg: 26, shadow: false
        });
        tuft.position.set(tx, ty, tz);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    if (hasLanternAndCairn) {
        const armY = L.collarY + 0.015 * S;
        const lanternX = collarHalfW + 0.25 * S;
        makeStrutBetween('lantern_bracket_arm', [collarHalfW - 0.02 * S, armY, 0], [lanternX + 0.03 * S, armY, 0], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [evalShaftHalfW(armY - 0.18 * S) - 0.02 * S, armY - 0.18 * S, 0], [lanternX - 0.05 * S, armY, 0], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = armY - 0.10 * S;
        const lanternH = 0.19 * S;
        const lanternBotY = lanternTopY - lanternH;
        makeStrutBetween('lantern_hang_chain', [lanternX, armY, 0], [lanternX, lanternTopY + 0.015 * S, 0], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lCapGeo = makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.072 * S, 0.035 * S],
            [0.032 * S, 0.062 * S],
            [0, 0.072 * S]
        ], 8);
        const lCap = markNamedPart(makeMesh('marker_lantern_cap', bakeConvexEdgeHighlight(lCapGeo), matIron));
        lCap.position.set(lanternX, lanternTopY - 0.01 * S, 0);
        animGroup.add(lCap);

        const lBase = makeMesh('marker_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.15 * S, 0.008 * S, 1, 2.5)), matIron);
        lBase.position.set(lanternX, lanternBotY, 0);
        animGroup.add(lBase);

        const lCore = markNamedPart(makeMesh('marker_lantern_core', makeRoundedBox(0.068 * S, lanternH * 0.62, 0.068 * S, 0.014 * S, 1, 2.4), matGlow, false));
        lCore.position.set(lanternX, (lanternTopY + lanternBotY) * 0.5, 0);
        animGroup.add(lCore);

        const lGlass = makeMesh('marker_lantern_glass', makeRoundedBox(0.115 * S, lanternH * 0.80, 0.115 * S, 0.012 * S, 1, 2.5), matGlass, false);
        lGlass.position.set(lanternX, (lanternTopY + lanternBotY) * 0.5, 0);
        animGroup.add(lGlass);

        const ribOff = 0.058 * S;
        for (const [ri, [dx, dz]] of [[-ribOff, -ribOff], [ribOff, -ribOff], [-ribOff, ribOff], [ribOff, ribOff]].entries()) {
            makeStrutBetween(`lantern_rib_${ri + 1}`, [lanternX + dx, lanternBotY, dz], [lanternX + dx, lanternTopY, dz], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }

        const cairnSpecs = [
            { name: 'marker_cairn_boulder_1', r: 0.115 * S, sx: 1.22, sy: 0.86, sz: 1.05, pos: [-L.plinthW * 0.40, L.plinthH + 0.055 * S, -L.plinthD * 0.14], mat: matStone },
            { name: 'marker_cairn_boulder_2', r: 0.088 * S, sx: 1.15, sy: 0.78, sz: 1.10, pos: [-L.plinthW * 0.36, L.plinthH + 0.145 * S, -L.plinthD * 0.12], mat: matTrim },
            { name: 'marker_cairn_pebble_3', r: 0.072 * S, sx: 1.30, sy: 0.68, sz: 1.12, pos: [L.plinthW * 0.32, L.plinthH + 0.032 * S, L.plinthD * 0.24], mat: matStone }
        ];
        for (const c of cairnSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(c.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz })));
            const cMesh = makeMesh(c.name, cGeo, c.mat);
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cMesh.rotation.set((rand() - 0.5) * 0.07, rand() * Math.PI, (rand() - 0.5) * 0.07);
            animGroup.add(cMesh);
        }

        const extraTuft = makeGroundFoliageClump('marker_grass_tuft_3', matTuft, {
            blades: 6, width: 0.15 * S, height: 0.16 * S, tiltDeg: 28, shadow: false
        });
        extraTuft.position.set(L.plinthW * 0.38, 0.005 * S, L.plinthD * 0.36);
        extraTuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(extraTuft);
    }

    rivetGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, stepPlinth], { name: 'col_marker_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([shaft, cap], { name: 'col_marker_pillar', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}