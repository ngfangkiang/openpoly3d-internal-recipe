// Asset: candy_castle | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Fairytale Candy Castle Diorama (nature_structure · static_diorama)

export const meta = {
    id: 'candy_castle',
    name: 'Candy Kingdom Castle',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['castle', 'candy', 'fairytale', 'building', 'dessert', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_chocolate', 'blueberry_macaron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        spireHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCandyCourtyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Cream Castle', values: { colorway: 'strawberry_cream', accentColor: '', footprintWidth: 5.2, spireHeightRatio: 1.0, hasCandyCourtyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Cupcake Keep', values: { colorway: 'strawberry_cream', accentColor: '', footprintWidth: 4.4, spireHeightRatio: 0.85, hasCandyCourtyard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Macaron Citadel', values: { colorway: 'blueberry_macaron', accentColor: '', footprintWidth: 6.0, spireHeightRatio: 1.2, hasCandyCourtyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sugarlight Mint Palace', values: { colorway: 'mint_chocolate', accentColor: '#FF9E2C', footprintWidth: 5.2, spireHeightRatio: 1.05, hasCandyCourtyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Mint Keep', values: { colorway: 'mint_chocolate', accentColor: '#FF3B6B', footprintWidth: 5.6, spireHeightRatio: 0.95, hasCandyCourtyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_gingerbread_cottage', 'lollipop_street_lamp', 'peppermint_arch_bridge', 'gummy_bear_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, wrapRibbonOnSurface, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_chocolate', 'blueberry_macaron'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const spireHeightRatio = clamp(options.spireHeightRatio, 0.85, 1.2, 1.0);
    const hasCandyCourtyard = options.hasCandyCourtyard !== undefined ? Boolean(options.hasCandyCourtyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, spireHeightRatio, hasCandyCourtyard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            wall: '#F8BBD0', icing: '#FFF6E8', wafer: '#D49B6A', roof: '#E05A8A',
            turf: '#78C882', gold: '#E2AD48', candyA: '#E63B5A', candyB: '#56CCF2', glow: '#FF9E2C'
        },
        mint_chocolate: {
            wall: '#B8E8D8', icing: '#FFF8EC', wafer: '#6B442A', roof: '#D94B78',
            turf: '#6BBF7A', gold: '#E8B954', candyA: '#E63B5A', candyB: '#9B6BFF', glow: '#FF9E2C'
        },
        blueberry_macaron: {
            wall: '#C7CEFA', icing: '#FFF7F0', wafer: '#CFA068', roof: '#6B52C9',
            turf: '#6BC48A', gold: '#F2C94C', candyA: '#FF4D88', candyB: '#42D4F4', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 2.1) * S,
        plinthH: 0.34 * S,
        plinthD: 6.4 * S,
        turfH: 0.14 * S,
        keepW: footprintWidth * S,
        keepH: 3.15 * S,
        keepD: 3.9 * S,
        keepRoofW: (footprintWidth + 0.55) * S,
        keepRoofD: 4.45 * S,
        keepRoofH: 1.55 * S,
        keepRoofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        rTurret: 0.62 * S,
        turretH: 3.65 * S * spireHeightRatio,
        turretConeH: 1.75 * S * spireHeightRatio,
        rCenter: 0.92 * S,
        centerTowerH: 2.35 * S * spireHeightRatio,
        centerSpireH: 2.45 * S * spireHeightRatio,
        gateW: 1.56 * S,
        gateH: 1.92 * S,
        hasCandyCourtyard: hasCandyCourtyard ? 1 : 0
    });

    const matWall = makeMat('mat_castle_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.84, metalness: 0.02, aoMode: 'warm', weathering: 'none'
    });
    const matIcing = makeMat('mat_castle_icing', 'secondary_trim', {
        color: pal.icing, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matWafer = makeMat('mat_castle_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matRoof = makeMat('mat_castle_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matTurf = makeMat('mat_castle_turf', 'stone_mineral', {
        color: pal.turf, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matGold = makeMat('mat_castle_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCandyA = makeMat('mat_castle_candy_a', 'cloth_accent', {
        color: pal.candyA, roughness: 0.12, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matCandyB = makeMat('mat_castle_candy_b', 'cloth_accent', {
        color: pal.candyB, roughness: 0.12, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_castle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_castle_wall) matByName.mat_castle_wall.color.set(p.wall);
        if (matByName.mat_castle_icing) matByName.mat_castle_icing.color.set(p.icing);
        if (matByName.mat_castle_wafer) matByName.mat_castle_wafer.color.set(p.wafer);
        if (matByName.mat_castle_roof) matByName.mat_castle_roof.color.set(p.roof);
        if (matByName.mat_castle_turf) matByName.mat_castle_turf.color.set(p.turf);
        if (matByName.mat_castle_gold) matByName.mat_castle_gold.color.set(p.gold);
        if (matByName.mat_castle_candy_a) matByName.mat_castle_candy_a.color.set(p.candyA);
        if (matByName.mat_castle_candy_b) matByName.mat_castle_candy_b.color.set(p.candyB);
        if (matByName.mat_castle_glow) {
            matByName.mat_castle_glow.color.set(g);
            setDayEmissive(matByName.mat_castle_glow, g, 0.22);
            setNightEmissive(matByName.mat_castle_glow, g, 1.55);
        }
    });

    // 1. Tiered Biscuit Plinth & Mint Frosting Turf
    const plinth = markNamedPart(makeMesh('castle_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45), matWafer));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfTopY = L.plinthH + L.turfH - 0.02 * S;
    const turf = markNamedPart(makeMesh('castle_plinth_turf', makeRoundedBox(L.plinthW - 0.26 * S, L.turfH, L.plinthD - 0.26 * S, 0.06 * S, 2, 2.45), matTurf));
    turf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(turf);

    // 2. Main Tapered Cake Keep + Wafer Dado + Icing Cornice + Flared Roof
    const wallBaseY = turfTopY - 0.02 * S;
    const keepTopY = wallBaseY + L.keepH;
    const keepMesh = markNamedPart(makeMesh('castle_main_keep', makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.12 * S, 2, 2.45, 0.94), matWall));
    keepMesh.position.set(0, wallBaseY + L.keepH * 0.5, 0);
    animGroup.add(keepMesh);

    const waferDado = makeMesh('castle_wafer_dado', makeRoundedBox(L.keepW + 0.14 * S, 0.54 * S, L.keepD + 0.14 * S, 0.08 * S, 2, 2.5), matWafer);
    waferDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(waferDado);

    const midIcingBand = makeMesh('castle_mid_icing_band', makeRoundedBox(L.keepW * 0.97 + 0.16 * S, 0.18 * S, L.keepD * 0.97 + 0.16 * S, 0.06 * S, 2, 2.5), matIcing);
    midIcingBand.position.set(0, wallBaseY + L.keepH * 0.52, 0);
    animGroup.add(midIcingBand);

    const topIcingCornice = makeMesh('castle_top_icing_cornice', makeRoundedBox(L.keepW * 0.94 + 0.26 * S, 0.24 * S, L.keepD * 0.94 + 0.26 * S, 0.08 * S, 2, 2.5), matIcing);
    topIcingCornice.position.set(0, keepTopY - 0.06 * S, 0);
    animGroup.add(topIcingCornice);

    // Parapet Merlons (Front & Back for 4-view richness)
    const merlonGeo = makeRoundedBox(0.36 * S, 0.30 * S, 0.22 * S, 0.05 * S, 1, 2.5);
    const merlonZ = L.keepD * 0.47 + 0.04 * S;
    for (const sz of [-1, 1]) {
        for (let mi = -2; mi <= 2; mi++) {
            const m = makeMesh(`castle_merlon_${sz > 0 ? 'f' : 'b'}_${mi + 3}`, merlonGeo, matIcing);
            m.position.set(mi * (L.keepW * 0.16), keepTopY + 0.16 * S, sz * merlonZ);
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // Flared Sugar-Glaze Keep Roof (ridgeAxis: 'x' for +Z front) + Gable Walls
    const roofBaseY = keepTopY - 0.04 * S;
    const keepRoof = markNamedPart(makeMesh('castle_keep_roof', makeFlaredRoof(L.keepRoofW, L.keepRoofH, L.keepRoofD, 0.16 * S, L.keepRoofSag, { ridgeAxis: 'x' }), matRoof));
    keepRoof.position.set(0, roofBaseY, 0);
    animGroup.add(keepRoof);

    const ridgeBeam = makeMesh('castle_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.keepRoofW + 0.12 * S, 0.22 * S, 0.24 * S, 0.06 * S, 2, 2.5)), matIcing);
    ridgeBeam.position.set(0, roofBaseY + L.keepRoofH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.keepD * 0.46;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.keepW * 0.45, gz, L.keepRoofW, L.keepRoofH, L.keepRoofD, L.keepRoofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`castle_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.keepW * 0.43), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 3. Central Hero Candy Spire + Helical Candy Ribbon + Skinned Pennant Flag
    const segLathe = lodSeg(14, 10);
    const centerBaseY = roofBaseY + L.keepRoofH * 0.42;
    const centerTowerGeo = makeLatheProfile([
        [0, 0],
        [L.rCenter * 1.08, 0],
        [L.rCenter * 1.04, 0.22 * S],
        [L.rCenter * 0.96, L.centerTowerH * 0.55],
        [L.rCenter * 0.88, L.centerTowerH - 0.18 * S],
        [L.rCenter * 1.02, L.centerTowerH],
        [0, L.centerTowerH]
    ], segLathe);
    const centerTower = markNamedPart(makeMesh('castle_central_tower', centerTowerGeo, matWall));
    centerTower.position.set(0, centerBaseY, 0);
    animGroup.add(centerTower);
    centerTowerGeo.dispose();

    const centerCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rCenter * 1.12, 0.04 * S],
        [L.rCenter * 1.16, 0.14 * S],
        [L.rCenter * 1.06, 0.24 * S],
        [0, 0.24 * S]
    ], segLathe);
    const centerCollar = makeMesh('castle_central_icing_collar', centerCollarGeo, matIcing);
    centerCollar.position.set(0, centerBaseY + L.centerTowerH - 0.08 * S, 0);
    animGroup.add(centerCollar);
    centerCollarGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface((y, t) => L.rCenter * (1.02 - 0.14 * t) + 0.03 * S, centerBaseY + 0.30 * S, centerBaseY + L.centerTowerH - 0.22 * S, {
        turns: 1.75, samples: 24, thickness: 0.08 * S, width: 0.16 * S, embed: 0.015 * S
    });
    animGroup.add(markNamedPart(makeMesh('castle_spire_candy_ribbon', spiralGeo, matCandyA)));
    spiralGeo.dispose();

    const centerSpireBaseY = centerBaseY + L.centerTowerH + 0.08 * S;
    const centerConeGeo = makeLatheProfile([
        [0, 0],
        [L.rCenter * 1.24, 0],
        [L.rCenter * 1.18, 0.12 * S],
        [L.rCenter * 0.72, L.centerSpireH * 0.42],
        [L.rCenter * 0.34, L.centerSpireH * 0.78],
        [0.08 * S, L.centerSpireH - 0.06 * S],
        [0, L.centerSpireH]
    ], segLathe);
    const centerCone = markNamedPart(makeMesh('castle_central_spire_cone', centerConeGeo, matRoof));
    centerCone.position.set(0, centerSpireBaseY, 0);
    animGroup.add(centerCone);
    centerConeGeo.dispose();

    const spireTipY = centerSpireBaseY + L.centerSpireH;
    const finialCrown = makeMesh('castle_spire_crown_ring', makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [0.26 * S, 0.14 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], 10), matGold);
    finialCrown.position.set(0, spireTipY - 0.06 * S, 0);
    animGroup.add(finialCrown);

    const spireOrb = makeMesh('castle_spire_candy_orb', new THREE.SphereGeometry(0.18 * S, 10, 8), matGlow, false);
    spireOrb.position.set(0, spireTipY + 0.24 * S, 0);
    animGroup.add(spireOrb);

    const flagPole = makeStrutBetween('castle_flag_pole', [0, spireTipY + 0.10 * S, 0], [0, spireTipY + 1.05 * S, 0], 0.028 * S, matGold, { parent: animGroup, embed: 0.04 * S });
    const flagGeo = makeSubdividedSheet(0.76 * S, 0.36 * S, 0.018 * S, {
        segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: 0.06 * S, centered: false
    });
    flagGeo.rotateZ(-Math.PI * 0.5);
    flagGeo.translate(0.02 * S, spireTipY + 0.88 * S, 0);
    const flagRig = bindAutoSkinByAxis('castle_pennant_flag', flagGeo, matCandyB, {
        boneCount: 3, bonePrefix: 'flag_main', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
    });
    flagRig.mesh.receiveShadow = false;
    flagGeo.dispose();

    // 4. Four Corner Turrets (Front-Left Hero Asymmetric Tall Turret + 3 Companion Turrets)
    const turretOffsetX = L.keepW * 0.47;
    const turretOffsetZ = L.keepD * 0.47;
    const turretSpecs = [
        { tag: 'fl', sx: 1, sz: 1, hMul: 1.16, coneMat: matCandyA, orbMat: matGold },
        { tag: 'fr', sx: -1, sz: 1, hMul: 0.96, coneMat: matRoof, orbMat: matCandyB },
        { tag: 'bl', sx: 1, sz: -1, hMul: 0.92, coneMat: matRoof, orbMat: matCandyA },
        { tag: 'br', sx: -1, sz: -1, hMul: 1.04, coneMat: matCandyB, orbMat: matGold }
    ];
    for (const ts of turretSpecs) {
        const tx = ts.sx * turretOffsetX;
        const tz = ts.sz * turretOffsetZ;
        const tH = L.turretH * ts.hMul;
        const cH = L.turretConeH * ts.hMul;

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.16, 0], [L.rTurret * 1.12, 0.44 * S], [L.rTurret * 1.02, 0.54 * S], [0, 0.54 * S]
        ], segLathe);
        const tBase = makeMesh(`turret_wafer_base_${ts.tag}`, baseGeo, matWafer);
        tBase.position.set(tx, wallBaseY, tz);
        animGroup.add(tBase);
        baseGeo.dispose();

        const drumGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.02, 0], [L.rTurret * 0.96, tH * 0.55], [L.rTurret * 0.92, tH - 0.14 * S], [L.rTurret * 1.04, tH], [0, tH]
        ], segLathe);
        const tDrum = markNamedPart(makeMesh(`turret_drum_${ts.tag}`, drumGeo, matWall));
        tDrum.position.set(tx, wallBaseY + 0.46 * S, tz);
        animGroup.add(tDrum);
        drumGeo.dispose();

        const rimY = wallBaseY + 0.46 * S + tH - 0.06 * S;
        const rimGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.16, 0.04 * S], [L.rTurret * 1.18, 0.14 * S], [L.rTurret * 1.06, 0.22 * S], [0, 0.22 * S]
        ], segLathe);
        const tRim = makeMesh(`turret_icing_rim_${ts.tag}`, rimGeo, matIcing);
        tRim.position.set(tx, rimY, tz);
        animGroup.add(tRim);
        rimGeo.dispose();

        const coneGeo = makeLatheProfile([
            [0, 0], [L.rTurret * 1.28, 0], [L.rTurret * 1.22, 0.10 * S], [L.rTurret * 0.68, cH * 0.48], [0.08 * S, cH - 0.05 * S], [0, cH]
        ], segLathe);
        const tCone = markNamedPart(makeMesh(`turret_cone_${ts.tag}`, coneGeo, ts.coneMat));
        tCone.position.set(tx, rimY + 0.14 * S, tz);
        animGroup.add(tCone);
        coneGeo.dispose();

        const orb = makeMesh(`turret_finial_${ts.tag}`, new THREE.SphereGeometry(0.14 * S, 8, 6), ts.orbMat);
        orb.position.set(tx, rimY + 0.14 * S + cH + 0.10 * S, tz);
        animGroup.add(orb);
    }

    // Hero Asymmetric Accent 1: Cupcake Chimney on Rear-Right Keep Roof
    const chimX = -L.keepW * 0.26;
    const chimZ = -L.keepD * 0.22;
    const chimBaseY = roofBaseY + L.keepRoofH * 0.30;
    const chimBody = markNamedPart(makeMesh('castle_cupcake_chimney', makeRoundedBox(0.56 * S, 1.35 * S, 0.56 * S, 0.07 * S, 2, 2.45, 0.88), matWafer));
    chimBody.position.set(chimX, chimBaseY + 0.66 * S, chimZ);
    const chimIcing = makeMesh('castle_chimney_icing', makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15 }), matIcing);
    chimIcing.position.set(chimX, chimBaseY + 1.34 * S, chimZ);
    const chimCherry = makeMesh('castle_chimney_cherry', new THREE.SphereGeometry(0.12 * S, 8, 6), matCandyA);
    chimCherry.position.set(chimX, chimBaseY + 1.62 * S, chimZ);
    animGroup.add(chimBody, chimIcing, chimCherry);

    // 5. Deep Recessed Gatehouse Entrance (+Z) + Peppermint Candy-Cane Columns + 512px Royal Candy Crest
    const gateZ = L.keepD * 0.5 + 0.08 * S;
    const gateFrame = markNamedPart(makeMesh('castle_gatehouse_frame', makeRecessedPanel(L.gateW, L.gateH, 0.36 * S, 0.18 * S, 0.24 * S, 0.03 * S), matIcing));
    gateFrame.position.set(0, wallBaseY + L.gateH * 0.5, gateZ);
    animGroup.add(gateFrame);

    for (const sgn of [-1, 1]) {
        const doorLeaf = makeMesh(`castle_gate_door_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.gateW * 0.36, L.gateH * 0.82, 0.08 * S, 0.02 * S, 1, 2.5), matWafer);
        doorLeaf.position.set(sgn * (L.gateW * 0.20), wallBaseY + L.gateH * 0.46, gateZ - 0.02 * S);
        const knocker = makeMesh(`castle_door_knocker_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.065 * S, 8, 6), matGold);
        knocker.position.set(sgn * (L.gateW * 0.08), wallBaseY + L.gateH * 0.48, gateZ + 0.05 * S);
        animGroup.add(doorLeaf, knocker);
    }

    const gatePediment = markNamedPart(makeMesh('castle_gate_pediment', makeRoundedBox(L.gateW + 0.38 * S, 0.68 * S, 0.44 * S, 0.10 * S, 2, 2.45, 0.86), matRoof));
    gatePediment.position.set(0, wallBaseY + L.gateH + 0.26 * S, gateZ + 0.02 * S);
    animGroup.add(gatePediment);

    const crestMat = makeCanvasDecal('mat_castle_royal_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.icing, primaryColor: pal.gold, accentColor: pal.candyA });
        ctx2d.strokeStyle = pal.candyA;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.60);
        ctx2d.lineTo(w * 0.34, h * 0.36);
        ctx2d.lineTo(w * 0.44, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.56, h * 0.48);
        ctx2d.lineTo(w * 0.66, h * 0.36);
        ctx2d.lineTo(w * 0.70, h * 0.60);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.18 });
    mountSurfaceDecal('castle_gate_crest_decal', gatePediment, crestMat, [0.52 * S, 0.52 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Flanking Candy-Cane Columns
    for (const sgn of [-1, 1]) {
        const cx = sgn * (L.gateW * 0.58);
        const canePts = [
            [cx, wallBaseY - 0.02 * S, gateZ + 0.16 * S],
            [cx, wallBaseY + L.gateH * 0.86, gateZ + 0.16 * S],
            [cx, wallBaseY + L.gateH + 0.24 * S, gateZ + 0.16 * S],
            [cx + sgn * 0.16 * S, wallBaseY + L.gateH + 0.40 * S, gateZ + 0.16 * S],
            [cx + sgn * 0.30 * S, wallBaseY + L.gateH + 0.24 * S, gateZ + 0.16 * S]
        ];
        const caneGeo = makeTaperedTube(canePts, 0.095 * S, 16, 8);
        animGroup.add(makeMesh(`castle_candy_cane_${sgn > 0 ? 'l' : 'r'}`, caneGeo, matCandyA));
        caneGeo.dispose();
    }

    // 6. Sugar-Glass Windows on All 4 Facades + Rear Frosted Balcony (-Z Back-3/4 Polish)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S);
    const winGlowGeo = makeRoundedBox(0.48 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.82 * S, 0.10 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const winY = wallBaseY + L.keepH * 0.72;
    const taperAtWin = 1 - 0.06 * ((winY - wallBaseY) / L.keepH);
    const slopeZ = Math.atan2(L.keepD * 0.5 * 0.06, L.keepH);
    const slopeX = Math.atan2(L.keepW * 0.5 * 0.06, L.keepH);

    const winPlacements = [
        [1, L.keepW * 0.27, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.keepW * 0.27, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.keepW * 0.24, -(L.keepD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -L.keepW * 0.24, -(L.keepD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.keepW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.keepW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`castle_win_frame_${wi}`, winFrameGeo, matIcing);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`castle_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`castle_win_sill_${wi}`, sillGeo, matGold);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); sillGeo.dispose();

    // Central Tower Front & Back Glowing Arched Windows
    const towerWinGeo = makeRoundedBox(0.36 * S, 0.58 * S, 0.14 * S, 0.06 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tw = makeMesh(`castle_spire_win_${sz > 0 ? 'f' : 'b'}`, towerWinGeo, matGlow, false);
        tw.position.set(0, centerBaseY + L.centerTowerH * 0.56, sz * (L.rCenter * 0.90));
        animGroup.add(tw);
    }
    towerWinGeo.dispose();

    // Rear Frosted Balcony (-Z) for Back-3/4 Polish
    const rearBalcDeck = markNamedPart(makeMesh('castle_rear_balcony_deck', makeRoundedBox(1.85 * S, 0.18 * S, 0.68 * S, 0.05 * S, 2, 2.5), matIcing));
    rearBalcDeck.position.set(0, wallBaseY + 1.48 * S, -(L.keepD * 0.5 + 0.24 * S));
    animGroup.add(rearBalcDeck);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_balcony_corbel_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.68 * S, wallBaseY + 1.04 * S, -L.keepD * 0.5], [sgn * 0.68 * S, wallBaseY + 1.44 * S, -(L.keepD * 0.5 + 0.48 * S)], 0.065 * S, matWafer, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`rear_balcony_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.82 * S, wallBaseY + 1.54 * S, -(L.keepD * 0.5 + 0.48 * S)], [sgn * 0.82 * S, wallBaseY + 2.02 * S, -(L.keepD * 0.5 + 0.48 * S)], 0.045 * S, matGold, { parent: animGroup, embed: 0.02 * S });
    }
    const rearRail = makeMesh('castle_rear_balcony_rail', makeRoundedBox(1.78 * S, 0.09 * S, 0.10 * S, 0.03 * S, 1, 2.5), matGold);
    rearRail.position.set(0, wallBaseY + 2.02 * S, -(L.keepD * 0.5 + 0.48 * S));
    animGroup.add(rearRail);

    // 7. Conditional Hero Candy Courtyard (Structure Knob)
    if (hasCandyCourtyard) {
        const maxPlinthX = L.plinthW * 0.5 - 0.52 * S;
        const maxPlinthZ = L.plinthD * 0.5 - 0.46 * S;

        // Wafer Stepping Stones from Gate to Front Plinth Edge
        const stepGeo = makeRoundedBox(0.92 * S, 0.08 * S, 0.46 * S, 0.03 * S, 1, 2.5);
        for (let si = 0; si < 2; si++) {
            const sz = Math.min(maxPlinthZ, L.keepD * 0.5 + 0.55 * S + si * 0.58 * S);
            const st = makeMesh(`castle_wafer_step_${si + 1}`, stepGeo, matWafer);
            st.position.set(0, turfTopY + 0.02 * S, sz);
            animGroup.add(st);
        }
        stepGeo.dispose();

        // Hero Asymmetric Accent 2: Giant Swirl Lollipop on Front-Right Courtyard
        const lolliX = -Math.min(maxPlinthX, L.keepW * 0.40 + 0.55 * S);
        const lolliZ = Math.min(maxPlinthZ, L.keepD * 0.5 + 0.62 * S);
        const rLolli = 0.46 * S;
        makeStrutBetween('courtyard_lollipop_stick', [lolliX, turfTopY - 0.03 * S, lolliZ], [lolliX, turfTopY + 1.48 * S, lolliZ], 0.045 * S, matIcing, { parent: animGroup, embed: 0.03 * S });
        const lolliDiscGeo = makeLatheProfile([
            [0, -0.09 * S], [rLolli * 0.92, -0.09 * S], [rLolli, 0], [rLolli * 0.92, 0.09 * S], [0, 0.09 * S]
        ], 14);
        lolliDiscGeo.rotateX(Math.PI * 0.5);
        const lolliHead = markNamedPart(makeMesh('courtyard_giant_lollipop', lolliDiscGeo, matCandyA));
        lolliHead.position.set(lolliX, turfTopY + 1.56 * S, lolliZ);
        animGroup.add(lolliHead);
        lolliDiscGeo.dispose();

        const swirlMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.candyA;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.icing;
            ctx2d.lineWidth = 28;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            for (let a = 0; a < Math.PI * 6; a += 0.14) {
                const rad = (a / (Math.PI * 6)) * (w * 0.44);
                const px = w * 0.5 + Math.cos(a) * rad;
                const py = h * 0.5 + Math.sin(a) * rad;
                if (a === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08 });
        mountSurfaceDecal('courtyard_lollipop_swirl_f', lolliHead, swirlMat, [rLolli * 1.72, rLolli * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
        });

        // Twin Sugar-Crystal Lantern Posts Flanking the Walkway
        const lanternPostZ = Math.min(maxPlinthZ, L.keepD * 0.5 + 0.85 * S);
        const lanternOrbGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.06 * S, 0.16 * S], [0, 0.16 * S]], 8);
        for (const sgn of [-1, 1]) {
            const lx = sgn * Math.min(maxPlinthX, 1.02 * S);
            makeStrutBetween(`courtyard_lantern_post_${sgn > 0 ? 'l' : 'r'}`, [lx, turfTopY - 0.03 * S, lanternPostZ], [lx, turfTopY + 0.96 * S, lanternPostZ], 0.042 * S, matGold, { parent: animGroup, embed: 0.03 * S });
            const lOrb = makeMesh(`courtyard_lantern_orb_${sgn > 0 ? 'l' : 'r'}`, lanternOrbGeo, matGlow, false);
            lOrb.position.set(lx, turfTopY + 1.06 * S, lanternPostZ);
            const lCap = makeMesh(`courtyard_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matRoof);
            lCap.position.set(lx, turfTopY + 1.16 * S, lanternPostZ);
            animGroup.add(lOrb, lCap);
        }
        lanternOrbGeo.dispose(); lanternCapGeo.dispose();

        // Plump Vinyl Gumdrop Bushes Clamped Inside Plinth
        const bushGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15 });
        const gumdropGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);
        const bushCoords = [
            [1, Math.min(maxPlinthX, L.keepW * 0.42 + 0.42 * S), Math.min(maxPlinthZ, L.keepD * 0.5 + 0.52 * S), matCandyB],
            [2, -Math.min(maxPlinthX, L.keepW * 0.42 + 0.42 * S), -Math.min(maxPlinthZ, L.keepD * 0.5 + 0.45 * S), matCandyA],
            [3, Math.min(maxPlinthX, L.keepW * 0.42 + 0.42 * S), -Math.min(maxPlinthZ, L.keepD * 0.5 + 0.45 * S), matCandyB]
        ];
        for (const [bi, bx, bz, dropMat] of bushCoords) {
            const bush = makeMesh(`courtyard_candy_bush_${bi}`, bushGeo, matTurf);
            bush.position.set(bx, turfTopY + 0.22 * S, bz);
            const drop = makeMesh(`courtyard_gumdrop_${bi}`, gumdropGeo, dropMat);
            drop.position.set(bx + 0.08 * S, turfTopY + 0.48 * S, bz + 0.06 * S);
            animGroup.add(bush, drop);
        }
        bushGeo.dispose(); gumdropGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, turfTopY, gateZ + 0.28 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 0.42 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + L.gateH + 0.62 * S, gateZ + 0.26 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, keepMesh], { name: 'col_castle_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([centerTower, centerCone], { name: 'col_castle_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}