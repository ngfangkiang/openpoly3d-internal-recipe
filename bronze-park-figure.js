// Asset: bronze_park_figure | Pack: nature | OpenPoly3D V1.0 Recipe
// Stylized bronze civic park statue on a stepped granite pedestal with commemorative plaque and optional bollards/lantern.

export const meta = {
    id: 'bronze_park_figure',
    name: 'Bronze Park Figure',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'night_uplights', 'equippable_sockets'],
    sceneTags: ['statue', 'bronze', 'park', 'monument', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_bronze', options: ['verdigris_bronze', 'burnished_copper', 'imperial_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.3, min: 0.95, max: 1.65, step: 0.15 },
        hasBollardsAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Verdigris Park Statue', values: { colorway: 'verdigris_bronze', accentColor: '', pedestalHeight: 1.3, hasBollardsAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Bust Pedestal', values: { colorway: 'burnished_copper', accentColor: '', pedestalHeight: 0.95, hasBollardsAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Civic Monument', values: { colorway: 'imperial_gilt', accentColor: '', pedestalHeight: 1.65, hasBollardsAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Lantern Tribute', values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', pedestalHeight: 1.45, hasBollardsAndLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Lawn Copper Figure', values: { colorway: 'burnished_copper', accentColor: '#FFB74D', pedestalHeight: 1.15, hasBollardsAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['park_wrought_bench', 'park_stone_fountain', 'park_oak_tree', 'park_gas_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeVinylHead, buildStylizedHairstyle, createHumanoidTorsoSpec, makeConformedGarmentShell,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_bronze', 'burnished_copper', 'imperial_gilt'], 'verdigris_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.95, 1.65, 1.3);
    const hasBollardsAndLantern = options.hasBollardsAndLantern !== undefined ? Boolean(options.hasBollardsAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBollardsAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        verdigris_bronze: {
            bronze: '#6D5A44', patina: '#4F8B7A', brass: '#D4A24C',
            stone: '#7C848E', stoneTrim: '#98A0AA', iron: '#353C45',
            foliage: '#4D8E47', glow: '#FF9E2C'
        },
        burnished_copper: {
            bronze: '#8F573B', patina: '#5E8274', brass: '#E0AE54',
            stone: '#877F76', stoneTrim: '#A49B90', iron: '#3A383C',
            foliage: '#589448', glow: '#FFB74D'
        },
        imperial_gilt: {
            bronze: '#9A7842', patina: '#627E72', brass: '#ECC25E',
            stone: '#D6CFC4', stoneTrim: '#EAE4DA', iron: '#343B46',
            foliage: '#43844A', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.30 * S, plinthH: 0.18 * S, plinthD: 2.30 * S,
        stepW: 1.84 * S, stepH: 0.14 * S, stepD: 1.84 * S,
        pedLowerW: 1.38 * S, pedLowerH: 0.22 * S, pedLowerD: 1.38 * S,
        pedShaftW: 1.08 * S, pedShaftH: Math.max(0.55, pedestalHeight - 0.48) * S, pedShaftD: 1.08 * S,
        pedCorniceW: 1.26 * S, pedCorniceH: 0.16 * S, pedCorniceD: 1.26 * S,
        rBronzeBase: 0.46 * S, bronzeBaseH: 0.13 * S,
        legH: 0.44 * S, torsoH: 0.56 * S, headH: 0.46 * S,
        rBollard: 0.055 * S, bollardH: 0.58 * S, bollardSpan: 0.94 * S,
        rLantern: 0.085 * S
    });

    const matStone = makeMat('mat_park_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_park_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.03
    });
    const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matPatina = makeMat('mat_statue_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.62, metalness: 0.22, hdrMetalness: 0.42
    });
    const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_park_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matFoliage = makeMat('mat_park_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_park_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_park_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2D1F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DFB15B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#9F7A3B';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = '#F2CF7E';
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.fillText('CIVIC PARK FOUNDER', w * 0.5, 108, w - 110);
        ctx2d.fillStyle = '#D7B064';
        ctx2d.font = '26px Georgia, serif';
        ctx2d.fillText('EST. MDCCCLXXXIV', w * 0.5, 158, w - 120);
        ctx2d.fillStyle = '#8FB9A8';
        ctx2d.font = 'italic 22px Georgia, serif';
        ctx2d.fillText('CURATOR OF THE BOTANICAL WALK', w * 0.5, 206, w - 120);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.48, transparent: false });

    const crestMat = makeCanvasDecal('mat_park_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone, primaryColor: pal.patina, accentColor: pal.brass
        });
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_park_stone) matByName.mat_park_stone.color.set(p.stone);
        if (matByName.mat_park_stone_trim) matByName.mat_park_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
        if (matByName.mat_statue_patina) matByName.mat_statue_patina.color.set(p.patina);
        if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
        if (matByName.mat_park_iron) matByName.mat_park_iron.color.set(p.iron);
        if (matByName.mat_park_foliage) matByName.mat_park_foliage.color.set(p.foliage);
        if (matByName.mat_park_lantern_glow) {
            matByName.mat_park_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_park_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_park_lantern_glow, g, 1.55);
        }
    });

    // --- 1. Stepped Park Plinth & Stone Pedestal ---
    const plinthBase = markNamedPart(makeMesh('park_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const stepY0 = L.plinthH - 0.012 * S;
    const plinthStep = markNamedPart(makeMesh('park_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.05 * S, 2, 2.45), matStoneTrim));
    plinthStep.position.set(0, stepY0 + L.stepH * 0.5, 0);
    animGroup.add(plinthStep);

    const pedLowerY0 = stepY0 + L.stepH - 0.012 * S;
    const pedLower = markNamedPart(makeMesh('pedestal_lower_tier', makeRoundedBox(L.pedLowerW, L.pedLowerH, L.pedLowerD, 0.045 * S, 2, 2.5, 0.94), matStone));
    pedLower.position.set(0, pedLowerY0 + L.pedLowerH * 0.5, 0);
    animGroup.add(pedLower);

    const shaftY0 = pedLowerY0 + L.pedLowerH - 0.015 * S;
    const pedShaft = markNamedPart(makeMesh('pedestal_shaft', makeRoundedBox(L.pedShaftW, L.pedShaftH, L.pedShaftD, 0.04 * S, 2, 2.5, 0.90), matStone));
    pedShaft.position.set(0, shaftY0 + L.pedShaftH * 0.5, 0);
    animGroup.add(pedShaft);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pedShaftH * 0.92, 0.14 * S, 0.025 * S, 2, 2.55, 0.92));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneTrim);
            pil.position.set(sx * (L.pedShaftW * 0.45), shaftY0 + L.pedShaftH * 0.48, sz * (L.pedShaftD * 0.45));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const corniceY0 = shaftY0 + L.pedShaftH - 0.015 * S;
    const pedCornice = markNamedPart(makeMesh('pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.pedCorniceW, L.pedCorniceH, L.pedCorniceD, 0.04 * S, 2, 2.5, 1.08)), matStoneTrim));
    pedCornice.position.set(0, corniceY0 + L.pedCorniceH * 0.5, 0);
    animGroup.add(pedCornice);

    // Front Commemorative Brass Plaque (strictly proud of tapered shaft wall)
    const plaqueH = Math.min(0.38 * S, L.pedShaftH * 0.52);
    const plaqueW = 0.62 * S;
    const plaqueCenterY = shaftY0 + L.pedShaftH * 0.52;
    const plaqueBotY = plaqueCenterY - plaqueH * 0.5;
    const zShaftWallAtPlaque = L.pedShaftD * 0.5 * (1 - 0.10 * ((plaqueBotY - shaftY0) / L.pedShaftH));
    const plaqueFrame = markNamedPart(makeMesh('pedestal_plaque_frame', makeRecessedPanel(plaqueW, plaqueH, 0.07 * S, 0.038 * S, 0.025 * S, 0.012 * S), matBrass));
    plaqueFrame.position.set(0, plaqueCenterY, zShaftWallAtPlaque + 0.022 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('pedestal_plaque_decal', plaqueFrame, plaqueMat, [plaqueW - 0.09 * S, plaqueH - 0.08 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Stone Medallion Relief (back_34 polish)
    const rearMedallionGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.23 * S, 0.025 * S], [0.20 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    rearMedallionGeo.rotateX(-Math.PI * 0.5);
    const rearMedallion = makeMesh('pedestal_rear_medallion', rearMedallionGeo, matStoneTrim);
    rearMedallion.position.set(0, plaqueCenterY, -(zShaftWallAtPlaque - 0.012 * S));
    animGroup.add(rearMedallion);
    mountSurfaceDecal('pedestal_rear_crest', rearMedallion, crestMat, [0.34 * S, 0.34 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Cast Bronze Statue Plinth Turntable
    const bronzePlinthY0 = corniceY0 + L.pedCorniceH - 0.014 * S;
    const bronzeBaseGeo = makeLatheProfile([
        [0, 0], [L.rBronzeBase * 1.04, 0], [L.rBronzeBase * 1.06, 0.03 * S],
        [L.rBronzeBase * 0.96, 0.065 * S], [L.rBronzeBase * 0.92, L.bronzeBaseH - 0.02 * S],
        [L.rBronzeBase * 0.86, L.bronzeBaseH], [0, L.bronzeBaseH]
    ], 20);
    const bronzePlinth = markNamedPart(makeMesh('statue_bronze_plinth', bronzeBaseGeo, matBronze));
    bronzePlinth.position.set(0, bronzePlinthY0, 0);
    animGroup.add(bronzePlinth);

    const patinaRingGeo = makeTaperedTube([
        [L.rBronzeBase * 0.96, 0, 0], [0, 0, L.rBronzeBase * 0.96],
        [-L.rBronzeBase * 0.96, 0, 0], [0, 0, -L.rBronzeBase * 0.96]
    ], 0.022 * S, 24, 8, { closed: true });
    const patinaRing = makeMesh('statue_plinth_patina_ring', patinaRingGeo, matPatina);
    patinaRing.position.set(0, bronzePlinthY0 + 0.05 * S, 0);
    animGroup.add(patinaRing);

    // --- 2. Hero Bronze Park Figure (Vinyl Chibi Sculpt) ---
    const statueFloorY = bronzePlinthY0 + L.bronzeBaseH - 0.015 * S;
    const hipY = statueFloorY + L.legH;

    // Boots & Contrapposto Legs
    const bootGeo = makeRoundedBox(0.145 * S, 0.13 * S, 0.25 * S, 0.045 * S, 2, 2.35);
    const bootL = markNamedPart(makeMesh('statue_boot_l', bootGeo, matBronze));
    bootL.position.set(0.115 * S, statueFloorY + 0.06 * S, 0.07 * S);
    bootL.rotation.y = 0.14;
    const bootR = markNamedPart(makeMesh('statue_boot_r', bootGeo, matBronze));
    bootR.position.set(-0.115 * S, statueFloorY + 0.06 * S, -0.05 * S);
    bootR.rotation.y = -0.22;
    animGroup.add(bootL, bootR);
    bootGeo.dispose();

    const legLGeo = makeTaperedTube([
        [0.115 * S, statueFloorY + 0.08 * S, 0.05 * S],
        [0.11 * S, statueFloorY + L.legH * 0.55, 0.04 * S],
        [0.095 * S, hipY + 0.04 * S, 0.01 * S]
    ], [0.064 * S, 0.072 * S, 0.082 * S], 12, 10);
    const legRGeo = makeTaperedTube([
        [-0.115 * S, statueFloorY + 0.08 * S, -0.05 * S],
        [-0.11 * S, statueFloorY + L.legH * 0.55, -0.03 * S],
        [-0.095 * S, hipY + 0.04 * S, -0.01 * S]
    ], [0.064 * S, 0.072 * S, 0.082 * S], 12, 10);
    animGroup.add(makeMesh('statue_leg_l', legLGeo, matBronze), makeMesh('statue_leg_r', legRGeo, matBronze));

    // Torso, Frock Coat & Sash Belt
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth: 1.06, waistTuck: 0.84, hipFlare: 1.08 });
    const torsoMesh = markNamedPart(makeMesh('statue_torso_core', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 16 }), matBronze));
    torsoMesh.position.set(0, hipY, 0);
    animGroup.add(torsoMesh);

    const coatMesh = markNamedPart(makeMesh('statue_frock_coat', makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, {
        clearance: 0.014 * S, thickness: 0.022 * S, hemFlare: 0.045 * S, openFrontDeg: 26, segY: 14, segA: 20
    }), matBronze));
    coatMesh.position.set(0, hipY, 0);
    animGroup.add(coatMesh);

    const beltMesh = makeMesh('statue_coat_belt', makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.30, {
        clearance: 0.016 * S, thickness: 0.018 * S, overOuterGarment: true, segY: 6, segA: 20
    }), matPatina);
    beltMesh.position.set(0, hipY, 0);
    animGroup.add(beltMesh);

    const beltSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.23, 0.012 * S);
    const buckle = makeMesh('statue_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.075 * S, 0.032 * S, 0.012 * S, 2, 2.5)), matBrass);
    buckle.position.set(0, hipY + L.torsoH * 0.23, beltSlice.cz + beltSlice.rz + 0.008 * S);
    animGroup.add(buckle);

    // Swept Asymmetric Bronze Cloak & Shoulder Collar (Back-3/4 Hero Focal Accent)
    const neckY = hipY + L.torsoH;
    const cloakGeo = makeSubdividedSheet(0.56 * S, 0.84 * S, 0.024 * S, {
        segX: 12, segY: 12, topWidthRatio: 0.68, bottomWidthRatio: 1.38,
        curveZ: -0.15 * S, slopeZ: -0.10 * S, wrapCurvX: 1.25, pleatAmp: 0.022 * S, pleatCount: 5, centered: false
    });
    const cloakMesh = markNamedPart(makeMesh('statue_draped_cloak', cloakGeo, matPatina));
    cloakMesh.position.set(0.03 * S, neckY - 0.04 * S, -(torsoSpec.chestRz + 0.045 * S));
    cloakMesh.rotation.y = 0.12;
    animGroup.add(cloakMesh);

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(ang) * 0.165 * S, neckY - 0.02 * S + Math.cos(ang) * 0.018 * S, Math.cos(ang) * 0.145 * S]);
    }
    const collarMesh = makeMesh('statue_mantle_collar', makeTaperedTube(collarPts, 0.034 * S, 24, 8, { closed: true }), matPatina);
    animGroup.add(collarMesh);

    const claspPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, -0.42, 0.015 * S);
    const claspMesh = makeMesh('statue_cloak_clasp', makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, scaleZ: 0.55 }), matBrass);
    claspMesh.position.set(claspPt[0], hipY + claspPt[1], claspPt[2]);
    animGroup.add(claspMesh);

    // Left Arm (bent holding sculpted bronze botanical journal)
    const shoulderY = neckY - 0.07 * S;
    const armLGeo = makeTaperedTube([
        [torsoSpec.chestRx + 0.02 * S, shoulderY, 0.01 * S],
        [torsoSpec.chestRx + 0.13 * S, shoulderY - 0.20 * S, 0.05 * S],
        [0.14 * S, shoulderY - 0.24 * S, 0.23 * S]
    ], [0.068 * S, 0.058 * S, 0.048 * S], 14, 10);
    animGroup.add(markNamedPart(makeMesh('statue_arm_l', armLGeo, matBronze)));

    const handL = makeMesh('statue_hand_l', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.1 }), matBronze);
    handL.position.set(0.12 * S, shoulderY - 0.24 * S, 0.25 * S);
    animGroup.add(handL);

    const bookMesh = markNamedPart(makeMesh('statue_bronze_tome', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.065 * S, 0.015 * S, 2, 2.5)), matBrass));
    bookMesh.position.set(0.13 * S, shoulderY - 0.20 * S, 0.27 * S);
    bookMesh.rotation.set(0.28, -0.35, 0.18);
    animGroup.add(bookMesh);

    // Right Arm (raised forward-right holding bronze staff + lantern or laurel finial)
    const staffX = -(torsoSpec.chestRx + 0.18 * S);
    const staffZ = 0.24 * S;
    const handRY = shoulderY - 0.08 * S;
    const armRGeo = makeTaperedTube([
        [-(torsoSpec.chestRx + 0.02 * S), shoulderY, 0.01 * S],
        [-(torsoSpec.chestRx + 0.15 * S), shoulderY - 0.14 * S, 0.10 * S],
        [staffX, handRY, staffZ]
    ], [0.068 * S, 0.058 * S, 0.048 * S], 14, 10);
    animGroup.add(markNamedPart(makeMesh('statue_arm_r', armRGeo, matBronze)));

    const handR = makeMesh('statue_hand_r', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.1 }), matBronze);
    handR.position.set(staffX, handRY, staffZ);
    animGroup.add(handR);

    const staffTopY = neckY + L.headH * 0.88;
    const staffBotY = statueFloorY + 0.01 * S;
    makeStrutBetween('statue_bronze_staff', [staffX, staffBotY, staffZ], [staffX, staffTopY, staffZ], [0.022 * S, 0.026 * S], matBronze, {
        parent: animGroup, embed: 0.02 * S, radialSeg: 10
    });

    if (hasBollardsAndLantern) {
        const crookGeo = makeTaperedTube([
            [staffX, staffTopY - 0.02 * S, staffZ],
            [staffX - 0.04 * S, staffTopY + 0.14 * S, staffZ + 0.04 * S],
            [staffX - 0.06 * S, staffTopY + 0.18 * S, staffZ + 0.15 * S],
            [staffX - 0.06 * S, staffTopY + 0.12 * S, staffZ + 0.21 * S]
        ], [0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S], 14, 8);
        animGroup.add(makeMesh('statue_lantern_crook', crookGeo, matIron));

        const lanX = staffX - 0.06 * S, lanY = staffTopY + 0.02 * S, lanZ = staffZ + 0.21 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.72, 0.07 * S], [0.018 * S, 0.11 * S], [0, 0.12 * S]
        ], 12);
        const lanCap = makeMesh('statue_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanY + L.rLantern * 0.65, lanZ);
        const lanBase = makeMesh('statue_lantern_base', makeRoundedBox(L.rLantern * 1.5, 0.04 * S, L.rLantern * 1.5, 0.012 * S, 2, 2.4), matBrass);
        lanBase.position.set(lanX, lanY - L.rLantern * 0.78, lanZ);
        const lanOrb = markNamedPart(makeMesh('statue_lantern_orb', makeSmoothBlob(L.rLantern * 0.85, { wSeg: 12, hSeg: 10, amp: 0.02 }), matGlow, false));
        lanOrb.position.set(lanX, lanY, lanZ);
        animGroup.add(lanCap, lanBase, lanOrb);
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.02 * S], [0.075 * S, 0.08 * S], [0.03 * S, 0.15 * S], [0.012 * S, 0.21 * S], [0, 0.23 * S]
        ], 12);
        const finial = markNamedPart(makeMesh('statue_staff_finial', finialGeo, matBrass));
        finial.position.set(staffX, staffTopY - 0.015 * S, staffZ);
        animGroup.add(finial);
    }

    // Neck, Vinyl Bronze Head, Hair, Sculpted Facial Features & Tilted Park Hat
    const neckMesh = makeMesh('statue_neck', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.04 * S, 2, 2.3), matBronze);
    neckMesh.position.set(0, neckY + 0.03 * S, 0);
    animGroup.add(neckMesh);

    const headCenterY = neckY + L.headH * 0.48;
    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matBronze));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);

    const hairRes = buildStylizedHairstyle(L.headH, 'knight_parted', matPatina, {
        name: 'statue_hair', underHelmet: true
    });
    hairRes.group.position.set(0, headCenterY, 0);
    animGroup.add(hairRes.group);

    // Sculpted monochrome bronze eyes, nose & mustache
    const rEye = 0.034 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: 10, hSeg: 8, scaleZ: 0.55 });
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`statue_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matBrass);
        eye.position.set(sx * 0.088 * S, headCenterY + 0.015 * S, L.headH * 0.44);
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    const nose = makeMesh('statue_nose', makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 8, scaleX: 0.9, scaleY: 1.15, scaleZ: 1.1 }), matBronze);
    nose.position.set(0, headCenterY - 0.025 * S, L.headH * 0.475);
    animGroup.add(nose);

    const mustacheGeo = makeTaperedTube([
        [-0.095 * S, headCenterY - 0.082 * S, L.headH * 0.42],
        [-0.04 * S, headCenterY - 0.068 * S, L.headH * 0.465],
        [0, headCenterY - 0.072 * S, L.headH * 0.475],
        [0.04 * S, headCenterY - 0.068 * S, L.headH * 0.465],
        [0.095 * S, headCenterY - 0.082 * S, L.headH * 0.42]
    ], [0.010 * S, 0.024 * S, 0.020 * S, 0.024 * S, 0.010 * S], 14, 8);
    animGroup.add(makeMesh('statue_mustache', mustacheGeo, matPatina));

    // Tilted Civic Park Hat (Hero Asymmetry & Top-Down Focal Accent)
    const hatGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.29 * S, 0.025 * S], [0.21 * S, 0.048 * S],
        [0.185 * S, 0.145 * S], [0.155 * S, 0.185 * S], [0, 0.195 * S]
    ], 20);
    const hatMesh = markNamedPart(makeMesh('statue_bronze_hat', hatGeo, matBronze));
    hatMesh.position.set(-0.01 * S, headCenterY + L.headH * 0.36, -0.01 * S);
    hatMesh.rotation.set(-0.10, 0.05, 0.09);
    animGroup.add(hatMesh);

    const hatBandGeo = makeLatheProfile([
        [0, 0], [0.205 * S, 0], [0.20 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const hatBand = makeMesh('statue_hat_band', hatBandGeo, matBrass);
    hatBand.position.set(-0.01 * S, headCenterY + L.headH * 0.40, -0.01 * S);
    hatBand.rotation.set(-0.10, 0.05, 0.09);
    animGroup.add(hatBand);

    // --- 3. Clamped Park Shrubs & Optional Wrought-Iron Bollards / Uplights ---
    const bushGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12 });
    const shrubCoords = [
        [-0.78 * S, -0.78 * S], [0.78 * S, -0.78 * S],
        [-0.86 * S, 0.18 * S], [0.86 * S, -0.12 * S]
    ];
    for (const [idx, [bx, bz]] of shrubCoords.entries()) {
        const bush = makeMesh(`park_shrub_${idx + 1}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.12 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasBollardsAndLantern) {
        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.35, 0.06 * S],
            [L.rBollard * 0.92, 0.10 * S], [L.rBollard * 0.78, L.bollardH - 0.11 * S],
            [L.rBollard * 1.18, L.bollardH - 0.07 * S], [L.rBollard * 0.95, L.bollardH - 0.02 * S],
            [0, L.bollardH]
        ], 12);
        const bollardCorners = [
            [-L.bollardSpan, L.bollardSpan],
            [L.bollardSpan, L.bollardSpan],
            [L.bollardSpan, -L.bollardSpan],
            [-L.bollardSpan, -L.bollardSpan]
        ];
        for (const [bi, [cx, cz]] of bollardCorners.entries()) {
            const bol = markNamedPart(makeMesh(`park_bollard_${bi + 1}`, bollardGeo, matIron));
            bol.position.set(cx, L.plinthH - 0.012 * S, cz);
            animGroup.add(bol);
        }
        bollardGeo.dispose();

        const chainAnchorY = L.plinthH + L.bollardH - 0.12 * S;
        const chainPairs = [[0, 1, 0.24 * S], [1, 2, 0.14 * S], [2, 3, 0.14 * S], [3, 0, 0.14 * S]];
        for (const [ci, [iA, iB, sag]] of chainPairs.entries()) {
            const pA = bollardCorners[iA], pB = bollardCorners[iB];
            const midX = (pA[0] + pB[0]) * 0.5, midZ = (pA[1] + pB[1]) * 0.5;
            const chainGeo = makeTaperedTube([
                [pA[0], chainAnchorY, pA[1]],
                [pA[0] * 0.75 + pB[0] * 0.25, chainAnchorY - sag * 0.72, pA[1] * 0.75 + pB[1] * 0.25],
                [midX, chainAnchorY - sag, midZ],
                [pA[0] * 0.25 + pB[0] * 0.75, chainAnchorY - sag * 0.72, pA[1] * 0.25 + pB[1] * 0.75],
                [pB[0], chainAnchorY, pB[1]]
            ], 0.015 * S, 16, 6);
            animGroup.add(makeMesh(`park_bollard_chain_${ci + 1}`, chainGeo, matIron));
        }

        // Front Ground Uplight Sconces (Night Mode Architectural Illumination)
        const lampHousingGeo = makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.025 * S, 2, 2.4);
        const lampLensGeo = makeRoundedBox(0.10 * S, 0.03 * S, 0.11 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const ux = sx * 0.64 * S, uz = 0.74 * S, uy = stepY0 + L.stepH + 0.04 * S;
            const housing = makeMesh(`park_uplight_housing_${sx > 0 ? 'l' : 'r'}`, lampHousingGeo, matIron);
            housing.position.set(ux, uy, uz);
            housing.rotation.set(-0.48, sx * 0.35, 0);
            const lens = makeMesh(`park_uplight_lens_${sx > 0 ? 'l' : 'r'}`, lampLensGeo, matGlow, false);
            lens.position.set(ux - sx * 0.01 * S, uy + 0.048 * S, uz - 0.022 * S);
            lens.rotation.set(-0.48, sx * 0.35, 0);
            animGroup.add(housing, lens);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();
    }

    // --- 4. Standard Sockets & Colliders ---
    const statueCrownY = headCenterY + L.headH * 0.58;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, statueCrownY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthStep, pedLower, pedShaft, pedCornice], {
        name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([bronzePlinth, torsoMesh, headMesh, hatMesh], {
        name: 'col_bronze_figure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}