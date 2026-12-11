// Asset: snow_cabin | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Vinyl-chibi alpine snow cabin diorama with flared snow-blanketed roof, interlocking log corners, covered porch, recessed glowing windows, and optional stone chimney & woodshed.
export const meta = {
    id: 'snow_cabin',
    name: 'Alpine Snow Cabin',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cabin', 'snow', 'winter', 'arctic', 'lodge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_frost', options: ['pine_frost', 'cedar_crimson', 'nordic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'deep_snow', options: ['deep_snow', 'timber_gable'] },
        hasChimneyAndWoodshed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frosty Pine Cabin', values: { colorway: 'pine_frost', accentColor: '', footprintWidth: 4.2, roofStyle: 'deep_snow', hasChimneyAndWoodshed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Hut', values: { colorway: 'pine_frost', accentColor: '', footprintWidth: 3.6, roofStyle: 'timber_gable', hasChimneyAndWoodshed: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alpine Lodge', values: { colorway: 'cedar_crimson', accentColor: '', footprintWidth: 4.8, roofStyle: 'deep_snow', hasChimneyAndWoodshed: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearthlit Winter Night', values: { colorway: 'nordic_slate', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'deep_snow', hasChimneyAndWoodshed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Gable Outpost', values: { colorway: 'cedar_crimson', accentColor: '#FFBE42', footprintWidth: 4.2, roofStyle: 'timber_gable', hasChimneyAndWoodshed: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_pine_tree', 'frozen_campfire_pit', 'snowy_wooden_sled', 'nordic_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_frost', 'cedar_crimson', 'nordic_slate'], 'pine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['deep_snow', 'timber_gable'], 'deep_snow');
    const hasChimneyAndWoodshed = options.hasChimneyAndWoodshed !== undefined ? Boolean(options.hasChimneyAndWoodshed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndWoodshed, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_frost: { log: '#9C6B3F', trim: '#5E3B20', stone: '#737E8C', roof: '#3B526B', snow: '#EEF5FB', glow: '#FF9E2C' },
        cedar_crimson: { log: '#8B4A32', trim: '#4F281C', stone: '#6C737E', roof: '#8E323C', snow: '#F2F7FC', glow: '#FFAE38' },
        nordic_slate: { log: '#7A624B', trim: '#44362B', stone: '#66717E', roof: '#354858', snow: '#EBF4FA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallTaper: Math.min(0.94, Math.max(0.91, roleProfile.wallTaper || 0.93)),
        roofSag: 0.11 * S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.10 * S,
        wallCenterZ: -0.34 * S,
        porchD: 0.96 * S,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.55 * S,
        roofCenterZ: -0.02 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        hasDeepSnow: roofStyle === 'deep_snow',
        hasChimneyAndWoodshed
    });

    const matLog = makeMat('mat_cabin_log', 'wood_natural', { color: pal.log, roughness: 0.74, metalness: 0.02 });
    const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matRoof = makeMat('mat_cabin_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matSnow = makeMat('mat_cabin_snow', 'primary_surface', { color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool' });
    const matPine = makeMat('mat_cabin_pine', 'primary_surface', { color: '#2E6F40', roughness: 0.82, metalness: 0.02 });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIce = makeMat('mat_cabin_ice', 'glass_clear', { color: '#B4E4FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matGlow = makeMat('mat_cabin_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_roof) matByName.mat_cabin_roof.color.set(p.roof);
        if (matByName.mat_cabin_snow) matByName.mat_cabin_snow.color.set(p.snow);
        if (matByName.mat_cabin_window_glow) {
            matByName.mat_cabin_window_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_cabin_window_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('cabin_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const snowMoundH = 0.11 * S;
    const snowMound = markNamedPart(makeMesh('cabin_snow_ground', makeRoundedBox(L.plinthW - 0.14 * S, snowMoundH, L.plinthD - 0.14 * S, 0.05 * S, 2, 2.35), matSnow));
    snowMound.position.set(0, L.plinthH + snowMoundH * 0.5 - 0.02 * S, 0);
    animGroup.add(snowMound);

    const groundTopY = L.plinthH + snowMoundH - 0.02 * S;
    const wallBaseY = groundTopY - 0.02 * S;

    const wallMesh = markNamedPart(makeMesh('cabin_log_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matLog));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const stoneDadoH = 0.52 * S;
    const stoneDado = makeMesh('cabin_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, stoneDadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + stoneDadoH * 0.5, L.wallCenterZ);
    animGroup.add(stoneDado);

    const rLogEnd = 0.13 * S;
    const logEndLen = 0.34 * S;
    const logEndGeo = makeLatheProfile([
        [0, 0],
        [rLogEnd * 0.88, 0.015 * S],
        [rLogEnd, 0.05 * S],
        [rLogEnd, logEndLen - 0.05 * S],
        [rLogEnd * 0.88, logEndLen - 0.015 * S],
        [0, logEndLen]
    ], 10);
    const logTiers = [0.76, 1.24, 1.72, 2.18];
    for (let ti = 0; ti < logTiers.length; ti++) {
        const ly = wallBaseY + logTiers[ti] * S;
        const frac = (ly - wallBaseY) / L.wallH;
        const tScale = 1 - (1 - L.wallTaper) * frac;
        const halfWX = L.wallW * 0.5 * tScale;
        const halfDZ = L.wallD * 0.5 * tScale;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lx = makeMesh(`cabin_log_end_x_${ti}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, logEndGeo, ti % 2 === 0 ? matLog : matTrim);
                lx.position.set(sx * (halfWX - 0.12 * S), ly, L.wallCenterZ + sz * (halfDZ - 0.12 * S));
                lx.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(lx);

                const lz = makeMesh(`cabin_log_end_z_${ti}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, logEndGeo, ti % 2 === 0 ? matTrim : matLog);
                lz.position.set(sx * (halfWX - 0.12 * S), ly + 0.10 * S, L.wallCenterZ + sz * (halfDZ - 0.12 * S));
                lz.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(lz);
            }
        }
    }
    logEndGeo.dispose();

    const frontWallZ = L.wallCenterZ + L.wallD * 0.5;
    const porchCenterZ = frontWallZ + L.porchD * 0.5;
    const porchDeckH = 0.24 * S;
    const porchDeck = markNamedPart(makeMesh('cabin_porch_deck', makeRoundedBox(L.wallW - 0.12 * S, porchDeckH, L.porchD + 0.14 * S, 0.04 * S, 2, 2.5), matTrim));
    porchDeck.position.set(0, groundTopY + porchDeckH * 0.5 - 0.02 * S, porchCenterZ - 0.04 * S);
    animGroup.add(porchDeck);

    const porchTopY = groundTopY + porchDeckH - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const porchFrontZ = frontWallZ + L.porchD - 0.08 * S;
    const porchPostX = L.wallW * 0.44;
    const porchPostH = roofBaseY - porchTopY + 0.18 * S;
    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, porchPostH, 0.18 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        const post = makeMesh(`porch_post_${sx > 0 ? 'l' : 'r'}`, porchPostGeo, matTrim);
        post.position.set(sx * porchPostX, porchTopY + porchPostH * 0.5 - 0.02 * S, porchFrontZ);
        animGroup.add(post);

        makeStrutBetween(
            `porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * porchPostX, porchTopY + porchPostH * 0.72, porchFrontZ],
            [sx * (porchPostX - 0.42 * S), roofBaseY + 0.04 * S, porchFrontZ],
            0.045 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }
    porchPostGeo.dispose();

    const porchBeam = makeMesh('porch_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.96, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTrim);
    porchBeam.position.set(0, roofBaseY + 0.04 * S, porchFrontZ);
    animGroup.add(porchBeam);

    const railH = 0.62 * S;
    const railSideW = (L.wallW * 0.44) - 0.78 * S;
    if (railSideW > 0.24 * S) {
        const railBarGeo = makeRoundedBox(railSideW, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5);
        const balusterGeo = makeRoundedBox(0.065 * S, railH, 0.065 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rxCenter = sx * (0.76 * S + railSideW * 0.5);
            const railTop = makeMesh(`porch_rail_top_${sx > 0 ? 'l' : 'r'}`, railBarGeo, matTrim);
            railTop.position.set(rxCenter, porchTopY + railH, porchFrontZ);
            const railMid = makeMesh(`porch_rail_low_${sx > 0 ? 'l' : 'r'}`, railBarGeo, matTrim);
            railMid.position.set(rxCenter, porchTopY + 0.16 * S, porchFrontZ);
            animGroup.add(railTop, railMid);

            const bCount = Math.max(2, Math.round(railSideW / (0.28 * S)));
            for (let bi = 0; bi < bCount; bi++) {
                const frac = (bi + 0.5) / bCount;
                const bx = sx * (0.76 * S + frac * railSideW);
                const bal = makeMesh(`porch_baluster_${sx > 0 ? 'l' : 'r'}_${bi}`, balusterGeo, matLog);
                bal.position.set(bx, porchTopY + railH * 0.5, porchFrontZ);
                animGroup.add(bal);
            }
        }
        railBarGeo.dispose();
        balusterGeo.dispose();
    }

    const step1 = makeMesh('cabin_porch_step_top', makeRoundedBox(1.42 * S, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.5), matTrim);
    step1.position.set(0, groundTopY + 0.08 * S, porchFrontZ + 0.22 * S);
    const step2 = makeMesh('cabin_porch_step_bot', makeRoundedBox(1.52 * S, 0.10 * S, 0.30 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(0, groundTopY + 0.02 * S, Math.min(L.plinthD * 0.5 - 0.24 * S, porchFrontZ + 0.46 * S));
    animGroup.add(step1, step2);

    const roofMesh = markNamedPart(makeMesh('cabin_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.roofCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('cabin_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.roofCenterZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gzLocal = -gHalfD + (k / 8) * gHalfD * 2;
        const gzInRoof = (L.wallCenterZ + gzLocal) - L.roofCenterZ;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gzInRoof, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gzLocal, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`cabin_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matLog);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.wallCenterZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (L.hasDeepSnow) {
        const roofSnow = markNamedPart(makeMesh(
            'cabin_roof_snow_blanket',
            makeFlaredRoof(L.roofW + 0.10 * S, L.pitchH, L.roofD + 0.12 * S, 0.18 * S, L.roofSag * 0.90, { ridgeAxis: 'x' }),
            matSnow
        ));
        roofSnow.position.set(0, roofBaseY + 0.14 * S, L.roofCenterZ);
        animGroup.add(roofSnow);

        const driftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 2.2, scaleY: 0.65, scaleZ: 0.95 });
        for (const sz of [-1, 1]) {
            const eaveZ = L.roofCenterZ + sz * (L.roofD * 0.48);
            for (const sx of [-1, 1]) {
                const drift = makeMesh(`cabin_eave_drift_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, driftGeo, matSnow);
                drift.position.set(sx * L.roofW * 0.26, roofBaseY + 0.08 * S, eaveZ);
                animGroup.add(drift);
            }
        }
        driftGeo.dispose();

        const rIcicle = 0.036 * S;
        const icicleLen = 0.34 * S;
        const icicleGeo = makeLatheProfile([
            [0, 0],
            [rIcicle * 0.22, icicleLen * 0.30],
            [rIcicle * 0.62, icicleLen * 0.72],
            [rIcicle, icicleLen - 0.02 * S],
            [0, icicleLen]
        ], 7);
        for (let ii = 0; ii < 6; ii++) {
            const ix = (-0.40 + (ii / 5) * 0.80) * L.roofW;
            const iz = L.roofCenterZ + (ii % 2 === 0 ? 1 : -1) * (L.roofD * 0.47);
            const icicle = makeMesh(`cabin_icicle_${ii}`, icicleGeo, matIce, false);
            icicle.position.set(ix, roofBaseY - icicleLen + 0.06 * S, iz);
            animGroup.add(icicle);
        }
        icicleGeo.dispose();
    }

    const doorX = -0.30 * S;
    const doorW = 1.00 * S;
    const doorH = 1.62 * S;
    const doorFrame = markNamedPart(makeMesh('cabin_front_door', makeRecessedPanel(doorW, doorH, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(doorX, porchTopY + doorH * 0.5 - 0.02 * S, frontWallZ + 0.02 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('cabin_door_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(doorX + 0.30 * S, porchTopY + 0.80 * S, frontWallZ + 0.11 * S);
    animGroup.add(doorKnob);

    const crestMat = makeCanvasDecal('mat_cabin_lodge_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('cabin_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.54 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const winW = 0.78 * S;
    const winH = 0.84 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.05 * S, winH - 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(winW - 0.16 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(winW + 0.14 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sillSnowGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 3.2, scaleY: 0.55, scaleZ: 0.9 });

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, 0.96 * S, L.wallCenterZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, L.wallCenterZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, L.wallCenterZ + 0.18 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), L.wallCenterZ + 0.18 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const nx = Math.sin(ry);
        const nz = Math.cos(ry);
        const wf = makeMesh(`cabin_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`cabin_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.015 * S, winY, wz + nz * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`cabin_win_mullion_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx + nx * 0.048 * S, winY, wz + nz * 0.048 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`cabin_win_mullion_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx + nx * 0.056 * S, winY, wz + nz * 0.056 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`cabin_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + nx * 0.04 * S, winY - 0.44 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;

        const sn = makeMesh(`cabin_win_snow_${wi}`, sillSnowGeo, matSnow);
        sn.position.set(wx + nx * 0.07 * S, winY - 0.37 * S, wz + nz * 0.07 * S);
        sn.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws, sn);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose();
    mullionHGeo.dispose(); sillGeo.dispose(); sillSnowGeo.dispose();

    const bushBaseGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.1 });
    const bushSnowGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.15 });
    const maxBushX = L.plinthW * 0.5 - 0.44 * S;
    const maxBushZ = L.plinthD * 0.5 - 0.44 * S;
    for (const [bi, bx, bz] of [
        [1, -maxBushX + 0.08 * S, maxBushZ - 0.12 * S],
        [2, maxBushX - 0.08 * S, maxBushZ - 0.12 * S],
        [3, maxBushX - 0.14 * S, -maxBushZ + 0.14 * S]
    ]) {
        const bush = makeMesh(`cabin_pine_shrub_${bi}`, bushBaseGeo, matPine);
        bush.position.set(bx, groundTopY + 0.22 * S, bz);
        const cap = makeMesh(`cabin_pine_shrub_snow_${bi}`, bushSnowGeo, matSnow);
        cap.position.set(bx, groundTopY + 0.42 * S, bz);
        animGroup.add(bush, cap);
    }
    bushBaseGeo.dispose();
    bushSnowGeo.dispose();

    if (L.hasChimneyAndWoodshed) {
        const chimX = -L.wallW * 0.34;
        const chimZ = L.wallCenterZ - L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.48 * S;
        const chimney = markNamedPart(makeMesh('cabin_stone_chimney', makeRoundedBox(0.70 * S, chimH, 0.70 * S, 0.06 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimTopY = wallBaseY + chimH;
        const chimCap = makeMesh('cabin_chimney_cap', makeRoundedBox(0.86 * S, 0.18 * S, 0.86 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, chimTopY + 0.06 * S, chimZ);
        const chimFlue = makeMesh('cabin_chimney_flue', makeRoundedBox(0.46 * S, 0.20 * S, 0.46 * S, 0.03 * S, 1, 2.5), matIron);
        chimFlue.position.set(chimX, chimTopY + 0.22 * S, chimZ);
        const chimHood = makeMesh('cabin_chimney_spark_hood', makeRoundedBox(0.64 * S, 0.08 * S, 0.64 * S, 0.02 * S, 2, 2.5), matIron);
        chimHood.position.set(chimX, chimTopY + 0.44 * S, chimZ);
        animGroup.add(chimney, chimCap, chimFlue, chimHood);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `chimney_hood_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [chimX + sx * 0.20 * S, chimTopY + 0.26 * S, chimZ + sz * 0.20 * S],
                    [chimX + sx * 0.24 * S, chimTopY + 0.44 * S, chimZ + sz * 0.24 * S],
                    0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        addSocket('vfx_exhaust', animGroup, [chimX, chimTopY + 0.48 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

        const shedX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.wallW * 0.5 + 0.28 * S);
        const shedZ = L.wallCenterZ - 0.58 * S;
        const shedBase = makeMesh('cabin_woodrack_base', makeRoundedBox(0.46 * S, 0.08 * S, 1.02 * S, 0.02 * S, 1, 2.5), matTrim);
        shedBase.position.set(shedX, groundTopY + 0.03 * S, shedZ);
        const shedRoof = makeMesh('cabin_woodrack_roof', makeRoundedBox(0.58 * S, 0.09 * S, 1.12 * S, 0.025 * S, 2, 2.5), matRoof);
        shedRoof.position.set(shedX, groundTopY + 0.96 * S, shedZ);
        shedRoof.rotation.z = -0.26;
        animGroup.add(shedBase, shedRoof);
        for (const sz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`woodrack_post_${sz > 0 ? 'f' : 'b'}`, [shedX + 0.16 * S, groundTopY + 0.04 * S, shedZ + sz], [shedX + 0.16 * S, groundTopY + 0.90 * S, shedZ + sz], 0.035 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        }
        const rFirewood = 0.075 * S;
        const firewoodGeo = makeLatheProfile([
            [0, 0], [rFirewood, 0.02 * S], [rFirewood, 0.40 * S], [0, 0.42 * S]
        ], 7);
        const stackLayout = [
            [0, -0.24], [0, -0.08], [0, 0.08], [0, 0.24],
            [1, -0.16], [1, 0.0], [1, 0.16],
            [2, -0.08], [2, 0.08]
        ];
        for (let fi = 0; fi < stackLayout.length; fi++) {
            const [row, dz] = stackLayout[fi];
            const fw = makeMesh(`cabin_firewood_${fi}`, firewoodGeo, fi % 2 === 0 ? matLog : matTrim);
            fw.position.set(shedX - 0.20 * S, groundTopY + 0.13 * S + row * 0.13 * S, shedZ + dz * S);
            fw.rotation.z = -Math.PI * 0.5;
            fw.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(fw);
        }
        firewoodGeo.dispose();

        const lanX = porchPostX - 0.02 * S;
        const lanY = porchTopY + porchPostH * 0.68;
        const lanZ = porchFrontZ + 0.26 * S;
        makeStrutBetween('porch_lantern_arm', [porchPostX, lanY + 0.18 * S, porchFrontZ], [lanX, lanY + 0.18 * S, lanZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('porch_lantern_link', [lanX, lanY + 0.18 * S, lanZ], [lanX, lanY + 0.06 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matBrass);
        lanCap.position.set(lanX, lanY + 0.04 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('porch_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.08 * S, lanZ);
        const lanBase = makeMesh('porch_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.02 * S, 1, 2.5), matBrass);
        lanBase.position.set(lanX, lanY - 0.20 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    addSocket('front_entry', animGroup, [0, groundTopY + 0.10 * S, porchFrontZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, L.roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_cabin_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_cabin_roof_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofCenterZ + L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.8, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_cabin_roof_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofCenterZ - L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.8, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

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