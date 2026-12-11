// Asset: camouflage_netting_canopy | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical field concealment canopy with telescoping poles, 3D camo scrim patches, draped skirts, and field gear.
// Vinyl-chibi diorama massing with 4-view detail, grounded plinth clamping, and localized night lantern/beacon glow.

export const meta = {
    id: 'camouflage_netting_canopy',
    name: 'Camouflage Netting Canopy',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'tactical_shelter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['military', 'tactical', 'camouflage', 'canopy', 'shelter', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'woodland_ops', options: ['woodland_ops', 'desert_sand', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpan: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Woodland Field Canopy',
            values: { colorway: 'woodland_ops', accentColor: '', canopySpan: 4.2, hasSideSkirts: true, hasFieldGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Shade',
            values: { colorway: 'woodland_ops', accentColor: '', canopySpan: 3.4, hasSideSkirts: false, hasFieldGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert Command Shelter',
            values: { colorway: 'desert_sand', accentColor: '', canopySpan: 5.0, hasSideSkirts: true, hasFieldGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Outpost',
            values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', canopySpan: 4.6, hasSideSkirts: true, hasFieldGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Supply Depot',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', canopySpan: 4.2, hasSideSkirts: false, hasFieldGear: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_sandbag_bunker', 'field_comms_relay_tower', 'military_supply_crate_stack', 'portable_field_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['woodland_ops', 'desert_sand', 'arctic_recon'], 'woodland_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpan = clamp(options.canopySpan, 3.4, 5.0, 4.2);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpan, hasSideSkirts, hasFieldGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        woodland_ops: {
            earth: '#6C5D49',
            netBase: '#48633E',
            patchA: '#2E472D',
            patchB: '#7F734E',
            sandbag: '#B8A682',
            crate: '#4F5E45',
            wood: '#87603B',
            steel: '#4B535D',
            glow: '#FF9E2C'
        },
        desert_sand: {
            earth: '#B5966B',
            netBase: '#C4A879',
            patchA: '#96774E',
            patchB: '#DEC89E',
            sandbag: '#D1BC94',
            crate: '#8B7957',
            wood: '#946B43',
            steel: '#5A554E',
            glow: '#FF9E2C'
        },
        arctic_recon: {
            earth: '#8A949E',
            netBase: '#DCE5EE',
            patchA: '#9AA9B8',
            patchB: '#627382',
            sandbag: '#C3CCD4',
            crate: '#5B6978',
            wood: '#7C6854',
            steel: '#3E4752',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.woodland_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const canopyW = canopySpan * S;
    const canopyD = 3.2 * S;
    const plinthW = (canopySpan + 1.35) * S;
    const plinthD = 4.65 * S;
    const plinthH = 0.22 * S;
    const deckH = 0.08 * S;
    const deckTopY = plinthH + deckH;
    const eaveY = plinthH + 1.92 * S;
    const pitchH = 0.72 * S;
    const roofSag = Math.max(0.08, roleProfile.roofSag || 0.11) * S;
    const netThick = 0.09 * S;
    const poleHalfX = canopyW * 0.43;
    const poleHalfZ = canopyD * 0.43;
    const stakeX = canopyW * 0.5 + 0.34 * S;
    const stakeZ = canopyD * 0.5 + 0.34 * S;

    const L = strictLayout({
        S,
        canopyW,
        canopyD,
        plinthW,
        plinthD,
        plinthH,
        deckH,
        deckTopY,
        eaveY,
        pitchH,
        roofSag,
        netThick,
        poleHalfX,
        poleHalfZ,
        stakeX,
        stakeZ,
        rPoleBase: 0.055 * S,
        rPoleUpper: 0.042 * S,
        rCollar: 0.072 * S,
        rCable: 0.012 * S
    });

    const matEarth = makeMat('mat_canopy_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matNetBase = makeMat('mat_canopy_net_base', 'cloth_accent', {
        color: pal.netBase, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matNetSkirt = makeMat('mat_canopy_net_skirt', 'cloth_accent', {
        color: pal.netBase, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matPatchA = makeMat('mat_canopy_patch_a', 'cloth_accent', {
        color: pal.patchA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPatchB = makeMat('mat_canopy_patch_b', 'cloth_accent', {
        color: pal.patchB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSandbag = makeMat('mat_canopy_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_canopy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCrate = makeMat('mat_canopy_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.62, metalness: 0.06, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_canopy_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_canopy_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_canopy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.woodland_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canopy_earth) matByName.mat_canopy_earth.color.set(p.earth);
        if (matByName.mat_canopy_net_base) matByName.mat_canopy_net_base.color.set(p.netBase);
        if (matByName.mat_canopy_net_skirt) matByName.mat_canopy_net_skirt.color.set(p.netBase);
        if (matByName.mat_canopy_patch_a) matByName.mat_canopy_patch_a.color.set(p.patchA);
        if (matByName.mat_canopy_patch_b) matByName.mat_canopy_patch_b.color.set(p.patchB);
        if (matByName.mat_canopy_sandbag) matByName.mat_canopy_sandbag.color.set(p.sandbag);
        if (matByName.mat_canopy_crate) matByName.mat_canopy_crate.color.set(p.crate);
        if (matByName.mat_canopy_wood) matByName.mat_canopy_wood.color.set(p.wood);
        if (matByName.mat_canopy_steel) matByName.mat_canopy_steel.color.set(p.steel);
        if (matByName.mat_canopy_glow) {
            matByName.mat_canopy_glow.color.set(g);
            setDayEmissive(matByName.mat_canopy_glow, g, 0.22);
            setNightEmissive(matByName.mat_canopy_glow, g, 1.50);
        }
    });

    // 1. Grounded Miniature Plinth & Timber Duckboard Deck
    const plinth = markNamedPart(makeMesh(
        'canopy_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.96),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckW = L.canopyW * 0.78;
    const deckD = L.canopyD * 0.74;
    const deckSub = markNamedPart(makeMesh(
        'canopy_duckboard_frame',
        makeRoundedBox(deckW, L.deckH * 0.55, deckD, 0.02 * S, 1, 2.5),
        matSteel
    ));
    deckSub.position.set(0, L.plinthH + L.deckH * 0.22, 0);
    animGroup.add(deckSub);

    const plankCount = 4;
    const plankD = (deckD - 0.14 * S) / plankCount - 0.03 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW - 0.06 * S, L.deckH * 0.52, plankD, 0.018 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const pz = -deckD * 0.5 + 0.09 * S + plankD * 0.5 + i * (plankD + 0.03 * S);
        const plank = makeMesh(`duckboard_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.plinthH + L.deckH * 0.72, pz);
        plank.rotation.y = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 2. Telescoping Corner Poles, Twin End Ridge Poles, Ridge Beam, Guy Lines & Ground Stakes
    const cornerRoofY = L.eaveY + evalFlaredRoofY(L.poleHalfX, L.poleHalfZ, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x');
    const ridgeTopY = L.eaveY + L.pitchH - 0.02 * S;

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar * 1.06, 0.03 * S], [L.rCollar, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const capGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.25, 0], [L.rCollar * 1.35, 0.04 * S], [L.rCollar * 0.85, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.5, 0.78));

    const cornerCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of cornerCoords) {
        const px = sx * L.poleHalfX;
        const pz = sz * L.poleHalfZ;
        const poleH = cornerRoofY - L.plinthH + 0.04 * S;
        const midY = L.plinthH + poleH * 0.54;

        const foot = makeMesh(`pole_foot_${tag}`, footGeo, matSteel);
        foot.position.set(px, L.plinthH + 0.02 * S, pz);
        animGroup.add(foot);

        makeStrutBetween(
            `pole_lower_${tag}`,
            [px, L.plinthH - 0.01 * S, pz],
            [px, midY, pz],
            L.rPoleBase,
            matSteel,
            { parent: animGroup, embed: 0.01 * S, radialSeg: 10 }
        );
        const collar = makeMesh(`pole_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(px, midY - 0.045 * S, pz);
        animGroup.add(collar);

        makeStrutBetween(
            `pole_upper_${tag}`,
            [px, midY, pz],
            [px, cornerRoofY + 0.03 * S, pz],
            L.rPoleUpper,
            matSteel,
            { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
        );
        const cap = makeMesh(`pole_cap_${tag}`, capGeo, matBrass);
        cap.position.set(px, cornerRoofY - 0.04 * S, pz);
        animGroup.add(cap);

        const stX = sx * L.stakeX;
        const stZ = sz * L.stakeZ;
        const stake = makeMesh(`ground_stake_${tag}`, stakeGeo, matSteel);
        stake.position.set(stX, L.plinthH + 0.09 * S, stZ);
        stake.rotation.z = -sx * 0.24;
        stake.rotation.x = sz * 0.24;
        animGroup.add(stake);

        makeStrutBetween(
            `guy_line_${tag}`,
            [px, cornerRoofY - 0.06 * S, pz],
            [stX - sx * 0.015 * S, L.plinthH + 0.14 * S, stZ - sz * 0.015 * S],
            L.rCable,
            matBrass,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const rx = sx * L.poleHalfX;
        const ridgeMidY = L.plinthH + (ridgeTopY - L.plinthH) * 0.56;

        const rFoot = makeMesh(`ridge_foot_${tag}`, footGeo, matSteel);
        rFoot.position.set(rx, L.plinthH + 0.02 * S, 0);
        animGroup.add(rFoot);

        makeStrutBetween(
            `ridge_pole_lower_${tag}`,
            [rx, L.plinthH - 0.01 * S, 0],
            [rx, ridgeMidY, 0],
            L.rPoleBase * 1.12,
            matSteel,
            { parent: animGroup, embed: 0.01 * S, radialSeg: 10 }
        );
        const rCollar = makeMesh(`ridge_collar_${tag}`, collarGeo, matBrass);
        rCollar.position.set(rx, ridgeMidY - 0.045 * S, 0);
        animGroup.add(rCollar);

        makeStrutBetween(
            `ridge_pole_upper_${tag}`,
            [rx, ridgeMidY, 0],
            [rx, ridgeTopY + 0.02 * S, 0],
            L.rPoleUpper * 1.1,
            matSteel,
            { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
        );
    }
    footGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    stakeGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh(
        'canopy_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.poleHalfX * 2 + 0.18 * S, 0.10 * S, 0.10 * S, 0.025 * S, 2, 2.5)),
        matSteel
    ));
    ridgeBeam.position.set(0, ridgeTopY - 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    // 3. Sculpted Camouflage Netting Roof + Rolled Front Valence + 3D Camo Scrim Patches
    const canopyRoof = markNamedPart(makeMesh(
        'canopy_camo_roof',
        makeFlaredRoof(L.canopyW, L.pitchH, L.canopyD, L.netThick, L.roofSag, { ridgeAxis: 'x' }),
        matNetBase
    ));
    canopyRoof.position.set(0, L.eaveY, 0);
    animGroup.add(canopyRoof);

    const valencePts = [
        [-L.canopyW * 0.48, L.eaveY + 0.02 * S, L.canopyD * 0.49],
        [-L.canopyW * 0.24, L.eaveY - 0.02 * S, L.canopyD * 0.51],
        [0, L.eaveY - 0.03 * S, L.canopyD * 0.52],
        [L.canopyW * 0.24, L.eaveY - 0.02 * S, L.canopyD * 0.51],
        [L.canopyW * 0.48, L.eaveY + 0.02 * S, L.canopyD * 0.49]
    ];
    const frontValence = markNamedPart(makeMesh(
        'canopy_front_valence',
        makeTaperedTube(valencePts, [0.065 * S, 0.088 * S, 0.095 * S, 0.088 * S, 0.065 * S], 18, 10),
        matPatchA
    ));
    animGroup.add(frontValence);

    const strapGeo = makeRoundedBox(0.055 * S, 0.20 * S, 0.21 * S, 0.015 * S, 1, 2.5);
    for (const [si, sxFrac] of [-0.30, 0, 0.30].entries()) {
        const strap = makeMesh(`valence_strap_${si + 1}`, strapGeo, matBrass);
        strap.position.set(sxFrac * L.canopyW, L.eaveY - 0.015 * S, L.canopyD * 0.505);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const patchSpecs = [
        [-0.30, 0.26, 0.36, 0.14, 0.32, 0],
        [0.06, 0.28, 0.40, 0.14, 0.30, 1],
        [0.33, 0.22, 0.34, 0.13, 0.28, 0],
        [-0.22, 0.08, 0.38, 0.14, 0.30, 1],
        [0.24, 0.06, 0.36, 0.13, 0.28, 0],
        [-0.32, -0.24, 0.38, 0.14, 0.32, 1],
        [-0.04, -0.28, 0.42, 0.14, 0.30, 0],
        [0.28, -0.22, 0.36, 0.13, 0.30, 1],
        [0.14, -0.10, 0.34, 0.13, 0.26, 0],
        [-0.14, -0.09, 0.35, 0.13, 0.28, 1]
    ];
    for (let i = 0; i < patchSpecs.length; i++) {
        const [fx, fz, sxScale, syScale, szScale, matIdx] = patchSpecs[i];
        const px = fx * L.canopyW;
        const pz = fz * L.canopyD;
        const py = L.eaveY + evalFlaredRoofY(px, pz, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x') + L.netThick * 0.36;
        const yPlus = evalFlaredRoofY(px, pz + 0.06 * S, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x');
        const yMinus = evalFlaredRoofY(px, pz - 0.06 * S, L.canopyW, L.pitchH, L.canopyD, L.roofSag, 'x');
        const slopeRotX = -Math.atan2(yPlus - yMinus, 0.12 * S);

        const pGeo = makeSmoothBlob(0.75 * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.3,
            scaleX: sxScale, scaleY: syScale, scaleZ: szScale, seed: 41 + i * 17
        });
        const patch = makeMesh(`camo_scrim_patch_${i + 1}`, pGeo, matIdx === 0 ? matPatchA : matPatchB);
        patch.position.set(px, py, pz);
        patch.rotation.set(slopeRotX, (rand() - 0.5) * 0.45, 0);
        animGroup.add(patch);
        pGeo.dispose();
    }

    // 4. Hanging Tactical Field Lantern (Under Ridge Beam)
    const lanX = 0.28 * S;
    const lanZ = 0.14 * S;
    const lanTopY = ridgeTopY - 0.38 * S;
    makeStrutBetween(
        'lantern_hanger_rod',
        [lanX, ridgeTopY - 0.04 * S, lanZ],
        [lanX, lanTopY + 0.02 * S, lanZ],
        0.016 * S,
        matSteel,
        { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    const lanCap = makeMesh(
        'lantern_cap',
        makeLatheProfile([[0, 0], [0.14 * S, 0], [0.10 * S, 0.06 * S], [0.04 * S, 0.09 * S], [0, 0.09 * S]], 12),
        matSteel
    );
    lanCap.position.set(lanX, lanTopY - 0.06 * S, lanZ);
    const lanCore = markNamedPart(makeMesh(
        'lantern_glow_core',
        makeLatheProfile([[0, 0], [0.09 * S, 0], [0.105 * S, 0.10 * S], [0.09 * S, 0.20 * S], [0, 0.20 * S]], 12),
        matGlow,
        false
    ));
    lanCore.position.set(lanX, lanTopY - 0.26 * S, lanZ);
    const lanBase = makeMesh(
        'lantern_base',
        makeLatheProfile([[0, 0], [0.11 * S, 0], [0.125 * S, 0.04 * S], [0.10 * S, 0.06 * S], [0, 0.06 * S]], 12),
        matBrass
    );
    lanBase.position.set(lanX, lanTopY - 0.31 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBase);

    for (const ang of [0, Math.PI * 0.5]) {
        const cage = makeMesh(
            `lantern_cage_${ang === 0 ? 'a' : 'b'}`,
            makeRoundedBox(0.24 * S, 0.25 * S, 0.022 * S, 0.008 * S, 1, 2.5),
            matSteel
        );
        cage.position.set(lanX, lanTopY - 0.16 * S, lanZ);
        cage.rotation.y = ang;
        animGroup.add(cage);
    }

    // 5. Optional Draped Camouflage Side & Rear Skirts (hasSideSkirts)
    if (hasSideSkirts) {
        const skirtH = L.eaveY - L.plinthH - 0.06 * S;
        const rearSkirtGeo = makeSubdividedSheet(L.canopyW * 0.90, skirtH, 0.028 * S, {
            segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.05,
            curveZ: -0.08 * S, pleatAmp: 0.045 * S, pleatCount: 5, centered: false
        });
        const rearSkirt = markNamedPart(makeMesh('canopy_skirt_rear', rearSkirtGeo, matNetSkirt));
        rearSkirt.position.set(0, L.eaveY + 0.03 * S, -L.canopyD * 0.45);
        rearSkirt.receiveShadow = false;
        animGroup.add(rearSkirt);
        rearSkirtGeo.dispose();

        const sideSkirtGeo = makeSubdividedSheet(L.canopyD * 0.84, skirtH * 0.78, 0.026 * S, {
            segX: 10, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
            curveZ: 0.06 * S, pleatAmp: 0.038 * S, pleatCount: 4, centered: false
        });
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const sideSkirt = markNamedPart(makeMesh(`canopy_skirt_${tag}`, sideSkirtGeo, matNetSkirt));
            sideSkirt.position.set(sgn * L.canopyW * 0.46, L.eaveY + 0.04 * S, -0.08 * S);
            sideSkirt.rotation.y = sgn * Math.PI * 0.5;
            sideSkirt.receiveShadow = false;
            animGroup.add(sideSkirt);
        }
        sideSkirtGeo.dispose();

        const weightGeo = makeRoundedBox(0.36 * S, 0.16 * S, 0.22 * S, 0.06 * S, 2, 2.3);
        for (const [wi, wx, wz, ry] of [
            [1, L.poleHalfX * 0.78, -L.poleHalfZ - 0.05 * S, 0.12],
            [2, -L.poleHalfX * 0.78, -L.poleHalfZ - 0.05 * S, -0.10],
            [3, L.poleHalfX + 0.04 * S, -0.35 * S, Math.PI * 0.5 + 0.08],
            [4, -L.poleHalfX - 0.04 * S, -0.35 * S, Math.PI * 0.5 - 0.08]
        ]) {
            const wBag = makeMesh(`skirt_anchor_bag_${wi}`, weightGeo, matSandbag);
            wBag.position.set(wx, L.plinthH + 0.07 * S, wz);
            wBag.rotation.y = ry;
            animGroup.add(wBag);
        }
        weightGeo.dispose();
    }

    // 6. Optional Field Gear: Supply Crates, Comms Radio Table, Antenna Mast & Sandbag Berm (hasFieldGear)
    if (hasFieldGear) {
        const crateX = -L.poleHalfX * 0.52;
        const crateZ = -L.poleHalfZ * 0.36;
        const crateMain = markNamedPart(makeMesh(
            'supply_crate_lower',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.52 * S, 0.62 * S, 0.04 * S, 2, 2.5)),
            matCrate
        ));
        crateMain.position.set(crateX, L.deckTopY + 0.25 * S, crateZ);
        animGroup.add(crateMain);

        const crateLid = makeMesh(
            'supply_crate_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.10 * S, 0.66 * S, 0.03 * S, 2, 2.5)),
            matCrate
        );
        crateLid.position.set(crateX, L.deckTopY + 0.53 * S, crateZ);
        animGroup.add(crateLid);

        const crateTop = makeMesh(
            'supply_crate_upper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.34 * S, 0.44 * S, 0.035 * S, 2, 2.5)),
            matWood
        );
        crateTop.position.set(crateX - 0.08 * S, L.deckTopY + 0.74 * S, crateZ - 0.02 * S);
        crateTop.rotation.y = 0.16;
        animGroup.add(crateTop);

        const stencilMat = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8D9B5';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#E8D9B5';
            ctx2d.font = 'bold 74px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPS-04', w * 0.5, h * 0.40, w - 84);
            ctx2d.font = 'bold 42px monospace';
            ctx2d.fillText('FIELD SUPPLY', w * 0.5, h * 0.72, w - 84);
        }, { width: 512, height: 256, roughness: 0.65, metalness: 0.04 });
        mountSurfaceDecal('supply_crate_stencil', crateMain, stencilMat, [0.68 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Folding Comms Table & Field Radio
        const tblX = L.poleHalfX * 0.48;
        const tblZ = -L.poleHalfZ * 0.38;
        const tblW = 0.96 * S;
        const tblD = 0.58 * S;
        const tblTopY = L.deckTopY + 0.74 * S;

        const tblTop = markNamedPart(makeMesh(
            'comms_table_top',
            bakeConvexEdgeHighlight(makeRoundedBox(tblW, 0.07 * S, tblD, 0.02 * S, 2, 2.5)),
            matWood
        ));
        tblTop.position.set(tblX, tblTopY, tblZ);
        animGroup.add(tblTop);

        for (const [li, lx, lz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(
                `comms_table_leg_${li}`,
                [tblX + lx * (tblW * 0.40), L.deckTopY - 0.01 * S, tblZ + lz * (tblD * 0.38)],
                [tblX + lx * (tblW * 0.36), tblTopY - 0.01 * S, tblZ + lz * (tblD * 0.34)],
                0.024 * S,
                matSteel,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }

        const radioBody = markNamedPart(makeMesh(
            'field_radio_unit',
            makeRecessedPanel(0.46 * S, 0.28 * S, 0.30 * S, 0.04 * S, 0.05 * S, 0.015 * S),
            matSteel
        ));
        radioBody.position.set(tblX - 0.10 * S, tblTopY + 0.17 * S, tblZ - 0.02 * S);
        radioBody.rotation.y = -0.14;
        animGroup.add(radioBody);

        const radioLed = makeMesh(
            'field_radio_beacon_led',
            makeRoundedBox(0.14 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5),
            matGlow,
            false
        );
        radioLed.position.set(tblX - 0.08 * S, tblTopY + 0.21 * S, tblZ + 0.12 * S);
        radioLed.rotation.y = -0.14;
        animGroup.add(radioLed);

        // Hero Asymmetric External Comms Antenna Mast (Clamped Inside Plinth Right-Rear)
        const antX = L.canopyW * 0.5 + 0.18 * S;
        const antZ = -L.canopyD * 0.32;
        const antBase = makeMesh(
            'comms_mast_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.4)),
            matSteel
        );
        antBase.position.set(antX, L.plinthH + 0.06 * S, antZ);
        animGroup.add(antBase);

        const antTopY = ridgeTopY + 0.85 * S;
        makeStrutBetween(
            'comms_antenna_mast',
            [antX, L.plinthH + 0.08 * S, antZ],
            [antX, antTopY, antZ],
            [0.032 * S, 0.014 * S],
            matSteel,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );
        const antBeacon = makeMesh(
            'comms_antenna_beacon',
            makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }),
            matGlow,
            false
        );
        antBeacon.position.set(antX, antTopY + 0.02 * S, antZ);
        animGroup.add(antBeacon);

        // Asymmetric Perimeter Sandbag Berm (Left Flank)
        const bagGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.30 * S, 0.08 * S, 2, 2.25);
        const bermX = -L.poleHalfX - 0.26 * S;
        const bermSpecs = [
            [bermX, L.plinthH + 0.09 * S, 0.45 * S, Math.PI * 0.5 + 0.05],
            [bermX, L.plinthH + 0.09 * S, -0.12 * S, Math.PI * 0.5 - 0.06],
            [bermX, L.plinthH + 0.09 * S, -0.68 * S, Math.PI * 0.5 + 0.04],
            [bermX + 0.02 * S, L.plinthH + 0.27 * S, 0.16 * S, Math.PI * 0.5 - 0.04],
            [bermX + 0.02 * S, L.plinthH + 0.27 * S, -0.40 * S, Math.PI * 0.5 + 0.05],
            [bermX + 0.03 * S, L.plinthH + 0.44 * S, -0.12 * S, Math.PI * 0.5 - 0.03]
        ];
        for (let bi = 0; bi < bermSpecs.length; bi++) {
            const [bx, by, bz, bry] = bermSpecs[bi];
            const bag = makeMesh(`perimeter_sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.04, bry, (rand() - 0.5) * 0.04);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.canopyD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, ridgeTopY + 0.10 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.deckTopY, 0.28 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'weapon_ranged']
    });

    addAutoCollider([plinth, deckSub], {
        name: 'col_canopy_plinth', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider([canopyRoof, ridgeBeam], {
        name: 'col_canopy_roof', type: 'box', parentNode: animGroup, layer: 'architecture'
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