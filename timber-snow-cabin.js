// Asset: timber_snow_cabin | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alpine log cabin on stepped granite-and-snow plinth with flared snow-capped roof, recessed porch & glowing windows.
// Hero asymmetry: River-stone chimney (+X/-Z) and side firewood lean-to (-X) toggled by hasChimneyAndWoodshed; snowDepth scales drifts & icicles.

export const meta = {
    id: 'timber_snow_cabin',
    name: 'Timber Snow Cabin',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cabin', 'timber', 'snow', 'winter', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_frost', options: ['cedar_frost', 'birch_glacier', 'pine_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        snowDepth: { type: 'select', group: 'structure', default: 'heavy', options: ['light', 'heavy', 'drifted'] },
        hasChimneyAndWoodshed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Frost Cabin', values: { colorway: 'cedar_frost', accentColor: '', footprintWidth: 4.4, snowDepth: 'heavy', hasChimneyAndWoodshed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trapper Hut', values: { colorway: 'pine_hearth', accentColor: '', footprintWidth: 3.8, snowDepth: 'light', hasChimneyAndWoodshed: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpine Lodge', values: { colorway: 'cedar_frost', accentColor: '', footprintWidth: 5.2, snowDepth: 'drifted', hasChimneyAndWoodshed: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearthlit Cabin', values: { colorway: 'pine_hearth', accentColor: '#FF9E2C', footprintWidth: 4.6, snowDepth: 'heavy', hasChimneyAndWoodshed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Outpost', values: { colorway: 'birch_glacier', accentColor: '#66E0FF', footprintWidth: 4.8, snowDepth: 'drifted', hasChimneyAndWoodshed: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['snowy_pine_tree', 'arctic_stone_campfire', 'nordic_wood_sled', 'winter_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_frost', 'birch_glacier', 'pine_hearth'], 'cedar_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.2, 4.4);
    const snowDepth = pick(options.snowDepth, ['light', 'heavy', 'drifted'], 'heavy');
    const hasChimneyAndWoodshed = options.hasChimneyAndWoodshed !== undefined ? Boolean(options.hasChimneyAndWoodshed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, snowDepth, hasChimneyAndWoodshed, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        cedar_frost: { log: '#9A633A', trim: '#5B3920', stone: '#6E7886', roof: '#34475B', snow: '#EEF5FB', pine: '#2C6A42', glow: '#FF9E2C' },
        birch_glacier: { log: '#C7A984', trim: '#6B5642', stone: '#7C8898', roof: '#3B5C78', snow: '#F2F8FD', pine: '#2E7258', glow: '#FFBE55' },
        pine_hearth: { log: '#7E4E2B', trim: '#472B17', stone: '#636B76', roof: '#5C322E', snow: '#ECF3F9', pine: '#255E3A', glow: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snowThickFactor = snowDepth === 'light' ? 0.65 : (snowDepth === 'drifted' ? 1.35 : 1.0);
    const wallTaper = Math.min(0.94, Math.max(0.91, roleProfile.wallTaper || 0.94));

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.25 * S,
        wallTaper,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.18 * S,
        pitchH: 1.88 * S,
        roofThick: 0.14 * S,
        roofSag: 0.11 * S,
        snowRoofThick: 0.16 * snowThickFactor * S,
        porchW: 1.62 * S,
        porchD: 0.86 * S,
        porchX: -0.36 * S
    });

    const matLog = makeMat('mat_cabin_log', 'wood_natural', { color: pal.log, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_cabin_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matSnow = makeMat('mat_cabin_snow', 'primary_surface', { color: pal.snow, roughness: 0.86, metalness: 0.01, aoMode: 'cool' });
    const matPine = makeMat('mat_cabin_pine', 'primary_surface', { color: pal.pine, roughness: 0.82, metalness: 0.02 });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', { color: '#343B45', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matIce = makeMat('mat_cabin_ice', 'glass_clear', { color: '#C8EEFF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.82, depthWrite: false });
    const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_roof) matByName.mat_cabin_roof.color.set(p.roof);
        if (matByName.mat_cabin_snow) matByName.mat_cabin_snow.color.set(p.snow);
        if (matByName.mat_cabin_pine) matByName.mat_cabin_pine.color.set(p.pine);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_glow, g, 0.22);
            setNightEmissive(matByName.mat_cabin_glow, g, 1.48);
        }
    });

    const plinth = markNamedPart(makeMesh('cabin_plinth_stone', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const snowPlinthH = 0.09 * S;
    const plinthSnow = makeMesh('cabin_plinth_snow', makeRoundedBox(L.plinthW - 0.14 * S, snowPlinthH, L.plinthD - 0.14 * S, 0.04 * S, 2, 2.35), matSnow);
    plinthSnow.position.set(0, L.plinthH + snowPlinthH * 0.42, 0);
    animGroup.add(plinthSnow);

    const wallBaseY = L.plinthH + snowPlinthH * 0.65;
    const wallMesh = markNamedPart(makeMesh('cabin_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matLog));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.46 * S;
    const stoneDado = makeMesh('cabin_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.48, 0);
    animGroup.add(stoneDado);

    const logCount = 4;
    const logH = 0.28 * S;
    const logOverhang = 0.28 * S;
    for (let i = 0; i < logCount; i++) {
        const yFrac = (0.58 * S + i * 0.44 * S) / L.wallH;
        const yLog = wallBaseY + 0.58 * S + i * 0.44 * S;
        const tScale = 1 - (1 - L.wallTaper) * yFrac;
        const wSpan = L.wallW * tScale + logOverhang * 2;
        const dSpan = L.wallD * tScale + logOverhang * 2;
        const logFGeo = bakeConvexEdgeHighlight(makeRoundedBox(wSpan, logH, 0.22 * S, 0.08 * S, 1, 2.15));
        const logSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, logH, dSpan, 0.08 * S, 1, 2.15));
        for (const sz of [-1, 1]) {
            const logFB = makeMesh(`cabin_log_${sz > 0 ? 'f' : 'b'}_${i + 1}`, logFGeo, i % 2 === 0 ? matLog : matTrim);
            logFB.position.set(0, yLog, sz * (L.wallD * 0.5 * tScale + 0.02 * S));
            logFB.rotation.z = (rand() - 0.5) * 0.012;
            animGroup.add(logFB);
        }
        for (const sx of [-1, 1]) {
            const logLR = makeMesh(`cabin_log_${sx > 0 ? 'l' : 'r'}_${i + 1}`, logSGeo, i % 2 === 0 ? matTrim : matLog);
            logLR.position.set(sx * (L.wallW * 0.5 * tScale + 0.02 * S), yLog + 0.12 * S, 0);
            logLR.rotation.x = (rand() - 0.5) * 0.012;
            animGroup.add(logLR);
        }
        logFGeo.dispose();
        logSGeo.dispose();
    }

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('cabin_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const snowRoofY = roofBaseY + L.roofThick * 0.72 + 0.025 * S;
    const snowRoofMesh = markNamedPart(makeMesh('cabin_snow_roof', makeFlaredRoof(L.roofW + 0.06 * S, L.pitchH, L.roofD + 0.06 * S, L.snowRoofThick, L.roofSag, { ridgeAxis: 'x' }), matSnow));
    snowRoofMesh.position.set(0, snowRoofY, 0);
    animGroup.add(snowRoofMesh);

    const ridgeBeam = makeMesh('cabin_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.06 * S, 2, 2.3)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeSnow = makeMesh('cabin_ridge_snow', makeRoundedBox(L.roofW + 0.08 * S, 0.14 * snowThickFactor * S, 0.34 * S, 0.06 * S, 2, 2.2), matSnow);
    ridgeSnow.position.set(0, snowRoofY + L.pitchH + L.snowRoofThick * 0.65, 0);
    animGroup.add(ridgeSnow);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`cabin_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matLog);
        gMesh.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const purlinGeo = makeRoundedBox(L.roofW + 0.24 * S, 0.14 * S, 0.14 * S, 0.04 * S, 1, 2.2);
    for (const sz of [-1, 1]) {
        const pZ = sz * (L.wallD * 0.32);
        const pY = roofBaseY + evalFlaredRoofY(0, pZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.12 * S;
        const purlin = makeMesh(`cabin_purlin_${sz > 0 ? 'f' : 'b'}`, purlinGeo, matTrim);
        purlin.position.set(0, pY, pZ);
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    const porchDeckH = 0.16 * S;
    const porchCenterZ = Math.min(L.wallD * 0.5 + L.porchD * 0.5 - 0.06 * S, L.plinthD * 0.5 - L.porchD * 0.5 - 0.16 * S);
    const porchDeck = markNamedPart(makeMesh('cabin_porch_deck', makeRoundedBox(L.porchW, porchDeckH, L.porchD, 0.03 * S, 2, 2.4), matTrim));
    porchDeck.position.set(L.porchX, wallBaseY + porchDeckH * 0.45, porchCenterZ);
    animGroup.add(porchDeck);

    const stepFrontZ = Math.min(porchCenterZ + L.porchD * 0.5 + 0.14 * S, L.plinthD * 0.5 - 0.18 * S);
    const porchStep = makeMesh('cabin_porch_step', makeRoundedBox(L.porchW * 0.72, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.4), matStone);
    porchStep.position.set(L.porchX, wallBaseY + 0.035 * S, stepFrontZ);
    animGroup.add(porchStep);

    const doorFrame = markNamedPart(makeMesh('cabin_front_door', makeRecessedPanel(1.02 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.porchX, wallBaseY + porchDeckH + 0.78 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('cabin_door_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(L.porchX + 0.30 * S, wallBaseY + porchDeckH + 0.78 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(doorKnob);

    const hingeGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.4);
    for (const [hi, hy] of [[1, 0.38 * S], [2, 1.18 * S]]) {
        const hinge = makeMesh(`cabin_door_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(L.porchX - 0.24 * S, wallBaseY + porchDeckH + hy, L.wallD * 0.5 + 0.10 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const porchRoofY = wallBaseY + 1.96 * S;
    const porchRoof = makeMesh('cabin_porch_roof', makeRoundedBox(L.porchW + 0.18 * S, 0.11 * S, L.porchD + 0.20 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(L.porchX, porchRoofY, porchCenterZ + 0.04 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    const porchSnow = makeMesh('cabin_porch_snow', makeRoundedBox(L.porchW + 0.12 * S, 0.10 * snowThickFactor * S, L.porchD + 0.16 * S, 0.04 * S, 2, 2.2), matSnow);
    porchSnow.position.set(L.porchX, porchRoofY + 0.09 * S + 0.03 * snowThickFactor * S, porchCenterZ + 0.05 * S);
    porchSnow.rotation.x = 0.24;
    animGroup.add(porchSnow);

    const postFrontZ = porchCenterZ + L.porchD * 0.5 - 0.12 * S;
    for (const sgn of [-1, 1]) {
        const px = L.porchX + sgn * (L.porchW * 0.5 - 0.12 * S);
        makeStrutBetween(`cabin_porch_post_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + porchDeckH * 0.7, postFrontZ], [px, porchRoofY - 0.08 * S, postFrontZ], 0.075 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`cabin_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, porchRoofY - 0.44 * S, postFrontZ], [px, porchRoofY - 0.10 * S, L.wallD * 0.5 + 0.02 * S], 0.042 * S, matTrim, { parent: animGroup, embed: 0.025 * S });
    }

    const lantX = L.porchX + L.porchW * 0.5 - 0.12 * S;
    const lantZ = postFrontZ + 0.18 * S;
    const lantY = wallBaseY + 1.56 * S;
    makeStrutBetween('cabin_lantern_bracket', [lantX, lantY + 0.14 * S, postFrontZ], [lantX, lantY + 0.14 * S, lantZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lantCap = makeMesh('cabin_lantern_cap', makeRoundedBox(0.18 * S, 0.07 * S, 0.18 * S, 0.02 * S, 1, 2.4), matIron);
    lantCap.position.set(lantX, lantY + 0.08 * S, lantZ);
    const lantGlow = makeMesh('cabin_lantern_glow', makeRoundedBox(0.13 * S, 0.16 * S, 0.13 * S, 0.03 * S, 1, 2.3), matGlow, false);
    lantGlow.position.set(lantX, lantY - 0.03 * S, lantZ);
    const lantBase = makeMesh('cabin_lantern_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.02 * S, 1, 2.4), matBrass);
    lantBase.position.set(lantX, lantY - 0.12 * S, lantZ);
    animGroup.add(lantCap, lantGlow, lantBase);

    const crestMat = makeCanvasDecal('mat_cabin_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: '#E6C260', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('cabin_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.54 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.64 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sillSnowGeo = makeRoundedBox(0.90 * S, 0.06 * snowThickFactor * S, 0.18 * S, 0.025 * S, 1, 2.2);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperAtWin + 0.04 * S, 0, -slopeZ],
        [2, -0.35 * S, -(L.wallD * 0.5 * taperAtWin + 0.04 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.04 * S, 0.18 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), 0.18 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`cabin_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cabin_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.018 * S, winY, wz + nz * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`cabin_win_mullion_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx + nx * 0.042 * S, winY, wz + nz * 0.042 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`cabin_win_mullion_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx + nx * 0.052 * S, winY, wz + nz * 0.052 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`cabin_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.44 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        const wsn = makeMesh(`cabin_win_snow_${wi}`, sillSnowGeo, matSnow);
        wsn.position.set(wx + nx * 0.07 * S, winY - 0.37 * S, wz + nz * 0.07 * S);
        wsn.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws, wsn);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose(); sillSnowGeo.dispose();

    const shrubGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1 });
    const shrubSnowGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15 });
    const maxPlinthX = L.plinthW * 0.5 - 0.42 * S;
    const maxPlinthZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [si, rawX, rawZ] of [
        [1, L.wallW * 0.44, L.wallD * 0.5 + 0.36 * S],
        [2, -L.wallW * 0.46, L.wallD * 0.5 + 0.34 * S],
        [3, -L.wallW * 0.40, -(L.wallD * 0.5 + 0.34 * S)]
    ]) {
        const bx = clamp(rawX, -maxPlinthX, maxPlinthX, 0);
        const bz = clamp(rawZ, -maxPlinthZ, maxPlinthZ, 0);
        const shrub = makeMesh(`cabin_pine_shrub_${si}`, shrubGeo, matPine);
        shrub.position.set(bx, wallBaseY + 0.16 * S, bz);
        const sCap = makeMesh(`cabin_shrub_snow_${si}`, shrubSnowGeo, matSnow);
        sCap.position.set(bx, wallBaseY + 0.34 * S, bz);
        animGroup.add(shrub, sCap);
    }
    shrubGeo.dispose(); shrubSnowGeo.dispose();

    if (snowDepth !== 'light') {
        const icicleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.04 * S], [0.026 * S, 0.16 * S], [0.042 * S, 0.28 * S], [0, 0.29 * S]], 6);
        const eaveZ = L.roofD * 0.5 - 0.06 * S;
        const eaveY = roofBaseY + evalFlaredRoofY(0, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.22 * S;
        const icicleCount = snowDepth === 'drifted' ? 6 : 4;
        for (let ic = 0; ic < icicleCount; ic++) {
            const ix = -L.roofW * 0.38 + (ic / (icicleCount - 1)) * L.roofW * 0.76;
            const icicle = makeMesh(`cabin_icicle_${ic + 1}`, icicleGeo, matIce, false);
            icicle.position.set(ix, eaveY, eaveZ);
            animGroup.add(icicle);
        }
        icicleGeo.dispose();
    }

    if (snowDepth === 'drifted') {
        const driftGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.52, scaleZ: 1.15 });
        for (const [di, dx, dz] of [
            [1, L.wallW * 0.28, -(L.wallD * 0.5 + 0.28 * S)],
            [2, L.wallW * 0.5 + 0.24 * S, -0.45 * S]
        ]) {
            const drift = makeMesh(`cabin_snow_drift_${di}`, driftGeo, matSnow);
            drift.position.set(clamp(dx, -maxPlinthX, maxPlinthX, 0), wallBaseY + 0.08 * S, clamp(dz, -maxPlinthZ, maxPlinthZ, 0));
            animGroup.add(drift);
        }
        driftGeo.dispose();
    }

    if (hasChimneyAndWoodshed) {
        const chimX = L.wallW * 0.32;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.34 * S;
        const chimney = markNamedPart(makeMesh('cabin_chimney', makeRoundedBox(0.70 * S, chimH, 0.70 * S, 0.06 * S, 2, 2.45, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cabin_chimney_cap', makeRoundedBox(0.86 * S, 0.16 * S, 0.86 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimSnow = makeMesh('cabin_chimney_snow', makeRoundedBox(0.80 * S, 0.10 * snowThickFactor * S, 0.80 * S, 0.04 * S, 2, 2.2), matSnow);
        chimSnow.position.set(chimX, wallBaseY + chimH + 0.14 * S, chimZ);
        const flueGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.24 * S], [0.19 * S, 0.28 * S], [0.18 * S, 0.34 * S], [0, 0.34 * S]], 10);
        const chimFlue = makeMesh('cabin_chimney_flue', flueGeo, matIron);
        chimFlue.position.set(chimX, wallBaseY + chimH + 0.12 * S, chimZ);
        flueGeo.dispose();
        animGroup.add(chimney, chimCap, chimSnow, chimFlue);

        const shedX = Math.max(-(L.wallW * 0.5 + 0.34 * S), -(L.plinthW * 0.5 - 0.36 * S));
        const shedZ = -0.35 * S;
        const shedD = 1.24 * S;
        const shedRoofY = wallBaseY + 1.18 * S;
        const shedRoof = markNamedPart(makeMesh('cabin_woodshed_roof', makeRoundedBox(0.76 * S, 0.09 * S, shedD, 0.025 * S, 2, 2.4), matRoof));
        shedRoof.position.set(shedX, shedRoofY, shedZ);
        shedRoof.rotation.z = 0.28;
        const shedSnow = makeMesh('cabin_woodshed_snow', makeRoundedBox(0.72 * S, 0.08 * snowThickFactor * S, shedD - 0.06 * S, 0.03 * S, 2, 2.2), matSnow);
        shedSnow.position.set(shedX, shedRoofY + 0.08 * S, shedZ);
        shedSnow.rotation.z = 0.28;
        animGroup.add(shedRoof, shedSnow);

        const shedPostX = shedX - 0.28 * S;
        for (const sz of [-1, 1]) {
            const pz = shedZ + sz * (shedD * 0.42);
            makeStrutBetween(`cabin_woodshed_post_${sz > 0 ? 'f' : 'b'}`, [shedPostX, wallBaseY, pz], [shedPostX, shedRoofY - 0.12 * S, pz], 0.045 * S, matTrim, { parent: animGroup, embed: 0.025 * S });
        }

        const fwGeo = makeRoundedBox(0.42 * S, 0.14 * S, 0.14 * S, 0.045 * S, 1, 2.15);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                const fw = makeMesh(`cabin_firewood_${row * 3 + col + 1}`, fwGeo, (row + col) % 2 === 0 ? matLog : matTrim);
                fw.position.set(shedX + 0.02 * S, wallBaseY + 0.09 * S + row * 0.14 * S, shedZ - 0.28 * S + col * 0.26 * S + row * 0.06 * S);
                fw.rotation.y = (rand() - 0.5) * 0.08;
                animGroup.add(fw);
            }
        }
        fwGeo.dispose();
    }

    addSocket('front_entry', animGroup, [L.porchX, wallBaseY + porchDeckH, stepFrontZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, snowRoofY + L.pitchH + L.snowRoofThick + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.wallW * 0.26, winY - 0.34 * S, L.wallD * 0.5 * taperAtWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_cabin_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_cabin_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}