// Asset: infantry_barracks_hall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS infantry barracks hall with dual roof silhouettes, recessed gatehouse vestibule, and training yard.

export const meta = {
    id: 'infantry_barracks_hall',
    name: 'Infantry Barracks Hall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'unit_spawner', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barracks', 'infantry', 'rts', 'military', 'garrison', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_garrison', options: ['royal_garrison', 'crimson_vanguard', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_garrison', options: ['flared_garrison', 'fortified_battlement'] },
        hasTrainingYardAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Garrison Hall',
            values: { colorway: 'royal_garrison', accentColor: '', footprintWidth: 5.0, roofStyle: 'flared_garrison', hasTrainingYardAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost',
            values: { colorway: 'royal_garrison', accentColor: '', footprintWidth: 4.4, roofStyle: 'flared_garrison', hasTrainingYardAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vanguard Barracks',
            values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 5.6, roofStyle: 'flared_garrison', hasTrainingYardAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Citadel',
            values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', footprintWidth: 5.0, roofStyle: 'fortified_battlement', hasTrainingYardAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Battlement Stronghold',
            values: { colorway: 'crimson_vanguard', accentColor: '#00E5FF', footprintWidth: 5.3, roofStyle: 'fortified_battlement', hasTrainingYardAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['archery_range_pavilion', 'garrison_watch_tower', 'armory_supply_depot', 'command_citadel_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_garrison', 'crimson_vanguard', 'iron_citadel'], 'royal_garrison');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 5.6, 5.0);
    const roofStyle = pick(options.roofStyle, ['flared_garrison', 'fortified_battlement'], 'flared_garrison');
    const hasTrainingYardAndBanner = options.hasTrainingYardAndBanner !== undefined ? Boolean(options.hasTrainingYardAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasTrainingYardAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_garrison: {
            plaster: '#EAE1D2', stone: '#76808D', timber: '#6B4628',
            roof: '#2E5B9A', cloth: '#2F6FD6', steel: '#B2BECB', brass: '#D4A24C', glow: '#FF9E2C'
        },
        crimson_vanguard: {
            plaster: '#EFE5D8', stone: '#6D737E', timber: '#593720',
            roof: '#94303C', cloth: '#C93B4B', steel: '#ADB8C4', brass: '#DCA94F', glow: '#FF9E2C'
        },
        iron_citadel: {
            plaster: '#DFE3E8', stone: '#5B6470', timber: '#4D3828',
            roof: '#3B4858', cloth: '#3B8C5A', steel: '#9BA8B7', brass: '#C99846', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_garrison;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const plinthCapH = 0.08 * S;
    const plinthTopY = plinthH + plinthCapH;
    const wallBaseY = plinthTopY - 0.02 * S;
    const wallH = 2.68 * S;
    const wallD = 3.7 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH,
        plinthCapH,
        plinthTopY,
        plinthD: 5.5 * S,
        wallW: footprintWidth * S,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: roleProfile.wallTaper || 0.93,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.55 * S,
        pitchH: 1.78 * S,
        roofThick: 0.16 * S,
        roofSag: 0.09 * S,
        roofBaseY: wallBaseY + wallH - 0.06 * S,
        gateW: 1.82 * S,
        gateH: 2.28 * S,
        gateD: 0.68 * S
    });

    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_barracks_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_barracks_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_barracks_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matSteel = makeMat('mat_barracks_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barracks_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matStraw = makeMat('mat_barracks_straw', 'secondary_trim', { color: '#D6B36A', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matGrass = makeMat('mat_barracks_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_garrison;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_plaster) matByName.mat_barracks_plaster.color.set(p.plaster);
        if (matByName.mat_barracks_timber) matByName.mat_barracks_timber.color.set(p.timber);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_cloth) matByName.mat_barracks_cloth.color.set(p.cloth);
        if (matByName.mat_barracks_steel) matByName.mat_barracks_steel.color.set(p.steel);
        if (matByName.mat_barracks_brass) matByName.mat_barracks_brass.color.set(p.brass);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.20);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.48);
        }
    });

    const clampPlinthX = (x, halfW) => clamp(x, -(L.plinthW * 0.5 - halfW - 0.06 * S), L.plinthW * 0.5 - halfW - 0.06 * S, x);
    const clampPlinthZ = (z, halfD) => clamp(z, -(L.plinthD * 0.5 - halfD - 0.06 * S), L.plinthD * 0.5 - halfD - 0.06 * S, z);

    // 1. Stepped Stone Diorama Plinth & Front Entry Steps
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('barracks_plinth_cap', makeRoundedBox(L.plinthW - 0.22 * S, L.plinthCapH + 0.02 * S, L.plinthD - 0.22 * S, 0.04 * S, 2, 2.45), matStone);
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthCap);

    const step1Z = clampPlinthZ(L.wallD * 0.5 + L.gateD + 0.16 * S, 0.22 * S);
    const step1 = makeMesh('barracks_entry_step_1', makeRoundedBox(1.66 * S, 0.12 * S, 0.42 * S, 0.025 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthTopY + 0.05 * S, step1Z);
    const step2 = makeMesh('barracks_entry_step_2', makeRoundedBox(1.88 * S, 0.08 * S, 0.30 * S, 0.02 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthTopY + 0.03 * S, clampPlinthZ(step1Z + 0.26 * S, 0.15 * S));
    animGroup.add(step1, step2);

    // 2. Main Tapered Barracks Hall, Stone Dado & Corner Buttresses
    const wallMesh = markNamedPart(makeMesh('barracks_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.72 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.45, 0.96), matStone);
    stoneDado.position.set(0, L.wallBaseY + 0.36 * S, 0);
    animGroup.add(stoneDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.08 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.88));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`barracks_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
            b.position.set(sx * (L.wallW * 0.48), L.wallBaseY + (L.wallH + 0.08 * S) * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH - 0.12 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        const rearPil = makeMesh(`barracks_rear_pilaster_${sx > 0 ? 'l' : 'r'}`, pilasterGeo, matTimber);
        rearPil.position.set(sx * (L.wallW * 0.24), L.wallBaseY + (L.wallH - 0.12 * S) * 0.5, -(L.wallD * 0.49));
        animGroup.add(rearPil);
    }
    pilasterGeo.dispose();

    const beltY = L.wallBaseY + L.wallH * 0.84;
    const beltTaper = 1 - (1 - L.wallTaper) * 0.84;
    const beltFrontBackGeo = makeRoundedBox(L.wallW * beltTaper + 0.18 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.55);
    for (const sz of [-1, 1]) {
        const bf = makeMesh(`barracks_belt_${sz > 0 ? 'f' : 'b'}`, beltFrontBackGeo, matTimber);
        bf.position.set(0, beltY, sz * (L.wallD * 0.5 * beltTaper + 0.03 * S));
        animGroup.add(bf);
    }
    beltFrontBackGeo.dispose();

    const beltSideGeo = makeRoundedBox(0.16 * S, 0.16 * S, L.wallD * beltTaper - 0.04 * S, 0.03 * S, 1, 2.55);
    for (const sx of [-1, 1]) {
        const bs = makeMesh(`barracks_belt_${sx > 0 ? 'l' : 'r'}`, beltSideGeo, matTimber);
        bs.position.set(sx * (L.wallW * 0.5 * beltTaper + 0.03 * S), beltY, 0);
        animGroup.add(bs);
    }
    beltSideGeo.dispose();

    // 3. Fortified Front Gatehouse Portico & Deep Recessed Vestibule
    const gateZ = L.wallD * 0.5 + L.gateD * 0.42;
    const gatehouse = markNamedPart(makeMesh('barracks_gatehouse', makeRoundedBox(L.gateW, L.gateH, L.gateD, 0.05 * S, 2, 2.45, 0.94), matStone));
    gatehouse.position.set(0, L.wallBaseY + L.gateH * 0.5, gateZ);
    animGroup.add(gatehouse);

    const vestibule = markNamedPart(makeMesh('barracks_vestibule', makeRecessedPanel(1.36 * S, 1.72 * S, 0.30 * S, 0.12 * S, 0.22 * S, 0.02 * S), matTimber));
    vestibule.position.set(0, L.wallBaseY + 0.88 * S, gateZ + L.gateD * 0.44);
    animGroup.add(vestibule);

    const doorPanelGeo = makeRoundedBox(0.52 * S, 1.44 * S, 0.07 * S, 0.015 * S, 1, 2.55);
    const knockerGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.065 * S, 0.035 * S], [0.035 * S, 0.055 * S], [0, 0.06 * S]], 10);
    const strapGeo = makeRoundedBox(0.44 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const doorLeaf = makeMesh(`barracks_door_${tag}`, doorPanelGeo, matTimber);
        doorLeaf.position.set(sgn * 0.28 * S, L.wallBaseY + 0.86 * S, gateZ + L.gateD * 0.44 + 0.02 * S);
        animGroup.add(doorLeaf);

        const knocker = makeMesh(`barracks_knocker_${tag}`, knockerGeo, matBrass);
        knocker.rotation.x = Math.PI * 0.5;
        knocker.position.set(sgn * 0.12 * S, L.wallBaseY + 0.88 * S, gateZ + L.gateD * 0.44 + 0.055 * S);
        animGroup.add(knocker);

        for (const [si, sy] of [[1, 0.46 * S], [2, 1.24 * S]]) {
            const strap = makeMesh(`barracks_hinge_${tag}_${si}`, strapGeo, matSteel);
            strap.position.set(sgn * 0.28 * S, L.wallBaseY + sy, gateZ + L.gateD * 0.44 + 0.055 * S);
            animGroup.add(strap);
        }
    }
    doorPanelGeo.dispose(); knockerGeo.dispose(); strapGeo.dispose();

    const porchRoof = makeMesh('barracks_gate_canopy', makeRoundedBox(L.gateW + 0.34 * S, 0.14 * S, 0.88 * S, 0.035 * S, 2, 2.4), matRoof);
    porchRoof.position.set(0, L.wallBaseY + L.gateH + 0.04 * S, gateZ + 0.18 * S);
    porchRoof.rotation.x = 0.22;
    animGroup.add(porchRoof);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `gate_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.gateW * 0.42), L.wallBaseY + L.gateH - 0.48 * S, gateZ + L.gateD * 0.45],
            [sgn * (L.gateW * 0.42), L.wallBaseY + L.gateH - 0.04 * S, gateZ + 0.52 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lintelPlaque = makeMesh('barracks_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matBrass);
    lintelPlaque.position.set(0, L.wallBaseY + L.gateH - 0.26 * S, gateZ + L.gateD * 0.5 + 0.03 * S);
    animGroup.add(lintelPlaque);

    const crestDecalMat = makeCanvasDecal('mat_barracks_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('barracks_crest_decal', lintelPlaque, crestDecalMat, [0.46 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Dual Roof Structure (`flared_garrison` vs `fortified_battlement`)
    let roofColliderTarget = null;
    let roofMountY = L.roofBaseY + L.pitchH + 0.20 * S;

    if (roofStyle === 'flared_garrison') {
        const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);
        roofColliderTarget = roofMesh;

        const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.07 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.04 * S], [0.06 * S, 0.18 * S], [0.09 * S, 0.26 * S], [0.02 * S, 0.42 * S], [0, 0.46 * S]], 10);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`barracks_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(sgn * (L.roofW * 0.46), L.roofBaseY + L.pitchH + 0.14 * S, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const gHalfD = L.wallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const dormerW = 1.65 * S;
        const dormerH = 0.56 * S;
        const dormerD = 1.15 * S;
        const dormerY = L.roofBaseY + L.pitchH - 0.12 * S;
        const dormerBody = markNamedPart(makeMesh('barracks_roof_dormer', makeRoundedBox(dormerW, dormerH, dormerD, 0.04 * S, 2, 2.5), matTimber));
        dormerBody.position.set(0, dormerY, 0);
        const dormerCap = makeMesh('barracks_dormer_cap', makeFlaredRoof(dormerW + 0.34 * S, 0.48 * S, dormerD + 0.32 * S, 0.09 * S, 0.03 * S, { ridgeAxis: 'x' }), matRoof);
        dormerCap.position.set(0, dormerY + dormerH * 0.46, 0);
        animGroup.add(dormerBody, dormerCap);

        const dormerSlitGeo = makeRoundedBox(1.18 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.6);
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`barracks_dormer_glow_${sz > 0 ? 'f' : 'b'}`, dormerSlitGeo, matGlow, false);
            slit.position.set(0, dormerY + 0.04 * S, sz * (dormerD * 0.5 + 0.01 * S));
            animGroup.add(slit);
        }
        dormerSlitGeo.dispose();
        roofMountY = dormerY + dormerH * 0.46 + 0.54 * S;
    } else {
        const deckW = L.wallW + 0.28 * S;
        const deckD = L.wallD + 0.28 * S;
        const deckH = 0.26 * S;
        const roofDeck = markNamedPart(makeMesh('barracks_battlement_deck', makeRoundedBox(deckW, deckH, deckD, 0.05 * S, 2, 2.45), matStone));
        roofDeck.position.set(0, L.roofBaseY + deckH * 0.5, 0);
        animGroup.add(roofDeck);
        roofColliderTarget = roofDeck;

        const innerRoof = makeMesh('barracks_armored_cap', makeRoundedBox(L.wallW - 0.48 * S, 0.46 * S, L.wallD - 0.48 * S, 0.06 * S, 2, 2.45, 0.88), matRoof);
        innerRoof.position.set(0, L.roofBaseY + deckH + 0.21 * S, 0);
        animGroup.add(innerRoof);

        const skylightSlitGeo = makeRoundedBox(L.wallW * 0.46, 0.18 * S, 0.05 * S, 0.01 * S, 1, 2.6);
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`barracks_skylight_glow_${sz > 0 ? 'f' : 'b'}`, skylightSlitGeo, matGlow, false);
            slit.position.set(0, L.roofBaseY + deckH + 0.22 * S, sz * ((L.wallD - 0.48 * S) * 0.48));
            animGroup.add(slit);
        }
        skylightSlitGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.48 * S, 0.26 * S, 0.035 * S, 2, 2.5));
        const merlonCountX = 4;
        for (const sz of [-1, 1]) {
            for (let i = 0; i < merlonCountX; i++) {
                const mx = -deckW * 0.36 + (i / (merlonCountX - 1)) * deckW * 0.72;
                const m = makeMesh(`barracks_merlon_${sz > 0 ? 'f' : 'b'}_${i + 1}`, merlonGeo, matStone);
                m.position.set(mx, L.roofBaseY + deckH + 0.22 * S, sz * (deckD * 0.5 - 0.16 * S));
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        const sideMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.48 * S, 0.56 * S, 0.035 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            for (const [mi, mz] of [[1, -deckD * 0.22], [2, deckD * 0.22]]) {
                const sm = makeMesh(`barracks_merlon_${sx > 0 ? 'l' : 'r'}_${mi}`, sideMerlonGeo, matStone);
                sm.position.set(sx * (deckW * 0.5 - 0.16 * S), L.roofBaseY + deckH + 0.22 * S, mz);
                animGroup.add(sm);
            }
        }
        sideMerlonGeo.dispose();

        const cornerCapGeo = makeRoundedBox(0.46 * S, 0.62 * S, 0.46 * S, 0.04 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cc = makeMesh(`barracks_corner_bastion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matSteel);
                cc.position.set(sx * (deckW * 0.5 - 0.12 * S), L.roofBaseY + deckH + 0.28 * S, sz * (deckD * 0.5 - 0.12 * S));
                animGroup.add(cc);
            }
        }
        cornerCapGeo.dispose();
        roofMountY = L.roofBaseY + deckH + 0.46 * S;
    }

    // 5. Armored Garrison Windows (Front Flanks, Sides & Rear)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionGeo = makeRoundedBox(0.05 * S, 0.66 * S, 0.05 * S, 0.008 * S, 1, 2.6);

    const winY = L.wallBaseY + 1.50 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winPlacements = [
        [1, L.wallW * 0.31, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -L.wallW * 0.31, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [3, 0, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.03 * S, -0.45 * S, Math.PI * 0.5, -slopeX],
        [5, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.65 * S, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const wm = makeMesh(`barracks_win_bar_${wi}`, mullionGeo, matSteel);
        wm.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);

        const ws = makeMesh(`barracks_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + nx * 0.04 * S, winY - 0.44 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); mullionGeo.dispose();

    // 6. Back-3/4 Supply Crates, Barrel & Ground Foliage Tufts (Clamped Inside Plinth)
    const rearCrateZ = clampPlinthZ(-(L.wallD * 0.5 + 0.34 * S), 0.28 * S);
    const crate1 = makeMesh('barracks_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matTimber);
    crate1.position.set(clampPlinthX(-0.92 * S, 0.28 * S), L.plinthTopY + 0.25 * S, rearCrateZ);
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('barracks_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.42 * S, 0.025 * S, 2, 2.5)), matTimber);
    crate2.position.set(clampPlinthX(-0.88 * S, 0.21 * S), L.plinthTopY + 0.69 * S, rearCrateZ + 0.02 * S);
    crate2.rotation.y = -0.22;
    animGroup.add(crate1, crate2);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0.01 * S], [0.25 * S, 0.26 * S], [0.25 * S, 0.44 * S], [0.20 * S, 0.68 * S], [0, 0.69 * S]
    ], 12);
    const barrel = makeMesh('barracks_supply_barrel', barrelGeo, matTimber);
    barrel.position.set(clampPlinthX(0.95 * S, 0.26 * S), L.plinthTopY - 0.01 * S, rearCrateZ);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, clampPlinthX(-L.wallW * 0.5 - 0.24 * S, 0.32 * S), clampPlinthZ(-L.wallD * 0.36, 0.30 * S)],
        [2, clampPlinthX(L.wallW * 0.5 + 0.24 * S, 0.32 * S), clampPlinthZ(-L.wallD * 0.28, 0.30 * S)]
    ]) {
        const bush = makeMesh(`barracks_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthTopY + 0.14 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Hero Asymmetry & Training Yard Props (`hasTrainingYardAndBanner`)
    if (hasTrainingYardAndBanner) {
        // Asymmetric Stone Watch-Chimney / Signal Brazier Belfry on Left-Rear Roof
        const belfryX = -L.wallW * 0.30;
        const belfryZ = -L.wallD * 0.22;
        const belfryH = L.wallH + L.pitchH + 0.55 * S;
        const belfryShaft = markNamedPart(makeMesh('barracks_signal_tower', makeRoundedBox(0.76 * S, belfryH, 0.76 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        belfryShaft.position.set(belfryX, L.wallBaseY + belfryH * 0.5, belfryZ);
        const belfryCap = makeMesh('barracks_signal_cap', makeRoundedBox(0.94 * S, 0.18 * S, 0.94 * S, 0.04 * S, 2, 2.5), matStone);
        belfryCap.position.set(belfryX, L.wallBaseY + belfryH + 0.06 * S, belfryZ);
        const belfryEmber = makeMesh('barracks_signal_flame', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }), matGlow, false);
        belfryEmber.position.set(belfryX, L.wallBaseY + belfryH + 0.28 * S, belfryZ);
        animGroup.add(belfryShaft, belfryCap, belfryEmber);

        // Tall Faction Banner Mast + Skinned Swaying Pennant (Front-Left Plinth)
        const mastX = clampPlinthX(L.wallW * 0.48 + 0.22 * S, 0.20 * S);
        const mastZ = clampPlinthZ(L.wallD * 0.5 + 0.42 * S, 0.20 * S);
        const mastH = 3.85 * S;
        const mastBase = makeMesh('banner_mast_base', makeRoundedBox(0.36 * S, 0.26 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStone);
        mastBase.position.set(mastX, L.plinthTopY + 0.12 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween('banner_mast_pole', [mastX, L.plinthTopY + 0.18 * S, mastZ], [mastX, L.plinthTopY + mastH, mastZ], [0.055 * S, 0.04 * S], matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [mastX - 0.38 * S, L.plinthTopY + mastH - 0.22 * S, mastZ + 0.06 * S], [mastX + 0.38 * S, L.plinthTopY + mastH - 0.22 * S, mastZ + 0.06 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

        const flagGeo = makeSubdividedSheet(0.64 * S, 1.48 * S, 0.02 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('flag_banner', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(mastX, L.plinthTopY + mastH - 0.24 * S, mastZ + 0.08 * S);
        flagRig.mesh.receiveShadow = false;

        // Training Yard Weapon & Shield Rack (Front-Right Plinth)
        const rackX = clampPlinthX(-L.wallW * 0.38, 0.56 * S);
        const rackZ = clampPlinthZ(L.wallD * 0.5 + 0.44 * S, 0.30 * S);
        for (const sgn of [-1, 1]) {
            const legX = rackX + sgn * 0.42 * S;
            makeStrutBetween(`rack_post_${sgn > 0 ? 'l' : 'r'}_f`, [legX, L.plinthTopY, rackZ + 0.16 * S], [legX, L.plinthTopY + 0.96 * S, rackZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`rack_post_${sgn > 0 ? 'l' : 'r'}_b`, [legX, L.plinthTopY, rackZ - 0.16 * S], [legX, L.plinthTopY + 0.96 * S, rackZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('rack_top_rail', [rackX - 0.50 * S, L.plinthTopY + 0.88 * S, rackZ], [rackX + 0.50 * S, L.plinthTopY + 0.88 * S, rackZ], 0.032 * S, matTimber, { parent: animGroup, embed: 0.015 * S });

        const spearBladeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.08 * S], [0.025 * S, 0.24 * S], [0, 0.32 * S]], 8);
        for (const [si, sx] of [[1, -0.22 * S], [2, 0.04 * S]]) {
            makeStrutBetween(`rack_spear_shaft_${si}`, [rackX + sx, L.plinthTopY, rackZ + 0.08 * S], [rackX + sx, L.plinthTopY + 1.24 * S, rackZ - 0.04 * S], 0.018 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            const tip = makeMesh(`rack_spear_tip_${si}`, spearBladeGeo, matSteel);
            tip.position.set(rackX + sx, L.plinthTopY + 1.22 * S, rackZ - 0.04 * S);
            animGroup.add(tip);
        }
        spearBladeGeo.dispose();

        const bucklerGeo = makeLatheProfile([[0, 0], [0.24 * S, 0.02 * S], [0.25 * S, 0.06 * S], [0.10 * S, 0.09 * S], [0, 0.11 * S]], 14);
        const buckler = makeMesh('rack_shield_buckler', bucklerGeo, matBrass);
        buckler.position.set(rackX + 0.26 * S, L.plinthTopY + 0.44 * S, rackZ + 0.14 * S);
        buckler.rotation.set(Math.PI * 0.42, 0.15, 0);
        animGroup.add(buckler);
        bucklerGeo.dispose();

        // Infantry Straw Training Dummy (Front-Left-Mid Plinth)
        const dummyX = clampPlinthX(L.wallW * 0.32, 0.40 * S);
        const dummyZ = clampPlinthZ(L.wallD * 0.5 + 0.54 * S, 0.32 * S);
        makeStrutBetween('dummy_post', [dummyX, L.plinthTopY, dummyZ], [dummyX, L.plinthTopY + 1.38 * S, dummyZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('dummy_arms', [dummyX - 0.38 * S, L.plinthTopY + 0.96 * S, dummyZ], [dummyX + 0.38 * S, L.plinthTopY + 0.96 * S, dummyZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        const dummyTorso = markNamedPart(makeMesh('training_dummy_torso', makeRoundedBox(0.36 * S, 0.54 * S, 0.28 * S, 0.07 * S, 2, 2.35, 0.90), matStraw));
        dummyTorso.position.set(dummyX, L.plinthTopY + 0.88 * S, dummyZ);
        const dummyHead = makeMesh('training_dummy_head', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 }), matStraw);
        dummyHead.position.set(dummyX, L.plinthTopY + 1.34 * S, dummyZ);
        animGroup.add(dummyTorso, dummyHead);

        // Twin Gate Braziers (Clamped Strictly Inside Plinth)
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.14 * S], [0.24 * S, 0.20 * S], [0.18 * S, 0.20 * S], [0.12 * S, 0.12 * S], [0, 0.12 * S]
        ], 12);
        const brazierZ = clampPlinthZ(gateZ + L.gateD * 0.5 + 0.26 * S, 0.24 * S);
        for (const sgn of [-1, 1]) {
            const bx = clampPlinthX(sgn * 1.12 * S, 0.24 * S);
            const ped = makeMesh(`gate_brazier_ped_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.52 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.88), matStone);
            ped.position.set(bx, L.plinthTopY + 0.25 * S, brazierZ);
            const bowl = makeMesh(`gate_brazier_bowl_${sgn > 0 ? 'l' : 'r'}`, brazierBowlGeo, matSteel);
            bowl.position.set(bx, L.plinthTopY + 0.49 * S, brazierZ);
            const coal = makeMesh(`gate_brazier_ember_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.85 }), matGlow, false);
            coal.position.set(bx, L.plinthTopY + 0.67 * S, brazierZ);
            animGroup.add(ped, bowl, coal);
        }
        brazierBowlGeo.dispose();
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, clampPlinthZ(step1Z + 0.35 * S, 0.05 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.31, L.wallBaseY + 1.02 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_barracks_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofColliderTarget) {
        addAutoCollider(roofColliderTarget, { name: 'col_barracks_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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