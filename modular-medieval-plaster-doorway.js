// Asset: modular_medieval_plaster_doorway | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked medieval half-timbered plaster doorway with recessed vestibule, hinged oak door, and optional iron lantern sconce.
// Rig: hinge_mechanism (door_l_pivot) | Sockets: snap_left, snap_right, wall_mount | Colliders: walk-through piers + header + swinging door.

export const meta = {
    id: 'modular_medieval_plaster_doorway',
    name: 'Modular Medieval Plaster Doorway',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'half_timber_facade'],
    sceneTags: ['medieval', 'plaster', 'half_timber', 'doorway', 'modular', 'village', 'tavern', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_plaster', options: ['warm_plaster', 'ochre_stucco', 'aged_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_eave', options: ['flush_beam', 'corbel_eave', 'stone_coping'] },
        hasLanternSconce: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Village Plaster Doorway',
            values: { colorway: 'warm_plaster', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_eave', hasLanternSconce: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Flush Cottage Door',
            values: { colorway: 'warm_plaster', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flush_beam', hasLanternSconce: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Ochre Tavern',
            values: { colorway: 'ochre_stucco', accentColor: '', wallHeight: 3.4, topTrimStyle: 'corbel_eave', hasLanternSconce: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Entry',
            values: { colorway: 'warm_plaster', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'stone_coping', hasLanternSconce: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Aged Lime Stone Coping',
            values: { colorway: 'aged_lime', accentColor: '#2F6FD6', wallHeight: 3.2, topTrimStyle: 'stone_coping', hasLanternSconce: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_medieval_plaster_wall',
        'modular_medieval_plaster_window',
        'modular_medieval_timber_corner',
        'modular_medieval_cobble_floor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_plaster', 'ochre_stucco', 'aged_lime'], 'warm_plaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flush_beam', 'corbel_eave', 'stone_coping'], 'corbel_eave');
    const hasLanternSconce = options.hasLanternSconce !== undefined ? Boolean(options.hasLanternSconce) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternSconce, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_plaster: { plaster: '#EFE4CE', stone: '#7C8189', stoneTrim: '#636871', timber: '#5C3A21', doorWood: '#8E5B32', iron: '#353B44', brass: '#D4A24C', glow: '#FF9E2C', crest: '#C93B4B' },
        ochre_stucco: { plaster: '#E2C38E', stone: '#867B6C', stoneTrim: '#6A6053', timber: '#4E311B', doorWood: '#7D4E29', iron: '#32373F', brass: '#D9A952', glow: '#FFB03B', crest: '#2F6FD6' },
        aged_lime: { plaster: '#DBD8CD', stone: '#737A76', stoneTrim: '#59605C', timber: '#4A3626', doorWood: '#734F33', iron: '#30363E', brass: '#C79A4A', glow: '#FF9E2C', crest: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_plaster;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crestHex = resolveHex(accentColor, pal.crest);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        plasterD: 0.312,
        dadoH: 0.46,
        corniceH: 0.22,
        doorW: 1.04,
        doorH: 2.02,
        thresholdH: 0.068,
        jambW: 0.11,
        lintelH: 0.145,
        outerPostW: 0.115,
        sidePierW: 0.48,
        headerH: wallHeight - 0.22 - 2.02,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matPlaster = makeMat('mat_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.89, metalness: 0.01,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matStone = makeMat('mat_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', normalScale: 0.65
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', normalScale: 0.55
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood', normalScale: 0.55
    });
    const matDoorWood = makeMat('mat_door_wood', 'secondary_trim', {
        color: pal.doorWood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.50
    });
    const matIron = makeMat('mat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.30
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF2CC', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.timber,
            primaryColor: crestHex,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.12, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_plaster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plaster) matByName.mat_plaster.color.set(p.plaster);
        if (matByName.mat_stone) matByName.mat_stone.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.timber);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.doorWood);
        if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Masonry Dado, Plaster Piers & Header ----
    const plasterPierH = L.wallH - L.corniceH - L.dadoH;
    const dadoGeo = makeRoundedBox(L.sidePierW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const plasterPierGeo = makeRoundedBox(L.sidePierW, plasterPierH, L.plasterD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const sillCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.008, 0.052, L.wallD + 0.036, 0.010, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const dado = markNamedPart(makeMesh(`stone_dado_${tag}`, dadoGeo, matStone));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pier = markNamedPart(makeMesh(`plaster_pier_${tag}`, plasterPierGeo, matPlaster));
        pier.position.set(pierX, L.dadoH + plasterPierH * 0.5, 0);
        animGroup.add(pier);

        const sillCap = makeMesh(`dado_sill_${tag}`, sillCapGeo, matStoneTrim);
        sillCap.position.set(pierX - sgn * 0.004, L.dadoH + 0.012, 0);
        animGroup.add(sillCap);
    }
    dadoGeo.dispose();
    plasterPierGeo.dispose();
    sillCapGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'plaster_header',
        makeRoundedBox(L.doorW, L.headerH, L.plasterD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const thresholdMesh = markNamedPart(makeMesh(
        'stone_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, L.thresholdH, L.wallD + 0.14, 0.012, 1, 2.6)),
        matStoneTrim
    ));
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    // ---- 2. Half-Timber Framing, Door Jambs, Lintel & Cross-Braces (Front & Back) ----
    const outerPostX = L.wallW * 0.5 - L.outerPostW * 0.5 - 0.004;
    const jambX = L.doorW * 0.5 + L.jambW * 0.5;
    const outerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerPostW, plasterPierH, L.plasterD + 0.046, 0.010, 1, 2.5));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.02, L.wallD + 0.036, 0.012, 1, 2.5));
    const midRailW = Math.max(0.14, (outerPostX - L.outerPostW * 0.5) - (jambX + L.jambW * 0.5) + 0.02);
    const midRailGeo = makeRoundedBox(midRailW, 0.095, L.plasterD + 0.032, 0.008, 1, 2.5);
    const braceGeo = makeBeveledExtrude([[0, 0], [0.22, 0], [0.22, -0.06], [0.06, -0.22], [0, -0.22]], L.wallD + 0.024, 0.008, { axis: 'z', cornerRadius: 0.008 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const outerPost = markNamedPart(makeMesh(`timber_outer_post_${tag}`, outerPostGeo, matTimber));
        outerPost.position.set(sgn * outerPostX, L.dadoH + plasterPierH * 0.5, 0);
        animGroup.add(outerPost);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTimber));
        jamb.position.set(sgn * jambX, (L.doorH + 0.02) * 0.5, 0);
        animGroup.add(jamb);

        const bayMidX = sgn * ((outerPostX + jambX) * 0.5);
        const midRail = makeMesh(`timber_mid_rail_${tag}`, midRailGeo, matTimber);
        midRail.position.set(bayMidX, 1.32, 0);
        animGroup.add(midRail);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zSurf = zSgn * (L.plasterD * 0.5 + 0.004);
            makeStrutBetween(
                `timber_diag_upper_${tag}_${zTag}`,
                [sgn * (jambX + 0.02), 1.34, zSurf],
                [sgn * (outerPostX - 0.02), L.wallH - L.corniceH - 0.02, zSurf],
                [0.030, 0.030], matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `timber_diag_lower_${tag}_${zTag}`,
                [sgn * (outerPostX - 0.02), L.dadoH + 0.03, zSurf],
                [sgn * (jambX + 0.02), 1.30, zSurf],
                [0.028, 0.028], matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }

        const kneeBrace = makeMesh(`door_knee_brace_${tag}`, braceGeo, matTimber);
        kneeBrace.position.set(sgn * (L.doorW * 0.5), L.doorH + 0.005, 0);
        if (sgn > 0) kneeBrace.rotation.y = Math.PI;
        animGroup.add(kneeBrace);
    }
    outerPostGeo.dispose();
    jambGeo.dispose();
    midRailGeo.dispose();
    braceGeo.dispose();

    const lintelW = L.doorW + L.jambW * 2 + 0.06;
    const lintel = markNamedPart(makeMesh(
        'door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(lintelW, L.lintelH, L.wallD + 0.056, 0.012, 1, 2.5)),
        matTimber
    ));
    lintel.position.set(0, L.doorH + L.lintelH * 0.5, 0);
    animGroup.add(lintel);

    const upperHeaderSpan = Math.max(0.08, (L.wallH - L.corniceH) - (L.doorH + L.lintelH));
    const kingPost = makeMesh(
        'timber_king_post',
        makeRoundedBox(0.105, upperHeaderSpan + 0.02, L.plasterD + 0.036, 0.008, 1, 2.5),
        matTimber
    );
    kingPost.position.set(0, L.doorH + L.lintelH + upperHeaderSpan * 0.5, 0);
    animGroup.add(kingPost);

    if (upperHeaderSpan >= 0.24) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const zSurf = zSgn * (L.plasterD * 0.5 + 0.004);
                makeStrutBetween(
                    `header_brace_${tag}_${zTag}`,
                    [sgn * 0.04, L.doorH + L.lintelH + 0.02, zSurf],
                    [sgn * 0.44, L.wallH - L.corniceH - 0.02, zSurf],
                    [0.026, 0.026], matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // ---- 3. Top Cornice / Eave / Stone Coping (Structure Knob: topTrimStyle) ----
    const wallPlate = markNamedPart(makeMesh(
        'wall_top_plate',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimber
    ));
    wallPlate.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallPlate);

    if (topTrimStyle === 'flush_beam') {
        const trimBand = markNamedPart(makeMesh(
            'top_flush_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.068, L.wallD + 0.036, 0.008, 1, 2.6)),
            matTimber
        ));
        trimBand.position.set(0, L.wallH - 0.042, 0);
        animGroup.add(trimBand);

        const pegGeo = new THREE.CylinderGeometry(0.016, 0.016, L.wallD + 0.052, 6);
        pegGeo.rotateX(Math.PI * 0.5);
        for (const [pi, px] of [-0.72, 0, 0.72].entries()) {
            const peg = makeMesh(`top_beam_peg_${pi + 1}`, pegGeo, matIron);
            peg.position.set(px, L.wallH - L.corniceH * 0.5, 0);
            animGroup.add(peg);
        }
        pegGeo.dispose();
    } else if (topTrimStyle === 'corbel_eave') {
        const eaveBoard = markNamedPart(makeMesh(
            'top_corbel_eave',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.074, L.wallD + 0.16, 0.010, 1, 2.5)),
            matTimber
        ));
        eaveBoard.position.set(0, L.wallH - 0.037, 0);
        animGroup.add(eaveBoard);

        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.095, 0], [0.095, -0.055], [0.042, -0.13], [0, -0.15]],
            0.072, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [ci, cx] of [-0.82, -0.32, 0.32, 0.82].entries()) {
            const corbelF = makeMesh(`eave_corbel_f_${ci + 1}`, corbelGeo, matTimber);
            corbelF.position.set(cx, L.wallH - 0.065, L.wallD * 0.5 - 0.015);
            animGroup.add(corbelF);

            const corbelB = makeMesh(`eave_corbel_b_${ci + 1}`, corbelGeo, matTimber);
            corbelB.position.set(cx, L.wallH - 0.065, -L.wallD * 0.5 + 0.015);
            corbelB.rotation.y = Math.PI;
            animGroup.add(corbelB);
        }
        corbelGeo.dispose();
    } else {
        const copingCap = markNamedPart(makeMesh(
            'top_stone_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.088, L.wallD + 0.10, 0.014, 1, 2.6)),
            matStoneTrim
        ));
        copingCap.position.set(0, L.wallH - 0.044, 0);
        animGroup.add(copingCap);

        const dentilGeo = makeRoundedBox(0.11, 0.075, L.wallD + 0.064, 0.008, 1, 2.5);
        for (const [di, dx] of [-0.80, -0.40, 0, 0.40, 0.80].entries()) {
            const dentil = makeMesh(`coping_dentil_${di + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, L.wallH - 0.125, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    }

    // ---- 4. Anti-Tiling Handcrafted Masonry Stones (Inboard |x| <= 0.84, Front & Back) ----
    const cobbleSpecs = [
        [-0.78, 0.16, L.wallD * 0.5 + 0.008, 0.20, 0.11],
        [0.74, 0.28, L.wallD * 0.5 + 0.008, 0.18, 0.10],
        [-0.72, 0.34, -L.wallD * 0.5 - 0.008, 0.19, 0.10],
        [0.78, 0.15, -L.wallD * 0.5 - 0.008, 0.21, 0.11],
        [-0.75, 0.92, L.plasterD * 0.5 + 0.006, 0.15, 0.075],
        [0.76, 1.02, -L.plasterD * 0.5 - 0.006, 0.16, 0.075]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, cz, cw, ch] = cobbleSpecs[i];
        const stoneBlock = makeMesh(`masonry_relief_${i + 1}`, makeRoundedBox(cw, ch, 0.024, 0.006, 1, 2.5), matStoneTrim);
        stoneBlock.position.set(cx, cy, cz);
        stoneBlock.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(stoneBlock);
    }

    // ---- 5. Recessed Vestibule & Hinged Medieval Oak Door (Zeroed Rest Pose) ----
    const vestH = L.doorH - L.thresholdH;
    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(L.doorW - 0.016, vestH, 0.24, 0.052, 0.20, 0.008),
        matTimber
    ));
    vestibule.position.set(0, L.thresholdH + vestH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.doorW * 0.5 + 0.044, L.thresholdH, L.wallD * 0.5 - 0.045],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.088;
    const leafH = vestH - 0.032;
    const leafD = 0.064;
    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_body',
        makeRoundedBox(leafW, leafH, leafD, 0.010, 2, 2.5),
        matDoorWood
    ));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5 + 0.008, 0);
    doorOff.add(doorLeaf);

    const battenGeo = makeRoundedBox(0.022, leafH - 0.08, leafD + 0.016, 0.004, 1, 2.6);
    for (let bi = 1; bi <= 3; bi++) {
        const batten = makeMesh(`door_plank_seam_${bi}`, battenGeo, matTimber);
        batten.position.set(leafW * (bi / 4), leafH * 0.5 + 0.008, 0);
        doorOff.add(batten);
    }
    battenGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.066, leafD + 0.022, 0.006, 1, 2.7));
    const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.095, 8);
    const rivetGeo = new THREE.SphereGeometry(0.011, 6, 6);
    for (const [si, sy] of [0.36, 1.54].entries()) {
        const strap = markNamedPart(makeMesh(`door_iron_strap_${si + 1}`, strapGeo, matIron));
        strap.position.set(leafW * 0.45, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si + 1}`, knuckleGeo, matIron);
        knuckle.position.set(0.004, sy, 0.028);
        doorOff.add(knuckle);

        for (const [ri, rx] of [0.16, 0.46, 0.76].entries()) {
            const rivetF = makeMesh(`door_rivet_f_${si + 1}_${ri + 1}`, rivetGeo, matBrass);
            rivetF.position.set(rx, sy, leafD * 0.5 + 0.012);
            doorOff.add(rivetF);

            const rivetB = makeMesh(`door_rivet_b_${si + 1}_${ri + 1}`, rivetGeo, matBrass);
            rivetB.position.set(rx, sy, -leafD * 0.5 - 0.012);
            doorOff.add(rivetB);
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    // Spy grille window in upper third of door (front & back)
    const grilleFrame = markNamedPart(makeMesh(
        'door_spy_grille_frame',
        makeRecessedPanel(0.24, 0.26, leafD + 0.024, 0.032, 0.024, 0.006),
        matIron
    ));
    grilleFrame.position.set(leafW * 0.5, 1.38, 0);
    doorOff.add(grilleFrame);

    const grilleBarGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.21, 6);
    for (const [gi, gx] of [-0.045, 0.045].entries()) {
        const bar = makeMesh(`door_grille_bar_${gi + 1}`, grilleBarGeo, matIron);
        bar.position.set(leafW * 0.5 + gx, 1.38, 0.018);
        doorOff.add(bar);
    }
    grilleBarGeo.dispose();

    // Front brass ring pull + rear iron latch bar
    const escutcheon = makeMesh('door_handle_plate', makeRoundedBox(0.075, 0.14, 0.018, 0.006, 1, 2.6), matIron);
    escutcheon.position.set(leafW * 0.84, 0.94, leafD * 0.5 + 0.008);
    doorOff.add(escutcheon);

    const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 14);
    const doorRing = markNamedPart(makeMesh('door_handle_ring', ringGeo, matBrass));
    doorRing.position.set(leafW * 0.84, 0.90, leafD * 0.5 + 0.024);
    doorOff.add(doorRing);
    ringGeo.dispose();

    const rearLatch = makeMesh('door_rear_latch', makeRoundedBox(0.18, 0.036, 0.026, 0.006, 1, 2.6), matIron);
    rearLatch.position.set(leafW * 0.82, 0.94, -leafD * 0.5 - 0.012);
    doorOff.add(rearLatch);

    // ---- 6. Optional Wrought-Iron Lantern Sconce & Heraldic Lintel Plaque ----
    if (hasLanternSconce) {
        const sx = 0.76;
        const sy = 1.72;
        const sz = L.plasterD * 0.5;

        const sconcePlate = markNamedPart(makeMesh('sconce_wall_plate', makeRoundedBox(0.072, 0.22, 0.024, 0.008, 1, 2.6), matIron));
        sconcePlate.position.set(sx, sy, sz + 0.008);
        animGroup.add(sconcePlate);

        makeStrutBetween('sconce_arm_top', [sx, sy + 0.07, sz + 0.01], [sx, sy + 0.07, sz + 0.21], [0.014, 0.012], matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });
        makeStrutBetween('sconce_arm_brace', [sx, sy - 0.08, sz + 0.01], [sx, sy + 0.06, sz + 0.16], [0.011, 0.011], matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });

        const lx = sx;
        const ly = sy - 0.05;
        const lz = sz + 0.19;

        const capGeo = makeLatheProfile([[0, 0.095], [0.022, 0.085], [0.078, 0.022], [0.088, 0], [0, 0]], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
        lanternCap.position.set(lx, ly + 0.055, lz);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const lanternBase = makeMesh('lantern_base_cup', makeRoundedBox(0.115, 0.032, 0.115, 0.008, 1, 2.6), matIron);
        lanternBase.position.set(lx, ly - 0.085, lz);
        animGroup.add(lanternBase);

        const lanternGlass = markNamedPart(makeMesh('lantern_glass_housing', makeRoundedBox(0.105, 0.135, 0.105, 0.010, 1, 2.6), matGlass, false));
        lanternGlass.position.set(lx, ly - 0.005, lz);
        animGroup.add(lanternGlass);

        const candleCore = markNamedPart(makeMesh('lantern_flame_core', makeRoundedBox(0.046, 0.072, 0.046, 0.014, 1, 2.4), matGlow, false));
        candleCore.position.set(lx, ly - 0.012, lz);
        animGroup.add(candleCore);

        const shieldPlaque = markNamedPart(makeMesh(
            'lintel_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.26, 0.032, 0.010, 1, 2.5)),
            matTimber
        ));
        shieldPlaque.position.set(0, L.doorH + L.lintelH * 0.5, L.wallD * 0.5 + 0.038);
        animGroup.add(shieldPlaque);

        mountSurfaceDecal('lintel_crest_decal', shieldPlaque, matCrestDecal, [0.20, 0.22], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // ---- 7. Standard Modular Sockets & Walk-Through Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.76, 1.72, L.plasterD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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