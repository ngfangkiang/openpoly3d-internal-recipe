// Asset: gothic_wood_mill | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Blueprint: Steep-gabled Gothic timber-and-stone lumber mill with overshot waterwheel (rotor_pivot)
// and optional open-bay circular sawmill shed + belfry spire (gear_pivot).

export const meta = {
    id: 'gothic_wood_mill',
    name: 'Gothic Wood Mill',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_waterwheel', 'rotary_saw_blade', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'gothic', 'wood_mill', 'sawmill', 'watermill', 'victorian_gothic', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'crimson_abbey', 'verdigris_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofPitch: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        hasSawShedAndSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Oak Mill',
            values: { colorway: 'obsidian_oak', accentColor: '', footprintWidth: 4.4, roofPitch: 2.35, hasSawShedAndSpire: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Brook Mill',
            values: { colorway: 'obsidian_oak', accentColor: '', footprintWidth: 3.8, roofPitch: 1.95, hasSawShedAndSpire: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Abbey Sawmill',
            values: { colorway: 'crimson_abbey', accentColor: '', footprintWidth: 5.0, roofPitch: 2.75, hasSawShedAndSpire: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Timber Mill',
            values: { colorway: 'verdigris_manor', accentColor: '#FF9E2C', footprintWidth: 4.4, roofPitch: 2.55, hasSawShedAndSpire: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Watermill',
            values: { colorway: 'crimson_abbey', accentColor: '#FF3B6B', footprintWidth: 4.7, roofPitch: 2.15, hasSawShedAndSpire: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_timber_bridge', 'gothic_lumber_cart', 'victorian_street_lantern', 'gothic_bell_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'crimson_abbey', 'verdigris_manor'], 'obsidian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofPitch = clamp(options.roofPitch, 1.95, 2.75, 2.35);
    const hasSawShedAndSpire = options.hasSawShedAndSpire !== undefined ? Boolean(options.hasSawShedAndSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofPitch, hasSawShedAndSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_oak: { plaster: '#DDD4C6', timber: '#4B3222', woodLight: '#9A6C42', stone: '#5F6672', roof: '#2E3442', glow: '#FF9E2C' },
        crimson_abbey: { plaster: '#E4D8CC', timber: '#46281C', woodLight: '#9C683E', stone: '#68646C', roof: '#6A2832', glow: '#FF8A3D' },
        verdigris_manor: { plaster: '#D8DDD4', timber: '#3D2E24', woodLight: '#8E6844', stone: '#596668', roof: '#2B5650', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.5 * S;
    const L = strictLayout({
        S,
        hasSawShedAndSpire,
        plinthW: hasSawShedAndSpire ? wallW + 3.2 * S : wallW + 2.35 * S,
        plinthH: 0.28 * S,
        plinthD: 5.05 * S,
        plinthOffsetX: hasSawShedAndSpire ? 0.24 * S : -0.24 * S,
        wallW,
        wallH: 2.75 * S,
        wallD,
        wallTaper: Math.min(0.93, roleProfile.wallTaper || 0.93),
        roofW: wallW + 0.92 * S,
        roofD: wallD + 0.96 * S,
        pitchH: roofPitch * S,
        roofThick: 0.16 * S,
        roofSag: 0.12 * S,
        rWheel: 1.16 * S,
        rWheelInner: 0.92 * S,
        wheelW: 0.54 * S,
        wheelX: -(wallW * 0.5 + 0.56 * S),
        wheelY: 0.28 * S + 1.34 * S,
        rSaw: 0.42 * S,
        sawX: wallW * 0.5 + 0.76 * S,
        sawY: 0.28 * S + 0.88 * S,
        sawZ: 0.14 * S
    });

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWoodLight = makeMat('mat_mill_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#333942', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#C99A46', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matMoss = makeMat('mat_mill_moss', 'primary_surface', { color: '#4B7B42', roughness: 0.86, metalness: 0.02 });
    const matWater = makeMat('mat_mill_water', 'glass_clear', {
        color: '#4AA4C4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_mill_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_wood_light) matByName.mat_mill_wood_light.color.set(p.woodLight);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_window_glow) {
            matByName.mat_mill_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_mill_window_glow, g, 1.45);
        }
    });

    // --- 1. Plinth & Primary Gothic Millhouse ---
    const plinth = markNamedPart(makeMesh('mill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('mill_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.72 * S;
    const stoneDado = makeMesh('mill_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5 + 0.01 * S, 0);
    animGroup.add(stoneDado);

    const beltCourse = makeMesh('mill_belt_course', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.13 * S, L.wallD + 0.14 * S, 0.03 * S, 2, 2.5)), matTimber);
    beltCourse.position.set(0, wallBaseY + dadoH + 0.05 * S, 0);
    animGroup.add(beltCourse);

    // Stepped Gothic stone corner buttresses & timber corner posts
    const buttLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 1.32 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.90));
    const buttHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bl = makeMesh(`gothic_buttress_${tag}`, buttLowGeo, matStone);
            bl.position.set(sx * (L.wallW * 0.5 + 0.05 * S), wallBaseY + 0.67 * S, sz * (L.wallD * 0.5 + 0.05 * S));
            const post = makeMesh(`timber_post_${tag}`, buttHighGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(bl, post);
        }
    }
    buttLowGeo.dispose();
    buttHighGeo.dispose();

    // Diagonal Gothic half-timber braces on front and rear walls
    const braceY0 = wallBaseY + dadoH + 0.14 * S;
    const braceY1 = wallBaseY + L.wallH - 0.16 * S;
    for (const sz of [-1, 1]) {
        const zFace = sz * (L.wallD * 0.485);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `timber_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.wallW * 0.46), braceY0, zFace],
                [sx * (L.wallW * 0.24), braceY1, zFace],
                0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // --- 2. Steep Gothic Flared Roof, Gables, Ridge & Iron Finials ---
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('mill_gothic_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeY = roofBaseY + L.pitchH + 0.07 * S;
    const ridgeBeam = makeMesh('mill_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // Gable walls strictly matched to evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`mill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Wrought-iron Gothic ridge finials at both gable peaks
    const finialGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.10 * S, 0.08 * S], [0.05 * S, 0.16 * S],
        [0.09 * S, 0.28 * S], [0.04 * S, 0.40 * S], [0.025 * S, 0.68 * S], [0, 0.82 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`gothic_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sgn * (L.roofW * 0.48), ridgeY + 0.05 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // --- 3. Front Recessed Gothic Portal, Peaked Porch, Crest & Hanging Lantern ---
    const doorX = -0.32 * S;
    const doorFrame = markNamedPart(makeMesh('mill_front_door', makeRecessedPanel(1.14 * S, 1.86 * S, 0.28 * S, 0.12 * S, 0.20 * S, 0.022 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.93 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    // Wrought-iron Gothic hinge bands across recessed door face
    const hingeBarGeo = makeRoundedBox(0.84 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const hy of [0.58 * S, 1.24 * S]) {
        const hb = makeMesh(`door_iron_strap_${hy > S ? 'top' : 'bot'}`, hingeBarGeo, matIron);
        hb.position.set(doorX, wallBaseY + hy, L.wallD * 0.5 + 0.06 * S);
        animGroup.add(hb);
    }
    hingeBarGeo.dispose();

    // Stone entry step (strictly inside plinth)
    const entryStep = makeMesh('mill_entry_step', makeRoundedBox(1.48 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(doorX, L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(entryStep);

    // Steep peaked Gothic porch canopy
    const porchY = wallBaseY + 2.02 * S;
    const porchPeakPts = [[-0.86 * S, 0], [0, 0.62 * S], [0.86 * S, 0], [0.76 * S, -0.10 * S], [0, 0.44 * S], [-0.76 * S, -0.10 * S]];
    const porchRoof = makeMesh('mill_porch_canopy', makeBeveledExtrude(porchPeakPts, 0.84 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }), matRoof);
    porchRoof.position.set(doorX, porchY, L.wallD * 0.5 + 0.36 * S);
    animGroup.add(porchRoof);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.68 * S, wallBaseY + 1.46 * S, L.wallD * 0.5],
            [doorX + sgn * 0.68 * S, porchY - 0.02 * S, L.wallD * 0.5 + 0.68 * S],
            0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 512px Gothic guild crest plaque mounted on door lintel
    const crestMat = makeCanvasDecal('mat_mill_gothic_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#D4A24C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('mill_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.68 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Hanging Gothic iron lantern beside front door (chained to bracket)
    const lanX = doorX - 0.92 * S;
    const lanZ = L.wallD * 0.5 + 0.42 * S;
    makeStrutBetween('lantern_bracket_arm', [lanX, wallBaseY + 2.08 * S, L.wallD * 0.5 - 0.04 * S], [lanX, wallBaseY + 2.08 * S, lanZ + 0.08 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanX, wallBaseY + 2.08 * S, lanZ], [lanX, wallBaseY + 1.78 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.03 * S, 0.14 * S], [0, 0.16 * S]], 8), matBrass);
    lanCap.position.set(lanX, wallBaseY + 1.66 * S, lanZ);
    const lanGlass = makeMesh('porch_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lanGlass.position.set(lanX, wallBaseY + 1.54 * S, lanZ);
    const lanBase = makeMesh('porch_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanBase.position.set(lanX, wallBaseY + 1.40 * S, lanZ);
    animGroup.add(lanCap, lanGlass, lanBase);

    // --- 4. Gothic Lancet Windows (Front, Back, Gable & Side) ---
    const winFrameGeo = makeRecessedPanel(0.76 * S, 1.18 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.96 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.92 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winMullVGeo = makeRoundedBox(0.05 * S, 0.94 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const archHoodPts = [[-0.44 * S, 0], [0, 0.34 * S], [0.44 * S, 0], [0.34 * S, -0.06 * S], [0, 0.20 * S], [-0.34 * S, -0.06 * S]];
    const winHoodGeo = makeBeveledExtrude(archHoodPts, 0.18 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S });

    const winY = wallBaseY + 1.62 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, 1.08 * S, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -0.82 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, 0.88 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const sSin = Math.sin(ry), sCos = Math.cos(ry);
        const wf = makeMesh(`gothic_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`gothic_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + sSin * 0.01 * S, winY, wz + sCos * 0.01 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const wmv = makeMesh(`gothic_win_mull_v_${wi}`, winMullVGeo, matIron);
        wmv.position.set(wx + sSin * 0.045 * S, winY, wz + sCos * 0.045 * S);
        wmv.rotation.set(0, ry, 0);
        wmv.rotateX(tilt);

        const wmh = makeMesh(`gothic_win_mull_h_${wi}`, winMullHGeo, matIron);
        wmh.position.set(wx + sSin * 0.055 * S, winY + 0.08 * S, wz + sCos * 0.055 * S);
        wmh.rotation.set(0, ry, 0);
        wmh.rotateX(tilt);

        const ws = makeMesh(`gothic_win_sill_${wi}`, winSillGeo, matStone);
        ws.position.set(wx + sSin * 0.05 * S, winY - 0.60 * S, wz + sCos * 0.05 * S);
        ws.rotation.y = ry;

        const wh = makeMesh(`gothic_win_hood_${wi}`, winHoodGeo, matStone);
        wh.position.set(wx + sSin * 0.04 * S, winY + 0.56 * S, wz + sCos * 0.04 * S);
        wh.rotation.y = ry;

        animGroup.add(wf, wg, wmv, wmh, ws, wh);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();
    winMullVGeo.dispose(); winMullHGeo.dispose(); winHoodGeo.dispose();

    // --- 5. Rotary Waterwheel (rotor_pivot) + Timber Flume & Stone Millrace (-X Flank) ---
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, 0], {
        role: 'mill_wheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x' }
    });

    // Iron axle bridging mill wall cleanly into wheel hub
    makeStrutBetween(
        'waterwheel_axle_shaft',
        [-(L.wallW * 0.44), L.wheelY, 0],
        [L.wheelX - L.wheelW * 0.58, L.wheelY, 0],
        0.10 * S, matIron, { parent: animGroup, embed: 0.04 * S }
    );

    const wheelHub = markNamedPart(makeMesh('waterwheel_hub', makeLatheProfile([
        [0, -0.34 * S], [0.22 * S, -0.34 * S], [0.26 * S, -0.22 * S],
        [0.26 * S, 0.22 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
    ], 12), matIron));
    wheelHub.rotation.z = -Math.PI * 0.5;
    rotorPivot.add(wheelHub);

    // Twin chamfered wooden wheel rims centered at [0, 0, 0]
    const rimOuterPts = [];
    const rimHolePts = [];
    const rimSeg = 20;
    for (let i = 0; i < rimSeg; i++) {
        const a = (i / rimSeg) * Math.PI * 2;
        rimOuterPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
        const b = -(i / rimSeg) * Math.PI * 2;
        rimHolePts.push([Math.cos(b) * L.rWheelInner, Math.sin(b) * L.rWheelInner]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, 0.08 * S, 0.015 * S, { axis: 'x', holes: [rimHolePts], bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const rim = makeMesh(`waterwheel_rim_${sgn > 0 ? 'in' : 'out'}`, rimGeo, matTimber);
        rim.position.set(sgn * (L.wheelW * 0.42), 0, 0);
        rotorPivot.add(rim);
    }
    rimGeo.dispose();

    // 8 radial spokes & 12 water paddles centered symmetrically around rotor_pivot
    const spokeGeo = makeRoundedBox(0.08 * S, L.rWheel * 1.92, 0.11 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const sp = makeMesh(`waterwheel_spoke_${i + 1}`, spokeGeo, matTimber);
        sp.rotation.x = (i / 4) * Math.PI;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.88, 0.07 * S, 0.34 * S, 0.014 * S, 1, 2.5));
    const rPaddle = (L.rWheel + L.rWheelInner) * 0.5;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const pad = makeMesh(`waterwheel_paddle_${i + 1}`, paddleGeo, matWoodLight);
        pad.position.set(0, Math.sin(ang) * rPaddle, Math.cos(ang) * rPaddle);
        pad.rotation.x = -ang + 0.25;
        rotorPivot.add(pad);
    }
    paddleGeo.dispose();

    // Stone millrace basin, glossy water stream & overhead timber water flume (clamped inside plinth)
    const raceBasin = markNamedPart(makeMesh('mill_race_basin', makeRecessedPanel(0.92 * S, 0.34 * S, 3.6 * S, 0.12 * S, 0.20 * S, 0.025 * S, { upAxis: '+y' }), matStone));
    raceBasin.position.set(L.wheelX, L.plinthH + 0.14 * S, 0);
    const raceWater = makeMesh('mill_race_water', makeRoundedBox(0.66 * S, 0.08 * S, 3.34 * S, 0.02 * S, 1, 2.4), matWater, false);
    raceWater.position.set(L.wheelX, L.plinthH + 0.16 * S, 0);
    animGroup.add(raceBasin, raceWater);

    const flumeY = L.wheelY + L.rWheel + 0.22 * S;
    const flumeTrough = makeMesh('mill_flume_trough', makeRecessedPanel(0.46 * S, 0.24 * S, 1.95 * S, 0.06 * S, 0.14 * S, 0.018 * S, { upAxis: '+y' }), matTimber);
    flumeTrough.position.set(L.wheelX, flumeY, -0.92 * S);
    const flumeWater = makeMesh('mill_flume_water', makeRoundedBox(0.32 * S, 0.06 * S, 1.88 * S, 0.015 * S, 1, 2.4), matWater, false);
    flumeWater.position.set(L.wheelX, flumeY + 0.02 * S, -0.90 * S);
    const waterPour = makeMesh('mill_water_pour', makeRoundedBox(0.28 * S, 0.56 * S, 0.12 * S, 0.03 * S, 1, 2.4), matWater, false);
    waterPour.position.set(L.wheelX, flumeY - 0.26 * S, 0.06 * S);
    waterPour.rotation.x = 0.22;
    animGroup.add(flumeTrough, flumeWater, waterPour);

    for (const fz of [-1.62 * S, -0.42 * S]) {
        makeStrutBetween(
            `flume_trestle_${fz < -S ? 'b' : 'f'}`,
            [L.wheelX - 0.18 * S, L.plinthH, fz],
            [L.wheelX - 0.14 * S, flumeY - 0.08 * S, fz],
            0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
        );
        makeStrutBetween(
            `flume_brace_${fz < -S ? 'b' : 'f'}`,
            [-(L.wallW * 0.46), flumeY - 0.62 * S, fz],
            [L.wheelX, flumeY - 0.08 * S, fz],
            0.05 * S, matTimber, { parent: animGroup, embed: 0.04 * S }
        );
    }

    // --- 6. Optional Asymmetric Sawmill Shed (gear_pivot) & Gothic Belfry Spire ---
    if (hasSawShedAndSpire) {
        const shedCenterX = L.wallW * 0.5 + 0.72 * S;
        const shedW = 1.48 * S;
        const shedD = 2.65 * S;
        const shedRoofY = wallBaseY + 2.12 * S;

        const shedRoof = markNamedPart(makeMesh('saw_shed_roof', bakeConvexEdgeHighlight(makeRoundedBox(shedW + 0.34 * S, 0.14 * S, shedD + 0.30 * S, 0.03 * S, 2, 2.4)), matRoof));
        shedRoof.position.set(shedCenterX, shedRoofY, 0.08 * S);
        shedRoof.rotation.z = -0.34;
        animGroup.add(shedRoof);

        for (const sz of [-1.06 * S, 1.22 * S]) {
            const pX = L.wallW * 0.5 + 1.32 * S;
            makeStrutBetween(`saw_shed_post_${sz > 0 ? 'f' : 'b'}`, [pX, L.plinthH, sz], [pX, shedRoofY - 0.24 * S, sz], 0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        }

        // Oak sawing bench & carriage rails
        const sawBench = markNamedPart(makeMesh('saw_bench_table', makeRoundedBox(1.06 * S, 0.72 * S, 2.10 * S, 0.04 * S, 2, 2.5), matTimber));
        sawBench.position.set(L.sawX, L.plinthH + 0.36 * S, L.sawZ);
        animGroup.add(sawBench);

        // Spinning circular timber saw blade (gear_pivot)
        const gearPivot = mountPivotAtLocal('gear_pivot', animGroup, [L.sawX, L.sawY, L.sawZ], {
            role: 'saw_blade',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 48, spinAxis: 'x' }
        });

        const sawPts = makeCogPoints(18, L.rSaw, L.rSaw * 0.85, 0.45);
        const sawBlade = markNamedPart(makeMesh('circular_saw_blade', makeBeveledExtrude(sawPts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }), matIron));
        const sawArbor = makeMesh('saw_arbor_nut', makeLatheProfile([[0, -0.07 * S], [0.09 * S, -0.07 * S], [0.09 * S, 0.07 * S], [0, 0.07 * S]], 10), matBrass);
        sawArbor.rotation.z = -Math.PI * 0.5;
        gearPivot.add(sawBlade, sawArbor);

        // Timber log on saw carriage
        const logGeo = makeLatheProfile([
            [0, -0.78 * S], [0.18 * S, -0.78 * S], [0.19 * S, 0], [0.17 * S, 0.78 * S], [0, 0.78 * S]
        ], 10);
        const sawLog = makeMesh('saw_carriage_log', logGeo, matWoodLight);
        sawLog.position.set(L.sawX + 0.24 * S, L.plinthH + 0.88 * S, L.sawZ - 0.16 * S);
        sawLog.rotation.x = Math.PI * 0.5;
        animGroup.add(sawLog);
        logGeo.dispose();

        // Asymmetric Gothic belfry/chimney spire rising from rear-left roof slope
        const spireX = L.wallW * 0.26;
        const spireZ = -L.wallD * 0.20;
        const spireBaseY = roofBaseY + 0.55 * S;
        const spireH = L.pitchH + 1.55 * S;
        const spireShaft = markNamedPart(makeMesh('mill_gothic_spire', makeRoundedBox(0.86 * S, spireH, 0.86 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        spireShaft.position.set(spireX, spireBaseY + spireH * 0.5, spireZ);
        const spireCornice = makeMesh('spire_cornice', makeRoundedBox(1.02 * S, 0.14 * S, 1.02 * S, 0.03 * S, 2, 2.5), matTimber);
        spireCornice.position.set(spireX, spireBaseY + spireH + 0.04 * S, spireZ);
        const spireGlow = makeMesh('spire_belfry_glow', makeRoundedBox(0.90 * S, 0.34 * S, 0.90 * S, 0.03 * S, 1, 2.5), matGlow, false);
        spireGlow.position.set(spireX, spireBaseY + spireH - 0.26 * S, spireZ);
        const spireCap = makeMesh('spire_slate_cap', makeLatheProfile([
            [0, 0], [0.64 * S, 0], [0.56 * S, 0.22 * S], [0.28 * S, 0.92 * S], [0.06 * S, 1.48 * S], [0, 1.62 * S]
        ], 8), matRoof);
        spireCap.position.set(spireX, spireBaseY + spireH + 0.10 * S, spireZ);
        const spireFinial = makeMesh('spire_iron_finial', makeLatheProfile([[0, 0], [0.05 * S, 0], [0.025 * S, 0.42 * S], [0, 0.54 * S]], 8), matIron);
        spireFinial.position.set(spireX, spireBaseY + spireH + 1.68 * S, spireZ);
        animGroup.add(spireShaft, spireCornice, spireGlow, spireCap, spireFinial);
    }

    // --- 7. Rear Hoist Beam, Stacked Cut Logs & Mossy Plinth Foliage (4-View Detail) ---
    const hoistY = roofBaseY + L.pitchH * 0.58;
    makeStrutBetween('rear_hoist_beam', [0, hoistY, -(L.wallD * 0.35)], [0, hoistY, -(L.wallD * 0.5 + 0.64 * S)], 0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    const pulley = makeMesh('rear_hoist_pulley', makeLatheProfile([[0, -0.05 * S], [0.14 * S, -0.05 * S], [0.14 * S, 0.05 * S], [0, 0.05 * S]], 10), matIron);
    pulley.position.set(0, hoistY - 0.16 * S, -(L.wallD * 0.5 + 0.52 * S));
    pulley.rotation.z = -Math.PI * 0.5;
    animGroup.add(pulley);

    // Stacked timber log pile on front-right / rear plinth (strictly inside plinth bounds)
    const stackLogGeo = makeLatheProfile([[0, -0.56 * S], [0.13 * S, -0.56 * S], [0.135 * S, 0], [0.125 * S, 0.56 * S], [0, 0.56 * S]], 8);
    const logStackX = 1.24 * S;
    const logStackZ = L.wallD * 0.5 + 0.36 * S;
    for (const [li, lx, ly] of [[1, -0.14 * S, 0.13 * S], [2, 0.14 * S, 0.13 * S], [3, 0, 0.35 * S]]) {
        const lg = makeMesh(`stacked_log_${li}`, stackLogGeo, matWoodLight);
        lg.position.set(logStackX + lx, L.plinthH + ly, logStackZ);
        lg.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05);
        animGroup.add(lg);
    }
    stackLogGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, -(L.wallW * 0.34), -(L.wallD * 0.5 + 0.34 * S)],
        [2, L.wallW * 0.36, -(L.wallD * 0.5 + 0.32 * S)],
        [3, -(L.wallW * 0.42), L.wallD * 0.5 + 0.34 * S]
    ]) {
        const bush = makeMesh(`mill_moss_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // --- 8. Standard Building Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [doorX, L.plinthH, L.wallD * 0.5 + 0.56 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, hasSawShedAndSpire
        ? [L.wallW * 0.26, roofBaseY + 0.55 * S + L.pitchH + 3.25 * S, -L.wallD * 0.20]
        : [0, ridgeY + 0.22 * S, 0],
        [0, 0, 0], { accepts: ['vfx_status'] }
    );

    addAutoCollider(plinth, { name: 'col_mill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_mill_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_mill_waterwheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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