// Asset: isometric_cozy_house | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Miniature vinyl-chibi isometric house prop with flared roof, recessed entry, shutters, and garden diorama plinth.

export const meta = {
    id: 'isometric_cozy_house',
    name: 'Isometric Cozy House',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['isometric', 'house', 'prop', 'diorama', 'cottage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cream', options: ['terracotta_cream', 'slate_sage', 'coastal_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gable', options: ['flared_gable', 'steep_cottage'] },
        hasChimneyAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Cottage', values: { colorway: 'terracotta_cream', accentColor: '', footprintWidth: 4.2, roofStyle: 'flared_gable', hasChimneyAndGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tiny Home', values: { colorway: 'slate_sage', accentColor: '', footprintWidth: 3.6, roofStyle: 'flared_gable', hasChimneyAndGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coastal Villa', values: { colorway: 'coastal_blue', accentColor: '', footprintWidth: 4.8, roofStyle: 'steep_cottage', hasChimneyAndGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Lantern Dusk', values: { colorway: 'terracotta_cream', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'steep_cottage', hasChimneyAndGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steep Sage Lodge', values: { colorway: 'slate_sage', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'steep_cottage', hasChimneyAndGarden: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['isometric_garden_bench', 'isometric_mailbox_post', 'isometric_stone_well', 'isometric_pine_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cream', 'slate_sage', 'coastal_blue'], 'terracotta_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['flared_gable', 'steep_cottage'], 'flared_gable');
    const hasChimneyAndGarden = options.hasChimneyAndGarden !== undefined ? Boolean(options.hasChimneyAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cream: { plaster: '#F5EAD8', timber: '#7A4E2A', stone: '#7C8490', roof: '#C4573D', trim: '#4A7C59', grass: '#5BA847', flower: '#F26A6A', glow: '#FF9E2C' },
        slate_sage: { plaster: '#E6ECE2', timber: '#5E4028', stone: '#6E7580', roof: '#45586E', trim: '#8F5B3C', grass: '#539A46', flower: '#F2C14E', glow: '#FFBE42' },
        coastal_blue: { plaster: '#F4F7FA', timber: '#6B523B', stone: '#86909C', roof: '#3B6FA8', trim: '#D97B48', grass: '#62AE52', flower: '#FF7EA5', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isSteep = roofStyle === 'steep_cottage';

    const plinthH = 0.22 * S;
    const lawnH = 0.08 * S;
    const wallBaseY = plinthH + lawnH - 0.02 * S;
    const wallH = 2.38 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = (isSteep ? 2.08 : 1.66) * S;
    const roofSag = (isSteep ? 0.06 : 0.11) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH,
        plinthD: 4.85 * S,
        lawnW: (footprintWidth + 1.25) * S,
        lawnH,
        lawnD: 4.65 * S,
        wallW: footprintWidth * S,
        wallH,
        wallD: 3.25 * S,
        wallBaseY,
        wallTaper: 0.94,
        dadoH: 0.54 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.10 * S,
        roofBaseY,
        pitchH,
        roofThick: 0.16 * S,
        roofSag,
        doorX: -0.42 * S,
        doorW: 1.02 * S,
        doorH: 1.64 * S,
        doorD: 0.24 * S
    });

    const matPlaster = makeMat('mat_house_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_house_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_house_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matTrim = makeMat('mat_house_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.04 });
    const matGrass = makeMat('mat_house_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matFlower = makeMat('mat_house_flower', 'cloth_accent', { color: pal.flower, roughness: 0.52, metalness: 0.02 });
    const matBrass = makeMat('mat_house_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_house_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_house_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_plaster) matByName.mat_house_plaster.color.set(p.plaster);
        if (matByName.mat_house_timber) matByName.mat_house_timber.color.set(p.timber);
        if (matByName.mat_house_stone) matByName.mat_house_stone.color.set(p.stone);
        if (matByName.mat_house_roof) matByName.mat_house_roof.color.set(p.roof);
        if (matByName.mat_house_trim) matByName.mat_house_trim.color.set(p.trim);
        if (matByName.mat_house_grass) matByName.mat_house_grass.color.set(p.grass);
        if (matByName.mat_house_flower) matByName.mat_house_flower.color.set(p.flower);
        if (matByName.mat_house_window_glow) {
            matByName.mat_house_window_glow.color.set(g);
            setDayEmissive(matByName.mat_house_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_house_window_glow, g, 1.45);
        }
    });

    // 1. Stepped miniature diorama plinth & lawn pad
    const plinth = markNamedPart(makeMesh('house_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnPad = markNamedPart(makeMesh('house_plinth_lawn', makeRoundedBox(L.lawnW, L.lawnH, L.lawnD, 0.04 * S, 2, 2.4), matGrass));
    lawnPad.position.set(0, L.plinthH + L.lawnH * 0.5 - 0.015 * S, 0);
    animGroup.add(lawnPad);

    const lawnTopY = L.plinthH + L.lawnH - 0.015 * S;
    const step1 = makeMesh('house_step_upper', makeRoundedBox(1.16 * S, 0.09 * S, 0.42 * S, 0.025 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, lawnTopY + 0.035 * S, L.wallD * 0.5 + 0.24 * S);
    const step2 = makeMesh('house_step_lower', makeRoundedBox(0.96 * S, 0.06 * S, 0.34 * S, 0.02 * S, 2, 2.5), matStone);
    step2.position.set(L.doorX, lawnTopY + 0.02 * S, Math.min(L.lawnD * 0.5 - 0.24 * S, L.wallD * 0.5 + 0.54 * S));
    animGroup.add(step1, step2);

    // 2. Tapered main house body, stone dado & timber corner posts
    const wallMesh = markNamedPart(makeMesh('house_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('house_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, L.dadoH, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, L.wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const eaveBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const eb = makeMesh(`timber_eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveBeamGeo, matTimber);
        eb.position.set(0, L.wallBaseY + L.wallH - 0.08 * S, sz * (L.wallD * 0.47 * L.wallTaper + 0.05 * S));
        animGroup.add(eb);
    }
    eaveBeamGeo.dispose();

    // 3. Flared roof, ridge beam, gable walls & attic louver vents
    const roofMesh = markNamedPart(makeMesh('house_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('house_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.045 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.465, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const ventGeo = makeLatheProfile([[0, -0.05 * S], [0.22 * S, -0.05 * S], [0.22 * S, 0.05 * S], [0.16 * S, 0.06 * S], [0, 0.06 * S]], 14);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.445), L.roofBaseY, 0);
        animGroup.add(g);

        const vent = makeMesh(`house_gable_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(sgn * (L.wallW * 0.445 + 0.10 * S), L.roofBaseY + L.pitchH * 0.48, 0);
        vent.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(vent);
    }
    gableGeo.dispose();
    ventGeo.dispose();

    // 4. Recessed front entry door, brass knob, porch awning & lintel crest decal
    const doorFrame = markNamedPart(makeMesh('house_front_door_frame', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.10 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, L.wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('house_door_plank', makeRoundedBox(L.doorW - 0.22 * S, L.doorH - 0.18 * S, 0.07 * S, 0.015 * S, 1, 2.5), matTrim);
    doorPanel.position.set(L.doorX, L.wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(doorPanel);

    const rKnob = 0.042 * S;
    const knobGeo = makeLatheProfile([[0, -0.02 * S], [rKnob * 0.5, -0.02 * S], [rKnob * 0.5, 0.03 * S], [rKnob, 0.06 * S], [rKnob * 0.7, 0.095 * S], [0, 0.10 * S]], 10);
    const doorKnob = makeMesh('house_door_knob', knobGeo, matBrass);
    doorKnob.rotation.x = Math.PI * 0.5;
    doorKnob.position.set(L.doorX + 0.26 * S, L.wallBaseY + 0.78 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorKnob);
    knobGeo.dispose();

    const porchAwning = markNamedPart(makeMesh('house_porch_awning', makeRoundedBox(1.48 * S, 0.12 * S, 0.72 * S, 0.03 * S, 2, 2.4), matRoof));
    porchAwning.position.set(L.doorX, L.wallBaseY + L.doorH + 0.20 * S, L.wallD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.54 * S, L.wallBaseY + L.doorH - 0.26 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.54 * S, L.wallBaseY + L.doorH + 0.14 * S, L.wallD * 0.5 + 0.56 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const crestMat = makeCanvasDecal('mat_house_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#F0C45A', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('house_lintel_crest', doorFrame, crestMat, [0.36 * S, 0.36 * S], { face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Recessed windows, sills, glowing panes & shutters on all 4 facades
    const winW = 0.78 * S, winH = 0.82 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.075 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(winW + 0.14 * S, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, winH - 0.04 * S, 0.055 * S, 0.014 * S, 1, 2.5);

    const winY = L.wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const frontWinX = Math.min(L.wallW * 0.28, 1.08 * S);

    const winPlacements = [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ, true],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, true],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX, false],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX, false]
    ];
    for (const [wi, wx, wz, ry, tilt, hasShutters] of winPlacements) {
        const wf = makeMesh(`house_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`house_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`house_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - winH * 0.5 - 0.02 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        if (hasShutters) {
            const cosY = Math.cos(ry);
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`house_win_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTrim);
                sh.position.set(wx + sgn * (winW * 0.5 + 0.14 * S) * cosY, winY, wz + Math.cos(ry) * 0.04 * S);
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    // 6. Optional steep-cottage dormer window on front roof slope
    if (isSteep) {
        const dormY = L.roofBaseY + L.pitchH * 0.42;
        const dormZ = L.wallD * 0.34;
        const dormBody = markNamedPart(makeMesh('house_dormer_body', makeRoundedBox(0.92 * S, 0.78 * S, 0.96 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormBody.position.set(frontWinX * 0.55, dormY, dormZ);
        const dormRoof = makeMesh('house_dormer_roof', makeFlaredRoof(1.16 * S, 0.48 * S, 1.18 * S, 0.10 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(frontWinX * 0.55, dormY + 0.34 * S, dormZ + 0.05 * S);
        const dormFrame = makeMesh('house_dormer_frame', makeRecessedPanel(0.56 * S, 0.54 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.012 * S), matTimber);
        dormFrame.position.set(frontWinX * 0.55, dormY, dormZ + 0.46 * S);
        const dormGlass = makeMesh('house_dormer_glass', makeRoundedBox(0.42 * S, 0.40 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
        dormGlass.position.set(frontWinX * 0.55, dormY, dormZ + 0.48 * S);
        animGroup.add(dormBody, dormRoof, dormFrame, dormGlass);
    }

    // 7. Always-present plinth-clamped bushes & back-3/4 storytelling barrel + crate
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.08 });
    const bushCoords = [
        [1, Math.min(L.lawnW * 0.5 - 0.46 * S, L.wallW * 0.42), L.wallD * 0.5 + 0.30 * S, 1.0],
        [2, -Math.min(L.lawnW * 0.5 - 0.46 * S, L.wallW * 0.44), L.wallD * 0.5 + 0.24 * S, 0.88],
        [3, -Math.min(L.lawnW * 0.5 - 0.46 * S, L.wallW * 0.38), -(L.wallD * 0.5 + 0.28 * S), 0.94]
    ];
    for (const [bi, bx, bz, bsc] of bushCoords) {
        const bush = makeMesh(`house_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, lawnTopY + 0.16 * S * bsc, bz);
        bush.scale.setScalar(bsc);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rBarrel = 0.22 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.86, 0], [rBarrel, 0.24 * S], [rBarrel, 0.38 * S],
        [rBarrel * 0.88, 0.58 * S], [rBarrel * 0.78, 0.58 * S], [rBarrel * 0.78, 0.54 * S], [0, 0.54 * S]
    ], 14);
    const backBarrel = markNamedPart(makeMesh('house_back_barrel', barrelGeo, matTimber));
    backBarrel.position.set(L.wallW * 0.34, lawnTopY - 0.015 * S, -(L.wallD * 0.5 + 0.28 * S));
    const barrelHoop = makeMesh('house_barrel_hoop', makeLatheProfile([
        [0, 0.16 * S], [rBarrel * 1.03, 0.16 * S], [rBarrel * 1.03, 0.23 * S], [0, 0.23 * S]
    ], 14), matIron);
    barrelHoop.position.copy(backBarrel.position);
    const backCrate = makeMesh('house_back_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 1, 2.5)), matTimber);
    backCrate.position.set(L.wallW * 0.34 - 0.52 * S, lawnTopY + 0.195 * S, -(L.wallD * 0.5 + 0.28 * S));
    backCrate.rotation.y = 0.16;
    animGroup.add(backBarrel, barrelHoop, backCrate);
    barrelGeo.dispose();

    // 8. Hero asymmetric chimney, flower planter, garden fence & glowing lantern post
    if (hasChimneyAndGarden) {
        const chimX = L.wallW * 0.31;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.36 * S;
        const chimney = markNamedPart(makeMesh('house_chimney', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('house_chimney_cap', makeRoundedBox(0.80 * S, 0.16 * S, 0.80 * S, 0.035 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);
        const rPot = 0.16 * S;
        const potGeo = makeLatheProfile([[0, 0], [rPot, 0], [rPot * 0.84, 0.24 * S], [rPot * 1.06, 0.28 * S], [rPot * 1.06, 0.33 * S], [0, 0.33 * S]], 12);
        const chimPot = makeMesh('house_chimney_pot', potGeo, matRoof);
        chimPot.position.set(chimX, L.wallBaseY + chimH + 0.10 * S, chimZ);
        animGroup.add(chimney, chimCap, chimPot);
        potGeo.dispose();

        const planterY = winY - winH * 0.5 - 0.14 * S;
        const planterZ = L.wallD * 0.5 * taperAtWin + 0.14 * S;
        const planterBox = markNamedPart(makeMesh('house_window_planter', makeRoundedBox(0.84 * S, 0.18 * S, 0.24 * S, 0.025 * S, 1, 2.5), matTimber));
        planterBox.position.set(frontWinX, planterY, planterZ);
        animGroup.add(planterBox);
        const bloomGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
        for (const [fi, dx] of [[1, -0.24 * S], [2, 0], [3, 0.24 * S]]) {
            const bloom = makeMesh(`house_planter_flower_${fi}`, bloomGeo, fi === 2 ? matFlower : matGrass);
            bloom.position.set(frontWinX + dx, planterY + 0.11 * S, planterZ);
            animGroup.add(bloom);
        }
        bloomGeo.dispose();

        const fenceX0 = -L.lawnW * 0.5 + 0.28 * S;
        const fenceZ0 = L.lawnD * 0.5 - 0.28 * S;
        const fencePostGeo = makeRoundedBox(0.11 * S, 0.46 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        const postCoords = [
            [1, fenceX0, fenceZ0],
            [2, fenceX0 + 0.72 * S, fenceZ0],
            [3, fenceX0, fenceZ0 - 0.76 * S]
        ];
        for (const [pi, px, pz] of postCoords) {
            const fp = makeMesh(`house_fence_post_${pi}`, fencePostGeo, matTimber);
            fp.position.set(px, lawnTopY + 0.21 * S, pz);
            animGroup.add(fp);
        }
        fencePostGeo.dispose();
        makeStrutBetween('house_fence_rail_front', [fenceX0, lawnTopY + 0.30 * S, fenceZ0], [fenceX0 + 0.72 * S, lawnTopY + 0.30 * S, fenceZ0], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('house_fence_rail_side', [fenceX0, lawnTopY + 0.30 * S, fenceZ0], [fenceX0, lawnTopY + 0.30 * S, fenceZ0 - 0.76 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        const lampX = Math.min(L.lawnW * 0.5 - 0.38 * S, L.doorX + 0.92 * S);
        const lampZ = Math.min(L.lawnD * 0.5 - 0.32 * S, L.wallD * 0.5 + 0.50 * S);
        const lampPost = markNamedPart(makeMesh('house_lantern_post', makeRoundedBox(0.10 * S, 0.96 * S, 0.10 * S, 0.02 * S, 1, 2.5), matIron));
        lampPost.position.set(lampX, lawnTopY + 0.46 * S, lampZ);
        const lampGlass = makeMesh('house_lantern_glow', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lampGlass.position.set(lampX, lawnTopY + 1.02 * S, lampZ);
        const lampCap = makeMesh('house_lantern_cap', makeFlaredRoof(0.32 * S, 0.14 * S, 0.32 * S, 0.04 * S, 0.01 * S, { ridgeAxis: 'x' }), matIron);
        lampCap.position.set(lampX, lawnTopY + 1.12 * S, lampZ);
        animGroup.add(lampPost, lampGlass, lampCap);
    }

    // 9. Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [L.doorX, lawnTopY, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [frontWinX, winY - winH * 0.5 + 0.02 * S, L.wallD * 0.5 * taperAtWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_house_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofAngle = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_house_roof_front', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_house_roof_back', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}