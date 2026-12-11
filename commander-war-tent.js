// Asset: commander_war_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Hero Medieval Commander War Tent Pavilion with Flared Canvas Roof, Heraldic Porch, Skinned Pennants & War-Council Camp Gear.

export const meta = {
    id: 'commander_war_tent',
    name: 'Commander War Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tent', 'commander', 'medieval', 'camp', 'pavilion', 'war', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'cobalt_vanguard', 'emerald_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        tentStyle: { type: 'select', group: 'structure', default: 'pavilion_ridge', options: ['pavilion_ridge', 'twin_spire'] },
        hasWarCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Pavilion',
            values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 4.4, tentStyle: 'pavilion_ridge', hasWarCampGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Command Tent',
            values: { colorway: 'emerald_ranger', accentColor: '', footprintWidth: 3.8, tentStyle: 'pavilion_ridge', hasWarCampGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Marshal Pavilion',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', footprintWidth: 5.0, tentStyle: 'twin_spire', hasWarCampGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night War Council',
            values: { colorway: 'cobalt_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.4, tentStyle: 'twin_spire', hasWarCampGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Spire Field HQ',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.7, tentStyle: 'twin_spire', hasWarCampGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_siege_catapult', 'knight_weapon_rack', 'war_council_table', 'medieval_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSubdividedSheet, makeDiamondBlade, makeSmoothBlob, makeStrutBetween,
        bindAutoSkinByAxis, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'cobalt_vanguard', 'emerald_ranger'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const tentStyle = pick(options.tentStyle, ['pavilion_ridge', 'twin_spire'], 'pavilion_ridge');
    const hasWarCampGear = options.hasWarCampGear !== undefined ? Boolean(options.hasWarCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, tentStyle, hasWarCampGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            canvas: '#EFE4CE', faction: '#B8323E', trim: '#D8A84E', timber: '#7A4E2A',
            leather: '#543520', stone: '#6E7682', turf: '#588B44', glow: '#FF9E2C'
        },
        cobalt_vanguard: {
            canvas: '#ECE7DC', faction: '#2A5DA8', trim: '#DCE4F0', timber: '#664326',
            leather: '#4A3120', stone: '#6B7482', turf: '#548548', glow: '#FFAE38'
        },
        emerald_ranger: {
            canvas: '#E9DFC8', faction: '#2E724A', trim: '#D6A44C', timber: '#734A28',
            leather: '#573822', stone: '#727A76', turf: '#5E9244', glow: '#FFB83B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.18 * S;
    const wallD = 3.25 * S;
    const plinthH = 0.24 * S;
    const turfH = 0.06 * S;
    const deckH = 0.10 * S;
    const deckTopY = plinthH + turfH + deckH - 0.02 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = 1.92 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH,
        plinthD: 5.25 * S,
        turfH,
        deckH,
        deckTopY,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: roleProfile.wallTaper || 0.92,
        roofW: (footprintWidth + 0.78) * S,
        roofD: 4.05 * S,
        pitchH,
        roofThick: 0.14 * S,
        roofSag: 0.14 * S,
        roofBaseY,
        porchW: 1.82 * S,
        porchD: 0.98 * S,
        isTwinSpire: tentStyle === 'twin_spire',
        hasWarCampGear
    });

    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFaction = makeMat('mat_tent_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', {
        color: pal.faction, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matStone = makeMat('mat_tent_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02
    });
    const matTurf = makeMat('mat_tent_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.90, metalness: 0.01
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#D6A44A', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_faction) matByName.mat_tent_faction.color.set(p.faction);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.faction);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
        if (matByName.mat_tent_stone) matByName.mat_tent_stone.color.set(p.stone);
        if (matByName.mat_tent_turf) matByName.mat_tent_turf.color.set(p.turf);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    // ---- 1. Grounded Miniature Diorama Plinth, Turf Pad & Timber Deck ----
    const plinth = markNamedPart(makeMesh(
        'tent_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = makeMesh(
        'tent_turf_pad',
        makeRoundedBox(L.plinthW - 0.16 * S, L.turfH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.4),
        matTurf
    );
    turfPad.position.set(0, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfPad);

    const timberDeck = markNamedPart(makeMesh(
        'tent_timber_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.26 * S, L.deckH, L.wallD + 0.44 * S, 0.03 * S, 2, 2.5)),
        matTimber
    ));
    timberDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0.06 * S);
    animGroup.add(timberDeck);

    const entryStep = makeMesh(
        'tent_entry_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.porchW - 0.18 * S, 0.08 * S, 0.42 * S, 0.025 * S, 1, 2.5)),
        matTimber
    );
    entryStep.position.set(0, L.plinthH + L.turfH + 0.03 * S, L.wallD * 0.5 + 0.46 * S);
    animGroup.add(entryStep);

    // ---- 2. Tapered Canvas Tent Body, Leather Mud-Skirt & Corner Poles ----
    const tentBody = markNamedPart(makeMesh(
        'tent_canvas_body',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.12 * S, 2, 2.4, L.wallTaper),
        matCanvas
    ));
    tentBody.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentBody);

    const lowerSkirt = makeMesh(
        'tent_lower_skirt',
        makeRoundedBox(L.wallW + 0.08 * S, 0.34 * S, L.wallD + 0.08 * S, 0.08 * S, 2, 2.45, 0.98),
        matLeather
    );
    lowerSkirt.position.set(0, L.wallBaseY + 0.17 * S, 0);
    animGroup.add(lowerSkirt);

    const rPole = 0.075 * S;
    const cornerPoleGeo = makeLatheProfile([
        [0, 0], [rPole * 1.15, 0], [rPole * 1.15, 0.18 * S],
        [rPole, 0.22 * S], [rPole * 0.92, L.wallH - 0.12 * S],
        [rPole * 1.12, L.wallH - 0.06 * S], [rPole * 1.12, L.wallH + 0.06 * S],
        [0, L.wallH + 0.08 * S]
    ], 10);
    const poleOffX = L.wallW * 0.485;
    const poleOffZ = L.wallD * 0.485;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPoleGeo, matTimber);
            pole.position.set(sx * poleOffX, L.wallBaseY - 0.02 * S, sz * poleOffZ);
            animGroup.add(pole);
        }
    }
    cornerPoleGeo.dispose();

    // ---- 3. Flared Pavilion Roof, Gables, Striped Ribs & Valance ----
    const roofMesh = markNamedPart(makeMesh(
        'tent_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matFaction
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sx * (L.wallW * 0.44), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const ridgeBeam = makeMesh(
        'tent_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
        matTimber
    );
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Striped roof drapery ribs across pitch (great top-down & 3/4 readability)
    const ribHalfD = L.roofD * 0.485;
    for (const [ri, rx] of [-L.roofW * 0.30, 0, L.roofW * 0.30].entries()) {
        const ribPts = [];
        for (let k = 0; k <= 10; k++) {
            const rz = -ribHalfD + (k / 10) * ribHalfD * 2;
            const ry = L.roofBaseY + evalFlaredRoofY(rx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.54;
            ribPts.push([rx, ry, rz]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.055 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        const rib = makeMesh(`tent_roof_rib_${ri + 1}`, ribGeo, ri === 1 ? matTrim : matCanvas);
        animGroup.add(rib);
    }

    // Eaves valance trim bands
    const valanceY = L.roofBaseY - 0.10 * S;
    const valF = makeMesh('tent_valance_front', makeRoundedBox(L.roofW - 0.08 * S, 0.22 * S, 0.06 * S, 0.02 * S, 1, 2.5), matTrim);
    valF.position.set(0, valanceY, L.roofD * 0.485);
    const valB = makeMesh('tent_valance_back', makeRoundedBox(L.roofW - 0.08 * S, 0.22 * S, 0.06 * S, 0.02 * S, 1, 2.5), matTrim);
    valB.position.set(0, valanceY, -L.roofD * 0.485);
    const valL = makeMesh('tent_valance_left', makeRoundedBox(0.06 * S, 0.22 * S, L.roofD - 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    valL.position.set(L.roofW * 0.485, valanceY, 0);
    const valR = makeMesh('tent_valance_right', makeRoundedBox(0.06 * S, 0.22 * S, L.roofD - 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    valR.position.set(-L.roofW * 0.485, valanceY, 0);
    animGroup.add(valF, valB, valL, valR);

    // ---- 4. Tent Roof Finial Spire(s) & Skinned Command Pennants (Structure Knob: tentStyle) ----
    const spireTopBaseY = L.roofBaseY + L.pitchH + 0.10 * S;
    const spireXs = L.isTwinSpire ? [-L.wallW * 0.30, L.wallW * 0.30] : [0];
    const spireGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.10 * S], [0.055 * S, 0.16 * S],
        [0.045 * S, 0.88 * S], [0.095 * S, 0.96 * S], [0.085 * S, 1.06 * S],
        [0.032 * S, 1.18 * S], [0, 1.32 * S]
    ], 12);

    for (const [si, sx] of spireXs.entries()) {
        const tag = L.isTwinSpire ? (sx > 0 ? 'l' : 'r') : 'main';
        const spire = markNamedPart(makeMesh(`tent_finial_spire_${tag}`, spireGeo, matBrass));
        spire.position.set(sx, spireTopBaseY, 0);
        animGroup.add(spire);

        const flagW = (L.isTwinSpire ? 0.92 : 1.18) * S;
        const flagH = (L.isTwinSpire ? 0.34 : 0.42) * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.016 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateY(Math.PI * 0.5);
        flagGeo.translate(0, -flagH * 0.5, -0.02 * S);
        const flagRig = bindAutoSkinByAxis(`tent_pennant_${tag}`, flagGeo, matFlag, {
            boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'z', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(sx, spireTopBaseY + 0.72 * S, 0);
        flagRig.mesh.receiveShadow = false;
    }
    spireGeo.dispose();

    if (L.isTwinSpire) {
        const ridgeCrest = makeMesh(
            'tent_ridge_crest_orb',
            makeLatheProfile([
                [0, 0], [0.14 * S, 0], [0.12 * S, 0.08 * S], [0.16 * S, 0.22 * S],
                [0.12 * S, 0.34 * S], [0.03 * S, 0.42 * S], [0, 0.46 * S]
            ], 12),
            matBrass
        );
        ridgeCrest.position.set(0, spireTopBaseY, 0);
        animGroup.add(ridgeCrest);
    }

    // ---- 5. Tensioned Guy Ropes & Ground Stakes (Clamped Strictly Inside Plinth) ----
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.04 * S], [0.055 * S, 0.34 * S], [0.068 * S, 0.38 * S], [0, 0.40 * S]
    ], 8);
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.16 * S;
    const guyAnchors = [
        ['fl', L.roofW * 0.46, L.roofD * 0.42, Math.min(L.roofW * 0.5 + 0.32 * S, maxStakeX), Math.min(L.roofD * 0.44, maxStakeZ)],
        ['fr', -L.roofW * 0.46, L.roofD * 0.42, -Math.min(L.roofW * 0.5 + 0.32 * S, maxStakeX), Math.min(L.roofD * 0.44, maxStakeZ)],
        ['ml', L.roofW * 0.46, 0, Math.min(L.roofW * 0.5 + 0.34 * S, maxStakeX), 0],
        ['mr', -L.roofW * 0.46, 0, -Math.min(L.roofW * 0.5 + 0.34 * S, maxStakeX), 0],
        ['bl', L.roofW * 0.46, -L.roofD * 0.42, Math.min(L.roofW * 0.5 + 0.32 * S, maxStakeX), -Math.min(L.roofD * 0.44, maxStakeZ)],
        ['br', -L.roofW * 0.46, -L.roofD * 0.42, -Math.min(L.roofW * 0.5 + 0.32 * S, maxStakeX), -Math.min(L.roofD * 0.44, maxStakeZ)]
    ];
    for (const [gtag, ex, ez, gx, gz] of guyAnchors) {
        const stake = makeMesh(`tent_stake_${gtag}`, stakeGeo, matTimber);
        stake.position.set(gx, L.plinthH + L.turfH - 0.05 * S, gz);
        stake.rotation.z = gx > 0 ? -0.26 : 0.26;
        animGroup.add(stake);
        makeStrutBetween(
            `tent_guy_rope_${gtag}`,
            [ex, L.roofBaseY + 0.02 * S, ez],
            [gx, L.plinthH + L.turfH + 0.24 * S, gz],
            0.016 * S, matLeather, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }
    stakeGeo.dispose();

    // ---- 6. Grand Recessed Front Entrance Vestibule, Tied Flaps, Porch Canopy & Lantern ----
    const frontWallZ = L.wallD * 0.5;
    const vestibule = markNamedPart(makeMesh(
        'tent_front_vestibule',
        makeRecessedPanel(1.42 * S, 1.82 * S, 0.34 * S, 0.11 * S, 0.24 * S, 0.02 * S),
        matTimber
    ));
    vestibule.position.set(0, L.wallBaseY + 0.91 * S, frontWallZ + 0.04 * S);
    animGroup.add(vestibule);

    const interiorGlow = makeMesh(
        'tent_interior_glow',
        makeRoundedBox(1.14 * S, 1.56 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow, false
    );
    interiorGlow.position.set(0, L.wallBaseY + 0.91 * S, frontWallZ - 0.02 * S);
    animGroup.add(interiorGlow);

    // Draped tie-back entrance curtains
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const flapPts = [
            [sx * 0.26 * S, L.wallBaseY + 1.76 * S, frontWallZ + 0.16 * S],
            [sx * 0.56 * S, L.wallBaseY + 1.24 * S, frontWallZ + 0.22 * S],
            [sx * 0.64 * S, L.wallBaseY + 0.84 * S, frontWallZ + 0.24 * S],
            [sx * 0.72 * S, L.wallBaseY + 0.16 * S, frontWallZ + 0.20 * S]
        ];
        const flap = makeMesh(
            `tent_entry_flap_${tag}`,
            makeTaperedTube(flapPts, [0.15 * S, 0.13 * S, 0.09 * S, 0.16 * S], 10, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1] }),
            matFaction
        );
        const tie = makeMesh(
            `tent_flap_tie_${tag}`,
            makeRoundedBox(0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matBrass
        );
        tie.position.set(sx * 0.64 * S, L.wallBaseY + 0.84 * S, frontWallZ + 0.24 * S);
        animGroup.add(flap, tie);
    }

    // Projecting command porch awning + twin timber support posts
    const porchZ = frontWallZ + L.porchD * 0.52;
    const porchAwning = markNamedPart(makeMesh(
        'tent_porch_awning',
        makeRoundedBox(L.porchW, 0.11 * S, L.porchD, 0.035 * S, 2, 2.4),
        matFaction
    ));
    porchAwning.position.set(0, L.wallBaseY + 1.98 * S, porchZ);
    porchAwning.rotation.x = 0.24;
    animGroup.add(porchAwning);

    const porchTrim = makeMesh(
        'tent_porch_trim',
        makeRoundedBox(L.porchW + 0.04 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matTrim
    );
    porchTrim.position.set(0, L.wallBaseY + 1.82 * S, frontWallZ + L.porchD - 0.01 * S);
    animGroup.add(porchTrim);

    const rPorchPole = 0.062 * S;
    const porchPostGeo = makeLatheProfile([
        [0, 0], [rPorchPole * 1.3, 0], [rPorchPole * 1.2, 0.14 * S],
        [rPorchPole, 0.18 * S], [rPorchPole * 0.92, 1.86 * S],
        [rPorchPole * 1.25, 1.92 * S], [0, 1.96 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.porchW * 0.44);
        const pz = frontWallZ + L.porchD - 0.12 * S;
        const post = makeMesh(`tent_porch_post_${tag}`, porchPostGeo, matTimber);
        post.position.set(px, L.plinthH + L.turfH - 0.02 * S, pz);
        animGroup.add(post);
        makeStrutBetween(
            `tent_porch_brace_${tag}`,
            [px, L.wallBaseY + 1.44 * S, frontWallZ + 0.06 * S],
            [px, L.wallBaseY + 1.84 * S, pz],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }
    porchPostGeo.dispose();

    // Heraldic Command Shield Plaque & 512px Motif Decal above Porch
    const crestPlaque = markNamedPart(makeMesh(
        'tent_heraldry_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.68 * S, 0.10 * S, 0.03 * S, 2, 2.4)),
        matTimber
    ));
    crestPlaque.position.set(0, L.wallBaseY + 2.26 * S, frontWallZ + 0.30 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_tent_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.faction, primaryColor: '#E6B84C', accentColor: pal.canvas
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tent_heraldry_decal', crestPlaque, heraldryMat, [0.58 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Hanging Command Lantern on right porch post (chain bridged cleanly)
    const lanX = -(L.porchW * 0.44) - 0.24 * S;
    const lanZ = frontWallZ + L.porchD - 0.12 * S;
    makeStrutBetween('lantern_arm', [-(L.porchW * 0.44), L.wallBaseY + 1.78 * S, lanZ], [lanX - 0.04 * S, L.wallBaseY + 1.78 * S, lanZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanX, L.wallBaseY + 1.78 * S, lanZ], [lanX, L.wallBaseY + 1.52 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('tent_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.10 * S], [0, 0.13 * S]], 8), matIron);
    lanternCap.position.set(lanX, L.wallBaseY + 1.44 * S, lanZ);
    const lanternCore = markNamedPart(makeMesh('tent_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(lanX, L.wallBaseY + 1.33 * S, lanZ);
    const lanternBase = makeMesh('tent_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanX, L.wallBaseY + 1.20 * S, lanZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // ---- 7. Side Windows & Back-3/4 Supply Flap Detail ----
    const sideWinFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const sideWinGlassGeo = makeRoundedBox(0.56 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sideAwningGeo = makeRoundedBox(0.86 * S, 0.14 * S, 0.22 * S, 0.04 * S, 1, 2.4);
    const winY = L.wallBaseY + 1.26 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);

    for (const [wi, wx, wz, ry] of [
        ['l', L.wallW * 0.5 * taperWin + 0.02 * S, 0.10 * S, Math.PI * 0.5],
        ['r', -(L.wallW * 0.5 * taperWin + 0.02 * S), 0.10 * S, -Math.PI * 0.5],
        ['back', 0, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, sideWinFrameGeo, matLeather);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`tent_win_glow_${wi}`, sideWinGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        const wa = makeMesh(`tent_win_roll_${wi}`, sideAwningGeo, matFaction);
        wa.position.set(wx + Math.sin(ry) * 0.08 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.08 * S);
        wa.rotation.y = ry;
        animGroup.add(wf, wg, wa);
    }
    sideWinFrameGeo.dispose();
    sideWinGlassGeo.dispose();
    sideAwningGeo.dispose();

    // Rear canvas supply flap with leather cinch straps (back_34 storytelling)
    const rearFlap = makeMesh(
        'tent_rear_supply_flap',
        makeRoundedBox(1.24 * S, 0.88 * S, 0.08 * S, 0.03 * S, 1, 2.5),
        matFaction
    );
    rearFlap.position.set(0, L.wallBaseY + 0.44 * S, -L.wallD * 0.5 - 0.02 * S);
    animGroup.add(rearFlap);
    for (const sx of [-0.36 * S, 0.36 * S]) {
        const strap = makeMesh(`tent_rear_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.72 * S, 0.05 * S, 0.015 * S, 1, 2.5), matLeather);
        strap.position.set(sx, L.wallBaseY + 0.50 * S, -L.wallD * 0.5 - 0.06 * S);
        const buckle = makeMesh(`tent_rear_buckle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
        buckle.position.set(sx, L.wallBaseY + 0.24 * S, -L.wallD * 0.5 - 0.07 * S);
        animGroup.add(strap, buckle);
    }

    // ---- 8. Hero Asymmetric War Camp Gear (Structure Knob: hasWarCampGear) ----
    let mapTableTopY = 0;
    let mapTableX = 0;
    let mapTableZ = 0;

    if (L.hasWarCampGear) {
        const groundY = L.plinthH + L.turfH - 0.02 * S;

        // A. Front-Left War Council Map Table + 512px Tactical Map Decal
        mapTableX = Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.72 * S);
        mapTableZ = Math.min(frontWallZ + 0.72 * S, L.plinthD * 0.5 - 0.56 * S);
        const tblW = 1.12 * S;
        const tblD = 0.76 * S;
        const tblH = 0.78 * S;
        mapTableTopY = groundY + tblH;

        const tableTop = markNamedPart(makeMesh(
            'camp_war_table',
            bakeConvexEdgeHighlight(makeRoundedBox(tblW, 0.09 * S, tblD, 0.025 * S, 2, 2.5)),
            matTimber
        ));
        tableTop.position.set(mapTableX, mapTableTopY - 0.045 * S, mapTableZ);
        animGroup.add(tableTop);

        for (const sx of [-1, 1]) {
            const lx = mapTableX + sx * (tblW * 0.38);
            const leg = makeMesh(`camp_table_leg_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, tblH - 0.06 * S, tblD * 0.78, 0.02 * S, 1, 2.5), matTimber);
            leg.position.set(lx, groundY + (tblH - 0.06 * S) * 0.5, mapTableZ);
            animGroup.add(leg);
        }
        makeStrutBetween('camp_table_stretcher', [mapTableX - tblW * 0.38, groundY + 0.24 * S, mapTableZ], [mapTableX + tblW * 0.38, groundY + 0.24 * S, mapTableZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        const warMapMat = makeCanvasDecal('mat_camp_war_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D5AE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4C2B';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.strokeStyle = '#9C7B4E';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.moveTo(40, h * 0.62);
            ctx2d.bezierCurveTo(w * 0.32, h * 0.34, w * 0.62, h * 0.78, w - 42, h * 0.40);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#B8323E';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.72);
            ctx2d.lineTo(w * 0.56, h * 0.38);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2A5DA8';
            ctx2d.fillRect(w * 0.64, h * 0.26, 44, 30);
            ctx2d.fillStyle = '#B8323E';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.22, h * 0.72, 20, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A311B';
            ctx2d.font = 'bold 34px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SECTOR IV', w * 0.5, 68, w - 96);
        }, { width: 512, height: 384, roughness: 0.78, metalness: 0.02, transparent: false });
        mountSurfaceDecal('camp_war_map_decal', tableTop, warMapMat, [tblW * 0.84, tblD * 0.80], {
            face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const pawnGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.03 * S, 0.08 * S], [0.048 * S, 0.13 * S], [0, 0.16 * S]], 8);
        for (const [pi, dx, dz] of [[1, -0.22 * S, 0.10 * S], [2, 0.18 * S, -0.08 * S]]) {
            const pawn = makeMesh(`camp_map_pawn_${pi}`, pawnGeo, pi === 1 ? matBrass : matFaction);
            pawn.position.set(mapTableX + dx, mapTableTopY - 0.005 * S, mapTableZ + dz);
            animGroup.add(pawn);
        }
        pawnGeo.dispose();

        // B. Front-Right Standing Iron War Brazier (Clamped Inside Plinth)
        const brazX = -Math.min(L.wallW * 0.38, L.plinthW * 0.5 - 0.56 * S);
        const brazZ = Math.min(frontWallZ + 0.72 * S, L.plinthD * 0.5 - 0.54 * S);
        const brazBowlY = groundY + 0.64 * S;
        const brazBowl = markNamedPart(makeMesh(
            'camp_war_brazier',
            makeLatheProfile([
                [0, 0], [0.16 * S, 0.02 * S], [0.30 * S, 0.16 * S],
                [0.34 * S, 0.30 * S], [0.28 * S, 0.30 * S], [0.22 * S, 0.14 * S], [0, 0.10 * S]
            ], 12),
            matIron
        ));
        brazBowl.position.set(brazX, brazBowlY, brazZ);
        animGroup.add(brazBowl);

        const brazEmbers = makeMesh(
            'camp_brazier_embers',
            makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }),
            matGlow, false
        );
        brazEmbers.position.set(brazX, brazBowlY + 0.24 * S, brazZ);
        animGroup.add(brazEmbers);

        for (let bi = 0; bi < 3; bi++) {
            const ang = (bi / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `camp_brazier_leg_${bi + 1}`,
                [brazX + Math.cos(ang) * 0.16 * S, brazBowlY + 0.08 * S, brazZ + Math.sin(ang) * 0.16 * S],
                [brazX + Math.cos(ang) * 0.30 * S, groundY, brazZ + Math.sin(ang) * 0.30 * S],
                0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // C. Right-Front Heraldic Shield & Commander Spear leaning on Rack
        const rackX = -Math.min(L.wallW * 0.48, L.plinthW * 0.5 - 0.52 * S);
        const rackZ = frontWallZ + 0.18 * S;
        const shieldMesh = markNamedPart(makeMesh(
            'camp_commander_shield',
            makeLatheProfile([[0, 0], [0.34 * S, 0.03 * S], [0.35 * S, 0.08 * S], [0.09 * S, 0.13 * S], [0, 0.15 * S]], 14),
            matFaction
        ));
        shieldMesh.position.set(rackX, groundY + 0.34 * S, rackZ + 0.08 * S);
        shieldMesh.rotation.set(Math.PI * 0.42, 0.28, 0);
        animGroup.add(shieldMesh);

        const spearShaft = makeMesh(
            'camp_commander_spear_shaft',
            makeTaperedTube([[0, 0, 0], [0, 1.92 * S, 0]], [0.028 * S, 0.024 * S], 6, 8),
            matTimber
        );
        spearShaft.position.set(rackX - 0.26 * S, groundY, rackZ - 0.06 * S);
        spearShaft.rotation.z = -0.10;
        const spearHead = makeMesh('camp_commander_spear_head', makeDiamondBlade(0.36 * S, 0.055 * S, 0.085 * S, 0.024 * S, 0.65), matBrass);
        spearHead.position.set(rackX - 0.26 * S + Math.sin(0.10) * 1.92 * S, groundY + Math.cos(0.10) * 1.92 * S, rackZ - 0.06 * S);
        spearHead.rotation.z = -0.10;
        animGroup.add(spearShaft, spearHead);

        // D. Rear-Left Oak Supply Barrels & Ration Crate (Back-3/4 Silhouette Balance)
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.29 * S, 0.24 * S], [0.30 * S, 0.42 * S],
            [0.29 * S, 0.60 * S], [0.24 * S, 0.80 * S], [0, 0.80 * S]
        ], 12);
        const backSupplyZ = -Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.48 * S);
        const barrelX = Math.min(L.wallW * 0.34, L.plinthW * 0.5 - 0.56 * S);
        for (const [bi, bx, bz] of [[1, barrelX, backSupplyZ], [2, barrelX - 0.62 * S, backSupplyZ + 0.08 * S]]) {
            const barrel = makeMesh(`camp_supply_barrel_${bi}`, barrelGeo, matTimber);
            barrel.position.set(bx, groundY, bz);
            barrel.rotation.z = (rand() - 0.5) * 0.06;
            const hoop = makeMesh(`camp_barrel_hoop_${bi}`, makeRoundedBox(0.62 * S, 0.07 * S, 0.62 * S, 0.28 * S, 2, 2.0), matIron);
            hoop.position.set(bx, groundY + 0.40 * S, bz);
            animGroup.add(barrel, hoop);
        }
        barrelGeo.dispose();

        const crate = markNamedPart(makeMesh(
            'camp_ration_crate',
            makeRecessedPanel(0.76 * S, 0.62 * S, 0.68 * S, 0.07 * S, 0.06 * S, 0.015 * S),
            matTimber
        ));
        crate.position.set(-Math.min(L.wallW * 0.32, L.plinthW * 0.5 - 0.56 * S), groundY + 0.31 * S, backSupplyZ + 0.04 * S);
        crate.rotation.y = 0.14;
        animGroup.add(crate);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.deckTopY, frontWallZ + 0.56 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, spireTopBaseY + 0.12 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (L.hasWarCampGear) {
        addSocket('tabletop_center', animGroup, [mapTableX, mapTableTopY, mapTableZ], [0, 0, 0], {
            accepts: ['tome', 'pickup', 'prop_small']
        });
    }

    addCollider({
        name: 'col_tent_plinth', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.turfH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.turfH) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tent_body', type: 'box', parentNode: animGroup,
        center: [0, L.wallBaseY + L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_tent_roof_f', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tent_roof_b', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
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