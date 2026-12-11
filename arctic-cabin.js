// Asset: arctic_cabin | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi Arctic log cabin diorama with snow-laden flared roof, recessed porch & hearth glow.
// Rig: static_diorama | Pivot: bottom-center | Sockets: front_entry, roof_mount, chimney_exhaust

export const meta = {
    id: 'arctic_cabin',
    name: 'Arctic Timber Cabin',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cabin', 'arctic', 'tundra', 'winter', 'snow', 'lodge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_frost', options: ['cedar_frost', 'nordic_pine', 'aurora_research'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasChimneyAndWoodshed: { type: 'boolean', group: 'structure', default: true },
        roofSnowDepth: { type: 'select', group: 'structure', default: 'heavy', options: ['light', 'heavy'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Frost Cabin', values: { colorway: 'cedar_frost', accentColor: '', footprintWidth: 4.4, hasChimneyAndWoodshed: true, roofSnowDepth: 'heavy', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Trapper Hut', values: { colorway: 'cedar_frost', accentColor: '', footprintWidth: 3.8, hasChimneyAndWoodshed: false, roofSnowDepth: 'light', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Nordic Lodge', values: { colorway: 'nordic_pine', accentColor: '', footprintWidth: 5.0, hasChimneyAndWoodshed: true, roofSnowDepth: 'heavy', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Night Refuge', values: { colorway: 'aurora_research', accentColor: '#FF9E2C', footprintWidth: 4.4, hasChimneyAndWoodshed: true, roofSnowDepth: 'light', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snowbound Wide Lodge', values: { colorway: 'nordic_pine', accentColor: '#00E5FF', footprintWidth: 4.7, hasChimneyAndWoodshed: false, roofSnowDepth: 'heavy', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_pine_tree', 'polar_sled_rack', 'tundra_campfire_pit', 'glacier_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_frost', 'nordic_pine', 'aurora_research'], 'cedar_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasChimneyAndWoodshed = options.hasChimneyAndWoodshed !== undefined ? Boolean(options.hasChimneyAndWoodshed) : true;
    const roofSnowDepth = pick(options.roofSnowDepth, ['light', 'heavy'], 'heavy');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasChimneyAndWoodshed, roofSnowDepth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        cedar_frost: { log: '#9C6B3F', trim: '#5E3B20', rock: '#6D7A8A', roof: '#3B5168', snow: '#EEF5FB', pine: '#2E6F40', glow: '#FF9E2C' },
        nordic_pine: { log: '#7E5432', trim: '#472E1A', rock: '#64707D', roof: '#8A333B', snow: '#F0F6FC', pine: '#285F39', glow: '#FFB347' },
        aurora_research: { log: '#8B7358', trim: '#3D4856', rock: '#5A6775', roof: '#2E5E6E', snow: '#EBF4FA', pine: '#2F6B54', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallTaper: roleProfile.wallTaper || 0.94,
        plinthW: (footprintWidth + 1.48) * S,
        plinthH: 0.24 * S,
        plinthD: 5.15 * S,
        snowCapH: 0.10 * S,
        wallW: footprintWidth * S,
        wallH: 2.48 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.30 * S,
        pitchH: 2.02 * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        snowRoofThick: (roofSnowDepth === 'heavy' ? 0.19 : 0.10) * S,
        doorX: -0.38 * S,
        porchDepth: 0.78 * S,
        hasChimneyAndWoodshed: hasChimneyAndWoodshed ? 1 : 0,
        isHeavySnow: roofSnowDepth === 'heavy' ? 1 : 0
    });

    const matSnow = makeMat('mat_cabin_snow', 'primary_surface', { color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool' });
    const matRock = makeMat('mat_cabin_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02 });
    const matLog = makeMat('mat_cabin_log', 'wood_natural', { color: pal.log, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matRoof = makeMat('mat_cabin_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matPine = makeMat('mat_cabin_pine', 'cloth_accent', { color: pal.pine, roughness: 0.84, metalness: 0.02 });
    const matIce = makeMat('mat_cabin_ice', 'glass_clear', { color: '#B8E6FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_rock) matByName.mat_cabin_rock.color.set(p.rock);
        if (matByName.mat_cabin_roof) matByName.mat_cabin_roof.color.set(p.roof);
        if (matByName.mat_cabin_snow) matByName.mat_cabin_snow.color.set(p.snow);
        if (matByName.mat_cabin_pine) matByName.mat_cabin_pine.color.set(p.pine);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_glow, g, 0.22);
            setNightEmissive(matByName.mat_cabin_glow, g, 1.45);
        }
    });

    // 1. Stepped Diorama Stone Plinth + Plump Snow Blanket
    const plinth = markNamedPart(makeMesh('cabin_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matRock));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSnow = markNamedPart(makeMesh('cabin_plinth_snow', makeRoundedBox(L.plinthW - 0.14 * S, L.snowCapH, L.plinthD - 0.14 * S, 0.045 * S, 2, 2.35), matSnow));
    plinthSnow.position.set(0, L.plinthH + L.snowCapH * 0.42, 0);
    animGroup.add(plinthSnow);

    const groundTopY = L.plinthH + L.snowCapH * 0.85;
    const wallBaseY = groundTopY - 0.03 * S;

    // 2. Tapered Log Cabin Core, Stone Foundation & Corner Log-Notch Ends
    const stoneDado = markNamedPart(makeMesh('cabin_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.48 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.45), matRock));
    stoneDado.position.set(0, wallBaseY + 0.24 * S, 0);
    animGroup.add(stoneDado);

    const wallMesh = markNamedPart(makeMesh('cabin_log_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matLog));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const logTierCount = 5;
    const rLogNib = 0.095 * S;
    const nibGeo = makeLatheProfile([[0, -0.14 * S], [rLogNib, -0.14 * S], [rLogNib, 0.12 * S], [rLogNib * 0.82, 0.15 * S], [0, 0.15 * S]], 10);
    for (let t = 0; t < logTierCount; t++) {
        const frac = 0.24 + (t / (logTierCount - 1)) * 0.68;
        const ty = wallBaseY + L.wallH * frac;
        const taperFactor = 1 - (1 - L.wallTaper) * frac;
        const bandW = L.wallW * taperFactor + 0.06 * S;
        const bandD = L.wallD * taperFactor + 0.06 * S;
        const band = makeMesh(`cabin_log_course_${t + 1}`, makeRoundedBox(bandW, 0.14 * S, bandD, 0.055 * S, 1, 2.4), matLog);
        band.position.set(0, ty, 0);
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const nibX = makeMesh(`log_end_x_${t}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, nibGeo, matTrim);
                nibX.position.set(sx * (bandW * 0.5 + 0.05 * S), ty, sz * (bandD * 0.44));
                nibX.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(nibX);
            }
        }
    }
    nibGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cabin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
            p.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 3. Steep Flared Alpine Roof (ridgeAxis: 'x'), Gables & Snow Blanket
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('cabin_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const snowRoof = markNamedPart(makeMesh('cabin_roof_snow_cap', makeFlaredRoof(L.roofW + 0.08 * S, L.pitchH, L.roofD + 0.08 * S, L.snowRoofThick, L.roofSag, { ridgeAxis: 'x' }), matSnow));
    snowRoof.position.set(0, roofBaseY + L.roofThick * 0.88, 0);
    animGroup.add(snowRoof);

    const ridgeBeam = markNamedPart(makeMesh('cabin_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.045 * S, 2, 2.45)), matTrim));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + L.roofThick + L.snowRoofThick * 0.65, 0);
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
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`cabin_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matLog);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (roofSnowDepth === 'heavy') {
        const driftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.9, scaleY: 0.62, scaleZ: 0.85, seed: 17 });
        const icicleGeo = makeLatheProfile([[0, -0.34 * S], [0.024 * S, -0.14 * S], [0.044 * S, 0], [0, 0.03 * S]], 7);
        const eavesY = roofBaseY + evalFlaredRoofY(0, L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
        for (const sz of [-1, 1]) {
            const ez = sz * (L.roofD * 0.48);
            for (let di = -2; di <= 2; di++) {
                const dx = di * (L.roofW * 0.18);
                const drift = makeMesh(`roof_snow_drift_${sz > 0 ? 'f' : 'b'}_${di + 3}`, driftGeo, matSnow);
                drift.position.set(dx, eavesY + L.roofThick + 0.06 * S, ez);
                drift.rotation.y = (rand() - 0.5) * 0.18;
                animGroup.add(drift);
            }
            for (let ic = 0; ic < 7; ic++) {
                const ix = (-0.42 + (ic / 6) * 0.84) * L.roofW;
                const icicle = makeMesh(`eaves_icicle_${sz > 0 ? 'f' : 'b'}_${ic + 1}`, icicleGeo, matIce, false);
                icicle.position.set(ix, eavesY + 0.02 * S, ez - sz * 0.06 * S);
                icicle.scale.setScalar(0.72 + rand() * 0.48);
                animGroup.add(icicle);
            }
        }
        driftGeo.dispose();
        icicleGeo.dispose();
    }

    // 4. Recessed Front Entrance, Timber Porch, Steps, Lantern & 512px Compass Medallion
    const porchDeck = markNamedPart(makeMesh('cabin_porch_deck', makeRoundedBox(1.86 * S, 0.14 * S, L.porchDepth, 0.03 * S, 2, 2.5), matTrim));
    porchDeck.position.set(L.doorX, groundTopY + 0.06 * S, L.wallD * 0.5 + L.porchDepth * 0.46);
    animGroup.add(porchDeck);

    const stepTop = makeMesh('cabin_porch_step_1', makeRoundedBox(1.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTrim);
    stepTop.position.set(L.doorX, groundTopY + 0.03 * S, L.wallD * 0.5 + L.porchDepth + 0.06 * S);
    animGroup.add(stepTop);

    const doorFrame = markNamedPart(makeMesh('cabin_front_door_frame', makeRecessedPanel(1.08 * S, 1.72 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.doorX, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('cabin_door_leaf', makeRoundedBox(0.84 * S, 1.48 * S, 0.06 * S, 0.015 * S, 1, 2.6), matLog);
    doorLeaf.position.set(L.doorX, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorLeaf);

    const doorKnob = makeMesh('cabin_door_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
    doorKnob.position.set(L.doorX + 0.30 * S, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.09 * S);
    animGroup.add(doorKnob);

    const hingeGeo = makeRoundedBox(0.24 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    for (const hy of [0.54 * S, 1.26 * S]) {
        const hinge = makeMesh(`cabin_door_hinge_${hy > 1 ? 'top' : 'bot'}`, hingeGeo, matIron);
        hinge.position.set(L.doorX - 0.30 * S, wallBaseY + hy, L.wallD * 0.5 + 0.075 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const porchRoof = markNamedPart(makeMesh('cabin_porch_awning', makeRoundedBox(1.78 * S, 0.12 * S, 0.86 * S, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 1.94 * S, L.wallD * 0.5 + 0.40 * S);
    porchRoof.rotation.x = 0.28;
    animGroup.add(porchRoof);

    const porchSnow = makeMesh('cabin_porch_snow', makeRoundedBox(1.82 * S, 0.10 * S, 0.88 * S, 0.04 * S, 2, 2.35), matSnow);
    porchSnow.position.set(L.doorX, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.42 * S);
    porchSnow.rotation.x = 0.28;
    animGroup.add(porchSnow);

    const porchFrontZ = L.wallD * 0.5 + L.porchDepth - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * 0.74 * S;
        makeStrutBetween(`porch_post_${sgn > 0 ? 'l' : 'r'}`, [px, groundTopY + 0.10 * S, porchFrontZ], [px, wallBaseY + 1.84 * S, porchFrontZ], 0.068 * S, matTrim, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.44 * S, porchFrontZ], [px, wallBaseY + 1.82 * S, L.wallD * 0.5 + 0.04 * S], 0.042 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }

    // Porch Hanging Lantern (physically bridged by iron bracket + rod)
    const lanX = L.doorX + 0.74 * S;
    const lanZ = porchFrontZ + 0.14 * S;
    makeStrutBetween('lantern_arm', [lanX, wallBaseY + 1.66 * S, porchFrontZ], [lanX, wallBaseY + 1.66 * S, lanZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_stem', [lanX, wallBaseY + 1.66 * S, lanZ], [lanX, wallBaseY + 1.48 * S, lanZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matBrass);
    lanternCap.position.set(lanX, wallBaseY + 1.42 * S, lanZ);
    const lanternCore = markNamedPart(makeMesh('porch_lantern_glow', makeRoundedBox(0.14 * S, 0.19 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false));
    lanternCore.position.set(lanX, wallBaseY + 1.32 * S, lanZ);
    const lanternBase = makeMesh('porch_lantern_base', makeRoundedBox(0.17 * S, 0.05 * S, 0.17 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanX, wallBaseY + 1.21 * S, lanZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 512px Arctic Compass Plaque on Door Lintel
    const plaqueMat = makeCanvasDecal('mat_cabin_compass_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: '#8FD3F4' });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('cabin_lintel_compass', doorFrame, plaqueMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 5. 4-Sided Recessed Glowing Windows with Stepped Mullions & Snow Sills
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.055 * S, 0.68 * S, 0.046 * S, 0.01 * S, 1, 2.6);
    const mullionHGeo = makeRoundedBox(0.66 * S, 0.055 * S, 0.032 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sillSnowGeo = makeRoundedBox(0.90 * S, 0.06 * S, 0.18 * S, 0.025 * S, 1, 2.4);

    const winY = wallBaseY + 1.42 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, 1.05 * S, L.wallD * 0.5 * taperAtWin + 0.04 * S, 0, -slopeZ],
        [2, -0.30 * S, -(L.wallD * 0.5 * taperAtWin + 0.04 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.04 * S, 0.12 * S, Math.PI * 0.5, -slopeX]
    ];
    if (!hasChimneyAndWoodshed) {
        winSpecs.push([4, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), 0.12 * S, -Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`cabin_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cabin_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`cabin_win_mullion_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx + Math.sin(ry) * 0.048 * S, winY, wz + Math.cos(ry) * 0.048 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`cabin_win_mullion_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx + Math.sin(ry) * 0.048 * S, winY, wz + Math.cos(ry) * 0.048 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`cabin_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        const wSnow = makeMesh(`cabin_win_snow_${wi}`, sillSnowGeo, matSnow);
        wSnow.position.set(wx + Math.sin(ry) * 0.07 * S, winY - 0.37 * S, wz + Math.cos(ry) * 0.07 * S);
        wSnow.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws, wSnow);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose(); sillSnowGeo.dispose();

    // 6. Back Wall Detail (Pair of Vintage Wooden Skis Leaning Cleanly Against Rear Wall)
    const skiGeo = makeRoundedBox(0.11 * S, 1.48 * S, 0.032 * S, 0.012 * S, 1, 2.5);
    const backWallZ = -(L.wallD * 0.5 + 0.16 * S);
    for (const [si, sxOff, rotZ] of [[1, 0.92 * S, 0.05], [2, 1.07 * S, -0.04]]) {
        const ski = makeMesh(`cabin_rear_ski_${si}`, skiGeo, matTrim);
        ski.position.set(sxOff, groundTopY + 0.70 * S, backWallZ);
        ski.rotation.set(-0.16, 0, rotZ);
        animGroup.add(ski);
    }
    skiGeo.dispose();

    // 7. Hero Asymmetric Accents: Cobblestone Chimney + Side Firewood Lean-To Shed
    let chimTopPos = null;
    if (hasChimneyAndWoodshed) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.56 * S;
        const chimney = markNamedPart(makeMesh('cabin_stone_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.055 * S, 2, 2.45, 0.86), matRock));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cabin_chimney_cap', makeRoundedBox(0.86 * S, 0.16 * S, 0.86 * S, 0.04 * S, 2, 2.45), matRock);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimFlue = makeMesh('cabin_chimney_flue', makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.03 * S, 1, 2.5), matIron);
        chimFlue.position.set(chimX, wallBaseY + chimH + 0.18 * S, chimZ);
        animGroup.add(chimney, chimCap, chimFlue);
        chimTopPos = [chimX, wallBaseY + chimH + 0.30 * S, chimZ];

        if (roofSnowDepth === 'heavy') {
            const chimSnow = makeMesh('cabin_chimney_snow', makeRoundedBox(0.88 * S, 0.09 * S, 0.88 * S, 0.035 * S, 2, 2.35), matSnow);
            chimSnow.position.set(chimX, wallBaseY + chimH + 0.14 * S, chimZ);
            animGroup.add(chimSnow);
        }

        // Side Firewood Lean-To Shed on -X side (strictly clamped inside plinthW * 0.5)
        const shedW = 0.56 * S;
        const shedD = 1.62 * S;
        const shedX = -(L.wallW * 0.5 + shedW * 0.5 - 0.04 * S);
        const shedRoof = markNamedPart(makeMesh('cabin_woodshed_roof', makeRoundedBox(shedW + 0.18 * S, 0.10 * S, shedD + 0.14 * S, 0.03 * S, 2, 2.4), matRoof));
        shedRoof.position.set(shedX - 0.02 * S, wallBaseY + 1.38 * S, 0.05 * S);
        shedRoof.rotation.z = 0.34;
        const shedSnow = makeMesh('cabin_woodshed_snow', makeRoundedBox(shedW + 0.20 * S, 0.09 * S, shedD + 0.16 * S, 0.035 * S, 2, 2.35), matSnow);
        shedSnow.position.set(shedX - 0.04 * S, wallBaseY + 1.46 * S, 0.05 * S);
        shedSnow.rotation.z = 0.34;
        animGroup.add(shedRoof, shedSnow);

        const shedOuterX = shedX - shedW * 0.42;
        for (const sz of [-1, 1]) {
            const pz = 0.05 * S + sz * (shedD * 0.44);
            makeStrutBetween(`woodshed_post_${sz > 0 ? 'f' : 'b'}`, [shedOuterX, groundTopY - 0.02 * S, pz], [shedOuterX, wallBaseY + 1.28 * S, pz], 0.055 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        }

        const rFirewood = 0.095 * S;
        const fwGeo = makeLatheProfile([[0, -0.22 * S], [rFirewood, -0.22 * S], [rFirewood, 0.22 * S], [0, 0.22 * S]], 9);
        const logSlots = [
            [-0.44, 0.10], [-0.20, 0.10], [0.04, 0.10], [0.28, 0.10], [0.52, 0.10],
            [-0.32, 0.27], [-0.08, 0.27], [0.16, 0.27], [0.40, 0.27],
            [-0.20, 0.44], [0.04, 0.44], [0.28, 0.44]
        ];
        for (const [li, [lz, ly]] of logSlots.entries()) {
            const fw = makeMesh(`woodshed_log_${li + 1}`, fwGeo, li % 2 === 0 ? matLog : matTrim);
            fw.position.set(shedX, groundTopY + ly * S, 0.05 * S + lz * S);
            fw.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.05;
            fw.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(fw);
        }
        fwGeo.dispose();
    }

    // 8. Snow-Dusted Miniature Pine Shrubs (Clamped Strictly Inside Plinth)
    const shrubGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.15, seed: 31 });
    const shrubSnowGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.55, scaleZ: 1.18, seed: 47 });
    const shrubSpots = [
        [1, L.wallW * 0.36, L.wallD * 0.5 + 0.38 * S, 1.0],
        [2, -L.wallW * 0.40, -(L.wallD * 0.5 + 0.34 * S), 0.88]
    ];
    for (const [bi, bx, bz, bScale] of shrubSpots) {
        const bush = makeMesh(`arctic_shrub_${bi}`, shrubGeo, matPine);
        bush.position.set(bx, groundTopY + 0.20 * S * bScale, bz);
        bush.scale.setScalar(bScale);
        const cap = makeMesh(`arctic_shrub_snow_${bi}`, shrubSnowGeo, matSnow);
        cap.position.set(bx, groundTopY + 0.42 * S * bScale, bz);
        cap.scale.setScalar(bScale);
        animGroup.add(bush, cap);
    }
    shrubGeo.dispose();
    shrubSnowGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, groundTopY, L.wallD * 0.5 + L.porchDepth + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + L.roofThick + L.snowRoofThick + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (chimTopPos) {
        addSocket('chimney_exhaust', animGroup, chimTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_cabin_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, snowRoof], { name: 'col_cabin_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}