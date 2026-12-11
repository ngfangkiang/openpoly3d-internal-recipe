// Asset: webbed_amphibious_foot | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted anatomical webbed amphibious foot with splayed adhesive toes, scalloped webbing, dorsal crest, and optional specimen plinth.

export const meta = {
    id: 'webbed_amphibious_foot',
    name: 'Webbed Amphibious Foot',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'anatomical_specimen'],
    sceneTags: ['amphibian', 'webbed_foot', 'anatomy', 'biology', 'science', 'specimen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marsh_emerald', options: ['marsh_emerald', 'abyssal_cobalt', 'poison_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toeSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasDorsalCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Emerald Specimen', values: { colorway: 'marsh_emerald', accentColor: '', toeSpread: 1.0, hasPedestal: true, hasDorsalCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Narrow Foot', values: { colorway: 'marsh_emerald', accentColor: '', toeSpread: 0.78, hasPedestal: false, hasDorsalCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Abyssal Showcase', values: { colorway: 'abyssal_cobalt', accentColor: '', toeSpread: 1.24, hasPedestal: true, hasDorsalCrest: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night Specimen', values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', toeSpread: 1.06, hasPedestal: true, hasDorsalCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Poison Dart Free-Standing', values: { colorway: 'poison_amber', accentColor: '#FF9E2C', toeSpread: 1.18, hasPedestal: false, hasDorsalCrest: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_ui_trophy', 'amphibian_skeleton_model', 'coral_reef_specimen', 'microscope_lab_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLoftSurface, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marsh_emerald', 'abyssal_cobalt', 'poison_amber'], 'marsh_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toeSpread = clamp(options.toeSpread, 0.78, 1.24, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasDorsalCrest = options.hasDorsalCrest !== undefined ? Boolean(options.hasDorsalCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, toeSpread, hasPedestal, hasDorsalCrest, nightMode, scale: S });

    const PALETTES = {
        marsh_emerald: { skin: '#3B8C5A', belly: '#B8D89E', web: '#67B87A', pad: '#E69F5C', claw: '#3B342C', glow: '#4AF2A1', brass: '#D4A24C', plinth: '#252A34' },
        abyssal_cobalt: { skin: '#2A5FA8', belly: '#9CC4E8', web: '#3988C9', pad: '#58D6E8', claw: '#242D3B', glow: '#00E5FF', brass: '#B8C4D0', plinth: '#1E2430' },
        poison_amber: { skin: '#D97B29', belly: '#F2D28B', web: '#E69F38', pad: '#D93B4B', claw: '#332824', glow: '#FF9E2C', brass: '#D4A24C', plinth: '#2B2420' }
    };
    const pal = PALETTES[colorway] || PALETTES.marsh_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.96 * S,
        plinthH: 0.15 * S,
        plinthD: 0.86 * S,
        plateH: 0.024 * S,
        footBaseY: hasPedestal ? 0.174 * S : 0,
        ankleH: 0.48 * S,
        rAnkleTop: 0.105 * S,
        rAnkleBot: 0.132 * S,
        tarsusZ: -0.05 * S,
        tarsusRx: 0.175 * S,
        tarsusRy: 0.105 * S,
        tarsusRz: 0.195 * S,
        heelZ: -0.22 * S,
        rHeel: 0.102 * S,
        toeOriginY: (hasPedestal ? 0.174 * S : 0) + 0.058 * S,
        webY: (hasPedestal ? 0.174 * S : 0) + 0.036 * S
    });

    const matSkin = makeMat('mat_foot_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.34, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18,
        microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_foot_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matWeb = makeMat('mat_foot_web', 'cloth_accent', {
        color: pal.web, roughness: 0.24, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matPad = makeMat('mat_foot_pad', 'organic_skin', {
        color: pal.pad, roughness: 0.14, metalness: 0.06, clearcoat: 0.80, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matClaw = makeMat('mat_foot_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.52, metalness: 0.06, microKind: 'horn_bone'
    });
    const matPlinth = makeMat('mat_specimen_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_specimen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_foot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marsh_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_skin) matByName.mat_foot_skin.color.set(p.skin);
        if (matByName.mat_foot_belly) matByName.mat_foot_belly.color.set(p.belly);
        if (matByName.mat_foot_web) matByName.mat_foot_web.color.set(p.web);
        if (matByName.mat_foot_pad) matByName.mat_foot_pad.color.set(p.pad);
        if (matByName.mat_foot_claw) matByName.mat_foot_claw.color.set(p.claw);
        if (matByName.mat_specimen_plinth) matByName.mat_specimen_plinth.color.set(p.plinth);
        if (matByName.mat_specimen_brass) matByName.mat_specimen_brass.color.set(p.brass);
        if (matByName.mat_foot_glow) {
            matByName.mat_foot_glow.color.set(g);
            setDayEmissive(matByName.mat_foot_glow, g, 0.25);
            setNightEmissive(matByName.mat_foot_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'specimen_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0.04 * S);
        animGroup.add(plinth);

        const plate = markNamedPart(makeMesh(
            'specimen_plinth_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, L.plateH, L.plinthD * 0.86, 0.010 * S, 2, 2.5)),
            matBrass
        ));
        plate.position.set(0, L.plinthH + L.plateH * 0.5, 0.04 * S);
        animGroup.add(plate);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.5);
        for (const [fi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            const pFoot = makeMesh(`specimen_plinth_foot_${fi}`, footGeo, matBrass);
            pFoot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, 0.04 * S + sz * (L.plinthD * 0.38));
            animGroup.add(pFoot);
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'specimen_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.10 * S, 0.040 * S, 0.012 * S, 2, 2.5),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_specimen_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('AMPHIBIOUS PES', w * 0.5, h * 0.44, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('WEBBED DIGIT SPECIMEN', w * 0.5, h * 0.74, w - 48);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('specimen_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.074 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const anklePts = [
        [0, L.footBaseY + 0.095 * S, L.tarsusZ - 0.02 * S],
        [0, L.footBaseY + 0.22 * S, L.tarsusZ - 0.055 * S],
        [0, L.footBaseY + 0.36 * S, L.tarsusZ - 0.095 * S],
        [0, L.footBaseY + L.ankleH, L.tarsusZ - 0.125 * S]
    ];
    const ankleRadii = [L.rAnkleBot, L.rAnkleBot * 0.88, L.rAnkleTop * 1.04, L.rAnkleTop];
    const ankleMesh = markNamedPart(makeMesh(
        'foot_ankle_stalk',
        makeTaperedTube(anklePts, ankleRadii, 12, 14, { aspect: 1.12, normalHint: [0, 0, 1], capEnds: true }),
        matSkin
    ));
    animGroup.add(ankleMesh);

    const ankleTopPos = anklePts[anklePts.length - 1];
    const ankleCapGeo = makeLatheProfile([
        [0, 0], [L.rAnkleTop * 0.96, 0], [L.rAnkleTop * 0.86, 0.024 * S], [0, 0.032 * S]
    ], 14);
    const ankleCap = makeMesh('foot_ankle_cap', ankleCapGeo, matBelly);
    ankleCap.position.set(ankleTopPos[0], ankleTopPos[1] - 0.008 * S, ankleTopPos[2]);
    ankleCap.rotation.x = -0.22;
    animGroup.add(ankleCap);
    ankleCapGeo.dispose();

    const condyleGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.9, scaleY: 0.7, scaleZ: 1.0, seed: 11 });
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const condyle = makeMesh(`foot_ankle_condyle_${sideTag}`, condyleGeo, matBelly);
        condyle.position.set(sx * 0.038 * S, ankleTopPos[1] + 0.012 * S, ankleTopPos[2] - 0.004 * S);
        animGroup.add(condyle);
    }
    condyleGeo.dispose();

    if (hasPedestal) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rAnkleTop * 0.92, 0], [L.rAnkleTop * 1.18, 0.006 * S],
            [L.rAnkleTop * 1.18, 0.032 * S], [L.rAnkleTop * 0.92, 0.038 * S]
        ], 16));
        const ankleCollar = markNamedPart(makeMesh('specimen_ankle_collar', collarGeo, matBrass));
        ankleCollar.position.set(0, L.footBaseY + L.ankleH * 0.72, L.tarsusZ - 0.095 * S);
        ankleCollar.rotation.x = -0.24;
        animGroup.add(ankleCollar);
        collarGeo.dispose();
    }

    const achillesPts = [
        [0, L.footBaseY + 0.07 * S, L.heelZ - 0.015 * S],
        [0, L.footBaseY + 0.21 * S, L.tarsusZ - 0.145 * S],
        [0, L.footBaseY + 0.39 * S, L.tarsusZ - 0.175 * S]
    ];
    animGroup.add(makeMesh(
        'foot_achilles_tendon',
        makeTaperedTube(achillesPts, [0.034 * S, 0.026 * S, 0.022 * S], 10, 8, { capEnds: true }),
        matSkin
    ));

    const tarsusGeo = makeSmoothBlob(1.0, {
        wSeg: 16, hSeg: 12, amp: 0.04, freq: 2.6,
        scaleX: L.tarsusRx, scaleY: L.tarsusRy, scaleZ: L.tarsusRz, seed: 21
    });
    const tarsusMesh = markNamedPart(makeMesh('foot_tarsus_body', tarsusGeo, matSkin));
    tarsusMesh.position.set(0, L.footBaseY + L.tarsusRy * 0.88, L.tarsusZ + 0.03 * S);
    animGroup.add(tarsusMesh);
    tarsusGeo.dispose();

    const heelGeo = makeSmoothBlob(L.rHeel, {
        wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.18, seed: 33
    });
    const heelMesh = markNamedPart(makeMesh('foot_heel_pad', heelGeo, matSkin));
    heelMesh.position.set(0, L.footBaseY + L.rHeel * 0.68, L.heelZ);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const plantarGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.03,
        scaleX: L.tarsusRx * 0.90, scaleY: 0.036 * S, scaleZ: L.tarsusRz * 1.15, seed: 44
    });
    const plantarMesh = makeMesh('foot_plantar_pad', plantarGeo, matBelly);
    plantarMesh.position.set(0, L.footBaseY + 0.032 * S, L.tarsusZ - 0.01 * S);
    animGroup.add(plantarMesh);
    plantarGeo.dispose();

    const toeConfigs = [
        { idx: 1, baseDeg: -42, len: 0.28 * S, rBase: 0.041 * S, rTip: 0.025 * S, ox: -0.105 * S, oz: 0.015 * S },
        { idx: 2, baseDeg: -14, len: 0.41 * S, rBase: 0.044 * S, rTip: 0.026 * S, ox: -0.044 * S, oz: 0.075 * S },
        { idx: 3, baseDeg: 12, len: 0.46 * S, rBase: 0.046 * S, rTip: 0.028 * S, ox: 0.038 * S, oz: 0.078 * S },
        { idx: 4, baseDeg: 39, len: 0.35 * S, rBase: 0.040 * S, rTip: 0.024 * S, ox: 0.102 * S, oz: 0.025 * S }
    ];

    const solvedToes = [];
    for (const tc of toeConfigs) {
        const angRad = (tc.baseDeg * toeSpread * Math.PI) / 180;
        const dx = Math.sin(angRad);
        const dz = Math.cos(angRad);
        const rootX = tc.ox - dx * 0.035 * S;
        const rootZ = tc.oz - dz * 0.035 * S;
        const p0 = [rootX, L.toeOriginY + 0.008 * S, rootZ];
        const p1 = [tc.ox + dx * tc.len * 0.34, L.toeOriginY + 0.012 * S, tc.oz + dz * tc.len * 0.34];
        const p2 = [tc.ox + dx * tc.len * 0.70, L.toeOriginY - 0.012 * S, tc.oz + dz * tc.len * 0.70];
        const p3 = [tc.ox + dx * tc.len, L.footBaseY + 0.036 * S, tc.oz + dz * tc.len];

        const shaftMesh = markNamedPart(makeMesh(
            `foot_toe_shaft_${tc.idx}`,
            makeTaperedTube([p0, p1, p2, p3], [tc.rBase, tc.rBase * 0.84, tc.rTip * 1.12, tc.rTip], 12, 10, {
                aspect: 0.86, normalHint: [0, 1, 0], capEnds: true
            }),
            matSkin
        ));
        animGroup.add(shaftMesh);

        const proxGeo = makeSmoothBlob(tc.rBase * 0.78, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.05, seed: 50 + tc.idx });
        const proxMesh = makeMesh(`foot_toe_knuckle_prox_${tc.idx}`, proxGeo, matSkin);
        proxMesh.position.set(p1[0], p1[1] + 0.012 * S, p1[2]);
        proxMesh.rotation.y = angRad;
        animGroup.add(proxMesh);
        proxGeo.dispose();

        const distGeo = makeSmoothBlob(tc.rTip * 0.96, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.08, seed: 60 + tc.idx });
        const distMesh = makeMesh(`foot_toe_knuckle_dist_${tc.idx}`, distGeo, matSkin);
        distMesh.position.set(p2[0], p2[1] + 0.010 * S, p2[2]);
        distMesh.rotation.y = angRad;
        animGroup.add(distMesh);
        distGeo.dispose();

        const rPad = tc.rTip * 1.72;
        const padGeo = makeSmoothBlob(rPad, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.08, scaleY: 0.62, scaleZ: 1.16, seed: 70 + tc.idx });
        const padMesh = markNamedPart(makeMesh(`foot_toe_pad_${tc.idx}`, padGeo, matPad));
        padMesh.position.set(p3[0] + dx * 0.012 * S, L.footBaseY + rPad * 0.56, p3[2] + dz * 0.012 * S);
        padMesh.rotation.y = angRad;
        animGroup.add(padMesh);
        padGeo.dispose();

        const ridgePts = [
            [tc.ox * 0.45, L.footBaseY + 0.145 * S, L.tarsusZ + 0.01 * S],
            [tc.ox * 0.82, L.footBaseY + 0.118 * S, tc.oz - 0.01 * S],
            [p1[0], p1[1] + tc.rBase * 0.58, p1[2]]
        ];
        animGroup.add(makeMesh(
            `foot_metatarsal_ridge_${tc.idx}`,
            makeTaperedTube(ridgePts, [0.015 * S, 0.013 * S, 0.010 * S], 8, 6, { capEnds: true }),
            matSkin
        ));

        if (hasDorsalCrest) {
            const clawPts = [
                [p3[0] + dx * 0.012 * S, L.footBaseY + rPad * 0.76, p3[2] + dz * 0.012 * S],
                [p3[0] + dx * (0.048 * S), L.footBaseY + rPad * 0.82, p3[2] + dz * (0.048 * S)],
                [p3[0] + dx * (0.072 * S), L.footBaseY + rPad * 0.52, p3[2] + dz * (0.072 * S)]
            ];
            animGroup.add(makeMesh(
                `foot_toe_claw_${tc.idx}`,
                makeTaperedTube(clawPts, [0.013 * S, 0.009 * S, 0.002 * S], 8, 6, { capEnds: true }),
                matClaw
            ));
        }

        solvedToes.push({ idx: tc.idx, angRad, len: tc.len, ox: tc.ox, oz: tc.oz, dx, dz });
    }

    for (let i = 0; i < solvedToes.length - 1; i++) {
        const tA = solvedToes[i];
        const tB = solvedToes[i + 1];
        const midAng = 0.5 * (tA.angRad + tB.angRad);
        const webPath = [];
        const webStations = [];
        const edgePts = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const ang = tA.angRad + (tB.angRad - tA.angRad) * u;
            const bx = tA.ox + (tB.ox - tA.ox) * u;
            const bz = tA.oz + (tB.oz - tA.oz) * u;
            const rootX = bx - Math.sin(ang) * 0.025 * S;
            const rootZ = bz - Math.cos(ang) * 0.025 * S;
            const rawLen = (tA.len + (tB.len - tA.len) * u) * 0.78;
            const scallop = 1.0 - 0.25 * Math.sin(u * Math.PI);
            const chordLen = rawLen * scallop;
            const archY = 0.010 * S * Math.sin(u * Math.PI);
            const edgeX = rootX + Math.sin(ang) * chordLen;
            const edgeZ = rootZ + Math.cos(ang) * chordLen;
            const edgeY = L.webY + archY;
            edgePts.push([edgeX, edgeY, edgeZ]);
            webPath.push([0.5 * (rootX + edgeX), L.webY + archY * 0.65, 0.5 * (rootZ + edgeZ)]);
            webStations.push({
                t: u,
                profile: 'circle',
                scaleX: chordLen * 0.52,
                scaleY: (0.013 - 0.004 * Math.sin(u * Math.PI)) * S
            });
        }

        const webGeo = makeLoftSurface(webPath, webStations, {
            tubularSeg: 10,
            radialSeg: 10,
            normalHint: [Math.sin(midAng), 0, Math.cos(midAng)],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(`foot_webbing_${i + 1}`, webGeo, matWeb)));
        webGeo.dispose();

        const marginGeo = makeTaperedTube(edgePts, [0.012 * S, 0.008 * S, 0.012 * S], 10, 6, { capEnds: true });
        animGroup.add(makeMesh(`foot_web_margin_${i + 1}`, marginGeo, matWeb));
        marginGeo.dispose();
    }

    if (hasDorsalCrest) {
        const crestPts = [
            [0, L.footBaseY + 0.14 * S, L.heelZ - 0.032 * S],
            [0, L.footBaseY + 0.28 * S, L.tarsusZ - 0.185 * S],
            [0, L.footBaseY + 0.43 * S, L.tarsusZ - 0.215 * S]
        ];
        animGroup.add(markNamedPart(makeMesh(
            'foot_dorsal_crest_ridge',
            makeTaperedTube(crestPts, [0.022 * S, 0.018 * S, 0.012 * S], 10, 8, {
                profile: 'd_trim', aspect: 1.45, normalHint: [0, 0, -1], capEnds: true
            }),
            matWeb
        )));

        for (let r = 0; r < 3; r++) {
            const rayY = L.footBaseY + (0.19 + r * 0.09) * S;
            const rayZ = L.tarsusZ - (0.14 + r * 0.022) * S;
            const rayLen = (0.085 - r * 0.010) * S;
            const rayMesh = makeMesh(
                `foot_crest_ray_${r + 1}`,
                makeTaperedTube(
                    [[0, rayY, rayZ], [0, rayY - 0.012 * S, rayZ - rayLen * 0.55], [0, rayY - 0.032 * S, rayZ - rayLen]],
                    [0.012 * S, 0.008 * S, 0.003 * S], 8, 6, { capEnds: true }
                ),
                matClaw
            );
            animGroup.add(rayMesh);
        }

        const tubCoords = [
            [-0.105, 0.21, -0.055, 0.022],
            [0.108, 0.26, -0.072, 0.020],
            [-0.132, 0.12, 0.008, 0.024],
            [0.138, 0.11, 0.018, 0.022],
            [-0.088, 0.34, -0.105, 0.018],
            [0.092, 0.16, -0.118, 0.020]
        ];
        for (const [ti, [tx, ty, tz, tr]] of tubCoords.entries()) {
            const tubGeo = makeSmoothBlob(tr * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.1, seed: 90 + ti });
            const tub = makeMesh(`foot_tubercle_${ti + 1}`, tubGeo, matSkin);
            tub.position.set(tx * S, L.footBaseY + ty * S, tz * S);
            tub.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12);
            animGroup.add(tub);
            tubGeo.dispose();
        }
    }

    const spotCoords = [
        [-0.096, 0.31, -0.052, 0.017],
        [0.098, 0.23, -0.038, 0.019],
        [-0.115, 0.14, 0.025, 0.018],
        [0.118, 0.14, 0.032, 0.018],
        [-0.028, 0.16, 0.065, 0.016],
        [0.042, 0.15, 0.068, 0.016]
    ];
    const spotGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 120 });
    for (const [si, [sx, sy, sz, sr]] of spotCoords.entries()) {
        const spot = makeMesh(`foot_biolum_spot_${si + 1}`, spotGeo, matGlow, false);
        spot.position.set(sx * S, L.footBaseY + sy * S, sz * S);
        spot.scale.setScalar(sr * S);
        animGroup.add(spot);
    }
    spotGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.footBaseY + L.ankleH + 0.14 * S, L.tarsusZ - 0.12 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_amphibious_foot_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}