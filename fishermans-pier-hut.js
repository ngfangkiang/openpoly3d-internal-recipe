// Asset: fishermans_pier_hut | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)
// Vinyl Chibi Coastal Diorama: Stilted Timber Pier, Tapered Shingle Cabin, Dock Gear & Harbor Lantern

export const meta = {
    id: 'fishermans_pier_hut',
    name: "Fisherman's Pier Hut",
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'pier', 'fisherman', 'coastal', 'harbor', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_teal', options: ['harbor_teal', 'sunset_cedar', 'nordic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasDockGear: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'coastal_shingle', options: ['coastal_shingle', 'corrugated_patch'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Teal Pier Hut',
            values: { colorway: 'harbor_teal', accentColor: '', footprintWidth: 4.4, hasDockGear: true, roofStyle: 'coastal_shingle', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bait Shack',
            values: { colorway: 'harbor_teal', accentColor: '', footprintWidth: 3.8, hasDockGear: false, roofStyle: 'coastal_shingle', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cedar Boathouse',
            values: { colorway: 'sunset_cedar', accentColor: '', footprintWidth: 5.0, hasDockGear: true, roofStyle: 'coastal_shingle', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Pier',
            values: { colorway: 'nordic_slate', accentColor: '#FF9E2C', footprintWidth: 4.4, hasDockGear: true, roofStyle: 'corrugated_patch', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Patched Driftwood Hut',
            values: { colorway: 'sunset_cedar', accentColor: '#00E5FF', footprintWidth: 4.7, hasDockGear: false, roofStyle: 'corrugated_patch', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_fishing_boat', 'harbor_lighthouse_tower', 'cozy_fishing_rod_rack', 'pirate_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_teal', 'sunset_cedar', 'nordic_slate'], 'harbor_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasDockGear = options.hasDockGear !== undefined ? Boolean(options.hasDockGear) : true;
    const roofStyle = pick(options.roofStyle, ['coastal_shingle', 'corrugated_patch'], 'coastal_shingle');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasDockGear, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harbor_teal: {
            wall: '#5A9096', trim: '#F2E7D3', timber: '#6B482B', plank: '#9C734B',
            roof: '#3C546A', patch: '#6B7885', water: '#2F8EA8', buoy: '#D94B3D', glow: '#FF9E2C'
        },
        sunset_cedar: {
            wall: '#B86A43', trim: '#F5EAD6', timber: '#5C3921', plank: '#A4784E',
            roof: '#4A5D4E', patch: '#736E66', water: '#2A7F9B', buoy: '#E0A134', glow: '#FFB347'
        },
        nordic_slate: {
            wall: '#6C7D8C', trim: '#EDE6DA', timber: '#523A28', plank: '#8A6B4F',
            roof: '#7E353D', patch: '#59636E', water: '#296E88', buoy: '#D94B3D', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.2) * S,
        plinthH: 0.22 * S,
        plinthD: 5.3 * S,
        deckW: (footprintWidth + 0.65) * S,
        deckD: 4.8 * S,
        deckY: 0.90 * S,
        deckThick: 0.14 * S,
        deckTopY: 0.97 * S,
        cabinZ: -0.68 * S,
        wallW: (footprintWidth - 0.55) * S,
        wallH: 2.30 * S,
        wallD: 2.75 * S,
        wallTaper: Math.min(0.94, Math.max(0.90, roleProfile.wallTaper || 0.93)),
        roofW: (footprintWidth + 0.25) * S,
        roofD: 3.60 * S,
        pitchH: 1.60 * S,
        roofThick: 0.16 * S,
        roofSag: (roleProfile.roofSag || 0.11) * S,
        rPiling: 0.14 * S,
        rChimney: 0.15 * S,
        rBarrel: 0.24 * S,
        rBollard: 0.11 * S,
        rLantern: 0.14 * S,
        hasDockGear: hasDockGear ? 1 : 0
    });

    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: '#78808A', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWater = makeMat('mat_hut_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12 });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matPlank = makeMat('mat_hut_plank', 'wood_natural', { color: pal.plank, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWall = makeMat('mat_hut_wall', 'primary_surface', { color: pal.wall, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTrim = makeMat('mat_hut_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.03 });
    const matRoof = makeMat('mat_hut_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles', weathering: 'subtle' });
    const matPatch = makeMat('mat_hut_patch', 'metal_hardware', { color: pal.patch, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matIron = makeMat('mat_hut_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_hut_rope', 'cloth_accent', { color: '#C9AD7F', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBuoy = makeMat('mat_hut_buoy', 'cloth_accent', { color: pal.buoy, roughness: 0.44, metalness: 0.04 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_wall) matByName.mat_hut_wall.color.set(p.wall);
        if (matByName.mat_hut_trim) matByName.mat_hut_trim.color.set(p.trim);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_plank) matByName.mat_hut_plank.color.set(p.plank);
        if (matByName.mat_hut_roof) matByName.mat_hut_roof.color.set(p.roof);
        if (matByName.mat_hut_patch) matByName.mat_hut_patch.color.set(p.patch);
        if (matByName.mat_hut_water) matByName.mat_hut_water.color.set(p.water);
        if (matByName.mat_hut_buoy) matByName.mat_hut_buoy.color.set(p.buoy);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.22);
            setNightEmissive(matByName.mat_hut_glow, g, 1.48);
        }
    });

    const shoalPlinth = markNamedPart(makeMesh('pier_shoal_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    shoalPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(shoalPlinth);

    const waterSheet = markNamedPart(makeMesh('pier_water_surface', makeRoundedBox(L.plinthW - 0.18 * S, 0.10 * S, L.plinthD - 0.18 * S, 0.05 * S, 2, 2.5), matWater));
    waterSheet.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(waterSheet);

    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    for (const [ri, rx, rz, ry] of [
        [1, -L.deckW * 0.48, -L.deckD * 0.44, 0.4],
        [2, L.deckW * 0.49, -L.deckD * 0.42, 1.7],
        [3, -L.deckW * 0.46, L.deckD * 0.42, 2.5]
    ]) {
        const rock = makeMesh(`shoal_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.08 * S, rz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const pilingProfile = [
        [0, 0], [L.rPiling * 1.14, 0], [L.rPiling * 1.08, 0.18 * S],
        [L.rPiling * 0.96, L.deckY * 0.55], [L.rPiling * 0.92, L.deckY + 0.02 * S], [0, L.deckY + 0.02 * S]
    ];
    const pilingGeo = makeLatheProfile(pilingProfile, 12);
    const pilingCols = [-L.deckW * 0.44, 0, L.deckW * 0.44];
    const pilingRows = [-L.deckD * 0.44, -0.35 * S, 0.95 * S, L.deckD * 0.44];
    for (let xi = 0; xi < pilingCols.length; xi++) {
        for (let zi = 0; zi < pilingRows.length; zi++) {
            const px = pilingCols[xi];
            const pz = pilingRows[zi];
            const pil = makeMesh(`pier_piling_${xi}_${zi}`, pilingGeo, matTimber);
            pil.position.set(px, L.plinthH - 0.04 * S, pz);
            pil.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
            animGroup.add(pil);
        }
    }
    pilingGeo.dispose();

    const braceBotY = L.plinthH + 0.10 * S;
    const braceTopY = L.deckY - 0.08 * S;
    for (const sx of [-1, 1]) {
        const bx = sx * L.deckW * 0.44;
        makeStrutBetween(`pier_brace_side_a_${sx > 0 ? 'l' : 'r'}`, [bx, braceBotY, pilingRows[1]], [bx, braceTopY, pilingRows[2]], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`pier_brace_side_b_${sx > 0 ? 'l' : 'r'}`, [bx, braceTopY, pilingRows[2]], [bx, braceBotY, pilingRows[3]], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('pier_brace_front_l', [pilingCols[0], braceBotY, pilingRows[3]], [pilingCols[1], braceTopY, pilingRows[3]], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('pier_brace_front_r', [pilingCols[2], braceBotY, pilingRows[3]], [pilingCols[1], braceTopY, pilingRows[3]], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    const deckFrame = markNamedPart(makeMesh('pier_deck_frame', makeRoundedBox(L.deckW - 0.08 * S, 0.12 * S, L.deckD - 0.08 * S, 0.03 * S, 2, 2.5), matTimber));
    deckFrame.position.set(0, L.deckY - 0.04 * S, 0);
    animGroup.add(deckFrame);

    const plankCount = 11;
    const plankDepth = (L.deckD - 0.24 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.08 * S, plankDepth * 0.86, 0.02 * S, 1, 2.5));
    for (let pi = 0; pi < plankCount; pi++) {
        const pz = -L.deckD * 0.5 + 0.12 * S + (pi + 0.5) * plankDepth;
        const plank = makeMesh(`pier_deck_plank_${pi + 1}`, plankGeo, matPlank);
        plank.position.set((rand() - 0.5) * 0.04 * S, L.deckY + 0.04 * S + (rand() - 0.5) * 0.008 * S, pz);
        plank.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.015);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const wallBaseY = L.deckTopY - 0.02 * S;
    const cabinWalls = markNamedPart(makeMesh('hut_cabin_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    cabinWalls.position.set(0, wallBaseY + L.wallH * 0.5, L.cabinZ);
    animGroup.add(cabinWalls);

    const dadoBase = makeMesh('hut_timber_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.42 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matTimber);
    dadoBase.position.set(0, wallBaseY + 0.21 * S, L.cabinZ);
    animGroup.add(dadoBase);

    for (let ci = 0; ci < 3; ci++) {
        const cy = wallBaseY + 0.72 * S + ci * 0.52 * S;
        const taperAtBand = 1 - (1 - L.wallTaper) * ((cy - wallBaseY) / L.wallH);
        const band = makeMesh(`hut_clapboard_trim_${ci + 1}`, makeRoundedBox(L.wallW * taperAtBand + 0.06 * S, 0.08 * S, L.wallD * taperAtBand + 0.06 * S, 0.02 * S, 1, 2.5), matTrim);
        band.position.set(0, cy, L.cabinZ);
        animGroup.add(band);
    }

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`hut_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, L.cabinZ + sz * (L.wallD * 0.475));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('hut_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.cabinZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('hut_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.cabinZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`hut_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, L.cabinZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (roofStyle === 'coastal_shingle') {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.11 * S, 0.08 * S], [0.05 * S, 0.22 * S], [0.08 * S, 0.30 * S], [0, 0.38 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`hut_roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
            fin.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.14 * S, L.cabinZ);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        for (const sz of [-1, 1]) {
            const fascia = makeMesh(`hut_eaves_fascia_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.roofW + 0.06 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTrim);
            fascia.position.set(0, roofBaseY + 0.02 * S, L.cabinZ + sz * (L.roofD * 0.5 - 0.03 * S));
            animGroup.add(fascia);
        }
    } else {
        const patchSlope = Math.atan2(L.pitchH, L.roofD * 0.5) - 0.08;
        const patchFront = markNamedPart(makeMesh('hut_roof_patch_front', makeRoundedBox(1.18 * S, 0.06 * S, 0.88 * S, 0.018 * S, 1, 2.5), matPatch));
        const pfZ = L.roofD * 0.22;
        const pfY = evalFlaredRoofY(0.45 * S, pfZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.52;
        patchFront.position.set(0.45 * S, roofBaseY + pfY, L.cabinZ + pfZ);
        patchFront.rotation.set(patchSlope, 0.05, -0.03);
        animGroup.add(patchFront);

        const patchBack = makeMesh('hut_roof_patch_back', makeRoundedBox(1.05 * S, 0.06 * S, 0.82 * S, 0.018 * S, 1, 2.5), matPatch);
        const pbZ = -L.roofD * 0.24;
        const pbY = evalFlaredRoofY(-0.35 * S, pbZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.52;
        patchBack.position.set(-0.35 * S, roofBaseY + pbY, L.cabinZ + pbZ);
        patchBack.rotation.set(-patchSlope, -0.04, 0.02);
        animGroup.add(patchBack);

        const ventBox = makeMesh('hut_roof_vent_hatch', makeRecessedPanel(0.58 * S, 0.44 * S, 0.48 * S, 0.06 * S, 0.08 * S, 0.016 * S, { upAxis: '+z' }), matPatch);
        ventBox.position.set(-0.32 * S, roofBaseY + L.pitchH * 0.64, L.cabinZ + L.roofD * 0.16);
        animGroup.add(ventBox);
    }

    const chimX = -L.wallW * 0.30;
    const chimZ = L.cabinZ - L.wallD * 0.22;
    const chimTopY = roofBaseY + L.pitchH + 0.58 * S;
    const chimBotY = roofBaseY + 0.15 * S;
    const chimH = chimTopY - chimBotY;
    const chimPipe = markNamedPart(makeMesh('hut_stovepipe', makeLatheProfile([
        [0, 0], [L.rChimney * 1.25, 0], [L.rChimney * 1.25, 0.16 * S],
        [L.rChimney, 0.20 * S], [L.rChimney, chimH - 0.12 * S],
        [L.rChimney * 1.18, chimH - 0.08 * S], [L.rChimney * 1.18, chimH], [0, chimH]
    ], 14), matIron));
    chimPipe.position.set(chimX, chimBotY, chimZ);
    animGroup.add(chimPipe);

    const chimCap = makeMesh('hut_stovepipe_cap', makeLatheProfile([
        [0, 0], [L.rChimney * 1.72, 0], [L.rChimney * 1.55, 0.06 * S], [0, 0.22 * S]
    ], 14), matIron);
    chimCap.position.set(chimX, chimTopY + 0.12 * S, chimZ);
    animGroup.add(chimCap);
    for (const a of [0, 2.094, 4.188]) {
        const sx = chimX + Math.cos(a) * L.rChimney * 0.82;
        const sz = chimZ + Math.sin(a) * L.rChimney * 0.82;
        makeStrutBetween(`chimney_cap_strut_${a.toFixed(1)}`, [sx, chimTopY - 0.02 * S, sz], [sx, chimTopY + 0.16 * S, sz], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    const doorX = -0.45 * S;
    const doorZ = L.cabinZ + L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('hut_front_door', makeRecessedPanel(1.04 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.83 * S, doorZ);
    animGroup.add(doorFrame);

    const doorPorthole = makeMesh('hut_door_porthole', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0, 0.06 * S]
    ], 14), matBrass);
    doorPorthole.rotation.x = Math.PI * 0.5;
    doorPorthole.position.set(doorX, wallBaseY + 1.18 * S, doorZ + 0.04 * S);
    animGroup.add(doorPorthole);

    const doorGlass = makeMesh('hut_door_porthole_glow', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0, 0.04 * S]
    ], 12), matGlow, false);
    doorGlass.rotation.x = Math.PI * 0.5;
    doorGlass.position.set(doorX, wallBaseY + 1.18 * S, doorZ + 0.065 * S);
    animGroup.add(doorGlass);

    const porchAwning = markNamedPart(makeMesh('hut_porch_awning', makeRoundedBox(1.56 * S, 0.12 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof));
    porchAwning.position.set(doorX, wallBaseY + 1.84 * S, doorZ + 0.34 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.62 * S, wallBaseY + 1.32 * S, doorZ - 0.02 * S], [doorX + sgn * 0.62 * S, wallBaseY + 1.76 * S, doorZ + 0.58 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const compassDecalMat = makeCanvasDecal('mat_hut_compass_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E8C468', accentColor: pal.water });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
    const plaqueDisc = markNamedPart(makeMesh('hut_compass_plaque_disc', makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.27 * S, 0.05 * S], [0.24 * S, 0.07 * S], [0, 0.07 * S]
    ], 18), matTimber));
    plaqueDisc.rotation.x = Math.PI * 0.5;
    plaqueDisc.position.set(doorX, wallBaseY + 2.02 * S, L.cabinZ + L.wallD * 0.5 * 0.94 + 0.04 * S);
    animGroup.add(plaqueDisc);
    mountSurfaceDecal('hut_compass_decal', plaqueDisc, compassDecalMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const winY = wallBaseY + 1.32 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0.88 * S, L.cabinZ + L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, 0, L.cabinZ - (L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, L.cabinZ, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), L.cabinZ, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        if (wi <= 2) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`hut_win_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matRoof);
                const shX = wx + Math.cos(ry) * sgn * 0.50 * S + Math.sin(ry) * 0.06 * S;
                const shZ = wz - Math.sin(ry) * sgn * 0.50 * S + Math.cos(ry) * 0.06 * S;
                sh.position.set(shX, winY, shZ);
                sh.rotation.set(0, ry - sgn * 0.14, 0);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    const buoyTubePts = [];
    const rBuoy = 0.24 * S;
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        buoyTubePts.push([Math.cos(a) * rBuoy, Math.sin(a) * rBuoy, 0]);
    }
    const lifeBuoy = markNamedPart(makeMesh('hut_lifebuoy', makeTaperedTube(buoyTubePts, 0.068 * S, 18, 10, { closed: true }), matBuoy));
    lifeBuoy.position.set(-L.wallW * 0.5 * taperAtWin - 0.09 * S, wallBaseY + 1.26 * S, L.cabinZ + 0.85 * S);
    lifeBuoy.rotation.y = -Math.PI * 0.5;
    animGroup.add(lifeBuoy);

    const rearRackZ = L.cabinZ - L.wallD * 0.5 - 0.26 * S;
    for (const sx of [-0.72 * S, 0.72 * S]) {
        makeStrutBetween(`rear_net_post_${sx > 0 ? 'l' : 'r'}`, [sx, L.deckTopY - 0.02 * S, rearRackZ], [sx, L.deckTopY + 1.05 * S, rearRackZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween('rear_net_crossbar', [-0.78 * S, L.deckTopY + 0.96 * S, rearRackZ], [0.78 * S, L.deckTopY + 0.96 * S, rearRackZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    const drapedNet = makeMesh('rear_drying_net', makeRoundedBox(1.22 * S, 0.62 * S, 0.07 * S, 0.025 * S, 2, 2.4), matRope);
    drapedNet.position.set(0, L.deckTopY + 0.64 * S, rearRackZ);
    animGroup.add(drapedNet);

    if (hasDockGear) {
        const signX = L.wallW * 0.36;
        const signZ = L.cabinZ + L.wallD * 0.5 + 0.38 * S;
        makeStrutBetween('pier_sign_bracket', [signX, wallBaseY + 2.02 * S, L.cabinZ + L.wallD * 0.5 - 0.04 * S], [signX, wallBaseY + 2.02 * S, signZ + 0.34 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('pier_sign_board', makeRoundedBox(0.10 * S, 0.46 * S, 0.62 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.56 * S, signZ + 0.12 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.17 * S, 0.17 * S]) {
            makeStrutBetween(`pier_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.02 * S, signZ + 0.12 * S + dz], [signX, wallBaseY + 1.78 * S, signZ + 0.12 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }
        const anchorDecalMat = makeCanvasDecal('mat_pier_sign_anchor', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.timber, primaryColor: '#E8C468', accentColor: pal.wall });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.14 });
        mountSurfaceDecal('pier_sign_face_r', signBoard, anchorDecalMat, [0.46 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });

        const lampX = L.deckW * 0.42;
        const lampZ = L.deckD * 0.40;
        const lampPostH = 2.05 * S;
        const lampPost = markNamedPart(makeMesh('pier_lantern_post', makeRoundedBox(0.16 * S, lampPostH, 0.16 * S, 0.03 * S, 1, 2.5), matTimber));
        lampPost.position.set(lampX, L.deckTopY + lampPostH * 0.5 - 0.02 * S, lampZ);
        animGroup.add(lampPost);

        const armEndX = lampX - 0.46 * S;
        const armY = L.deckTopY + lampPostH - 0.14 * S;
        makeStrutBetween('pier_lantern_arm', [lampX + 0.02 * S, armY, lampZ], [armEndX, armY, lampZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('pier_lantern_brace', [lampX - 0.04 * S, armY - 0.34 * S, lampZ], [armEndX + 0.16 * S, armY, lampZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('pier_lantern_chain', [armEndX, armY, lampZ], [armEndX, armY - 0.18 * S, lampZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('pier_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.09 * S], [0, 0.16 * S]
        ], 10), matBrass);
        lanternCap.position.set(armEndX, armY - 0.24 * S, lampZ);
        const lanternCore = markNamedPart(makeMesh('pier_lantern_core', makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.86, 0.14 * S], [L.rLantern * 0.74, 0.26 * S], [0, 0.26 * S]
        ], 10), matGlow, false));
        lanternCore.position.set(armEndX, armY - 0.48 * S, lampZ);
        const lanternBase = makeMesh('pier_lantern_base', makeLatheProfile([
            [0, 0], [L.rLantern * 0.52, 0], [L.rLantern * 0.96, 0.07 * S], [0, 0.07 * S]
        ], 10), matBrass);
        lanternBase.position.set(armEndX, armY - 0.54 * S, lampZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.30, 0], [L.rBollard * 1.15, 0.08 * S],
            [L.rBollard * 0.90, 0.28 * S], [L.rBollard * 1.22, 0.36 * S], [L.rBollard * 1.18, 0.44 * S], [0, 0.46 * S]
        ], 12);
        for (const [bi, bx, bz] of [[1, -L.deckW * 0.40, L.deckD * 0.42], [2, L.deckW * 0.16, L.deckD * 0.42]]) {
            const bol = makeMesh(`pier_bollard_${bi}`, bollardGeo, matIron);
            bol.position.set(bx, L.deckTopY - 0.02 * S, bz);
            animGroup.add(bol);
        }
        bollardGeo.dispose();

        const barrelX = -L.deckW * 0.34;
        const barrelZ = L.cabinZ + L.wallD * 0.5 + 0.56 * S;
        const barrelMesh = markNamedPart(makeMesh('pier_fish_barrel', makeLatheProfile([
            [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel * 1.04, 0.32 * S],
            [L.rBarrel * 1.04, 0.44 * S], [L.rBarrel * 0.88, 0.72 * S], [0, 0.72 * S]
        ], 14), matPlank));
        barrelMesh.position.set(barrelX, L.deckTopY - 0.02 * S, barrelZ);
        animGroup.add(barrelMesh);

        for (const hy of [0.16 * S, 0.54 * S]) {
            const hoop = makeMesh(`pier_barrel_hoop_${hy > 0.3 * S ? 't' : 'b'}`, makeLatheProfile([
                [0, 0], [L.rBarrel * 1.04, 0], [L.rBarrel * 1.04, 0.05 * S], [0, 0.05 * S]
            ], 14), matIron);
            hoop.position.set(barrelX, L.deckTopY + hy, barrelZ);
            animGroup.add(hoop);
        }

        const crateMesh = markNamedPart(makeMesh('pier_bait_crate', makeRecessedPanel(0.64 * S, 0.46 * S, 0.52 * S, 0.06 * S, 0.07 * S, 0.016 * S, { upAxis: '+y' }), matPlank));
        crateMesh.position.set(barrelX + 0.62 * S, L.deckTopY + 0.21 * S, barrelZ + 0.18 * S);
        crateMesh.rotation.y = 0.26;
        animGroup.add(crateMesh);

        const rodMesh = markNamedPart(makeMesh('pier_fishing_rod', makeTaperedTube([
            [0, 0, 0], [0.06 * S, 0.58 * S, 0.12 * S], [0.14 * S, 1.18 * S, 0.30 * S], [0.22 * S, 1.62 * S, 0.54 * S]
        ], [0.032 * S, 0.024 * S, 0.015 * S, 0.008 * S], 14, 8), matTimber));
        rodMesh.position.set(barrelX - 0.16 * S, L.deckTopY - 0.01 * S, barrelZ + 0.12 * S);
        animGroup.add(rodMesh);

        const ladX = -L.deckW * 0.22;
        const ladZ = L.deckD * 0.5 + 0.06 * S;
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`pier_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladX + dx, L.plinthH + 0.04 * S, ladZ], [ladX + dx, L.deckTopY + 0.22 * S, ladZ], 0.026 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        for (let ri = 0; ri < 3; ri++) {
            const ry = L.plinthH + 0.22 * S + ri * 0.28 * S;
            makeStrutBetween(`pier_ladder_rung_${ri + 1}`, [ladX - 0.18 * S, ry, ladZ], [ladX + 0.18 * S, ry, ladZ], 0.020 * S, matPlank, { parent: animGroup, embed: 0.02 * S });
        }
    }

    addSocket('front_entry', animGroup, [doorX, L.deckTopY, doorZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, L.cabinZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.88 * S, wallBaseY + 1.92 * S, L.cabinZ + L.wallD * 0.5 * 0.94 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.deckTopY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hut_cabin',
        type: 'box',
        parentNode: animGroup,
        center: [0, wallBaseY + (L.wallH + L.pitchH) * 0.5, L.cabinZ],
        halfExtents: [L.roofW * 0.48, (L.wallH + L.pitchH) * 0.5, L.roofD * 0.48],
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