// Asset: oversized_pinecone | Pack: nature | OpenPoly3D V1.0 Recipe
// Oversized vinyl-chibi woodland pinecone diorama with golden-angle phyllotaxis scales, mossy plinth, pine twig, mushrooms & glowing amber resin.

export const meta = {
    id: 'oversized_pinecone',
    name: 'Oversized Pinecone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['nature', 'pinecone', 'forest', 'woodland', 'botanical', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_cedar', options: ['autumn_cedar', 'frosted_spruce', 'amber_redwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeight: { type: 'number', group: 'proportion', default: 1.30, min: 1.05, max: 1.55, step: 0.10 },
        scaleSpread: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.15 },
        hasForestDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Cedar Cone', values: { colorway: 'autumn_cedar', accentColor: '', coneHeight: 1.30, scaleSpread: 0.55, hasForestDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Closed Cone', values: { colorway: 'autumn_cedar', accentColor: '', coneHeight: 1.05, scaleSpread: 0.25, hasForestDetails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Redwood Cone', values: { colorway: 'amber_redwood', accentColor: '', coneHeight: 1.55, scaleSpread: 0.85, hasForestDetails: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Sap Spruce', values: { colorway: 'frosted_spruce', accentColor: '#FF9E2C', coneHeight: 1.35, scaleSpread: 0.65, hasForestDetails: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Frosted Cone', values: { colorway: 'frosted_spruce', accentColor: '#7BE8FF', coneHeight: 1.45, scaleSpread: 0.40, hasForestDetails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_forest_stump', 'giant_acorn_lantern', 'woodland_mushroom_cluster', 'stylized_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_cedar', 'frosted_spruce', 'amber_redwood'], 'autumn_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeight = clamp(options.coneHeight, 1.05, 1.55, 1.30);
    const scaleSpread = clamp(options.scaleSpread, 0.25, 0.85, 0.55);
    const hasForestDetails = options.hasForestDetails !== undefined ? Boolean(options.hasForestDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, coneHeight, scaleSpread, hasForestDetails, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_cedar: {
            core: '#4E2E18', scaleMain: '#8A5630', scaleTip: '#C68B53',
            stone: '#7A828E', moss: '#4E9440', needle: '#2E6F40',
            shroomCap: '#C94A38', shroomStem: '#EFE4D0', glow: '#FF9E2C'
        },
        frosted_spruce: {
            core: '#3F2B24', scaleMain: '#6A4E3D', scaleTip: '#DCE8F2',
            stone: '#6D7885', moss: '#4A7D5B', needle: '#2B5B4A',
            shroomCap: '#4E7CA6', shroomStem: '#E9EEF2', glow: '#7BE8FF'
        },
        amber_redwood: {
            core: '#4A2214', scaleMain: '#9B4826', scaleTip: '#D8924C',
            stone: '#7E766E', moss: '#5C9A3B', needle: '#356E38',
            shroomCap: '#D47B2C', shroomStem: '#F5E8D2', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.78 * S,
        plinthH: 0.16 * S,
        turfH: 0.08 * S,
        coneH: coneHeight * S,
        rCoreMax: 0.25 * S,
        scaleBaseW: 0.24 * S,
        scaleBaseLen: 0.34 * S,
        scaleThick: 0.055 * S,
        coneBaseY: 0.17 * S,
        coneTopY: 0.17 * S + coneHeight * S,
        scaleSpread,
        hasForestDetails
    });

    const matStone = makeMat('mat_pinecone_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_pinecone_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matCore = makeMat('mat_pinecone_core', 'wood_natural', {
        color: pal.core, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matScaleMain = makeMat('mat_pinecone_scale', 'wood_natural', {
        color: pal.scaleMain, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matScaleTip = makeMat('mat_pinecone_scale_tip', 'secondary_trim', {
        color: pal.scaleTip, roughness: 0.60, metalness: 0.04, microKind: 'wood'
    });
    const matNeedle = makeMat('mat_pinecone_needle', 'cloth_accent', {
        color: pal.needle, roughness: 0.66, metalness: 0.02
    });
    const matShroomCap = makeMat('mat_pinecone_shroom_cap', 'organic_skin', {
        color: pal.shroomCap, roughness: 0.44, metalness: 0.04
    });
    const matShroomStem = makeMat('mat_pinecone_shroom_stem', 'secondary_trim', {
        color: pal.shroomStem, roughness: 0.74, metalness: 0.02
    });
    const matBrass = makeMat('mat_pinecone_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matResin = makeMat('mat_pinecone_resin', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pinecone_stone) matByName.mat_pinecone_stone.color.set(p.stone);
        if (matByName.mat_pinecone_moss) matByName.mat_pinecone_moss.color.set(p.moss);
        if (matByName.mat_pinecone_core) matByName.mat_pinecone_core.color.set(p.core);
        if (matByName.mat_pinecone_scale) matByName.mat_pinecone_scale.color.set(p.scaleMain);
        if (matByName.mat_pinecone_scale_tip) matByName.mat_pinecone_scale_tip.color.set(p.scaleTip);
        if (matByName.mat_pinecone_needle) matByName.mat_pinecone_needle.color.set(p.needle);
        if (matByName.mat_pinecone_shroom_cap) matByName.mat_pinecone_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_pinecone_shroom_stem) matByName.mat_pinecone_shroom_stem.color.set(p.shroomStem);
        if (matByName.mat_pinecone_resin) {
            matByName.mat_pinecone_resin.color.set(g);
            setDayEmissive(matByName.mat_pinecone_resin, g, 0.22);
            setNightEmissive(matByName.mat_pinecone_resin, g, 1.55);
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('pinecone_plinth_base', makeLatheProfile(plinthProfile, 22), matStone));
    animGroup.add(plinth);

    const turfProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.86, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.92, L.plinthH + L.turfH * 0.45],
        [L.rPlinth * 0.82, L.plinthH + L.turfH],
        [L.rPlinth * 0.35, L.plinthH + L.turfH * 1.18],
        [0, L.plinthH + L.turfH * 1.24]
    ];
    const turfCap = markNamedPart(makeMesh('pinecone_moss_turf', makeLatheProfile(turfProfile, 22), matMoss));
    animGroup.add(turfCap);

    const mossPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15, seed: 11 });
    for (const [idx, mx, mz, rotY, sc] of [
        [1, -0.34 * S, 0.30 * S, 0.4, 1.0],
        [2, 0.38 * S, -0.24 * S, 2.1, 0.92],
        [3, -0.26 * S, -0.38 * S, 4.0, 0.88]
    ]) {
        const puff = makeMesh(`pinecone_moss_puff_${idx}`, mossPuffGeo, matMoss);
        puff.position.set(mx, L.plinthH + L.turfH * 0.78, mz);
        puff.rotation.y = rotY;
        puff.scale.setScalar(sc);
        animGroup.add(puff);
    }
    mossPuffGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.13 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 23 })));
    for (const [ri, rx, rz, ry, rSc] of [
        [1, -0.46 * S, 0.14 * S, 0.6, 1.05],
        [2, 0.44 * S, 0.26 * S, 2.2, 0.85]
    ]) {
        const rock = makeMesh(`pinecone_plinth_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + L.turfH * 0.62, rz);
        rock.rotation.set(0.08 * (rand() - 0.5), ry, 0.08 * (rand() - 0.5));
        rock.scale.setScalar(rSc);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const plaqueGroup = makeGroup('pinecone_plaque_group');
    plaqueGroup.position.set(0.36 * S, L.plinthH + L.turfH * 0.65, 0.44 * S);
    plaqueGroup.rotation.y = 0.52;
    animGroup.add(plaqueGroup);

    const plaqueStake = makeMesh('pinecone_plaque_stake', makeRoundedBox(0.08 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.4), matCore);
    plaqueStake.position.set(0, 0.08 * S, -0.02 * S);
    plaqueGroup.add(plaqueStake);

    const plaqueBoard = markNamedPart(makeMesh('pinecone_plaque_board', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.06 * S, 0.02 * S, 2, 2.4)), matScaleMain));
    plaqueBoard.position.set(0, 0.20 * S, 0.01 * S);
    plaqueBoard.rotation.x = -0.24;
    plaqueGroup.add(plaqueBoard);

    const plaqueRim = makeMesh('pinecone_plaque_rivet', makeRoundedBox(0.36 * S, 0.03 * S, 0.072 * S, 0.01 * S, 1, 2.5), matBrass);
    plaqueRim.position.set(0, 0.30 * S, -0.014 * S);
    plaqueRim.rotation.x = -0.24;
    plaqueGroup.add(plaqueRim);

    const plaqueDecalMat = makeCanvasDecal('mat_pinecone_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.core, primaryColor: '#E6B84C', accentColor: pal.moss
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('pinecone_plaque_emblem', plaqueBoard, plaqueDecalMat, [0.26 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaqueGroup
    });

    const coneGroup = makeGroup('pinecone_body_group');
    coneGroup.position.set(0, L.coneBaseY, 0);
    coneGroup.rotation.set(0.04, 0, -0.05);
    animGroup.add(coneGroup);

    const evalCoreRadius = (u) => {
        const clamped = Math.max(0.001, Math.min(0.999, u));
        return L.rCoreMax * Math.pow(Math.sin(Math.pow(clamped, 0.72) * Math.PI), 0.78);
    };

    const coreProfile = [[0, -0.06 * S], [L.rCoreMax * 0.42, -0.06 * S]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const r = Math.max(0.025 * S, evalCoreRadius(u));
        coreProfile.push([r, u * L.coneH]);
    }
    coreProfile.push([0, L.coneH + 0.04 * S]);
    const coneCore = markNamedPart(makeMesh('pinecone_woody_core', makeLatheProfile(coreProfile, 16), matCore));
    coneGroup.add(coneCore);

    const scalePts = [
        [-0.36 * L.scaleBaseW, 0],
        [-0.50 * L.scaleBaseW, 0.38 * L.scaleBaseLen],
        [-0.42 * L.scaleBaseW, 0.78 * L.scaleBaseLen],
        [0, L.scaleBaseLen],
        [0.42 * L.scaleBaseW, 0.78 * L.scaleBaseLen],
        [0.50 * L.scaleBaseW, 0.38 * L.scaleBaseLen],
        [0.36 * L.scaleBaseW, 0]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts, L.scaleThick, 0.016 * S, {
        axis: 'z',
        cornerRadius: 0.02 * S,
        cornerSegments: 1,
        bevelSegments: 1
    }));

    const scaleCount = 42;
    const goldenAngle = 2.399963229728653;
    const scaleTips = [];

    for (let i = 0; i < scaleCount; i++) {
        const u = 0.07 + (i / (scaleCount - 1)) * 0.87;
        const theta = i * goldenAngle;
        const yPos = u * L.coneH;
        const rCore = evalCoreRadius(u);
        const envFactor = Math.sin(Math.pow(u, 0.75) * Math.PI);
        const wFactor = 0.56 + 0.58 * envFactor;
        const lFactor = 0.52 + 0.62 * envFactor;

        const baseFlare = 0.42 + L.scaleSpread * 0.82;
        const apexTighten = 1.0 - u * 0.58;
        const tiltOut = clamp(baseFlare * apexTighten + (rand() - 0.5) * 0.06, 0.24, 1.32, 0.72);

        const holder = makeGroup(`pinecone_scale_h_${i + 1}`);
        holder.position.set(0, yPos, 0);
        holder.rotation.y = theta;
        coneGroup.add(holder);

        const useTipMat = (u > 0.66 && i % 2 === 0) || (colorway === 'frosted_spruce' && u > 0.52);
        const sMesh = makeMesh(`pinecone_scale_${i + 1}`, scaleGeo, useTipMat ? matScaleTip : matScaleMain);
        const rAttach = Math.max(0.015 * S, rCore - 0.045 * S);
        sMesh.position.set(0, 0, rAttach);
        sMesh.rotation.set(tiltOut, 0, (rand() - 0.5) * 0.08);
        sMesh.scale.set(wFactor, lFactor, 0.85 + 0.25 * envFactor);
        holder.add(sMesh);

        if (i === 10 || i === 17 || i === 24 || i === 30 || i === 35) {
            const tipLen = L.scaleBaseLen * lFactor * 0.88;
            const localR = rAttach + Math.sin(tiltOut) * tipLen;
            const localY = yPos + Math.cos(tiltOut) * tipLen;
            scaleTips.push([Math.sin(theta) * localR, localY, Math.cos(theta) * localR, theta]);
        }
    }
    scaleGeo.dispose();

    const crownStem = markNamedPart(makeMesh('pinecone_crown_stem', makeTaperedTube([
        [0, L.coneH - 0.08 * S, 0],
        [0.03 * S, L.coneH + 0.08 * S, -0.02 * S],
        [0.09 * S, L.coneH + 0.19 * S, -0.05 * S]
    ], [0.065 * S, 0.048 * S, 0.032 * S], 10, 10), matCore));
    coneGroup.add(crownStem);

    if (L.hasForestDetails) {
        const twigMesh = markNamedPart(makeMesh('pinecone_pine_twig', makeTaperedTube([
            [0.03 * S, L.coneH - 0.04 * S, -0.02 * S],
            [-0.14 * S, L.coneH + 0.06 * S, 0.04 * S],
            [-0.32 * S, L.coneH + 0.02 * S, 0.14 * S]
        ], [0.038 * S, 0.028 * S, 0.018 * S], 10, 8), matCore));
        coneGroup.add(twigMesh);

        const needleGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 37 });
        for (const [ni, nx, ny, nz, ry, sc] of [
            [1, -0.22 * S, L.coneH + 0.08 * S, 0.08 * S, 0.4, 0.95],
            [2, -0.34 * S, L.coneH + 0.02 * S, 0.16 * S, 1.5, 1.05],
            [3, -0.18 * S, L.coneH + 0.02 * S, 0.18 * S, 2.6, 0.80]
        ]) {
            const needlePuff = makeMesh(`pinecone_needle_cluster_${ni}`, needleGeo, matNeedle);
            needlePuff.position.set(nx, ny, nz);
            needlePuff.rotation.set(0.2, ry, -0.25);
            needlePuff.scale.setScalar(sc);
            coneGroup.add(needlePuff);
        }
        needleGeo.dispose();

        const dropProfile = [
            [0, -0.045 * S],
            [0.036 * S, -0.030 * S],
            [0.042 * S, -0.005 * S],
            [0.024 * S, 0.030 * S],
            [0, 0.058 * S]
        ];
        const dropGeo = makeLatheProfile(dropProfile, 12);
        for (let di = 0; di < scaleTips.length; di++) {
            const [dx, dy, dz, dTheta] = scaleTips[di];
            const drop = makeMesh(`pinecone_amber_resin_${di + 1}`, dropGeo, matResin, false);
            drop.position.set(dx, dy - 0.018 * S, dz);
            drop.rotation.y = dTheta;
            coneGroup.add(drop);
        }
        dropGeo.dispose();

        const shroomStemGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.038 * S, 0.06 * S], [0.030 * S, 0.14 * S], [0, 0.15 * S]
        ], 10);
        const shroomCapGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: 51 });
        for (const [si, sx, sz, sc, tiltZ] of [
            [1, -0.44 * S, 0.34 * S, 1.05, 0.14],
            [2, -0.52 * S, 0.22 * S, 0.72, -0.18],
            [3, 0.42 * S, -0.34 * S, 0.88, -0.10]
        ]) {
            const sGroup = makeGroup(`pinecone_shroom_${si}`);
            sGroup.position.set(sx, L.plinthH + L.turfH * 0.65, sz);
            sGroup.rotation.z = tiltZ;
            sGroup.scale.setScalar(sc);
            const stem = makeMesh(`pinecone_shroom_stem_${si}`, shroomStemGeo, matShroomStem);
            const cap = makeMesh(`pinecone_shroom_cap_${si}`, shroomCapGeo, matShroomCap);
            cap.position.set(0, 0.14 * S, 0);
            sGroup.add(stem, cap);
            animGroup.add(sGroup);
        }
        shroomStemGeo.dispose();
        shroomCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.turfH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0.04 * S, L.coneTopY + 0.16 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(plinth, { name: 'col_pinecone_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coneGroup, { name: 'col_pinecone_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}