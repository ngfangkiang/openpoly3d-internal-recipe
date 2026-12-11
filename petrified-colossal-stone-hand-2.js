// Asset: petrified_colossal_stone_hand | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted colossal petrified titan hand erupting from a fractured bedrock crater with articulated stone fingers,
// carved palm rune seal, broken ring-finger relic, weathered bronze wrist shackle, chains, vines, and night glow.

export const meta = {
    id: 'petrified_colossal_stone_hand',
    name: 'Petrified Colossal Stone Hand',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'ruin_monument', 'night_runes', 'equippable_sockets'],
    sceneTags: ['ruin', 'monument', 'statue', 'colossal', 'stone', 'hand', 'petrified', 'fantasy', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'obsidian_ember', 'sandstone_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fingerCurl: { type: 'number', group: 'proportion', default: 0.52, min: 0.25, max: 0.95, step: 0.05 },
        hasShackleAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Titan Hand', values: { colorway: 'mossy_granite', accentColor: '', fingerCurl: 0.52, hasShackleAndVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Sandstone', values: { colorway: 'sandstone_relic', accentColor: '', fingerCurl: 0.30, hasShackleAndVines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Chained Hand', values: { colorway: 'mossy_granite', accentColor: '', fingerCurl: 0.65, hasShackleAndVines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Obsidian', values: { colorway: 'obsidian_ember', accentColor: '#00E5FF', fingerCurl: 0.58, hasShackleAndVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clenched Desert Relic', values: { colorway: 'sandstone_relic', accentColor: '#FF9E2C', fingerCurl: 0.88, hasShackleAndVines: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_titan_head_ruin', 'ancient_rune_waystone', 'broken_colossus_sword', 'elven_sanctuary_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_ember', 'sandstone_relic'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fingerCurl = clamp(options.fingerCurl, 0.25, 0.95, 0.52);
    const hasShackleAndVines = options.hasShackleAndVines !== undefined ? Boolean(options.hasShackleAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fingerCurl, hasShackleAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: { stone: '#7C858E', dark: '#4B525C', moss: '#4A7F46', bronze: '#9E7B44', glow: '#3CF0C5' },
        obsidian_ember: { stone: '#3A3E48', dark: '#23262E', moss: '#3B5249', bronze: '#7B6858', glow: '#FF6B2B' },
        sandstone_relic: { stone: '#C9AE82', dark: '#8C7250', moss: '#6B7D48', bronze: '#B88940', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 3.75 * S,
        plinthH: 0.52 * S,
        moundH: 0.95 * S,
        wristBaseY: 0.42 * S,
        wristTopY: 2.55 * S,
        rWristX: 1.08 * S,
        rWristZ: 0.72 * S,
        palmW: 2.55 * S,
        palmH: 2.32 * S,
        palmD: 0.94 * S,
        handTiltX: 0.18,
        handTiltZ: -0.06,
        curl: fingerCurl
    });

    const matStone = makeMat('mat_hand_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_hand_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.91, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_hand_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_hand_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hand_stone) matByName.mat_hand_stone.color.set(p.stone);
        if (matByName.mat_hand_dark) matByName.mat_hand_dark.color.set(p.dark);
        if (matByName.mat_hand_moss) matByName.mat_hand_moss.color.set(p.moss);
        if (matByName.mat_hand_bronze) matByName.mat_hand_bronze.color.set(p.bronze);
        if (matByName.mat_hand_glow) {
            matByName.mat_hand_glow.color.set(g);
            setDayEmissive(matByName.mat_hand_glow, g, 0.22);
            setNightEmissive(matByName.mat_hand_glow, g, 1.55);
        }
    });

    // 1. Fractured Bedrock Plinth & Earth Crater
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.98, L.plinthH * 0.65],
        [L.rPlinth * 0.90, L.plinthH], [0, L.plinthH]
    ], 14));
    const plinthBase = markNamedPart(makeMesh('hand_bedrock_plinth', plinthGeo, matDark));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(2.55 * S, {
        wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.2, scaleX: 1.12, scaleY: 0.36, scaleZ: 1.04, seed: 17
    })));
    const craterMound = markNamedPart(makeMesh('hand_crater_mound', moundGeo, matStone));
    craterMound.position.set(0, L.plinthH + 0.28 * S, 0.08 * S);
    animGroup.add(craterMound);
    moundGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(1.32 * S, 0.44 * S, 1.18 * S, 0.08 * S, 1, 2.4, 0.82)));
    for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2 + 0.25;
        const dist = (1.72 + (i % 2) * 0.32) * S;
        const slab = makeMesh(`crater_upheaval_slab_${i + 1}`, slabGeo, i % 2 === 0 ? matStone : matDark);
        slab.position.set(Math.sin(ang) * dist, L.plinthH + 0.26 * S, Math.cos(ang) * dist);
        slab.rotation.set(0.32 + (rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.18);
        animGroup.add(slab);
    }
    slabGeo.dispose();

    const boulderGeoL = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { a: [-0.35 * S, 0.18 * S, 0], b: [0.28 * S, 0.38 * S, 0.15 * S], r: [0.46 * S, 0.34 * S] },
        { pos: [0.15 * S, 0.46 * S, -0.18 * S], r: 0.32 * S },
        { op: 'sub', pos: [0.05 * S, 0.36 * S, 0.34 * S], r: 0.18 * S }
    ], { resolution: 18, noiseAmp: 0.03, seed: 31 })));
    const boulderL = markNamedPart(makeMesh('plinth_boulder_cluster_l', boulderGeoL, matStone));
    boulderL.position.set(2.15 * S, L.plinthH + 0.08 * S, -1.15 * S);
    boulderL.rotation.y = 0.65;
    animGroup.add(boulderL);
    boulderGeoL.dispose();

    const boulderGeoR = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { a: [-0.24 * S, 0.16 * S, -0.12 * S], b: [0.30 * S, 0.32 * S, 0.16 * S], r: [0.38 * S, 0.28 * S] },
        { pos: [-0.12 * S, 0.40 * S, 0.12 * S], r: 0.26 * S }
    ], { resolution: 16, noiseAmp: 0.03, seed: 47 })));
    const boulderR = markNamedPart(makeMesh('plinth_boulder_cluster_r', boulderGeoR, matDark));
    boulderR.position.set(-2.22 * S, L.plinthH + 0.06 * S, -0.88 * S);
    boulderR.rotation.y = -0.82;
    animGroup.add(boulderR);
    boulderGeoR.dispose();

    const offeringNiche = markNamedPart(makeMesh('hand_offering_niche', makeRecessedPanel(1.38 * S, 0.62 * S, 0.56 * S, 0.16 * S, 0.32 * S, 0.04 * S), matStone));
    offeringNiche.position.set(0, L.plinthH + 0.26 * S, L.rPlinth * 0.68);
    animGroup.add(offeringNiche);

    const steleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46 * S, 1.05 * S, 0.28 * S, 0.05 * S, 1, 2.4, 0.78)));
    const steleL = makeMesh('plinth_stele_l', steleGeo, matStone);
    placeOnPlinth(steleL, plinthBase, { xRatio: 0.66, zRatio: 0.56, margin: 0.25 * S, embed: 0.06 * S });
    steleL.rotation.set(0.08, -0.45, -0.06);
    const steleR = makeMesh('plinth_stele_r', steleGeo, matDark);
    placeOnPlinth(steleR, plinthBase, { xRatio: -0.68, zRatio: 0.52, margin: 0.25 * S, embed: 0.06 * S });
    steleR.rotation.set(-0.06, 0.52, 0.08);
    animGroup.add(steleL, steleR);
    steleGeo.dispose();

    // 2. Colossal Wrist & Hand Assembly (tilted slightly forward + subtle heroic roll)
    const handRoot = makeGroup('colossal_hand_assembly');
    handRoot.position.set(0, L.wristBaseY, -0.08 * S);
    handRoot.rotation.set(L.handTiltX, 0, L.handTiltZ);
    animGroup.add(handRoot);

    const wristH = L.wristTopY - L.wristBaseY;
    const wristLoftGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0], [0.04 * S, wristH * 0.5, 0.05 * S], [0, wristH, 0.02 * S]],
        [
            { t: 0, profile: 'circle', scaleX: L.rWristX * 1.24, scaleY: L.rWristZ * 1.22 },
            { t: 0.45, profile: 'circle', scaleX: L.rWristX * 1.06, scaleY: L.rWristZ * 1.02 },
            { t: 1.0, profile: 'circle', scaleX: L.rWristX * 1.02, scaleY: L.rWristZ * 0.92 }
        ],
        { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    const wristMesh = markNamedPart(makeMesh('hand_wrist_stump', wristLoftGeo, matStone));
    handRoot.add(wristMesh);
    wristLoftGeo.dispose();

    const wristBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWristX * 2.18, 0.56 * S, L.rWristZ * 2.04, 0.12 * S, 2, 2.45, 0.96));
    const wristBand = markNamedPart(makeMesh('hand_wrist_rune_band', wristBandGeo, matDark));
    wristBand.position.set(0, wristH * 0.68, 0.03 * S);
    handRoot.add(wristBand);
    wristBandGeo.dispose();

    const matFiligree = makeCanvasDecal('mat_hand_filigree', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.dark, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('wrist_band_front_motif', wristBand, matFiligree, [1.45 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.016 * S, parent: handRoot
    });
    mountSurfaceDecal('wrist_band_back_motif', wristBand, matFiligree, [1.45 * S, 0.36 * S], {
        face: '-z', surfaceOffset: 0.016 * S, parent: handRoot
    });

    // 3. Sculpted Colossal Palm
    const palmBaseY = wristH - 0.14 * S;
    const palmCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.24 * S, 2, 2.35, 1.14));
    const palmCore = markNamedPart(makeMesh('hand_palm_core', palmCoreGeo, matStone));
    palmCore.position.set(0, palmBaseY + L.palmH * 0.5, 0.02 * S);
    handRoot.add(palmCore);
    palmCoreGeo.dispose();

    const thenarGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.76 * S, {
        wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.72, seed: 11
    }));
    const thenarPad = markNamedPart(makeMesh('hand_thenar_pad', thenarGeo, matStone));
    thenarPad.position.set(L.palmW * 0.34, palmBaseY + L.palmH * 0.34, L.palmD * 0.32);
    thenarPad.rotation.z = -0.26;
    handRoot.add(thenarPad);
    thenarGeo.dispose();

    const hypoGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.58 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.78, scaleY: 1.42, scaleZ: 0.65, seed: 19
    }));
    const hypoPad = makeMesh('hand_hypothenar_pad', hypoGeo, matStone);
    hypoPad.position.set(-L.palmW * 0.38, palmBaseY + L.palmH * 0.38, L.palmD * 0.26);
    hypoPad.rotation.z = 0.12;
    handRoot.add(hypoPad);
    hypoGeo.dispose();

    const dorsalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.palmW * 0.88, L.palmH * 0.76, 0.28 * S, 0.08 * S, 1, 2.4, 1.10)));
    const dorsalPlate = markNamedPart(makeMesh('hand_dorsal_plate', dorsalGeo, matDark));
    dorsalPlate.position.set(0, palmBaseY + L.palmH * 0.52, -L.palmD * 0.42);
    handRoot.add(dorsalPlate);
    dorsalGeo.dispose();

    const metacarpalXs = [0.84, 0.28, -0.28, -0.82];
    for (let mi = 0; mi < 4; mi++) {
        const mx = metacarpalXs[mi] * S;
        const ribGeo = makeTaperedTube(
            [[mx * 0.58, palmBaseY + 0.18 * S, -L.palmD * 0.46], [mx * 0.82, palmBaseY + L.palmH * 0.52, -L.palmD * 0.54], [mx, palmBaseY + L.palmH * 0.94, -L.palmD * 0.42]],
            [0.11 * S, 0.14 * S, 0.12 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 0, -1] }
        );
        handRoot.add(makeMesh(`hand_metacarpal_rib_${mi + 1}`, ribGeo, matStone));
        ribGeo.dispose();
    }

    const palmSealBezel = makeMesh('hand_palm_seal_bezel', makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.58 * S, 0.10 * S], [0.48 * S, 0.14 * S], [0, 0.14 * S]
    ], 16), matBronze);
    palmSealBezel.position.set(0.02 * S, palmBaseY + L.palmH * 0.54, L.palmD * 0.46);
    palmSealBezel.rotation.x = Math.PI * 0.5;
    handRoot.add(palmSealBezel);

    const matPalmSeal = makeCanvasDecal('mat_hand_palm_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.62, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.45
    });
    mountSurfaceDecal('hand_palm_rune_seal', palmCore, matPalmSeal, [0.92 * S, 0.92 * S], {
        face: '+z', shape: 'circle', offsetUV: [0.02 * S, 0.09 * S], surfaceOffset: 0.145 * S, parent: handRoot
    });

    // 4. Five Articulated Colossal Stone Fingers (Ring finger tip sheared off for hero storytelling)
    const fingerTopY = palmBaseY + L.palmH - 0.12 * S;
    const fingerConfigs = [
        { key: 'index', x: 0.96 * S, y: fingerTopY - 0.04 * S, z: 0.04 * S, splayZ: -0.10, yawY: 0.08, segs: [1.32, 0.94, 0.72], rBase: 0.31 * S, brokenTip: false, curlMul: 0.95 },
        { key: 'middle', x: 0.30 * S, y: fingerTopY + 0.08 * S, z: 0.02 * S, splayZ: -0.02, yawY: 0.0, segs: [1.48, 1.06, 0.78], rBase: 0.33 * S, brokenTip: false, curlMul: 1.0 },
        { key: 'ring', x: -0.36 * S, y: fingerTopY + 0.02 * S, z: 0.0, splayZ: 0.06, yawY: -0.05, segs: [1.34, 0.94, 0.42], rBase: 0.30 * S, brokenTip: true, curlMul: 1.06 },
        { key: 'pinky', x: -0.98 * S, y: fingerTopY - 0.18 * S, z: -0.04 * S, splayZ: 0.16, yawY: -0.14, segs: [1.04, 0.74, 0.58], rBase: 0.26 * S, brokenTip: false, curlMul: 1.12 }
    ];

    let middleTipWorld = [0, 8.6 * S, 0];
    for (const cfg of fingerConfigs) {
        const fBase = makeGroup(`finger_${cfg.key}_base`);
        fBase.position.set(cfg.x, cfg.y, cfg.z);
        fBase.rotation.set(L.curl * 0.46 * cfg.curlMul, cfg.yawY, cfg.splayZ);
        handRoot.add(fBase);

        const knk0 = makeMesh(`knuckle_${cfg.key}_0`, bakeConvexEdgeHighlight(makeSmoothBlob(cfg.rBase * 1.14, { wSeg: 10, hSeg: 8, amp: 0.06 })), matDark);
        fBase.add(knk0);

        let curHost = fBase;
        for (let si = 0; si < 3; si++) {
            const segLen = cfg.segs[si] * S;
            const rSeg = cfg.rBase * (1 - si * 0.14);
            const segGeo = bakeConvexEdgeHighlight(makeRoundedBox(rSeg * 1.92, segLen, rSeg * 1.82, rSeg * 0.34, 2, 2.35, si === 2 && !cfg.brokenTip ? 0.74 : 0.88));
            const segMesh = markNamedPart(makeMesh(`finger_${cfg.key}_seg_${si + 1}`, segGeo, si === 2 && cfg.brokenTip ? matDark : matStone));
            segMesh.position.set(0, segLen * 0.5 - 0.05 * S, 0);
            curHost.add(segMesh);
            segGeo.dispose();

            if (si < 2) {
                const jnt = makeGroup(`finger_${cfg.key}_jnt_${si + 1}`);
                jnt.position.set(0, segLen - 0.06 * S, 0);
                jnt.rotation.x = L.curl * (si === 0 ? 0.62 : 0.52) * cfg.curlMul;
                curHost.add(jnt);
                const knk = makeMesh(`knuckle_${cfg.key}_${si + 1}`, bakeConvexEdgeHighlight(makeSmoothBlob(rSeg * 0.98, { wSeg: 8, hSeg: 6, amp: 0.06 })), matDark);
                jnt.add(knk);
                curHost = jnt;
            } else if (!cfg.brokenTip) {
                const nailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rSeg * 1.18, segLen * 0.48, 0.10 * S, 0.03 * S, 1, 2.5, 0.82));
                const nail = makeMesh(`fingernail_${cfg.key}`, nailGeo, matDark);
                nail.position.set(0, segLen * 0.66, -rSeg * 0.86);
                curHost.add(nail);
                nailGeo.dispose();
            } else {
                const fracSeam = makeMesh(`finger_${cfg.key}_fracture_seam`, makeRoundedBox(rSeg * 1.45, 0.08 * S, rSeg * 1.35, 0.02 * S, 1, 2.4), matGlow, false);
                fracSeam.position.set(0, segLen - 0.04 * S, 0);
                fracSeam.rotation.set(0.24, 0, -0.18);
                curHost.add(fracSeam);
            }
        }
        if (cfg.key === 'middle') {
            handRoot.updateMatrixWorld(true);
            const tipLocal = new THREE.Vector3(0, cfg.segs[2] * S, 0);
            curHost.localToWorld(tipLocal);
            middleTipWorld = [tipLocal.x, tipLocal.y, tipLocal.z];
        }
    }

    // Colossal Opposable Thumb (+X side)
    const thumbBase = makeGroup('finger_thumb_base');
    thumbBase.position.set(L.palmW * 0.46, palmBaseY + L.palmH * 0.34, L.palmD * 0.16);
    thumbBase.rotation.set(0.28 + L.curl * 0.24, -0.58, -0.74 + L.curl * 0.18);
    handRoot.add(thumbBase);

    const thumbSegLens = [1.18 * S, 0.96 * S];
    let thumbHost = thumbBase;
    for (let ti = 0; ti < 2; ti++) {
        const rThumb = (0.37 - ti * 0.06) * S;
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(rThumb * 1.98, thumbSegLens[ti], rThumb * 1.88, rThumb * 0.35, 2, 2.35, ti === 1 ? 0.76 : 0.88));
        const tMesh = markNamedPart(makeMesh(`finger_thumb_seg_${ti + 1}`, tGeo, matStone));
        tMesh.position.set(0, thumbSegLens[ti] * 0.5 - 0.05 * S, 0);
        thumbHost.add(tMesh);
        tGeo.dispose();
        if (ti === 0) {
            const tJnt = makeGroup('finger_thumb_jnt_1');
            tJnt.position.set(0, thumbSegLens[0] - 0.06 * S, 0);
            tJnt.rotation.x = 0.28 + L.curl * 0.56;
            thumbHost.add(tJnt);
            tJnt.add(makeMesh('knuckle_thumb_1', bakeConvexEdgeHighlight(makeSmoothBlob(rThumb * 0.98, { wSeg: 8, hSeg: 6, amp: 0.06 })), matDark));
            thumbHost = tJnt;
        } else {
            const tNail = makeMesh('fingernail_thumb', bakeConvexEdgeHighlight(makeRoundedBox(rThumb * 1.25, thumbSegLens[1] * 0.48, 0.11 * S, 0.03 * S, 1, 2.5, 0.82)), matDark);
            tNail.position.set(0, thumbSegLens[1] * 0.65, -rThumb * 0.88);
            thumbHost.add(tNail);
        }
    }

    // 5. Fallen Broken Ring-Fingertip Relic, Rune Fissures & Moss Cushions
    const fallenTip = markNamedPart(makeMesh('fallen_fingertip_relic', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.56 * S, 0.72 * S, 0.52 * S, 0.10 * S, 1, 2.4, 0.76))), matStone));
    placeOnPlinth(fallenTip, plinthBase, { xRatio: -0.44, zRatio: 0.62, margin: 0.25 * S, embed: 0.05 * S });
    fallenTip.rotation.set(1.18, 0.42, -0.35);
    animGroup.add(fallenTip);

    const fissureCoords = [
        [0.42 * S, palmBaseY + L.palmH * 0.28, L.palmD * 0.46, 0.35],
        [-0.54 * S, palmBaseY + L.palmH * 0.72, L.palmD * 0.48, -0.42],
        [0.36 * S, palmBaseY + L.palmH * 0.66, -L.palmD * 0.50, 0.28],
        [-0.28 * S, wristH * 0.36, L.rWristZ * 1.02, -0.22]
    ];
    const fisGeo = makeRoundedBox(0.11 * S, 0.52 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    for (let fi = 0; fi < fissureCoords.length; fi++) {
        const [fx, fy, fz, rz] = fissureCoords[fi];
        const fis = makeMesh(`hand_rune_fissure_${fi + 1}`, fisGeo, matGlow, false);
        fis.position.set(fx, fy, fz);
        fis.rotation.z = rz;
        handRoot.add(fis);
    }
    fisGeo.dispose();

    const mossGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.12, seed: 23 });
    const mossSpots = [
        [0.92 * S, fingerTopY - 0.12 * S, -0.24 * S],
        [-0.86 * S, fingerTopY - 0.24 * S, -0.18 * S],
        [0.72 * S, wristH * 0.92, -0.58 * S]
    ];
    for (let mi = 0; mi < mossSpots.length; mi++) {
        const moss = makeMesh(`hand_moss_cushion_${mi + 1}`, mossGeo, matMoss);
        moss.position.set(mossSpots[mi][0], mossSpots[mi][1], mossSpots[mi][2]);
        moss.rotation.y = mi * 1.1;
        handRoot.add(moss);
    }
    for (const [gi, gx, gz] of [[1, 1.32 * S, 1.24 * S], [2, -1.48 * S, 1.02 * S]]) {
        const gMoss = makeMesh(`plinth_moss_cushion_${gi}`, mossGeo, matMoss);
        gMoss.position.set(gx, L.plinthH + 0.28 * S, gz);
        gMoss.rotation.y = gi * 0.8;
        animGroup.add(gMoss);
    }
    mossGeo.dispose();

    // 6. Structural Hero Feature: Colossal Weathered Bronze Shackle, Chains, Vines & Crystals
    if (hasShackleAndVines) {
        const shacklePts = [];
        const shackleY = wristH * 0.42;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            shacklePts.push([Math.cos(a) * (L.rWristX * 1.24), shackleY, Math.sin(a) * (L.rWristZ * 1.24) + 0.04 * S]);
        }
        const shackleGeo = bakeConvexEdgeHighlight(makeTaperedTube(shacklePts, 0.17 * S, 24, 8, { closed: true }));
        handRoot.add(markNamedPart(makeMesh('wrist_bronze_shackle', shackleGeo, matBronze)));
        shackleGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.36 * S, 0.05 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`shackle_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBronze);
            clasp.position.set(sgn * (L.rWristX * 1.32), shackleY, 0.04 * S);
            handRoot.add(clasp);
        }
        claspGeo.dispose();

        const chainStart = [L.rWristX * 1.34, L.wristBaseY + shackleY, 0.18 * S];
        const chainEnd = [2.42 * S, L.plinthH + 0.22 * S, 1.48 * S];
        makeStrutBetween('shackle_anchor_pin', [chainEnd[0], L.plinthH - 0.05 * S, chainEnd[2]], [chainEnd[0], L.plinthH + 0.48 * S, chainEnd[2]], 0.12 * S, matBronze, { parent: animGroup, embed: 0.04 * S });
        const linkGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.18 * S, 0.055 * S, 6, 12));
        for (let ci = 0; ci < 6; ci++) {
            const t = (ci + 0.5) / 6;
            const sag = Math.sin(t * Math.PI) * 0.28 * S;
            const link = makeMesh(`shackle_chain_link_${ci + 1}`, linkGeo, matBronze);
            link.position.set(
                chainStart[0] + (chainEnd[0] - chainStart[0]) * t,
                chainStart[1] + (chainEnd[1] - chainStart[1]) * t - sag,
                chainStart[2] + (chainEnd[2] - chainStart[2]) * t
            );
            link.rotation.set(ci % 2 === 0 ? 0.35 : Math.PI * 0.5, 0.65, 0.25);
            animGroup.add(link);
        }
        linkGeo.dispose();

        const vineRibbon = wrapRibbonOnSurface((y, t) => L.rWristX * (1.22 - 0.16 * t), 0.15 * S, wristH * 0.96, {
            turns: 1.25, samples: 24, thickness: 0.11 * S, width: 0.18 * S, embed: 0.02 * S, profile: 'round'
        });
        handRoot.add(markNamedPart(makeMesh('wrist_climbing_vine', vineRibbon, matMoss)));
        vineRibbon.dispose();

        const tendrilGeo = makeTaperedTube([
            [L.palmW * 0.44, palmBaseY + 0.20 * S, -0.18 * S],
            [L.palmW * 0.52, palmBaseY + L.palmH * 0.55, 0.16 * S],
            [0.98 * S, fingerTopY + 0.52 * S, 0.28 * S]
        ], [0.10 * S, 0.08 * S, 0.04 * S], 12, 6);
        handRoot.add(makeMesh('palm_vine_tendril', tendrilGeo, matMoss));
        tendrilGeo.dispose();

        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * S, 0.96 * S, 5)));
        for (const [ki, kx, ky, kz, rx, rz, sc] of [
            [1, -1.72 * S, L.plinthH + 0.46 * S, 1.28 * S, 0.22, 0.28, 1.0],
            [2, -1.44 * S, L.plinthH + 0.36 * S, 1.52 * S, 0.32, -0.18, 0.72],
            [3, 1.62 * S, L.plinthH + 0.42 * S, -1.35 * S, -0.24, -0.26, 0.85]
        ]) {
            const crys = makeMesh(`plinth_crystal_${ki}`, crysGeo, matGlow, false);
            crys.position.set(kx, ky, kz);
            crys.rotation.set(rx, ki * 0.9, rz);
            crys.scale.set(sc, sc, sc);
            animGroup.add(crys);
        }
        crysGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [middleTipWorld[0], middleTipWorld[1] + 0.12 * S, middleTipWorld[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('palm_altar', animGroup, [0.02 * S, L.wristBaseY + palmBaseY + L.palmH * 0.52, L.palmD * 0.72], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, craterMound], { name: 'col_hand_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(handRoot, { name: 'col_hand_monolith', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}