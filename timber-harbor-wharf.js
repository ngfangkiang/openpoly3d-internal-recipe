// Asset: timber_harbor_wharf | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature maritime diorama
// Blueprint: Stylized water plinth + rear stone seawall + 8 tarred pilings & plank boardwalk + asymmetric flared-roof boathouse + harbor jib crane & lantern post

export const meta = {
    id: 'timber_harbor_wharf',
    name: 'Timber Harbor Wharf',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['wharf', 'harbor', 'pier', 'dock', 'maritime', 'pirate', 'timber', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'crimson_corsair', 'navy_admiralty'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wharfWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasCraneAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Oak Wharf', values: { colorway: 'weathered_oak', accentColor: '', wharfWidth: 4.6, hasCraneAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fishing Jetty', values: { colorway: 'weathered_oak', accentColor: '', wharfWidth: 4.0, hasCraneAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Admiralty Quay', values: { colorway: 'navy_admiralty', accentColor: '', wharfWidth: 5.2, hasCraneAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Cove', values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', wharfWidth: 4.9, hasCraneAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Pier', values: { colorway: 'crimson_corsair', accentColor: '#FFBE42', wharfWidth: 4.9, hasCraneAndSign: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_cargo_rowboat', 'harbor_lighthouse_tower', 'pirate_treasure_crate_stack', 'maritime_tavern_boathouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'crimson_corsair', 'navy_admiralty'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wharfWidth = clamp(options.wharfWidth, 4.0, 5.2, 4.6);
    const hasCraneAndSign = options.hasCraneAndSign !== undefined ? Boolean(options.hasCraneAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wharfWidth, hasCraneAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: {
            timber: '#966942', darkTimber: '#5C3C24', roof: '#3B5868', cloth: '#C9424B',
            stone: '#737B86', water: '#2A7F94', foam: '#DDF2F6', rope: '#C8A878', glow: '#FF9E2C'
        },
        crimson_corsair: {
            timber: '#8C5E3A', darkTimber: '#4F311D', roof: '#8B343E', cloth: '#D9A441',
            stone: '#6B7079', water: '#24738A', foam: '#D8EEF2', rope: '#C9AA7A', glow: '#FF9E2C'
        },
        navy_admiralty: {
            timber: '#9E734B', darkTimber: '#543A24', roof: '#2E4A6E', cloth: '#D6483B',
            stone: '#7E8690', water: '#2D869C', foam: '#E4F5F8', rope: '#D1B58A', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (wharfWidth + 0.95) * S,
        plinthD: 4.55 * S,
        waterH: 0.24 * S,
        deckW: wharfWidth * S,
        deckD: 3.45 * S,
        deckY: 0.84 * S,
        plankThick: 0.11 * S,
        deckTopY: 0.95 * S,
        seawallH: 1.06 * S,
        seawallD: 0.92 * S,
        seawallZ: -1.62 * S,
        shackW: Math.min(2.15, wharfWidth * 0.44) * S,
        shackH: 1.92 * S,
        shackD: 1.88 * S,
        shackX: -(wharfWidth * 0.25) * S,
        shackZ: -0.64 * S,
        shackRoofW: (Math.min(2.15, wharfWidth * 0.44) + 0.56) * S,
        shackRoofD: 2.48 * S,
        shackPitchH: 1.18 * S,
        roofThick: 0.13 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        rPiling: 0.145 * S,
        rBarrel: 0.22 * S,
        barrelH: 0.58 * S,
        rBuoy: 0.22 * S,
        hasCraneAndSign: hasCraneAndSign ? 1 : 0
    });

    const matWater = makeMat('mat_wharf_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12 });
    const matFoam = makeMat('mat_wharf_foam', 'primary_surface', { color: pal.foam, roughness: 0.42, metalness: 0.04 });
    const matStone = makeMat('mat_wharf_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_wharf_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_wharf_dark_timber', 'wood_natural', { color: pal.darkTimber, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_wharf_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_wharf_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_wharf_cream', 'secondary_trim', { color: '#F3EAD8', roughness: 0.76, metalness: 0.02 });
    const matRope = makeMat('mat_wharf_rope', 'secondary_trim', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_wharf_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wharf_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_wharf_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wharf_timber) matByName.mat_wharf_timber.color.set(p.timber);
        if (matByName.mat_wharf_dark_timber) matByName.mat_wharf_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_wharf_roof) matByName.mat_wharf_roof.color.set(p.roof);
        if (matByName.mat_wharf_cloth) matByName.mat_wharf_cloth.color.set(p.cloth);
        if (matByName.mat_wharf_stone) matByName.mat_wharf_stone.color.set(p.stone);
        if (matByName.mat_wharf_water) matByName.mat_wharf_water.color.set(p.water);
        if (matByName.mat_wharf_lantern_glow) {
            matByName.mat_wharf_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_wharf_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_wharf_lantern_glow, g, 1.55);
        }
    });

    const waterBase = markNamedPart(makeMesh('wharf_water_base', makeRoundedBox(L.plinthW, L.waterH, L.plinthD, 0.10 * S, 2, 2.35), matWater));
    waterBase.position.set(0, L.waterH * 0.5, 0);
    animGroup.add(waterBase);

    const seawallQuay = markNamedPart(makeMesh('wharf_seawall_quay', makeRoundedBox(L.plinthW - 0.14 * S, L.seawallH, L.seawallD, 0.06 * S, 2, 2.45, 0.94), matStone));
    seawallQuay.position.set(0, L.seawallH * 0.5 + 0.02 * S, L.seawallZ);
    animGroup.add(seawallQuay);

    const capCount = 5;
    const capSpan = (L.plinthW - 0.34 * S) / capCount;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSpan - 0.04 * S, 0.14 * S, L.seawallD + 0.08 * S, 0.03 * S, 2, 2.5));
    for (let i = 0; i < capCount; i++) {
        const cx = -(L.plinthW - 0.34 * S) * 0.5 + (i + 0.5) * capSpan;
        const cap = makeMesh(`seawall_capstone_${i + 1}`, capGeo, matStone);
        cap.position.set(cx, L.seawallH + 0.05 * S, L.seawallZ);
        cap.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(cap);
    }
    capGeo.dispose();

    const foamStrip = makeMesh('wharf_water_foam_strip', makeRoundedBox(L.plinthW - 0.24 * S, 0.05 * S, 0.18 * S, 0.02 * S, 2, 2.2), matFoam, false);
    foamStrip.position.set(0, L.waterH + 0.01 * S, L.seawallZ + L.seawallD * 0.5 + 0.06 * S);
    animGroup.add(foamStrip);

    const deckCenterZ = 0.24 * S;
    const deckSub = makeMesh('wharf_deck_subframe', makeRoundedBox(L.deckW - 0.14 * S, 0.16 * S, L.deckD - 0.14 * S, 0.03 * S, 1, 2.5), matDarkTimber);
    deckSub.position.set(0, L.deckY - 0.07 * S, deckCenterZ);
    animGroup.add(deckSub);

    const girderZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, L.deckD + 0.06 * S, 0.03 * S, 1, 2.5));
    for (const [gi, gx] of [-L.deckW * 0.44, 0, L.deckW * 0.44].entries()) {
        const g = makeMesh(`deck_girder_${gi + 1}`, girderZGeo, matDarkTimber);
        g.position.set(gx, L.deckY - 0.12 * S, deckCenterZ);
        animGroup.add(g);
    }
    girderZGeo.dispose();

    const plankCount = 10;
    const plankDepth = (L.deckD - 0.10 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, L.plankThick, plankDepth - 0.03 * S, 0.025 * S, 2, 2.45));
    for (let i = 0; i < plankCount; i++) {
        const pz = deckCenterZ - L.deckD * 0.5 + 0.05 * S + (i + 0.5) * plankDepth;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matDarkTimber : matTimber);
        plank.position.set((rand() - 0.5) * 0.04 * S, L.deckY + L.plankThick * 0.5 + (rand() - 0.5) * 0.012 * S, pz);
        plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.015, (rand() - 0.5) * 0.025);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const rubFront = makeMesh('wharf_rub_rail_front', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.10 * S, 0.16 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matDarkTimber);
    rubFront.position.set(0, L.deckY + 0.06 * S, deckCenterZ + L.deckD * 0.5 + 0.02 * S);
    animGroup.add(rubFront);

    const pilingCoords = [
        { id: 'f_l', x: -L.deckW * 0.45, z: deckCenterZ + L.deckD * 0.45, h: L.deckTopY + 0.62 * S, hasRope: true },
        { id: 'f_c', x: 0.08 * S, z: deckCenterZ + L.deckD * 0.45, h: L.deckTopY + 0.42 * S, hasRope: false },
        { id: 'f_r', x: L.deckW * 0.45, z: deckCenterZ + L.deckD * 0.45, h: L.deckTopY + 0.58 * S, hasRope: true },
        { id: 'm_l', x: -L.deckW * 0.45, z: deckCenterZ - 0.05 * S, h: L.deckTopY + 0.46 * S, hasRope: false },
        { id: 'm_r', x: L.deckW * 0.45, z: deckCenterZ - 0.05 * S, h: L.deckTopY + 0.48 * S, hasRope: false },
        { id: 'b_l', x: -L.deckW * 0.44, z: deckCenterZ - L.deckD * 0.36, h: L.deckTopY + 0.08 * S, hasRope: false },
        { id: 'b_r', x: L.deckW * 0.44, z: deckCenterZ - L.deckD * 0.36, h: L.deckTopY + 0.08 * S, hasRope: false }
    ];
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPiling * 1.18, 0], [L.rPiling * 1.24, 0.06 * S], [L.rPiling * 1.16, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const ropeCoilGeo = makeLatheProfile([
        [L.rPiling * 0.96, 0], [L.rPiling * 1.32, 0.02 * S], [L.rPiling * 1.38, 0.08 * S],
        [L.rPiling * 1.30, 0.14 * S], [L.rPiling * 1.36, 0.20 * S], [L.rPiling * 1.28, 0.25 * S], [L.rPiling * 0.96, 0.26 * S]
    ], 12);

    for (const p of pilingCoords) {
        const pilGeo = makeLatheProfile([
            [0, 0], [L.rPiling * 1.12, 0], [L.rPiling * 1.04, p.h * 0.45],
            [L.rPiling * 0.94, p.h - 0.04 * S], [L.rPiling * 0.78, p.h], [0, p.h]
        ], 10);
        const pil = markNamedPart(makeMesh(`wharf_piling_${p.id}`, pilGeo, matDarkTimber));
        pil.position.set(p.x, 0.04 * S, p.z);
        pil.rotation.set((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.03);
        animGroup.add(pil);

        const collar = makeMesh(`piling_water_collar_${p.id}`, collarGeo, matStone);
        collar.position.set(p.x, L.waterH - 0.02 * S, p.z);
        animGroup.add(collar);

        if (p.hasRope) {
            const rope = makeMesh(`piling_rope_coil_${p.id}`, ropeCoilGeo, matRope);
            rope.position.set(p.x, L.deckTopY + 0.12 * S, p.z);
            animGroup.add(rope);
        }
    }
    collarGeo.dispose();
    ropeCoilGeo.dispose();

    const frontZ = deckCenterZ + L.deckD * 0.45;
    makeStrutBetween('piling_brace_fl', [-L.deckW * 0.45, L.waterH + 0.08 * S, frontZ], [0.08 * S, L.deckY - 0.08 * S, frontZ], 0.048 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('piling_brace_fr', [L.deckW * 0.45, L.waterH + 0.08 * S, frontZ], [0.08 * S, L.deckY - 0.08 * S, frontZ], 0.048 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S });

    const stepX = 0.85 * S;
    const stepZ = deckCenterZ + L.deckD * 0.5 + 0.20 * S;
    const stepLower = makeMesh('wharf_boarding_step', makeRoundedBox(0.92 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.45), matTimber);
    stepLower.position.set(stepX, L.deckY * 0.56, stepZ);
    animGroup.add(stepLower);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`step_stringer_${sgn > 0 ? 'l' : 'r'}`, [stepX + sgn * 0.36 * S, L.waterH + 0.02 * S, stepZ + 0.08 * S], [stepX + sgn * 0.36 * S, L.deckY, deckCenterZ + L.deckD * 0.44], 0.045 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const shackBaseY = L.deckTopY - 0.02 * S;
    const shackWalls = markNamedPart(makeMesh('boathouse_walls', makeRoundedBox(L.shackW, L.shackH, L.shackD, 0.06 * S, 2, 2.45, 0.93), matTimber));
    shackWalls.position.set(L.shackX, shackBaseY + L.shackH * 0.5, L.shackZ);
    animGroup.add(shackWalls);

    const shackPlinth = makeMesh('boathouse_base_trim', makeRoundedBox(L.shackW + 0.08 * S, 0.24 * S, L.shackD + 0.08 * S, 0.04 * S, 2, 2.5), matDarkTimber);
    shackPlinth.position.set(L.shackX, shackBaseY + 0.12 * S, L.shackZ);
    animGroup.add(shackPlinth);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shackH + 0.04 * S, 0.16 * S, 0.025 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`boathouse_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkTimber);
            cp.position.set(L.shackX + sx * (L.shackW * 0.47), shackBaseY + L.shackH * 0.5, L.shackZ + sz * (L.shackD * 0.47));
            animGroup.add(cp);
        }
    }
    postGeo.dispose();

    const roofBaseY = shackBaseY + L.shackH - 0.05 * S;
    const shackRoof = markNamedPart(makeMesh('boathouse_flared_roof', makeFlaredRoof(L.shackRoofW, L.shackPitchH, L.shackRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    shackRoof.position.set(L.shackX, roofBaseY, L.shackZ);
    animGroup.add(shackRoof);

    const ridgeBeam = makeMesh('boathouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.shackRoofW + 0.14 * S, 0.18 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matDarkTimber);
    ridgeBeam.position.set(L.shackX, roofBaseY + L.shackPitchH + 0.04 * S, L.shackZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.shackD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.shackW * 0.46, gz, L.shackRoofW, L.shackPitchH, L.shackRoofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`boathouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(L.shackX + sgn * (L.shackW * 0.44), roofBaseY, L.shackZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const shackDoor = markNamedPart(makeMesh('boathouse_front_door', makeRecessedPanel(0.84 * S, 1.38 * S, 0.22 * S, 0.08 * S, 0.16 * S, 0.018 * S), matDarkTimber));
    shackDoor.position.set(L.shackX + 0.22 * S, shackBaseY + 0.69 * S, L.shackZ + L.shackD * 0.5 + 0.03 * S);
    animGroup.add(shackDoor);

    const awning = markNamedPart(makeMesh('boathouse_canvas_awning', makeRoundedBox(1.22 * S, 0.10 * S, 0.62 * S, 0.03 * S, 2, 2.35), matCloth));
    awning.position.set(L.shackX + 0.22 * S, shackBaseY + 1.56 * S, L.shackZ + L.shackD * 0.5 + 0.30 * S);
    awning.rotation.x = 0.28;
    animGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [L.shackX + 0.22 * S + sgn * 0.48 * S, shackBaseY + 1.18 * S, L.shackZ + L.shackD * 0.5], [L.shackX + 0.22 * S + sgn * 0.48 * S, shackBaseY + 1.48 * S, L.shackZ + L.shackD * 0.5 + 0.52 * S], 0.035 * S, matDarkTimber, { parent: animGroup, embed: 0.025 * S });
    }

    const plaqueDisc = makeMesh('boathouse_compass_plaque', makeRoundedBox(0.50 * S, 0.50 * S, 0.08 * S, 0.22 * S, 2, 2.2), matDarkTimber);
    plaqueDisc.position.set(L.shackX - 0.52 * S, shackBaseY + 1.46 * S, L.shackZ + L.shackD * 0.5 + 0.02 * S);
    animGroup.add(plaqueDisc);
    const compassMat = makeCanvasDecal('mat_wharf_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkTimber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('boathouse_compass_emblem', plaqueDisc, compassMat, [0.40 * S, 0.40 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.58 * S, 0.62 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
    const winGlassGeo = makeRoundedBox(0.42 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winY = shackBaseY + 1.06 * S;
    const taperWin = 1 - 0.07 * ((winY - shackBaseY) / L.shackH);
    for (const [wi, wx, wz, ry] of [
        [1, L.shackX + L.shackW * 0.5 * taperWin + 0.02 * S, L.shackZ + 0.08 * S, Math.PI * 0.5],
        [2, L.shackX - 0.08 * S, L.shackZ - (L.shackD * 0.5 * taperWin + 0.02 * S), Math.PI]
    ]) {
        const wf = makeMesh(`boathouse_win_frame_${wi}`, winFrameGeo, matDarkTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`boathouse_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    const buoyPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        buoyPts.push([Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0]);
    }
    const lifebuoy = makeMesh('boathouse_lifebuoy', makeTaperedTube(buoyPts, 0.068 * S, 18, 8, { closed: true }), matCloth);
    lifebuoy.position.set(L.shackX - 0.52 * S, shackBaseY + 0.78 * S, L.shackZ + L.shackD * 0.5 + 0.06 * S);
    animGroup.add(lifebuoy);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        const band = makeMesh(`lifebuoy_band_${k + 1}`, makeRoundedBox(0.08 * S, 0.145 * S, 0.145 * S, 0.02 * S, 1, 2.5), matCream);
        band.position.set(lifebuoy.position.x + Math.cos(ang) * L.rBuoy, lifebuoy.position.y + Math.sin(ang) * L.rBuoy, lifebuoy.position.z);
        band.rotation.z = ang;
        animGroup.add(band);
    }

    const lanternX = -L.deckW * 0.42;
    const lanternZ = deckCenterZ + L.deckD * 0.22;
    const lanternPostH = 2.08 * S;
    const lanternPost = markNamedPart(makeMesh('harbor_lantern_post', makeRoundedBox(0.14 * S, lanternPostH, 0.14 * S, 0.03 * S, 2, 2.5, 0.88), matDarkTimber));
    lanternPost.position.set(lanternX, L.deckTopY + lanternPostH * 0.5 - 0.02 * S, lanternZ);
    animGroup.add(lanternPost);
    const armTopY = L.deckTopY + lanternPostH - 0.14 * S;
    makeStrutBetween('lantern_gallows_arm', [lanternX, armTopY, lanternZ], [lanternX + 0.52 * S, armTopY, lanternZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_gallows_brace', [lanternX, armTopY - 0.36 * S, lanternZ], [lanternX + 0.34 * S, armTopY, lanternZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const lx = lanternX + 0.46 * S;
    makeStrutBetween('lantern_hanger_link', [lx, armTopY, lanternZ], [lx, armTopY - 0.14 * S, lanternZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lCap = makeMesh('harbor_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.10 * S, 0.10 * S], [0, 0.14 * S]], 8), matBrass);
    lCap.position.set(lx, armTopY - 0.24 * S, lanternZ);
    const lCore = markNamedPart(makeMesh('harbor_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.2), matGlow, false));
    lCore.position.set(lx, armTopY - 0.35 * S, lanternZ);
    const lBase = makeMesh('harbor_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matBrass);
    lBase.position.set(lx, armTopY - 0.48 * S, lanternZ);
    animGroup.add(lCap, lCore, lBase);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, L.barrelH * 0.32],
        [L.rBarrel, L.barrelH * 0.68], [L.rBarrel * 0.84, L.barrelH], [0, L.barrelH]
    ], 12);
    const hoopGeo = makeLatheProfile([
        [L.rBarrel * 0.90, 0], [L.rBarrel * 1.03, 0], [L.rBarrel * 1.03, 0.045 * S], [L.rBarrel * 0.90, 0.045 * S]
    ], 12);
    const barrelPositions = [
        [L.shackX + L.shackW * 0.5 + 0.34 * S, L.deckTopY - 0.015 * S, L.shackZ - 0.34 * S],
        [L.shackX + L.shackW * 0.5 + 0.78 * S, L.deckTopY - 0.015 * S, L.shackZ - 0.16 * S]
    ];
    for (const [bi, [bx, by, bz]] of barrelPositions.entries()) {
        const brl = makeMesh(`wharf_barrel_${bi + 1}`, barrelGeo, matTimber);
        brl.position.set(bx, by, bz);
        animGroup.add(brl);
        for (const hy of [0.12 * S, 0.42 * S]) {
            const hp = makeMesh(`wharf_barrel_hoop_${bi + 1}_${hy > 0.2 * S ? 't' : 'b'}`, hoopGeo, matIron);
            hp.position.set(bx, by + hy, bz);
            animGroup.add(hp);
        }
    }
    barrelGeo.dispose();
    hoopGeo.dispose();

    const deckCrate = makeMesh('wharf_deck_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.56 * S, 0.04 * S, 2, 2.5)), matTimber);
    deckCrate.position.set(L.shackX + L.shackW * 0.5 + 0.42 * S, L.deckTopY + 0.245 * S, L.shackZ + 0.36 * S);
    deckCrate.rotation.y = 0.22;
    animGroup.add(deckCrate);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.12 * S, 0.025 * S, 1, 2.5));
    const cleatBaseGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const [ci, cx] of [-0.55 * S, 1.45 * S].entries()) {
        const cb = makeMesh(`mooring_cleat_base_${ci + 1}`, cleatBaseGeo, matIron);
        cb.position.set(cx, L.deckTopY + 0.06 * S, deckCenterZ + L.deckD * 0.42);
        const ct = makeMesh(`mooring_cleat_top_${ci + 1}`, cleatGeo, matIron);
        ct.position.set(cx, L.deckTopY + 0.14 * S, deckCenterZ + L.deckD * 0.42);
        animGroup.add(cb, ct);
    }
    cleatGeo.dispose();
    cleatBaseGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.05 });
    const shoreRock = makeMesh('seawall_corner_boulder', bushGeo, matStone);
    shoreRock.position.set(L.plinthW * 0.34, L.seawallH + 0.18 * S, L.seawallZ - 0.12 * S);
    animGroup.add(shoreRock);
    bushGeo.dispose();

    const craneNodes = [];
    if (hasCraneAndSign) {
        const craneX = L.deckW * 0.34;
        const craneZ = deckCenterZ - 0.22 * S;
        const mastH = 2.48 * S;
        const craneBase = makeMesh('crane_pedestal', makeRoundedBox(0.56 * S, 0.26 * S, 0.56 * S, 0.04 * S, 2, 2.5), matIron);
        craneBase.position.set(craneX, L.deckTopY + 0.11 * S, craneZ);
        const craneMast = markNamedPart(makeMesh('crane_timber_mast', makeRoundedBox(0.22 * S, mastH, 0.22 * S, 0.04 * S, 2, 2.5, 0.88), matDarkTimber));
        craneMast.position.set(craneX, L.deckTopY + mastH * 0.5 + 0.04 * S, craneZ);
        animGroup.add(craneBase, craneMast);
        craneNodes.push(craneBase, craneMast);

        const boomStart = [craneX, L.deckTopY + 1.56 * S, craneZ];
        const boomTip = [craneX - 0.22 * S, L.deckTopY + 2.68 * S, craneZ + 1.24 * S];
        const craneBoom = markNamedPart(makeStrutBetween('crane_jib_boom', boomStart, boomTip, [0.095 * S, 0.072 * S], matTimber, { parent: animGroup, embed: 0.04 * S }));
        const craneTie = makeStrutBetween('crane_top_tie', [craneX, L.deckTopY + mastH - 0.08 * S, craneZ], boomTip, 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        craneNodes.push(craneBoom, craneTie);

        const winchDrum = makeMesh('crane_winch_drum', makeLatheProfile([[0, -0.14 * S], [0.13 * S, -0.14 * S], [0.13 * S, 0.14 * S], [0, 0.14 * S]], 10), matBrass);
        winchDrum.position.set(craneX, L.deckTopY + 0.92 * S, craneZ - 0.18 * S);
        winchDrum.rotation.z = Math.PI * 0.5;
        animGroup.add(winchDrum);
        craneNodes.push(winchDrum);

        const crateY = L.deckTopY + 1.28 * S;
        const hoistRope = makeStrutBetween('crane_hoist_rope', boomTip, [boomTip[0], crateY + 0.22 * S, boomTip[2]], 0.022 * S, matRope, { parent: animGroup, embed: 0.03 * S });
        const hoistCrate = markNamedPart(makeMesh('crane_hoist_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.48 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matTimber));
        hoistCrate.position.set(boomTip[0], crateY, boomTip[2]);
        hoistCrate.rotation.y = 0.35;
        const hoistBand = makeMesh('crane_hoist_crate_strap', makeRoundedBox(0.56 * S, 0.10 * S, 0.56 * S, 0.02 * S, 1, 2.5), matIron);
        hoistBand.position.copy(hoistCrate.position);
        hoistBand.rotation.copy(hoistCrate.rotation);
        animGroup.add(hoistCrate, hoistBand);
        craneNodes.push(hoistRope, hoistCrate, hoistBand);

        const signX = L.shackX + L.shackW * 0.5 + 0.34 * S;
        const signY = shackBaseY + 1.78 * S;
        const signZ = L.shackZ + L.shackD * 0.44;
        makeStrutBetween('harbor_sign_bracket', [L.shackX + L.shackW * 0.46, signY, signZ], [signX + 0.42 * S, signY, signZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('harbor_sign_board', makeRoundedBox(0.68 * S, 0.46 * S, 0.09 * S, 0.02 * S, 2, 2.5), matDarkTimber));
        signBoard.position.set(signX + 0.08 * S, signY - 0.38 * S, signZ);
        animGroup.add(signBoard);
        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`harbor_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + 0.08 * S + dx, signY, signZ], [signX + 0.08 * S + dx, signY - 0.16 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const anchorSignMat = makeCanvasDecal('mat_wharf_anchor_sign', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.darkTimber, primaryColor: '#F3EAD8', accentColor: pal.cloth });
        }, { width: 512, height: 512, roughness: 0.40, metalness: 0.12 });
        mountSurfaceDecal('harbor_sign_face_front', signBoard, anchorSignMat, [0.56 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('harbor_sign_face_back', signBoard, anchorSignMat, [0.56 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [stepX, L.deckTopY, deckCenterZ + L.deckD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.shackX, roofBaseY + L.shackPitchH + 0.15 * S, L.shackZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_slot_1', animGroup, [0.22 * S, L.deckTopY, deckCenterZ + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([waterBase, seawallQuay, deckSub, rubFront], { name: 'col_wharf_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shackWalls, shackRoof, awning], { name: 'col_wharf_boathouse', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (craneNodes.length > 0) {
        addAutoCollider(craneNodes, { name: 'col_wharf_crane', type: 'box', parentNode: animGroup, layer: 'architecture' });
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