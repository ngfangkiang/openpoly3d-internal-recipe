// Asset: medieval_watermill | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi medieval timber-and-stone watermill with articulated rotary waterwheel, stone millrace, and optional overhead sluice & chimney.
// Rig: rotary_mechanism (rotor_pivot X-axis spin) | Sockets: front_entry, roof_mount, port_a, port_b

export const meta = {
    id: 'medieval_watermill',
    name: 'Medieval Watermill',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_waterwheel', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'watermill', 'mill', 'medieval', 'river', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'autumn_thatch', 'moss_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        wheelRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.1, max: 1.6, step: 0.125 },
        hasSluiceAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Slate Watermill', values: { colorway: 'oak_slate', accentColor: '', footprintWidth: 4.2, wheelRadius: 1.35, hasSluiceAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Creekside Mini Mill', values: { colorway: 'oak_slate', accentColor: '', footprintWidth: 3.6, wheelRadius: 1.1, hasSluiceAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Mill', values: { colorway: 'autumn_thatch', accentColor: '', footprintWidth: 4.8, wheelRadius: 1.6, hasSluiceAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Mill', values: { colorway: 'moss_cedar', accentColor: '#FF9E2C', footprintWidth: 4.2, wheelRadius: 1.475, hasSluiceAndChimney: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Undershot Mill', values: { colorway: 'autumn_thatch', accentColor: '#FFB347', footprintWidth: 4.5, wheelRadius: 1.225, hasSluiceAndChimney: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_bridge', 'grain_cart_wagon', 'medieval_bakery_cottage', 'river_wooden_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'autumn_thatch', 'moss_cedar'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const wheelRadius = clamp(options.wheelRadius, 1.1, 1.6, 1.35);
    const hasSluiceAndChimney = options.hasSluiceAndChimney !== undefined ? Boolean(options.hasSluiceAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, wheelRadius, hasSluiceAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_slate: { plaster: '#EFE5D4', timber: '#6E4726', timberLight: '#9C6B3F', stone: '#76808C', roof: '#3D526B', water: '#3FA7D6', grass: '#56A846', glow: '#FF9E2C' },
        autumn_thatch: { plaster: '#F3E8D6', timber: '#5C3920', timberLight: '#8E5D34', stone: '#7B7770', roof: '#B87A3D', water: '#3696C4', grass: '#7DA040', glow: '#FFB347' },
        moss_cedar: { plaster: '#E8E4D5', timber: '#573B23', timberLight: '#865A35', stone: '#687470', roof: '#325E48', water: '#3499B8', grass: '#4A9444', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.65 * S;
    const wallD = 3.4 * S;
    const plinthH = 0.30 * S;
    const rWheel = wheelRadius * S;
    const wheelWidth = 0.68 * S;
    const wheelCenterX = wallW * 0.5 + 0.48 * S + wheelWidth * 0.5;
    const wheelCenterY = plinthH + rWheel - 0.04 * S;
    const plinthLeftX = -wallW * 0.5 - 0.72 * S;
    const plinthRightX = wheelCenterX + wheelWidth * 0.5 + 0.58 * S;
    const plinthW = plinthRightX - plinthLeftX;
    const plinthCenterX = (plinthLeftX + plinthRightX) * 0.5;
    const plinthD = wallD + 1.56 * S;

    const L = strictLayout({
        S,
        wallW, wallH, wallD,
        wallTaper: roleProfile.wallTaper || 0.94,
        plinthW, plinthH, plinthD, plinthCenterX, plinthLeftX, plinthRightX,
        roofW: wallW + 0.72 * S, roofD: wallD + 0.88 * S, pitchH: 1.88 * S, roofThick: 0.16 * S, roofSag: 0.10 * S,
        rWheel, wheelWidth, wheelCenterX, wheelCenterY,
        channelInnerX: wheelCenterX - wheelWidth * 0.5 - 0.16 * S,
        channelOuterX: wheelCenterX + wheelWidth * 0.5 + 0.16 * S,
        doorX: -0.45 * S
    });

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matTimberLight = makeMat('mat_mill_timber_light', 'wood_natural', { color: pal.timberLight, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matCanvas = makeMat('mat_mill_canvas', 'cloth_accent', { color: '#DFD2B8', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matWater = makeMat('mat_mill_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.18 });
    const matFoam = makeMat('mat_mill_foam', 'secondary_trim', { color: '#EEF8FC', roughness: 0.36, metalness: 0.04 });
    const matGlow = makeMat('mat_mill_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_timber_light) matByName.mat_mill_timber_light.color.set(p.timberLight);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_grass) matByName.mat_mill_grass.color.set(p.grass);
        if (matByName.mat_mill_water) matByName.mat_mill_water.color.set(p.water);
        if (matByName.mat_mill_window_glow) {
            matByName.mat_mill_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_mill_window_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('mill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(L.plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const vergeW = (L.channelInnerX - L.plinthLeftX) - 0.14 * S;
    const vergeMesh = makeMesh('mill_grass_verge', makeRoundedBox(vergeW, 0.06 * S, L.plinthD - 0.16 * S, 0.025 * S, 2, 2.45), matGrass);
    vergeMesh.position.set(L.plinthLeftX + 0.07 * S + vergeW * 0.5, L.plinthH + 0.02 * S, 0);
    animGroup.add(vergeMesh);

    const curbH = 0.26 * S;
    const curbW = 0.18 * S;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbW, curbH, L.plinthD - 0.12 * S, 0.03 * S, 2, 2.5));
    const curbInner = markNamedPart(makeMesh('millrace_curb_inner', curbGeo, matStone));
    curbInner.position.set(L.channelInnerX, L.plinthH + curbH * 0.5 - 0.02 * S, 0);
    const curbOuter = markNamedPart(makeMesh('millrace_curb_outer', curbGeo, matStone));
    curbOuter.position.set(L.channelOuterX, L.plinthH + curbH * 0.5 - 0.02 * S, 0);
    animGroup.add(curbInner, curbOuter);
    curbGeo.dispose();

    const waterStreamW = (L.channelOuterX - L.channelInnerX) - curbW + 0.04 * S;
    const waterStream = markNamedPart(makeMesh('millrace_water_stream', makeRoundedBox(waterStreamW, 0.10 * S, L.plinthD - 0.08 * S, 0.02 * S, 2, 2.5), matWater, false));
    waterStream.position.set(L.wheelCenterX, L.plinthH + 0.04 * S, 0);
    animGroup.add(waterStream);

    const foamGeo = makeSmoothBlob(0.14 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, scaleX: 1.6, scaleY: 0.32, scaleZ: 1.1 });
    for (const [fi, fz] of [[-0.45 * S, -0.45 * S], [0, 0.15 * S], [1, 0.85 * S]].entries()) {
        const foam = makeMesh(`millrace_foam_${fi + 1}`, foamGeo, matFoam, false);
        foam.position.set(L.wheelCenterX + (fi === 1 ? 0.06 * S : -0.05 * S), L.plinthH + 0.095 * S, fz[1]);
        animGroup.add(foam);
    }
    foamGeo.dispose();

    const wallBaseY = L.plinthH + 0.03 * S;
    const wallMesh = markNamedPart(makeMesh('mill_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.68 * S;
    const stoneDado = markNamedPart(makeMesh('mill_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5 - 0.02 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`mill_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const midBeltY = wallBaseY + L.wallH * 0.52;
    const beltTaper = 1 - (1 - L.wallTaper) * 0.52;
    const timberBelt = makeMesh('mill_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.12 * S, 0.16 * S, L.wallD * beltTaper + 0.12 * S, 0.025 * S, 1, 2.5)), matTimber);
    timberBelt.position.set(0, midBeltY, 0);
    animGroup.add(timberBelt);

    const topPlateY = wallBaseY + L.wallH - 0.10 * S;
    const braceZ = L.wallD * 0.5 * beltTaper + 0.02 * S;
    makeStrutBetween('front_brace_r', [L.wallW * 0.46, midBeltY, braceZ], [L.wallW * 0.20, topPlateY, L.wallD * 0.5 * L.wallTaper + 0.02 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('front_brace_l', [-L.wallW * 0.46, midBeltY, braceZ], [-L.wallW * 0.20, topPlateY, L.wallD * 0.5 * L.wallTaper + 0.02 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('back_brace_1', [-L.wallW * 0.46, midBeltY, -braceZ], [-L.wallW * 0.16, topPlateY, -(L.wallD * 0.5 * L.wallTaper + 0.02 * S)], 0.055 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('back_brace_2', [L.wallW * 0.46, midBeltY, -braceZ], [L.wallW * 0.16, topPlateY, -(L.wallD * 0.5 * L.wallTaper + 0.02 * S)], 0.055 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('mill_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('mill_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`mill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const dormerY = roofBaseY + 0.62 * S;
    const dormerZ = L.wallD * 0.36;
    const dormerBody = markNamedPart(makeMesh('mill_front_dormer', makeRoundedBox(1.06 * S, 0.92 * S, 1.05 * S, 0.04 * S, 2, 2.45), matPlaster));
    dormerBody.position.set(0.32 * S, dormerY, dormerZ);
    const dormerRoof = makeMesh('mill_dormer_roof', makeFlaredRoof(1.36 * S, 0.54 * S, 1.32 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(0.32 * S, dormerY + 0.42 * S, dormerZ + 0.06 * S);
    const dormerWin = makeMesh('mill_dormer_window', makeRecessedPanel(0.56 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimber);
    dormerWin.position.set(0.32 * S, dormerY, dormerZ + 0.50 * S);
    const dormerGlass = makeMesh('mill_dormer_glass', makeRoundedBox(0.38 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    dormerGlass.position.set(0.32 * S, dormerY, dormerZ + 0.52 * S);
    animGroup.add(dormerBody, dormerRoof, dormerWin, dormerGlass);

    const doorFrame = markNamedPart(makeMesh('mill_front_door', makeRecessedPanel(1.08 * S, 1.74 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.87 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    for (const hy of [0.55 * S, 1.25 * S]) {
        const hinge = makeMesh(`door_strap_hinge_${hy > S ? 'top' : 'bot'}`, makeRoundedBox(0.52 * S, 0.06 * S, 0.03 * S, 0.01 * S, 1, 2.5), matIron);
        hinge.position.set(L.doorX - 0.16 * S, wallBaseY + hy, L.wallD * 0.5 + 0.02 * S);
        animGroup.add(hinge);
    }

    const step1 = makeMesh('mill_entry_step_1', makeRoundedBox(1.36 * S, 0.10 * S, 0.42 * S, 0.025 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.24 * S);
    const step2 = makeMesh('mill_entry_step_2', makeRoundedBox(1.18 * S, 0.08 * S, 0.24 * S, 0.02 * S, 2, 2.5), matStone);
    step2.position.set(L.doorX, L.plinthH + 0.14 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(step1, step2);

    const porchAwning = makeMesh('mill_porch_awning', makeRoundedBox(1.56 * S, 0.12 * S, 0.74 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(L.doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.62 * S, wallBaseY + 1.42 * S, L.wallD * 0.5], [L.doorX + sgn * 0.62 * S, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.60 * S], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const lanternX = L.doorX + 0.72 * S;
    const lanternY = wallBaseY + 1.62 * S;
    const lanternZ = L.wallD * 0.5 + 0.28 * S;
    makeStrutBetween('porch_lantern_arm', [lanternX, lanternY + 0.18 * S, L.wallD * 0.5], [lanternX, lanternY + 0.18 * S, lanternZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const lanternCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.06 * S, 0.10 * S], [0, 0.12 * S]], lodSeg(10, 8)), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.06 * S, lanternZ);
    const lanternGlow = makeMesh('porch_lantern_glow', makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.4), matGlow, false);
    lanternGlow.position.set(lanternX, lanternY - 0.02 * S, lanternZ);
    const lanternBase = makeMesh('porch_lantern_base', makeRoundedBox(0.15 * S, 0.04 * S, 0.15 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternY - 0.11 * S, lanternZ);
    animGroup.add(lanternCap, lanternGlow, lanternBase);

    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.78 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const winY = wallBaseY + 1.52 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt, hasShutters] of [
        [1, 1.02 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ, true],
        [2, 0.78 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, true],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.15 * S, -Math.PI * 0.5, -slopeX, false]
    ]) {
        const wf = makeMesh(`mill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`mill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`mill_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        if (hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`mill_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTimberLight);
                const perpX = Math.cos(ry) * sgn * 0.52 * S;
                const perpZ = -Math.sin(ry) * sgn * 0.52 * S;
                sh.position.set(wx + perpX + Math.sin(ry) * 0.04 * S, winY, wz + perpZ + Math.cos(ry) * 0.04 * S);
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    const rearDoor = makeMesh('mill_rear_loading_door', makeRecessedPanel(0.96 * S, 1.56 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber);
    rearDoor.position.set(-0.65 * S, wallBaseY + 0.78 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const heraldryMat = makeCanvasDecal('mat_mill_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    const crestPlaque = makeMesh('mill_crest_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber);
    crestPlaque.position.set(L.doorX, wallBaseY + 2.26 * S, L.wallD * 0.5 * L.wallTaper + 0.04 * S);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('mill_crest_decal', crestPlaque, heraldryMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const bearingPierH = L.wheelCenterY - L.plinthH + 0.06 * S;
    const bearingPier = markNamedPart(makeMesh('mill_wheel_bearing_pier', makeRoundedBox(0.32 * S, bearingPierH, 0.56 * S, 0.04 * S, 2, 2.5, 0.88), matStone));
    bearingPier.position.set(L.channelOuterX + 0.06 * S, L.plinthH + bearingPierH * 0.5 - 0.02 * S, 0);
    const bearingCap = makeMesh('mill_wheel_bearing_cap', makeRoundedBox(0.24 * S, 0.16 * S, 0.28 * S, 0.03 * S, 2, 2.5), matIron);
    bearingCap.position.set(L.channelOuterX + 0.06 * S, L.wheelCenterY + 0.04 * S, 0);
    const wallBearingCollar = makeMesh('mill_wall_axle_collar', makeLatheProfile([[0, 0], [0.28 * S, 0], [0.26 * S, 0.12 * S], [0.18 * S, 0.18 * S], [0, 0.18 * S]], lodSeg(14, 10)), matIron);
    wallBearingCollar.rotation.z = -Math.PI * 0.5;
    wallBearingCollar.position.set(L.wallW * 0.5 - 0.02 * S, L.wheelCenterY, 0);
    animGroup.add(bearingPier, bearingCap, wallBearingCollar);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelCenterX, L.wheelCenterY, 0], {
        role: 'waterwheel_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));

    const axleInnerLen = (L.wheelCenterX - (L.wallW * 0.5 - 0.12 * S));
    const axleOuterLen = (L.channelOuterX + 0.10 * S - L.wheelCenterX);
    const rAxle = 0.12 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleInnerLen], [rAxle, -axleInnerLen],
        [rAxle, -L.wheelWidth * 0.52], [rAxle * 1.45, -L.wheelWidth * 0.48],
        [rAxle * 1.45, L.wheelWidth * 0.48], [rAxle, L.wheelWidth * 0.52],
        [rAxle, axleOuterLen], [0, axleOuterLen]
    ], lodSeg(14, 10));
    const axleMesh = markNamedPart(makeMesh('waterwheel_axle', axleGeo, matTimber));
    axleMesh.rotation.z = -Math.PI * 0.5;
    rotorPivot.add(axleMesh);

    const hubBandGeo = makeLatheProfile([[0, -0.05 * S], [rAxle * 1.62, -0.05 * S], [rAxle * 1.62, 0.05 * S], [0, 0.05 * S]], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`waterwheel_hub_band_${sgn > 0 ? 'out' : 'in'}`, hubBandGeo, matIron);
        band.rotation.z = -Math.PI * 0.5;
        band.position.x = sgn * L.wheelWidth * 0.44;
        rotorPivot.add(band);
    }
    hubBandGeo.dispose();

    const rRimOut = L.rWheel * 0.92;
    const rRimIn = L.rWheel * 0.74;
    const rimSegs = lodSeg(24, 16);
    const outerRingPts = [];
    const innerRingPts = [];
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * rRimOut, Math.sin(a) * rRimOut]);
        innerRingPts.push([Math.cos(-a) * rRimIn, Math.sin(-a) * rRimIn]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, 0.09 * S, 0.015 * S, { axis: 'x', holes: [innerRingPts], cornerRadius: 0.01 * S }));
    for (const sgn of [-1, 1]) {
        const rim = makeMesh(`waterwheel_rim_${sgn > 0 ? 'out' : 'in'}`, rimGeo, matTimberLight);
        rim.position.x = sgn * (L.wheelWidth * 0.44);
        rotorPivot.add(rim);
    }
    rimGeo.dispose();

    const spokeCount = 8;
    const spokeLen = rRimIn - rAxle * 1.1 + 0.08 * S;
    const spokeMidR = rAxle * 1.1 + spokeLen * 0.5 - 0.03 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, spokeLen, 0.11 * S, 0.014 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`waterwheel_spoke_${sgn > 0 ? 'o' : 'i'}_${i + 1}`, spokeGeo, matTimber);
            spoke.position.set(sgn * (L.wheelWidth * 0.44), Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
            spoke.rotation.x = ang;
            rotorPivot.add(spoke);
        }
    }
    spokeGeo.dispose();

    const paddleCount = 12;
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelWidth * 0.88, 0.055 * S, L.rWheel * 0.25, 0.012 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.12 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < paddleCount; i++) {
        const ang = (i / paddleCount) * Math.PI * 2;
        const rPad = L.rWheel * 0.88;
        const paddle = makeMesh(`waterwheel_paddle_${i + 1}`, paddleGeo, matTimberLight);
        paddle.position.set(0, Math.cos(ang) * rPad, Math.sin(ang) * rPad);
        paddle.rotation.x = ang + 0.30;
        rotorPivot.add(paddle);

        const bolt = makeMesh(`waterwheel_rim_bolt_${i + 1}`, boltGeo, matIron);
        bolt.position.set(L.wheelWidth * 0.44, Math.cos(ang) * (rRimIn + (rRimOut - rRimIn) * 0.5), Math.sin(ang) * (rRimIn + (rRimOut - rRimIn) * 0.5));
        bolt.rotation.x = ang;
        rotorPivot.add(bolt);
    }
    paddleGeo.dispose();
    boltGeo.dispose();

    const spareMillstone = markNamedPart(makeMesh('mill_spare_millstone', makeLatheProfile([
        [0.09 * S, -0.10 * S], [0.46 * S, -0.10 * S], [0.48 * S, -0.06 * S],
        [0.48 * S, 0.06 * S], [0.46 * S, 0.10 * S], [0.09 * S, 0.10 * S], [0.09 * S, -0.10 * S]
    ], lodSeg(18, 12)), matStone));
    spareMillstone.position.set(L.wallW * 0.22, L.plinthH + 0.46 * S, -(L.wallD * 0.5 + 0.16 * S));
    spareMillstone.rotation.set(Math.PI * 0.5 - 0.16, 0, 0);
    animGroup.add(spareMillstone);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.25 * S, 0.28 * S], [0.20 * S, 0.56 * S], [0, 0.56 * S]
    ], lodSeg(14, 10));
    const barrel = makeMesh('mill_grain_barrel', barrelGeo, matTimberLight);
    barrel.position.set(-L.wallW * 0.36, L.plinthH + 0.03 * S, -(L.wallD * 0.5 + 0.34 * S));
    const barrelHoopGeo = makeLatheProfile([[0, -0.02 * S], [0.245 * S, -0.02 * S], [0.245 * S, 0.02 * S], [0, 0.02 * S]], lodSeg(14, 10));
    for (const hy of [0.14 * S, 0.42 * S]) {
        const hoop = makeMesh(`barrel_hoop_${hy > 0.25 * S ? 'top' : 'bot'}`, barrelHoopGeo, matIron);
        hoop.position.set(-L.wallW * 0.36, L.plinthH + 0.03 * S + hy, -(L.wallD * 0.5 + 0.34 * S));
        animGroup.add(hoop);
    }
    animGroup.add(barrel);
    barrelGeo.dispose(); barrelHoopGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.36, L.wallD * 0.5 + 0.32 * S],
        [2, -L.wallW * 0.5 - 0.30 * S, L.wallD * 0.32],
        [3, -L.wallW * 0.5 - 0.28 * S, -L.wallD * 0.36]
    ]) {
        const bush = makeMesh(`mill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasSluiceAndChimney) {
        const chimX = -L.wallW * 0.30;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('mill_stone_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('mill_chimney_cap', makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const sluiceY = L.wheelCenterY + L.rWheel + 0.22 * S;
        const sluiceZStart = -L.plinthD * 0.46;
        const sluiceZEnd = -L.rWheel * 0.22;
        const sluiceLen = Math.max(0.95 * S, sluiceZEnd - sluiceZStart);
        const sluiceCenterZ = (sluiceZStart + sluiceZEnd) * 0.5;
        const sluiceTrough = markNamedPart(makeMesh('mill_sluice_trough', makeRecessedPanel(L.wheelWidth * 0.72, 0.24 * S, sluiceLen, 0.07 * S, 0.15 * S, 0.018 * S, { upAxis: '+y' }), matTimber));
        sluiceTrough.position.set(L.wheelCenterX, sluiceY, sluiceCenterZ);
        const sluiceWater = makeMesh('mill_sluice_water', makeRoundedBox(L.wheelWidth * 0.54, 0.06 * S, sluiceLen - 0.06 * S, 0.015 * S, 1, 2.5), matWater, false);
        sluiceWater.position.set(L.wheelCenterX, sluiceY + 0.04 * S, sluiceCenterZ);
        animGroup.add(sluiceTrough, sluiceWater);

        const postZ1 = sluiceZStart + 0.18 * S;
        const postZ2 = sluiceZEnd - 0.18 * S;
        for (const [ti, tz] of [postZ1, postZ2].entries()) {
            makeStrutBetween(`sluice_trestle_in_${ti + 1}`, [L.channelInnerX, L.plinthH + curbH - 0.04 * S, tz], [L.wheelCenterX - L.wheelWidth * 0.28, sluiceY - 0.08 * S, tz], 0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`sluice_trestle_out_${ti + 1}`, [L.channelOuterX, L.plinthH + curbH - 0.04 * S, tz], [L.wheelCenterX + L.wheelWidth * 0.28, sluiceY - 0.08 * S, tz], 0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const cascadePts = [
            [L.wheelCenterX, sluiceY + 0.02 * S, sluiceZEnd - 0.04 * S],
            [L.wheelCenterX, sluiceY - 0.10 * S, sluiceZEnd + 0.24 * S],
            [L.wheelCenterX, L.wheelCenterY + L.rWheel * 0.78, sluiceZEnd + 0.36 * S]
        ];
        const waterCascade = makeMesh('mill_sluice_cascade', makeTaperedTube(cascadePts, [0.14 * S, 0.12 * S, 0.16 * S], lodSeg(10, 8), lodSeg(8, 6), { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }), matWater, false);
        animGroup.add(waterCascade);

        const hoistBeam = markNamedPart(makeMesh('mill_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.92 * S, 0.02 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set(0.32 * S, dormerY + 0.62 * S, dormerZ + 0.68 * S);
        const pulleyWheel = makeMesh('mill_hoist_pulley', makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.09 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]], lodSeg(12, 8)), matBrass);
        pulleyWheel.rotation.z = -Math.PI * 0.5;
        pulleyWheel.position.set(0.32 * S, dormerY + 0.46 * S, dormerZ + 1.02 * S);
        makeStrutBetween('mill_hoist_rope', [0.32 * S, dormerY + 0.46 * S, dormerZ + 1.02 * S], [0.32 * S, dormerY - 0.35 * S, dormerZ + 1.02 * S], 0.016 * S, matCanvas, { parent: animGroup, embed: 0.01 * S });
        animGroup.add(hoistBeam, pulleyWheel);

        const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.05, scaleY: 1.32, scaleZ: 0.95 });
        for (const [si, sx, sz, tiltZ] of [
            [1, -L.wallW * 0.36, L.wallD * 0.5 + 0.34 * S, 0.08],
            [2, -L.wallW * 0.36 - 0.34 * S, L.wallD * 0.5 + 0.24 * S, -0.14]
        ]) {
            const sack = makeMesh(`mill_flour_sack_${si}`, sackGeo, matCanvas);
            sack.position.set(sx, L.plinthH + 0.26 * S, sz);
            sack.rotation.z = tiltZ;
            animGroup.add(sack);
        }
        sackGeo.dispose();
    }

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.wheelCenterX, L.plinthH + 0.08 * S, -L.plinthD * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port', 'vfx_trail'] });
    addSocket('port_b', animGroup, [L.wheelCenterX, L.plinthH + 0.08 * S, L.plinthD * 0.5], [0, 0, 0], { accepts: ['pipe_port', 'vfx_trail'] });

    addAutoCollider(wallMesh, { name: 'col_mill_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_mill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_mill_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_mill_waterwheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}