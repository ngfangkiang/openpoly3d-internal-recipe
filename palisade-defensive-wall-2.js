// Asset: palisade_defensive_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Fortification) | Rig: static_diorama
// Features: Sharpened timber logs, dry-stone plinth, heraldic shield, torch sconce, toggleable stakes & rear catwalk

export const meta = {
    id: 'palisade_defensive_wall',
    name: 'Palisade Defensive Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barrier', 'tiling_wall'],
    sceneTags: ['palisade', 'fortification', 'wall', 'medieval', 'wooden', 'fence', 'modular', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_frontier', options: ['oak_frontier', 'charred_ironclad', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        logCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        hasFrontSpikes: { type: 'boolean', group: 'structure', default: true },
        hasWalkway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frontier Palisade',
            values: { colorway: 'oak_frontier', accentColor: '', wallHeight: 2.8, logCount: 8, hasFrontSpikes: true, hasWalkway: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Outpost Stockade',
            values: { colorway: 'oak_frontier', accentColor: '', wallHeight: 2.2, logCount: 6, hasFrontSpikes: false, hasWalkway: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ironclad Rampart',
            values: { colorway: 'charred_ironclad', accentColor: '', wallHeight: 3.4, logCount: 10, hasFrontSpikes: true, hasWalkway: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Watch Night',
            values: { colorway: 'charred_ironclad', accentColor: '#FF9E2C', wallHeight: 3.0, logCount: 8, hasFrontSpikes: true, hasWalkway: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Forest Barricade',
            values: { colorway: 'mossy_timber', accentColor: '#3FB950', wallHeight: 2.6, logCount: 7, hasFrontSpikes: true, hasWalkway: false, nightMode: false }
        }
    },
    relatedAssets: [
        'palisade_watchtower_gate',
        'wooden_cheval_de_frise',
        'medieval_stone_bastion_wall',
        'camp_brazier_stand'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_frontier', 'charred_ironclad', 'mossy_timber'], 'oak_frontier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const logCount = clampInt(options.logCount, 6, 10, 8);
    const hasFrontSpikes = options.hasFrontSpikes !== undefined ? Boolean(options.hasFrontSpikes) : true;
    const hasWalkway = options.hasWalkway !== undefined ? Boolean(options.hasWalkway) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, logCount, hasFrontSpikes, hasWalkway, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_frontier: {
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            woodTip: '#C79B6B',
            stone: '#7A828E',
            stoneDark: '#59616D',
            iron: '#3A414A',
            brass: '#D4A24C',
            crestBg: '#9E313D',
            flame: '#FF9E2C'
        },
        charred_ironclad: {
            woodMain: '#5C4638',
            woodDark: '#3E2F26',
            woodTip: '#8A6F5A',
            stone: '#626974',
            stoneDark: '#474D56',
            iron: '#2F353D',
            brass: '#C99642',
            crestBg: '#2F5DA8',
            flame: '#FF9E2C'
        },
        mossy_timber: {
            woodMain: '#7D6344',
            woodDark: '#4F3E2B',
            woodTip: '#A88E68',
            stone: '#66756A',
            stoneDark: '#4A574E',
            iron: '#363E3C',
            brass: '#C69D52',
            crestBg: '#3B7A54',
            flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_frontier;
    const flameHex = resolveHex(accentColor, pal.flame);

    const usableW = 1.988;
    const logStep = usableW / logCount;
    const rLog = logStep * 0.495;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        logCount,
        usableW,
        logStep,
        rLog,
        plinthH: 0.34,
        plinthD: 0.46,
        plinthCapH: 0.072,
        beamH: 0.14,
        beamD: 0.082,
        lowerBeamY: 0.86,
        upperBeamY: Math.max(1.52, wallHeight - 0.88),
        walkwayY: Math.max(0.96, wallHeight - 1.38),
        walkwayD: 0.62,
        walkwayRailH: 0.84,
        rShield: 0.22,
        rStake: 0.048,
        rPost: 0.068,
        rFlame: 0.062
    });

    const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
    const weatherMode = roleProfile ? roleProfile.weatheringPreset : 'subtle';

    const matWoodMain = makeMat('mat_palisade_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_palisade_beam', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matWoodTip = makeMat('mat_palisade_tip', 'wood_natural', {
        color: pal.woodTip, roughness: 0.68, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_palisade_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matStoneDark = makeMat('mat_palisade_stone_trim', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: weatherMode, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_palisade_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: weatherMode
    });
    const matBrass = makeMat('mat_palisade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_palisade_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_palisade_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_frontier;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_palisade_wood) matByName.mat_palisade_wood.color.set(p.woodMain);
        if (matByName.mat_palisade_beam) matByName.mat_palisade_beam.color.set(p.woodDark);
        if (matByName.mat_palisade_tip) matByName.mat_palisade_tip.color.set(p.woodTip);
        if (matByName.mat_palisade_stone) matByName.mat_palisade_stone.color.set(p.stone);
        if (matByName.mat_palisade_stone_trim) matByName.mat_palisade_stone_trim.color.set(p.stoneDark);
        if (matByName.mat_palisade_iron) matByName.mat_palisade_iron.color.set(p.iron);
        if (matByName.mat_palisade_brass) matByName.mat_palisade_brass.color.set(p.brass);
        if (matByName.mat_palisade_flame) {
            matByName.mat_palisade_flame.color.set(f);
            setDayEmissive(matByName.mat_palisade_flame, f, 0.32);
            setNightEmissive(matByName.mat_palisade_flame, f, 1.6);
        }
    });

    // 1. Stone Foundation Plinth (exact 2.000m mating width, flat X ends)
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.018, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'plinth_cap_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.plinthCapH, L.plinthD + 0.052, 0.014, { segments: 2, smoothness: smoothVal })),
        matStoneDark
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008, 0);
    animGroup.add(plinthCap);

    const ashlarSpecs = [
        [-0.72, 0.16, L.plinthD * 0.5 + 0.010, 0.28, 0.14],
        [-0.14, 0.20, L.plinthD * 0.5 + 0.012, 0.34, 0.15],
        [0.54, 0.15, L.plinthD * 0.5 + 0.010, 0.30, 0.13],
        [-0.58, 0.17, -L.plinthD * 0.5 - 0.010, 0.32, 0.14],
        [0.12, 0.19, -L.plinthD * 0.5 - 0.012, 0.28, 0.15],
        [0.70, 0.15, -L.plinthD * 0.5 - 0.010, 0.26, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stoneBlock = makeMesh(
            `plinth_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, 0.036, 0.009, { segments: 1, smoothness: 2.5 }),
            i % 2 === 0 ? matStoneDark : matStone
        );
        stoneBlock.position.set(ax, ay, az);
        animGroup.add(stoneBlock);
    }

    // Solid internal timber backing core (eliminates light gaps between logs & tiles)
    const coreH = L.wallH - 0.58;
    const coreBacking = markNamedPart(makeMesh(
        'wall_core_backing',
        makeRoundedBox(L.wallW, coreH, Math.max(0.08, L.rLog * 0.9), 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWoodDark
    ));
    coreBacking.position.set(0, L.plinthH * 0.5 + coreH * 0.5, 0);
    animGroup.add(coreBacking);

    // 2. Sharpened Vertical Palisade Logs (strictly within |x| <= 0.996)
    const collarGeo = new THREE.TorusGeometry(L.rLog * 0.96, 0.014, 6, 12);
    collarGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.logCount; i++) {
        const lx = -L.usableW * 0.5 + (i + 0.5) * L.logStep;
        const hJitter = (rand() - 0.5) * 0.22;
        const logTopY = Math.min(L.wallH, Math.max(L.upperBeamY + 0.48, L.wallH - 0.12 + hJitter));
        const baseEmbedY = 0.12;
        const shaftTopY = logTopY - 0.36;
        const rBase = L.rLog * (0.98 + (rand() - 0.5) * 0.03);
        const rMid = L.rLog * 0.94;
        const rShoulder = L.rLog * 0.88;

        const shaftGeo = makeLatheProfile([
            [0, baseEmbedY],
            [rBase, baseEmbedY],
            [rBase * 1.02, L.plinthH + 0.08],
            [rMid, (L.plinthH + shaftTopY) * 0.5],
            [rShoulder, shaftTopY],
            [0, shaftTopY]
        ], 10);
        const logShaft = markNamedPart(makeMesh(`palisade_log_${i + 1}`, shaftGeo, matWoodMain));
        logShaft.position.set(lx, 0, 0);
        logShaft.rotation.y = rand() * Math.PI * 2;
        logShaft.rotation.x = (rand() - 0.5) * 0.035;
        animGroup.add(logShaft);

        const tipGeo = makeFaceted(makeLatheProfile([
            [0, shaftTopY - 0.02],
            [rShoulder * 0.99, shaftTopY - 0.02],
            [rShoulder * 0.82, shaftTopY + 0.09],
            [rShoulder * 0.38, logTopY - 0.09],
            [0, logTopY]
        ], 8));
        const logTip = makeMesh(`palisade_tip_${i + 1}`, bakeConvexEdgeHighlight(tipGeo), matWoodTip);
        logTip.position.set(lx, 0, 0);
        logTip.rotation.y = logShaft.rotation.y;
        logTip.rotation.x = logShaft.rotation.x;
        animGroup.add(logTip);

        if (i % 2 === 0 || i === L.logCount - 1) {
            const collar = makeMesh(`palisade_collar_${i + 1}`, collarGeo, matIron);
            collar.position.set(lx, shaftTopY - 0.05, 0);
            collar.rotation.x = logShaft.rotation.x;
            animGroup.add(collar);
        }
    }
    collarGeo.dispose();

    // 3. Horizontal Timber Cross-Beams (2.000m flush mating rails on front & back)
    const beamZOffset = L.rLog + L.beamD * 0.34;
    const beamGeo = makeRoundedBox(L.wallW, L.beamH, L.beamD, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const beamPositions = [
        ['crossbeam_front_lower', L.lowerBeamY, beamZOffset],
        ['crossbeam_front_upper', L.upperBeamY, beamZOffset],
        ['crossbeam_back_lower', L.lowerBeamY, -beamZOffset],
        ['crossbeam_back_upper', L.upperBeamY, -beamZOffset]
    ];
    for (const [bName, by, bz] of beamPositions) {
        const beam = markNamedPart(makeMesh(bName, beamGeo, matWoodDark));
        beam.position.set(0, by, bz);
        animGroup.add(beam);
    }
    beamGeo.dispose();

    // Heavy Forged Iron Binding Straps & Chunky 1.5x Rivet Bolts (strictly inboard)
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.beamH + 0.036, L.beamD + 0.028, 0.010, { segments: 1, smoothness: 2.6 }));
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const strapXs = [-0.74, 0.0, 0.74];
    for (let si = 0; si < strapXs.length; si++) {
        const sx = strapXs[si];
        for (const [bi, by] of [[1, L.lowerBeamY], [2, L.upperBeamY]]) {
            for (const sgn of [-1, 1]) {
                const faceTag = sgn > 0 ? 'f' : 'b';
                const strap = makeMesh(`iron_strap_${faceTag}_${bi}_${si + 1}`, strapGeo, matIron);
                strap.position.set(sx, by, sgn * beamZOffset);
                animGroup.add(strap);

                const bolt = makeMesh(`iron_bolt_${faceTag}_${bi}_${si + 1}`, boltGeo, matBrass);
                bolt.position.set(sx, by, sgn * (beamZOffset + L.beamD * 0.5 + 0.014));
                animGroup.add(bolt);
            }
        }
    }
    strapGeo.dispose();
    boltGeo.dispose();

    // 4. Hero Front Details: Heraldic War Shield & Iron Torch Sconce
    const shieldPts = [];
    const shieldSegs = 12;
    for (let k = 0; k < shieldSegs; k++) {
        const ang = (k / shieldSegs) * Math.PI * 2;
        shieldPts.push([Math.cos(ang) * L.rShield, Math.sin(ang) * L.rShield]);
    }
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.044, 0.010, { axis: 'z', bevelSegments: 2 });
    const shieldMesh = markNamedPart(makeMesh('wall_crest_shield', shieldGeo, matWoodDark));
    const shieldX = 0.22;
    const shieldY = (L.lowerBeamY + L.upperBeamY) * 0.5 + 0.14;
    const shieldZ = beamZOffset + L.beamD * 0.5 + 0.014;
    shieldMesh.position.set(shieldX, shieldY, shieldZ);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield - 0.008, 0.016, 8, 20);
    const shieldRim = makeMesh('wall_crest_shield_rim', shieldRimGeo, matIron);
    shieldRim.position.set(shieldX, shieldY, shieldZ + 0.014);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldBossGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.052, 0.014], [0.026, 0.032], [0, 0.038]
    ], 12);
    shieldBossGeo.rotateX(Math.PI * 0.5);
    const shieldBoss = makeMesh('wall_crest_shield_boss', shieldBossGeo, matBrass);
    shieldBoss.position.set(shieldX, shieldY, shieldZ + 0.020);
    animGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    mountSurfaceDecal('wall_crest_heraldry', shieldMesh, matShieldDecal, [L.rShield * 1.62, L.rShield * 1.62], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Iron Torch Sconce on front-left (-0.64) for localized night lighting
    const sconceX = -0.64;
    const sconceY = L.upperBeamY - 0.18;
    const sconceBaseZ = beamZOffset + L.beamD * 0.5 - 0.01;
    const sconcePlate = markNamedPart(makeMesh(
        'torch_sconce_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.028, 0.008, { segments: 1, smoothness: 2.5 })),
        matIron
    ));
    sconcePlate.position.set(sconceX, sconceY, sconceBaseZ + 0.014);
    animGroup.add(sconcePlate);

    const sconceArm = makeStrutBetween(
        'torch_sconce_arm',
        [sconceX, sconceY - 0.05, sconceBaseZ + 0.01],
        [sconceX, sconceY + 0.04, sconceBaseZ + 0.15],
        [0.018, 0.015],
        matIron,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(sconceArm);

    const sconceCupGeo = makeLatheProfile([
        [0, 0], [0.024, 0], [0.042, 0.05], [0.058, 0.11], [0.048, 0.115], [0, 0.08]
    ], 10);
    const sconceCup = makeMesh('torch_sconce_cup', sconceCupGeo, matIron);
    sconceCup.position.set(sconceX, sconceY + 0.02, sconceBaseZ + 0.15);
    animGroup.add(sconceCup);
    sconceCupGeo.dispose();

    const torchFlameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0));
    torchFlameGeo.scale(0.85, 1.45, 0.85);
    const torchFlame = markNamedPart(makeMesh('torch_sconce_flame', torchFlameGeo, matFlame, false));
    torchFlame.position.set(sconceX, sconceY + 0.18, sconceBaseZ + 0.15);
    animGroup.add(torchFlame);
    torchFlameGeo.dispose();

    // 5. Optional Forward Defensive Stakes (hasFrontSpikes)
    if (hasFrontSpikes) {
        const spikeXs = [-0.74, -0.26, 0.26, 0.74];
        const spikeTipGeo = makeFaceted(makeLatheProfile([
            [0, 0], [L.rStake * 0.92, 0], [L.rStake * 0.45, 0.14], [0, 0.26]
        ], 7));
        const spikeBandGeo = new THREE.TorusGeometry(L.rStake * 1.06, 0.011, 6, 10);
        spikeBandGeo.rotateX(Math.PI * 0.5);

        for (let k = 0; k < spikeXs.length; k++) {
            const sx = spikeXs[k];
            const pA = [sx, L.plinthH * 0.55, L.plinthD * 0.22];
            const pB = [sx, L.plinthH + 0.42 + (k % 2) * 0.06, L.plinthD * 0.5 + 0.44];
            makeStrutBetween(`front_spike_shaft_${k + 1}`, pA, pB, [L.rStake, L.rStake * 0.88], matWoodDark, {
                embedA: 0.03, embedB: 0.02, radialSeg: 8, parent: animGroup
            });

            const dx = pB[0] - pA[0];
            const dy = pB[1] - pA[1];
            const dz = pB[2] - pA[2];
            const pitchAngle = Math.atan2(dz, dy);

            const spikeTip = makeMesh(`front_spike_tip_${k + 1}`, spikeTipGeo, matWoodTip);
            spikeTip.position.set(pB[0], pB[1], pB[2]);
            spikeTip.rotation.x = pitchAngle;
            animGroup.add(spikeTip);

            const band = makeMesh(`front_spike_band_${k + 1}`, spikeBandGeo, matIron);
            band.position.set(
                pA[0] + dx * 0.46,
                pA[1] + dy * 0.46,
                pA[2] + dz * 0.46
            );
            band.rotation.x = pitchAngle;
            animGroup.add(band);
        }
        spikeTipGeo.dispose();
        spikeBandGeo.dispose();
    }

    // 6. Optional Rear Defender's Catwalk & Knee-Brace Struts (hasWalkway)
    if (hasWalkway) {
        const deckBackZ = -beamZOffset - L.beamD * 0.42;
        const deckOuterZ = deckBackZ - L.walkwayD;
        const plankCount = 3;
        const plankGap = 0.014;
        const plankD = (L.walkwayD - plankGap * (plankCount - 1)) / plankCount;
        const plankThick = 0.056;
        const plankGeo = makeRoundedBox(L.wallW, plankThick, plankD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });

        for (let p = 0; p < plankCount; p++) {
            const pz = deckBackZ - plankD * 0.5 - p * (plankD + plankGap);
            const plank = markNamedPart(makeMesh(`walkway_plank_${p + 1}`, plankGeo, p % 2 === 0 ? matWoodMain : matWoodDark));
            plank.position.set(0, L.walkwayY, pz);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const ledger = markNamedPart(makeMesh(
            'walkway_ledger_beam',
            makeRoundedBox(L.wallW, 0.11, 0.10, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matWoodDark
        ));
        ledger.position.set(0, L.walkwayY - plankThick * 0.5 - 0.048, deckOuterZ + 0.075);
        animGroup.add(ledger);

        const railBeam = markNamedPart(makeMesh(
            'walkway_handrail',
            makeRoundedBox(L.wallW, 0.072, 0.078, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matWoodDark
        ));
        railBeam.position.set(0, L.walkwayY + L.walkwayRailH, deckOuterZ + 0.068);
        animGroup.add(railBeam);

        const postGeo = makeRoundedBox(L.rPost * 1.9, L.walkwayY + L.walkwayRailH - 0.04, L.rPost * 1.9, 0.014, { segments: 1, smoothness: 2.5 });
        const footingGeo = makeRoundedBox(0.22, 0.14, 0.22, 0.016, { segments: 1, smoothness: 2.4 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.76;
            const pz = deckOuterZ + 0.068;

            const footing = makeMesh(`walkway_footing_${tag}`, footingGeo, matStoneDark);
            footing.position.set(px, 0.07, pz);
            animGroup.add(footing);

            const post = markNamedPart(makeMesh(`walkway_post_${tag}`, postGeo, matWoodDark));
            post.position.set(px, (L.walkwayY + L.walkwayRailH) * 0.5 + 0.02, pz);
            animGroup.add(post);

            makeStrutBetween(
                `walkway_knee_brace_${tag}`,
                [px, L.plinthH * 0.65, -L.plinthD * 0.42],
                [px, L.walkwayY - 0.06, pz],
                [0.044, 0.044],
                matWoodMain,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }
        postGeo.dispose();
        footingGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.upperBeamY, beamZOffset + L.beamD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addCollider({
        name: 'col_palisade_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, Math.max(L.plinthD * 0.5, beamZOffset + L.beamD * 0.5)],
        layer: 'architecture'
    });

    if (hasWalkway) {
        const deckBackZ = -beamZOffset - L.beamD * 0.42;
        addCollider({
            name: 'col_walkway_deck',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.walkwayY * 0.5, deckBackZ - L.walkwayD * 0.5],
            halfExtents: [1.0, L.walkwayY * 0.5 + 0.03, L.walkwayD * 0.5],
            layer: 'architecture'
        });
    }

    if (hasFrontSpikes) {
        addCollider({
            name: 'col_front_spikes',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.plinthH + 0.22, L.plinthD * 0.5 + 0.24],
            halfExtents: [0.88, 0.28, 0.24],
            layer: 'architecture'
        });
    }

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