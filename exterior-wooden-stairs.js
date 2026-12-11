// Asset: exterior_wooden_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.000m exterior timber staircase with stone pier footings, notched stringers,
// chamfered treads, configurable balustrade, under-stair support frame, and post lanterns.

export const meta = {
    id: 'exterior_wooden_stairs',
    name: 'Exterior Wooden Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'exterior_porch_entry'],
    sceneTags: ['stairs', 'wooden', 'exterior', 'porch', 'modular', 'timber', 'cottage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_oak', 'painted_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'full_balustrade', options: ['full_balustrade', 'open_ranch', 'none'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Cedar Porch Stairs',
            values: { colorway: 'warm_cedar', accentColor: '', stairHeight: 1.6, stepCount: 7, railingStyle: 'full_balustrade', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Garden Steps',
            values: { colorway: 'weathered_oak', accentColor: '', stairHeight: 1.2, stepCount: 5, railingStyle: 'none', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cottage Entry',
            values: { colorway: 'painted_cottage', accentColor: '', stairHeight: 2.0, stepCount: 9, railingStyle: 'full_balustrade', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Evening Porch',
            values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', stairHeight: 1.6, stepCount: 7, railingStyle: 'open_ranch', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Ranch Steps',
            values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', stairHeight: 1.8, stepCount: 8, railingStyle: 'open_ranch', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_porch_deck_2m', 'cottage_timber_balcony_railing', 'stone_garden_retaining_wall', 'wrought_iron_porch_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_oak', 'painted_cottage'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.2, 2.0, 1.6);
    const stepCount = clampInt(options.stepCount, 5, 9, 7);
    const railingStyle = pick(options.railingStyle, ['full_balustrade', 'open_ranch', 'none'], 'full_balustrade');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_cedar: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            woodTrim: '#B68452',
            stone: '#7A828E',
            iron: '#363D46',
            brass: '#D4A24C',
            flame: '#FF9E2C'
        },
        weathered_oak: {
            woodMain: '#847463',
            woodDark: '#594D41',
            woodTrim: '#9E8E7B',
            stone: '#6D747E',
            iron: '#2E343B',
            brass: '#B89352',
            flame: '#FF9E2C'
        },
        painted_cottage: {
            woodMain: '#8E623B',
            woodDark: '#5A3A22',
            woodTrim: '#EDE5D6',
            stone: '#838A94',
            iron: '#343A42',
            brass: '#D9AA55',
            flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const flameHex = resolveHex(accentColor, pal.flame);

    const riserHVal = stairHeight / stepCount;
    const treadRunVal = clamp(0.28 - (stepCount - 5) * 0.01, 0.23, 0.28, 0.26);
    const flightRunVal = treadRunVal * (stepCount - 1);
    const landingDVal = 0.64;
    const totalDVal = flightRunVal + landingDVal;
    const halfDVal = totalDVal * 0.5;
    const zRearVal = -halfDVal;
    const zLandingFrontVal = zRearVal + landingDVal;
    const zFrontVal = halfDVal;

    const L = strictLayout({
        stairW: 2.0,
        stairH: stairHeight,
        stepCount,
        riserH: riserHVal,
        treadRun: treadRunVal,
        treadThick: 0.044,
        treadNosing: 0.028,
        treadW: 1.984,
        riserW: 1.952,
        flightRun: flightRunVal,
        landingD: landingDVal,
        totalD: totalDVal,
        halfD: halfDVal,
        zRear: zRearVal,
        zLandingFront: zLandingFrontVal,
        zFront: zFrontVal,
        stringerX: 0.875,
        stringerThick: 0.088,
        newelX: 0.895,
        newelSize: 0.116,
        railHeight: 0.88,
        plinthH: 0.068,
        postSize: 0.12,
        aoMaxY: stairHeight + 1.15
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.aoMaxY]
    });
    const matWoodMain = makeMat('mat_stair_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.aoMaxY]
    });
    const matWoodDark = makeMat('mat_stair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04, aoYRange: [0, L.aoMaxY]
    });
    const matWoodTrim = makeMat('mat_stair_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.66, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.aoMaxY]
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stair_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 14', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_wood_main) matByName.mat_stair_wood_main.color.set(p.woodMain);
        if (matByName.mat_stair_wood_dark) matByName.mat_stair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stair_wood_trim) matByName.mat_stair_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.25);
            setNightEmissive(matByName.mat_stair_flame, f, 1.55);
        }
    });

    // 1. Stone Threshold Pad & Pier Footings (Locks Exact 2.000m Width)
    const frontPadD = 0.34;
    const frontPad = markNamedPart(makeMesh(
        'stone_threshold_pad',
        makeRoundedBox(L.stairW, L.plinthH, frontPadD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    frontPad.position.set(0, L.plinthH * 0.5, L.zFront - frontPadD * 0.5 + 0.04);
    animGroup.add(frontPad);

    const pierFootGeo = makeRoundedBox(0.22, 0.14, 0.22, 0.014, 2, smoothVal);
    const rearPostXs = [-L.stringerX, 0, L.stringerX];
    const zRearPost = L.zRear + 0.11;
    for (let i = 0; i < rearPostXs.length; i++) {
        const pf = markNamedPart(makeMesh(`stone_pier_footing_${i + 1}`, pierFootGeo, matStone));
        pf.position.set(rearPostXs[i], 0.07, zRearPost);
        animGroup.add(pf);
    }
    const midPierGeo = makeRoundedBox(0.20, 0.12, 0.20, 0.012, 2, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mp = makeMesh(`stone_mid_footing_${tag}`, midPierGeo, matStone);
        mp.position.set(sgn * L.stringerX, 0.06, L.zLandingFront + 0.04);
        animGroup.add(mp);
    }
    pierFootGeo.dispose();
    midPierGeo.dispose();

    // 2. Sculpted Timber Stringer Carriages (Left, Center, Right)
    const topUnderY = L.stairH - L.treadThick;
    const carriageH = 0.24;
    const stringerPts = [
        [L.zFront - 0.02, L.plinthH - 0.015],
        [L.zFront - 0.02, Math.max(L.plinthH + 0.05, L.riserH - L.treadThick + 0.01)],
        [L.zLandingFront, topUnderY + 0.012],
        [L.zRear + 0.02, topUnderY + 0.012],
        [L.zRear + 0.02, Math.max(L.plinthH + 0.10, topUnderY - carriageH)],
        [L.zLandingFront + 0.06, Math.max(L.plinthH + 0.10, topUnderY - carriageH)],
        [L.zFront - 0.26, L.plinthH - 0.015]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(stringerPts, L.stringerThick, 0.008, { axis: 'x', cornerRadius: 0.008, bevelSegments: 2 })
    );
    const stringerNames = ['stringer_beam_r', 'stringer_beam_center', 'stringer_beam_l'];
    for (let i = 0; i < rearPostXs.length; i++) {
        const st = markNamedPart(makeMesh(stringerNames[i], stringerGeo, matWoodDark));
        st.position.set(rearPostXs[i], 0, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // 3. Ascending Chamfered Treads & Recessed Risers
    const treadD = L.treadRun + L.treadNosing;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, L.treadThick, treadD, 0.010, 2, smoothVal));
    const riserHNet = Math.max(0.06, L.riserH - L.treadThick + 0.014);
    const riserGeo = makeRoundedBox(L.riserW, riserHNet, 0.026, 0.005, 1, 2.6);

    let firstRiserMesh = null;
    for (let i = 0; i < L.stepCount - 1; i++) {
        const stepTopY = (i + 1) * L.riserH;
        const stepBackZ = L.zFront - (i + 1) * L.treadRun;
        const treadCenterZ = stepBackZ + L.treadRun * 0.5 + L.treadNosing * 0.5;

        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matWoodMain));
        tread.position.set(0, stepTopY - L.treadThick * 0.5, treadCenterZ);
        tread.rotation.z = (rand() - 0.5) * 0.006;
        animGroup.add(tread);

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matWoodTrim);
        const riserBotY = i === 0 ? L.plinthH - 0.01 : i * L.riserH - 0.008;
        const rCenterY = (riserBotY + (stepTopY - L.treadThick + 0.006)) * 0.5;
        riser.position.set(0, rCenterY, stepBackZ + L.treadRun - 0.016);
        animGroup.add(riser);
        if (i === 0) firstRiserMesh = riser;
    }

    const topRiser = makeMesh('stair_riser_top', riserGeo, matWoodTrim);
    topRiser.position.set(0, L.stairH - L.riserH * 0.5 - L.treadThick * 0.25, L.zLandingFront - 0.016);
    animGroup.add(topRiser);
    treadGeo.dispose();
    riserGeo.dispose();

    // 4. Upper Landing Deck (2.000m Flat-Mating Rim + Individual Planks + Rear Ledger)
    const rimH = 0.14;
    const landingRim = markNamedPart(makeMesh(
        'landing_rim_frame',
        makeRoundedBox(L.stairW, rimH, L.landingD - 0.02, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWoodDark
    ));
    landingRim.position.set(0, L.stairH - L.treadThick - rimH * 0.5 + 0.004, L.zRear + L.landingD * 0.5);
    animGroup.add(landingRim);

    const plankCount = 3;
    const plankGap = 0.012;
    const plankD = (L.landingD + L.treadNosing - plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, L.treadThick, plankD, 0.009, 2, smoothVal));
    for (let p = 0; p < plankCount; p++) {
        const pz = L.zRear + plankD * 0.5 + p * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(`landing_deck_plank_${p + 1}`, plankGeo, matWoodMain));
        plank.position.set(0, L.stairH - L.treadThick * 0.5, pz);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const rearLedger = markNamedPart(makeMesh(
        'rear_ledger_beam',
        makeRoundedBox(L.stairW, 0.18, 0.09, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWoodDark
    ));
    rearLedger.position.set(0, L.stairH - L.treadThick - 0.10, L.zRear + 0.045);
    animGroup.add(rearLedger);

    // 5. Rear & Mid Structural Support Posts, Knee Braces, and Under-Stair Recessed Lattice
    const rearPostH = L.stairH - L.treadThick - 0.08;
    const rearPostGeo = makeRoundedBox(L.postSize, rearPostH, L.postSize, 0.012, 2, smoothVal);
    for (let i = 0; i < rearPostXs.length; i++) {
        const rp = markNamedPart(makeMesh(`support_post_rear_${i + 1}`, rearPostGeo, matWoodDark));
        rp.position.set(rearPostXs[i], 0.12 + rearPostH * 0.5, zRearPost);
        animGroup.add(rp);
    }
    rearPostGeo.dispose();

    const midPostH = Math.max(0.45, L.stairH - L.treadThick - 0.12);
    const midPostGeo = makeRoundedBox(L.postSize * 0.92, midPostH, L.postSize * 0.92, 0.010, 2, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mp = makeMesh(`support_post_mid_${tag}`, midPostGeo, matWoodDark);
        mp.position.set(sgn * L.stringerX, 0.10 + midPostH * 0.5, L.zLandingFront + 0.04);
        animGroup.add(mp);

        const kneeBrace = makeStrutBetween(
            `knee_brace_rear_${tag}`,
            [sgn * L.stringerX, Math.max(0.48, L.stairH - 0.62), zRearPost],
            [sgn * (L.stringerX - 0.36), L.stairH - L.treadThick - 0.12, zRearPost],
            0.036, matWoodDark, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(kneeBrace);

        makeStrutBetween(
            `knee_brace_side_${tag}`,
            [sgn * L.stringerX, Math.max(0.42, L.stairH - 0.58), L.zLandingFront + 0.04],
            [sgn * L.stringerX, Math.max(0.32, L.stairH - 0.34), L.zLandingFront + 0.36],
            0.034, matWoodDark, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }
    midPostGeo.dispose();

    const latticeW = L.stringerX * 2 - L.postSize - 0.04;
    const latticeH = Math.max(0.45, L.stairH - 0.42);
    const underLattice = markNamedPart(makeMesh(
        'under_stair_lattice_panel',
        makeRecessedPanel(latticeW, latticeH, 0.056, 0.06, 0.036, 0.008),
        matWoodTrim
    ));
    underLattice.position.set(0, 0.16 + latticeH * 0.5, zRearPost);
    animGroup.add(underLattice);

    // 6. Iron Structural Tie-Plates & Hex Bolts
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.12, 0.18, 0.004, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.036, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plateX = sgn * (L.stringerX + L.stringerThick * 0.5 + 0.008);
        const pRear = makeMesh(`iron_tie_plate_rear_${tag}`, plateGeo, matIron);
        pRear.position.set(plateX, L.stairH - L.treadThick - 0.10, zRearPost);
        animGroup.add(pRear);

        const pMid = makeMesh(`iron_tie_plate_mid_${tag}`, plateGeo, matIron);
        pMid.position.set(plateX, L.stairH - L.treadThick - 0.10, L.zLandingFront + 0.04);
        animGroup.add(pMid);

        for (const [bi, bz] of [[1, zRearPost - 0.045], [2, zRearPost + 0.045], [3, L.zLandingFront + 0.04]]) {
            const bolt = makeMesh(`iron_hex_bolt_${tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(plateX + sgn * 0.008, L.stairH - L.treadThick - 0.10, bz);
            animGroup.add(bolt);
        }
    }
    plateGeo.dispose();
    boltGeo.dispose();

    // 7. Configurable Balustrade / Ranch Railing
    const newelBaseGeo = makeRoundedBox(L.newelSize + 0.032, 0.09, L.newelSize + 0.032, 0.010, 2, smoothVal);
    const newelNeckGeo = makeRoundedBox(L.newelSize + 0.022, 0.038, L.newelSize + 0.022, 0.008, 1, 2.6);
    const newelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.072, 0], [0.074, 0.022], [0.056, 0.046], [0.026, 0.076], [0, 0.092]
    ], 4, [1, 1, 1], 45));
    newelCapGeo.rotateY(Math.PI * 0.25);

    const lanternMounts = [];

    if (railingStyle !== 'none') {
        const zBotNewel = L.zFront - 0.07;
        const zTopFrontNewel = L.zLandingFront;
        const zTopRearNewel = L.zRear + 0.08;
        const botNewelTopY = L.plinthH + L.railHeight + 0.08;
        const topNewelTopY = L.stairH + L.railHeight + 0.06;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const nx = sgn * L.newelX;

            const botH = botNewelTopY - L.plinthH + 0.02;
            const botNewel = markNamedPart(makeMesh(
                `newel_post_bot_${tag}`,
                makeRoundedBox(L.newelSize, botH, L.newelSize, 0.014, 2, smoothVal),
                matWoodTrim
            ));
            botNewel.position.set(nx, L.plinthH - 0.01 + botH * 0.5, zBotNewel);
            animGroup.add(botNewel);

            const botBase = makeMesh(`newel_base_bot_${tag}`, newelBaseGeo, matWoodDark);
            botBase.position.set(nx, L.plinthH + 0.035, zBotNewel);
            const botNeck = makeMesh(`newel_neck_bot_${tag}`, newelNeckGeo, matWoodDark);
            botNeck.position.set(nx, botNewelTopY - 0.02, zBotNewel);
            const botCap = makeMesh(`newel_cap_bot_${tag}`, newelCapGeo, matWoodDark);
            botCap.position.set(nx, botNewelTopY, zBotNewel);
            animGroup.add(botBase, botNeck, botCap);

            if (sgn > 0) lanternMounts.push({ tag: 'front_l', x: nx, y: botNewelTopY + 0.072, z: zBotNewel });

            const topH = L.railHeight + 0.22;
            for (const [nName, nz] of [[`newel_post_mid_${tag}`, zTopFrontNewel], [`newel_post_top_${tag}`, zTopRearNewel]]) {
                const tn = markNamedPart(makeMesh(
                    nName,
                    makeRoundedBox(L.newelSize, topH, L.newelSize, 0.014, 2, smoothVal),
                    matWoodTrim
                ));
                tn.position.set(nx, topNewelTopY - topH * 0.5, nz);
                const tNeck = makeMesh(`${nName}_neck`, newelNeckGeo, matWoodDark);
                tNeck.position.set(nx, topNewelTopY - 0.02, nz);
                const tCap = makeMesh(`${nName}_cap`, newelCapGeo, matWoodDark);
                tCap.position.set(nx, topNewelTopY, nz);
                animGroup.add(tn, tNeck, tCap);
            }
            if (sgn < 0) lanternMounts.push({ tag: 'top_r', x: nx, y: topNewelTopY + 0.072, z: zTopRearNewel });

            // Sloped Handrail & Lower Rail
            const botRailY = botNewelTopY - 0.08;
            const topRailY = topNewelTopY - 0.08;
            const botLowY = L.plinthH + 0.16;
            const topLowY = L.stairH + 0.14;

            markNamedPart(makeStrutBetween(
                `handrail_slope_${tag}`,
                [nx, botRailY, zBotNewel],
                [nx, topRailY, zTopFrontNewel],
                0.042, matWoodDark, { embed: 0.03, radialSeg: 8, parent: animGroup }
            ));
            makeStrutBetween(
                `bottom_rail_slope_${tag}`,
                [nx, botLowY, zBotNewel],
                [nx, topLowY, zTopFrontNewel],
                0.028, matWoodMain, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );

            // Upper Landing Side Guardrails
            markNamedPart(makeStrutBetween(
                `handrail_landing_${tag}`,
                [nx, topRailY, zTopFrontNewel],
                [nx, topRailY, zTopRearNewel],
                0.042, matWoodDark, { embed: 0.03, radialSeg: 8, parent: animGroup }
            ));
            makeStrutBetween(
                `bottom_rail_landing_${tag}`,
                [nx, topLowY, zTopFrontNewel],
                [nx, topLowY, zTopRearNewel],
                0.028, matWoodMain, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );

            if (railingStyle === 'full_balustrade') {
                const balCount = L.stepCount + 1;
                const balH = (botRailY - botLowY) + 0.04;
                const balGeo = makeRoundedBox(0.034, balH, 0.034, 0.006, 1, 2.5);
                for (let b = 1; b <= balCount; b++) {
                    const u = b / (balCount + 1);
                    const bz = zBotNewel + (zTopFrontNewel - zBotNewel) * u;
                    const bLow = botLowY + (topLowY - botLowY) * u;
                    const bHigh = botRailY + (topRailY - botRailY) * u;
                    const bal = makeMesh(`baluster_slope_${tag}_${b}`, balGeo, matWoodTrim);
                    bal.position.set(nx, (bLow + bHigh) * 0.5, bz);
                    animGroup.add(bal);
                }
                for (let lb = 1; lb <= 3; lb++) {
                    const lu = lb / 4;
                    const lbz = zTopFrontNewel + (zTopRearNewel - zTopFrontNewel) * lu;
                    const lBal = makeMesh(`baluster_landing_${tag}_${lb}`, balGeo, matWoodTrim);
                    lBal.position.set(nx, (topLowY + topRailY) * 0.5, lbz);
                    animGroup.add(lBal);
                }
                balGeo.dispose();
            } else if (railingStyle === 'open_ranch') {
                for (const [ri, frac] of [[1, 0.36], [2, 0.68]]) {
                    const rBotY = botLowY + (botRailY - botLowY) * frac;
                    const rTopY = topLowY + (topRailY - topLowY) * frac;
                    makeStrutBetween(
                        `ranch_midrail_${tag}_${ri}`,
                        [nx, rBotY, zBotNewel],
                        [nx, rTopY, zTopFrontNewel],
                        0.024, matWoodTrim, { embed: 0.03, radialSeg: 6, parent: animGroup }
                    );
                    makeStrutBetween(
                        `ranch_landrail_${tag}_${ri}`,
                        [nx, rTopY, zTopFrontNewel],
                        [nx, rTopY, zTopRearNewel],
                        0.024, matWoodTrim, { embed: 0.03, radialSeg: 6, parent: animGroup }
                    );
                }
            }
        }
    }
    newelBaseGeo.dispose();
    newelNeckGeo.dispose();
    newelCapGeo.dispose();

    // 8. Wrought-Iron Post Lanterns (Asymmetric Front-Left + Top-Right, or Ground Bollard when Railing is None)
    if (hasPostLantern) {
        if (lanternMounts.length === 0) {
            const bollardH = 0.52;
            const bollard = markNamedPart(makeMesh(
                'lantern_bollard_post',
                makeRoundedBox(0.11, bollardH, 0.11, 0.012, 2, smoothVal),
                matWoodDark
            ));
            bollard.position.set(L.newelX, L.plinthH - 0.01 + bollardH * 0.5, L.zFront - 0.07);
            animGroup.add(bollard);
            lanternMounts.push({ tag: 'bollard_l', x: L.newelX, y: L.plinthH + bollardH - 0.01, z: L.zFront - 0.07 });
        }

        const lBaseGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.052, 0.018], [0.034, 0.042], [0.058, 0.054], [0, 0.054]
        ], 8);
        const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.095, 0], [0.084, 0.024], [0.048, 0.068], [0.020, 0.095], [0.018, 0.118], [0, 0.128]
        ], 6, [1, 1, 1], 45));
        const lGlassGeo = makeRoundedBox(0.092, 0.135, 0.092, 0.010, 1, 2.4);
        const lCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));

        for (const m of lanternMounts) {
            const base = markNamedPart(makeMesh(`lantern_base_${m.tag}`, lBaseGeo, matIron));
            base.position.set(m.x, m.y - 0.008, m.z);
            const glass = makeMesh(`lantern_glass_${m.tag}`, lGlassGeo, matGlass, false);
            glass.position.set(m.x, m.y + 0.112, m.z);
            const core = makeMesh(`lantern_flame_${m.tag}`, lCoreGeo, matFlame, false);
            core.position.set(m.x, m.y + 0.108, m.z);
            const cap = makeMesh(`lantern_cap_${m.tag}`, lCapGeo, matIron);
            cap.position.set(m.x, m.y + 0.175, m.z);
            animGroup.add(base, glass, core, cap);

            for (const [ci, cx, cz] of [[1, -0.048, -0.048], [2, 0.048, -0.048], [3, -0.048, 0.048], [4, 0.048, 0.048]]) {
                makeStrutBetween(
                    `lantern_cage_${m.tag}_${ci}`,
                    [m.x + cx, m.y + 0.042, m.z + cz],
                    [m.x + cx * 1.15, m.y + 0.182, m.z + cz * 1.15],
                    0.006, matIron, { embed: 0.008, radialSeg: 5, shadow: false, parent: animGroup }
                );
            }
        }
        lBaseGeo.dispose();
        lCapGeo.dispose();
        lGlassGeo.dispose();
        lCoreGeo.dispose();
    }

    // 9. Address Plaque Decal on Front Riser
    if (firstRiserMesh) {
        mountSurfaceDecal('stair_address_plaque', firstRiserMesh, matPlaqueDecal, [0.22, 0.10], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0],
            parent: animGroup
        });
    }

    // 10. Modular 2.000m Sockets & Analytical Colliders (OBB Ramp + Landing + Under-Frame)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.zFront + 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.stairH, L.zRear + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const slopeLen = Math.hypot(L.flightRun, L.stairH);
    const pitchRad = Math.atan2(L.stairH, L.flightRun);
    addCollider({
        name: 'col_stairs_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.06, (L.zFront + L.zLandingFront) * 0.5],
        rot: [pitchRad, 0, 0],
        halfExtents: [L.stairW * 0.5, 0.12, slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_top',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH - 0.10, L.zRear + L.landingD * 0.5],
        halfExtents: [L.stairW * 0.5, 0.10, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_under_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.stairH - 0.20) * 0.5, L.zRear + L.landingD * 0.5],
        halfExtents: [L.stringerX + 0.08, (L.stairH - 0.20) * 0.5, L.landingD * 0.45],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}