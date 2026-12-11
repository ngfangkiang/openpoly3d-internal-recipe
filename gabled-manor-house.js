// Asset: gabled_manor_house | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Cross-gabled Victorian manor house with tapered stone/plaster tiers, recessed porch, attic oculus, and asymmetric conservatory + chimney.
export const meta = {
    id: 'gabled_manor_house',
    name: 'Gabled Manor House',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'manor', 'house', 'gabled', 'victorian', 'gothic', 'estate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_manor', options: ['slate_manor', 'burgundy_estate', 'ivy_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        floors: { type: 'integer', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasConservatoryAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Slate Gabled Manor',
            values: { colorway: 'slate_manor', accentColor: '', footprintWidth: 5.4, floors: 2, hasConservatoryAndChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Gatehouse Cottage',
            values: { colorway: 'ivy_stone', accentColor: '', footprintWidth: 4.6, floors: 1, hasConservatoryAndChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Burgundy Estate',
            values: { colorway: 'burgundy_estate', accentColor: '', footprintWidth: 6.2, floors: 2, hasConservatoryAndChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Gaslamp Dusk Manor',
            values: { colorway: 'slate_manor', accentColor: '#FF9E2C', footprintWidth: 5.8, floors: 2, hasConservatoryAndChimney: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Trimmed Townhouse',
            values: { colorway: 'burgundy_estate', accentColor: '#FFBE42', footprintWidth: 5.0, floors: 2, hasConservatoryAndChimney: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['victorian_wrought_iron_gate', 'gothic_gaslamp_post', 'manor_carriage_house', 'hedgerow_fountain_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_manor', 'burgundy_estate', 'ivy_stone'], 'slate_manor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 6.2, 5.4);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasConservatoryAndChimney = options.hasConservatoryAndChimney !== undefined ? Boolean(options.hasConservatoryAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasConservatoryAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_manor: { plaster: '#E7E0D5', stone: '#727A85', timber: '#4B3A32', roof: '#344152', trim: '#C8BFA8', glow: '#FF9E2C', foliage: '#3C7A47' },
        burgundy_estate: { plaster: '#EFE3D6', stone: '#6E6970', timber: '#57332A', roof: '#6A2E38', trim: '#D6C6B4', glow: '#FFAD3B', foliage: '#3E7342' },
        ivy_stone: { plaster: '#E2DFD3', stone: '#6C756E', timber: '#493B2C', roof: '#2F4D44', trim: '#C6C2B2', glow: '#FFBE42', foliage: '#4B8E4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_manor;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWVal = footprintWidth * S;
    const wallDVal = 3.6 * S;
    const groundTaper = 0.95;
    const upperTaper = 0.94;
    const groundHVal = 2.10 * S;
    const upperHVal = floors === 2 ? 1.62 * S : 0;
    const groundTopWVal = wallWVal * groundTaper;
    const groundTopDVal = wallDVal * groundTaper;
    const topWallWVal = floors === 2 ? groundTopWVal * upperTaper : groundTopWVal;
    const topWallDVal = floors === 2 ? groundTopDVal * upperTaper : groundTopDVal;

    const wingWVal = wallWVal * 0.42;
    const wingDVal = 1.16 * S;
    const wingTopWVal = wingWVal * (floors === 2 ? groundTaper * upperTaper : groundTaper);
    const wingTopDVal = wingDVal * (floors === 2 ? groundTaper * upperTaper : groundTaper);
    const roofWVal = topWallWVal + 0.96 * S;
    const roofDVal = topWallDVal + 0.96 * S;
    const pitchHVal = 2.08 * S;

    const L = strictLayout({
        S,
        floors,
        hasConservatoryAndChimney: hasConservatoryAndChimney ? 1 : 0,
        plinthW: wallWVal + 2.80 * S,
        plinthH: 0.26 * S,
        plinthD: wallDVal + 3.25 * S,
        wallW: wallWVal,
        wallD: wallDVal,
        groundH: groundHVal,
        upperH: upperHVal,
        wallH: groundHVal + upperHVal,
        groundTaper,
        upperTaper,
        groundTopW: groundTopWVal,
        groundTopD: groundTopDVal,
        topWallW: topWallWVal,
        topWallD: topWallDVal,
        wingX: -wallWVal * 0.16,
        wingZ: wallDVal * 0.5 + 0.24 * S,
        wingW: wingWVal,
        wingD: wingDVal,
        wingTopW: wingTopWVal,
        wingTopD: wingTopDVal,
        roofW: roofWVal,
        roofD: roofDVal,
        pitchH: pitchHVal,
        roofThick: 0.16 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.09) * S,
        wingRoofW: wingTopWVal + 0.64 * S,
        wingRoofD: wingDVal + 1.45 * S,
        wingPitchH: pitchHVal * 0.78
    });

    const matPlaster = makeMat('mat_manor_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02, weathering: 'subtle' });
    const matStone = makeMat('mat_manor_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_manor_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.02 });
    const matTimber = makeMat('mat_manor_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_manor_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_manor_iron', 'metal_hardware', { color: '#333942', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_manor_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_manor_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlass = makeMat('mat_manor_glass', 'glass_clear', {
        color: '#9BD5F2', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_manor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_manor;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manor_plaster) matByName.mat_manor_plaster.color.set(p.plaster);
        if (matByName.mat_manor_stone) matByName.mat_manor_stone.color.set(p.stone);
        if (matByName.mat_manor_trim) matByName.mat_manor_trim.color.set(p.trim);
        if (matByName.mat_manor_timber) matByName.mat_manor_timber.color.set(p.timber);
        if (matByName.mat_manor_roof) matByName.mat_manor_roof.color.set(p.roof);
        if (matByName.mat_manor_foliage) matByName.mat_manor_foliage.color.set(p.foliage);
        if (matByName.mat_manor_glow) {
            matByName.mat_manor_glow.color.set(g);
            setDayEmissive(matByName.mat_manor_glow, g, 0.20);
            setNightEmissive(matByName.mat_manor_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('manor_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceH = 0.14 * S;
    const terrace = makeMesh('manor_terrace', makeRoundedBox(L.wallW + 0.72 * S, terraceH, L.wallD + 1.50 * S, 0.05 * S, 2, 2.5), matTrim);
    terrace.position.set(0, L.plinthH + terraceH * 0.5 - 0.02 * S, 0.22 * S);
    animGroup.add(terrace);

    const wallBaseY = L.plinthH + terraceH - 0.04 * S;
    const groundWalls = markNamedPart(makeMesh('manor_ground_walls', makeRoundedBox(L.wallW, L.groundH, L.wallD, 0.06 * S, 2, 2.45, L.groundTaper), matPlaster));
    groundWalls.position.set(0, wallBaseY + L.groundH * 0.5, 0);
    animGroup.add(groundWalls);

    const dadoH = 0.54 * S;
    const stoneDado = makeMesh('manor_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const wingGround = markNamedPart(makeMesh('manor_wing_ground', makeRoundedBox(L.wingW, L.groundH, L.wingD, 0.05 * S, 2, 2.45, L.groundTaper), matPlaster));
    wingGround.position.set(L.wingX, wallBaseY + L.groundH * 0.5, L.wingZ);
    animGroup.add(wingGround);

    const wingDado = makeMesh('manor_wing_dado', makeRoundedBox(L.wingW + 0.08 * S, dadoH, L.wingD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    wingDado.position.set(L.wingX, wallBaseY + dadoH * 0.5, L.wingZ);
    animGroup.add(wingDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    const quoinRows = floors === 2 ? 5 : 3;
    for (let qi = 0; qi < quoinRows; qi++) {
        const qy = wallBaseY + dadoH + 0.20 * S + qi * 0.58 * S;
        if (qy > wallBaseY + L.wallH - 0.22 * S) continue;
        const frac = (qy - wallBaseY) / L.wallH;
        const taperFactor = 1 - (1 - L.topWallW / L.wallW) * frac;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`manor_quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
                q.position.set(sx * (L.wallW * 0.48 * taperFactor), qy, sz * (L.wallD * 0.48 * taperFactor));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    if (floors === 2) {
        const scY = wallBaseY + L.groundH;
        const stringcourse = markNamedPart(makeMesh('manor_stringcourse', bakeConvexEdgeHighlight(makeRoundedBox(L.groundTopW + 0.18 * S, 0.15 * S, L.groundTopD + 0.18 * S, 0.03 * S, 2, 2.5)), matTrim));
        stringcourse.position.set(0, scY, 0);
        animGroup.add(stringcourse);

        const wingSc = makeMesh('manor_wing_stringcourse', bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * L.groundTaper + 0.16 * S, 0.15 * S, L.wingD * L.groundTaper + 0.16 * S, 0.03 * S, 2, 2.5)), matTrim);
        wingSc.position.set(L.wingX, scY, L.wingZ);
        animGroup.add(wingSc);

        const upperWalls = markNamedPart(makeMesh('manor_upper_walls', makeRoundedBox(L.groundTopW, L.upperH, L.groundTopD, 0.06 * S, 2, 2.45, L.upperTaper), matPlaster));
        upperWalls.position.set(0, scY + L.upperH * 0.5, 0);
        animGroup.add(upperWalls);

        const wingUpper = makeMesh('manor_wing_upper', makeRoundedBox(L.wingW * L.groundTaper, L.upperH, L.wingD * L.groundTaper, 0.05 * S, 2, 2.45, L.upperTaper), matPlaster);
        wingUpper.position.set(L.wingX, scY + L.upperH * 0.5, L.wingZ);
        animGroup.add(wingUpper);
    }

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const mainRoof = markNamedPart(makeMesh('manor_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(0, roofBaseY, 0);
    animGroup.add(mainRoof);

    const ridgeBeam = makeMesh('manor_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.08 * S], [0.04 * S, 0.16 * S],
        [0.07 * S, 0.26 * S], [0.03 * S, 0.36 * S], [0.015 * S, 0.54 * S], [0, 0.60 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`manor_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sx * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(fin);
    }

    const gHalfD = L.topWallD * 0.48;
    const sideGablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.topWallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        sideGablePts.push([gz, gy]);
    }
    sideGablePts.push([gHalfD, -0.02 * S]);
    const sideGableGeo = makeBeveledExtrude(sideGablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`manor_side_gable_${sx > 0 ? 'l' : 'r'}`, sideGableGeo, matPlaster);
        g.position.set(sx * (L.topWallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    sideGableGeo.dispose();

    const wingRoofZ = L.wingZ - 0.36 * S;
    const wingRoof = markNamedPart(makeMesh('manor_cross_gable_roof', makeFlaredRoof(L.wingRoofW, L.wingPitchH, L.wingRoofD, L.roofThick * 0.9, L.roofSag * 0.75, { ridgeAxis: 'z' }), matRoof));
    wingRoof.position.set(L.wingX, roofBaseY + 0.02 * S, wingRoofZ);
    animGroup.add(wingRoof);

    const wingRidge = makeMesh('manor_cross_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, L.wingRoofD + 0.08 * S, 0.03 * S, 2, 2.5)), matTimber);
    wingRidge.position.set(L.wingX, roofBaseY + L.wingPitchH + 0.06 * S, wingRoofZ);
    animGroup.add(wingRidge);

    const frontFinial = makeMesh('manor_front_gable_finial', finialGeo, matIron);
    frontFinial.position.set(L.wingX, roofBaseY + L.wingPitchH + 0.12 * S, wingRoofZ + L.wingRoofD * 0.46);
    animGroup.add(frontFinial);
    finialGeo.dispose();

    const wgHalfW = L.wingTopW * 0.48;
    const frontGablePts = [[-wgHalfW, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gx = -wgHalfW + (k / 8) * wgHalfW * 2;
        const gy = evalFlaredRoofY(gx, L.wingRoofD * 0.34, L.wingRoofW, L.wingPitchH, L.wingRoofD, L.roofSag * 0.75, 'z') + 0.03 * S;
        frontGablePts.push([gx, gy]);
    }
    frontGablePts.push([wgHalfW, -0.02 * S]);
    const frontGableGeo = makeBeveledExtrude(frontGablePts, 0.18 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const frontGable = markNamedPart(makeMesh('manor_front_gable_wall', frontGableGeo, matPlaster));
    frontGable.position.set(L.wingX, roofBaseY + 0.02 * S, L.wingZ + L.wingTopD * 0.43);
    animGroup.add(frontGable);
    frontGableGeo.dispose();

    const oculusZ = L.wingZ + L.wingTopD * 0.52;
    const oculusY = roofBaseY + L.wingPitchH * 0.46;
    const rOculus = 0.28 * S;
    const oculusRim = makeMesh('manor_oculus_rim', makeLatheProfile([
        [rOculus * 0.78, -0.06 * S], [rOculus, -0.06 * S], [rOculus, 0.06 * S], [rOculus * 0.78, 0.06 * S], [rOculus * 0.78, -0.06 * S]
    ], 16), matTrim);
    oculusRim.rotation.x = Math.PI * 0.5;
    oculusRim.position.set(L.wingX, oculusY, oculusZ);
    const oculusGlow = makeMesh('manor_oculus_glass', makeLatheProfile([
        [0, -0.02 * S], [rOculus * 0.80, -0.02 * S], [rOculus * 0.80, 0.02 * S], [0, 0.02 * S]
    ], 14), matGlow, false);
    oculusGlow.rotation.x = Math.PI * 0.5;
    oculusGlow.position.set(L.wingX, oculusY, oculusZ + 0.01 * S);
    animGroup.add(oculusRim, oculusGlow);

    const doorX = L.wingX;
    const doorZ = L.wingZ + L.wingD * 0.5 + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('manor_front_door', makeRecessedPanel(1.12 * S, 1.76 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.88 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('manor_door_knob', makeSmoothBlob(0.05 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(doorX + 0.30 * S, wallBaseY + 0.86 * S, doorZ + 0.08 * S);
    animGroup.add(doorKnob);

    const porchD = 0.78 * S;
    const porchW = 1.66 * S;
    const porchRoofY = wallBaseY + 1.94 * S;
    const porchRoof = markNamedPart(makeMesh('manor_porch_canopy', makeRoundedBox(porchW, 0.14 * S, porchD, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(doorX, porchRoofY, doorZ + porchD * 0.48);
    porchRoof.rotation.x = 0.20;
    animGroup.add(porchRoof);

    const colGeo = makeRoundedBox(0.14 * S, 1.90 * S, 0.14 * S, 0.03 * S, 1, 2.6);
    const colBaseGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cx = doorX + sx * (porchW * 0.42);
        const cz = doorZ + porchD * 0.78;
        const col = makeMesh(`manor_porch_col_${sx > 0 ? 'l' : 'r'}`, colGeo, matTrim);
        col.position.set(cx, wallBaseY + 0.95 * S, cz);
        const cbase = makeMesh(`manor_porch_col_base_${sx > 0 ? 'l' : 'r'}`, colBaseGeo, matStone);
        cbase.position.set(cx, wallBaseY + 0.08 * S, cz);
        const sconce = makeMesh(`manor_porch_sconce_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.20 * S, 0.11 * S, 0.02 * S, 1, 2.5), matGlow, false);
        sconce.position.set(doorX + sx * 0.68 * S, wallBaseY + 1.44 * S, doorZ + 0.10 * S);
        animGroup.add(col, cbase, sconce);
    }
    colGeo.dispose();
    colBaseGeo.dispose();

    const step1 = makeMesh('manor_entry_step_1', makeRoundedBox(1.54 * S, 0.12 * S, 0.36 * S, 0.02 * S, 1, 2.5), matStone);
    step1.position.set(doorX, L.plinthH + 0.06 * S, doorZ + porchD * 0.96);
    animGroup.add(step1);

    const crestMat = makeCanvasDecal('mat_manor_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E5B952', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('manor_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.60 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.98 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.80 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullVGeo = makeRoundedBox(0.045 * S, 0.82 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.60 * S, 0.045 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winLintelGeo = makeRoundedBox(0.90 * S, 0.11 * S, 0.22 * S, 0.02 * S, 1, 2.5);

    const addWindow = (idx, wx, wy, wz, ry, tiltX) => {
        const wf = makeMesh(`manor_win_frame_${idx}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tiltX);
        const nX = Math.sin(ry), nZ = Math.cos(ry);
        const wg = makeMesh(`manor_win_glass_${idx}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nX * 0.02 * S, wy, wz + nZ * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tiltX);
        const mv = makeMesh(`manor_win_mullv_${idx}`, winMullVGeo, matTimber);
        mv.position.set(wx + nX * 0.045 * S, wy, wz + nZ * 0.045 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tiltX);
        const mh = makeMesh(`manor_win_mullh_${idx}`, winMullHGeo, matTimber);
        mh.position.set(wx + nX * 0.045 * S, wy + 0.06 * S, wz + nZ * 0.045 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tiltX);
        const ws = makeMesh(`manor_win_sill_${idx}`, winSillGeo, matTrim);
        ws.position.set(wx + nX * 0.04 * S, wy - 0.52 * S, wz + nZ * 0.04 * S);
        ws.rotation.y = ry;
        const wl = makeMesh(`manor_win_lintel_${idx}`, winLintelGeo, matTrim);
        wl.position.set(wx + nX * 0.03 * S, wy + 0.54 * S, wz + nZ * 0.03 * S);
        wl.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws, wl);
    };

    const gWinY = wallBaseY + 1.24 * S;
    const gFrac = (gWinY - wallBaseY) / L.groundH;
    const gTaperAtY = 1 - (1 - L.groundTaper) * gFrac;
    const gSlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.groundTaper), L.groundH);
    const gSlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.groundTaper), L.groundH);

    addWindow(1, L.wallW * 0.27, gWinY, L.wallD * 0.5 * gTaperAtY + 0.02 * S, 0, -gSlopeZ);
    addWindow(2, -L.wallW * 0.24, gWinY, -(L.wallD * 0.5 * gTaperAtY + 0.02 * S), Math.PI, -gSlopeZ);
    addWindow(3, L.wallW * 0.24, gWinY, -(L.wallD * 0.5 * gTaperAtY + 0.02 * S), Math.PI, -gSlopeZ);
    addWindow(4, L.wallW * 0.5 * gTaperAtY + 0.02 * S, gWinY, 0.24 * S, Math.PI * 0.5, -gSlopeX);
    if (!hasConservatoryAndChimney) {
        addWindow(5, -(L.wallW * 0.5 * gTaperAtY + 0.02 * S), gWinY, 0, -Math.PI * 0.5, -gSlopeX);
    }

    if (floors === 2) {
        const uWinY = wallBaseY + L.groundH + L.upperH * 0.52;
        const uFrac = (uWinY - (wallBaseY + L.groundH)) / L.upperH;
        const uTaperAtY = 1 - (1 - L.upperTaper) * uFrac;
        const uSlopeZ = Math.atan2(L.groundTopD * 0.5 * (1 - L.upperTaper), L.upperH);
        const uSlopeX = Math.atan2(L.groundTopW * 0.5 * (1 - L.upperTaper), L.upperH);
        const wingUHalfD = L.wingD * L.groundTaper * 0.5 * uTaperAtY;

        addWindow(6, L.wingX, uWinY, L.wingZ + wingUHalfD + 0.02 * S, 0, -uSlopeZ);
        addWindow(7, L.wallW * 0.26, uWinY, L.groundTopD * 0.5 * uTaperAtY + 0.02 * S, 0, -uSlopeZ);
        addWindow(8, 0, uWinY, -(L.groundTopD * 0.5 * uTaperAtY + 0.02 * S), Math.PI, -uSlopeZ);
        addWindow(9, L.groundTopW * 0.5 * uTaperAtY + 0.02 * S, uWinY, 0.16 * S, Math.PI * 0.5, -uSlopeX);
        addWindow(10, -(L.groundTopW * 0.5 * uTaperAtY + 0.02 * S), uWinY, 0, -Math.PI * 0.5, -uSlopeX);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullVGeo.dispose();
    winMullHGeo.dispose();
    winSillGeo.dispose();
    winLintelGeo.dispose();

    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.30, scaleY: 0.85, scaleZ: 1.08 });
    const bushSpots = [
        [L.wallW * 0.34, L.wallD * 0.5 + 0.52 * S],
        [L.wingX - L.wingW * 0.56, L.wingZ + 0.42 * S],
        [-L.wallW * 0.34, -(L.wallD * 0.5 + 0.42 * S)]
    ];
    for (const [bi, [bx, bz]] of bushSpots.entries()) {
        const clampedX = clamp(bx, -(L.plinthW * 0.5 - 0.48 * S), L.plinthW * 0.5 - 0.48 * S, bx);
        const clampedZ = clamp(bz, -(L.plinthD * 0.5 - 0.48 * S), L.plinthD * 0.5 - 0.48 * S, bz);
        const bush = makeMesh(`manor_hedge_${bi + 1}`, bushGeo, matFoliage);
        bush.position.set(clampedX, L.plinthH + 0.22 * S, clampedZ);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasConservatoryAndChimney) {
        const chimX = L.wallW * 0.44;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('manor_stone_chimney', makeRoundedBox(0.74 * S, chimH, 0.74 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCrown = makeMesh('manor_chimney_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.90 * S, 0.18 * S, 0.90 * S, 0.04 * S, 2, 2.5)), matTrim);
        chimCrown.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCrown);

        const potGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.28 * S], [0.14 * S, 0.36 * S], [0.12 * S, 0.40 * S], [0, 0.40 * S]
        ], 10);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            const pot = makeMesh(`manor_chimney_pot_${dz > 0 ? 'f' : 'b'}`, potGeo, matTimber);
            pot.position.set(chimX, wallBaseY + chimH + 0.14 * S, chimZ + dz);
            animGroup.add(pot);
        }
        potGeo.dispose();

        const consW = 1.08 * S;
        const consD = 1.88 * S;
        const consX = -(L.wallW * 0.5 + consW * 0.44);
        const consBase = markNamedPart(makeMesh('manor_conservatory_base', makeRoundedBox(consW, 0.68 * S, consD, 0.04 * S, 2, 2.5), matStone));
        consBase.position.set(consX, wallBaseY + 0.34 * S, 0);
        const consGlass = markNamedPart(makeMesh('manor_conservatory_glass', makeRoundedBox(consW - 0.10 * S, 1.18 * S, consD - 0.10 * S, 0.03 * S, 1, 2.5), matGlass, false));
        consGlass.position.set(consX, wallBaseY + 1.24 * S, 0);
        const consCore = makeMesh('manor_conservatory_glow', makeRoundedBox(consW - 0.28 * S, 0.96 * S, consD - 0.28 * S, 0.03 * S, 1, 2.5), matGlow, false);
        consCore.position.set(consX + 0.06 * S, wallBaseY + 1.18 * S, 0);
        const consRoof = makeMesh('manor_conservatory_roof', makeRoundedBox(consW + 0.18 * S, 0.12 * S, consD + 0.18 * S, 0.03 * S, 2, 2.4), matIron);
        consRoof.position.set(consX, wallBaseY + 1.90 * S, 0);
        consRoof.rotation.z = 0.24;
        animGroup.add(consBase, consGlass, consCore, consRoof);

        for (const sz of [-1, 0, 1]) {
            const pz = sz * (consD * 0.45);
            makeStrutBetween(`manor_cons_mull_${sz + 2}`, [consX - consW * 0.46, wallBaseY + 0.66 * S, pz], [consX - consW * 0.46, wallBaseY + 1.80 * S, pz], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const lampX = clamp(L.wallW * 0.5 + 0.48 * S, -(L.plinthW * 0.5 - 0.40 * S), L.plinthW * 0.5 - 0.40 * S, L.wallW * 0.5 + 0.48 * S);
        const lampZ = clamp(L.wallD * 0.5 + 0.85 * S, -(L.plinthD * 0.5 - 0.40 * S), L.plinthD * 0.5 - 0.40 * S, L.wallD * 0.5 + 0.85 * S);
        const lampBase = makeMesh('manor_lamp_base', makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5), matStone);
        lampBase.position.set(lampX, L.plinthH + 0.12 * S, lampZ);
        makeStrutBetween('manor_lamp_post', [lampX, L.plinthH + 0.22 * S, lampZ], [lampX, L.plinthH + 1.68 * S, lampZ], [0.042 * S, 0.028 * S], matIron, { parent: animGroup, embed: 0.02 * S });
        const lampHead = markNamedPart(makeMesh('manor_garden_lantern', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lampHead.position.set(lampX, L.plinthH + 1.80 * S, lampZ);
        const lampCap = makeMesh('manor_lamp_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.06 * S, 0.14 * S], [0, 0.18 * S]
        ], 8), matIron);
        lampCap.position.set(lampX, L.plinthH + 1.94 * S, lampZ);
        animGroup.add(lampBase, lampHead, lampCap);
    }

    addSocket('front_entry', animGroup, [doorX, L.plinthH + terraceH, doorZ + porchD + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.wallW * 0.27, gWinY - 0.46 * S, L.wallD * 0.5 * gTaperAtY + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.27, wallBaseY + 1.92 * S, L.wallD * 0.5 * gTaperAtY + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, groundWalls, wingGround], { name: 'col_manor_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_manor_roof_front', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5]
    });
    addCollider({
        name: 'col_manor_roof_back', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}