// Asset: elven_leaf_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven leaf shield with gilded filigree veins, heraldic medallion,
// articulated core_pivot crystal, rear ergonomic grip/forearm straps, and skinned tassel.

export const meta = {
    id: 'elven_leaf_shield',
    name: 'Elven Leaf Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'rear_harness'],
    sceneTags: ['shield', 'elven', 'leaf', 'fantasy', 'ranger', 'woodland', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.06, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        hasVineCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Leaf Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.86, shieldWidth: 0.56, hasVineCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Leaf Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.68, shieldWidth: 0.44, hasVineCrest: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Highwood Tower Leaf', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.06, shieldWidth: 0.68, hasVineCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Grove Ward', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.90, shieldWidth: 0.58, hasVineCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Canopy Kite', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.78, shieldWidth: 0.66, hasVineCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_recurve_bow', 'sylvan_moonblade', 'elven_ranger_hero', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.68, 1.06, 0.86);
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.68, 0.56);
    const hasVineCrest = options.hasVineCrest !== undefined ? Boolean(options.hasVineCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasVineCrest, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { leaf: '#3B8C5A', petal: '#2E6F40', rim: '#B8C4D0', wood: '#6E4726', leather: '#5A3A22', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { leaf: '#2E6F58', petal: '#1F5246', rim: '#C8D0DC', wood: '#5A3A28', leather: '#462C22', tassel: '#A371F7', glow: '#38F2C4' },
        legendary: { leaf: '#3A8E56', petal: '#296E42', rim: '#D4A24C', wood: '#7A4E2A', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        coreZ: 0.088 * S,
        coreThick: 0.028 * S,
        rimZ: 0.112 * S,
        rimThick: 0.032 * S,
        faceZ: 0.134 * S,
        faceThick: 0.028 * S,
        gripLen: 0.195 * S,
        rGrip: 0.021 * S,
        rBossOuter: 0.096 * S,
        rBossCap: 0.082 * S,
        rCore: 0.044 * S,
        rRivet: 0.011 * S,
        coreY: shieldHeight * 0.14 * S,
        medallionY: -shieldHeight * 0.15 * S,
        hasVineCrest
    });

    const matLeaf = makeMat('mat_shield_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.22, aoAxis: 'radial' });
    const matPetal = makeMat('mat_shield_petal', 'primary_surface', { color: pal.petal, roughness: 0.48, metalness: 0.08, hdrMetalness: 0.18, aoAxis: 'radial' });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_shield_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_leaf) matByName.mat_shield_leaf.color.set(p.leaf);
        if (matByName.mat_shield_petal) matByName.mat_shield_petal.color.set(p.petal);
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_tassel) matByName.mat_shield_tassel.color.set(p.tassel);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.50);
        }
    });

    const leafContour = (hw, hh) => [
        [0, -hh],
        [hw * 0.42, -hh * 0.72],
        [hw * 0.86, -hh * 0.28],
        [hw, hh * 0.14],
        [hw * 0.88, hh * 0.56],
        [hw * 0.48, hh * 0.84],
        [0, hh],
        [-hw * 0.48, hh * 0.84],
        [-hw * 0.88, hh * 0.56],
        [-hw, hh * 0.14],
        [-hw * 0.86, -hh * 0.28],
        [-hw * 0.42, -hh * 0.72]
    ];

    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        leafContour(L.halfW * 0.94, L.halfH * 0.94),
        L.coreThick, 0.008 * S, { axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2 }
    ), 0.10);
    const coreMesh = markNamedPart(makeMesh('shield_wood_core', coreGeo, matWood));
    coreMesh.position.set(0, 0, L.coreZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        leafContour(L.halfW, L.halfH),
        L.rimThick, 0.011 * S, { axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 3 }
    ), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRim));
    rimMesh.position.set(0, 0, L.rimZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const faceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        leafContour(L.halfW * 0.88, L.halfH * 0.89),
        L.faceThick, 0.010 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
    ), 0.14);
    const faceMesh = markNamedPart(makeMesh('shield_leaf_face', faceGeo, matLeaf));
    faceMesh.position.set(0, 0, L.faceZ);
    animGroup.add(faceMesh);
    faceGeo.dispose();

    const faceFrontZ = L.faceZ + L.faceThick * 0.5 + 0.008 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const petalPts = [
            [0, -L.halfH * 0.56],
            [sx * L.halfW * 0.28, -L.halfH * 0.46],
            [sx * L.halfW * 0.68, -L.halfH * 0.10],
            [sx * L.halfW * 0.74, L.halfH * 0.24],
            [sx * L.halfW * 0.42, L.halfH * 0.46],
            [0, L.halfH * 0.28]
        ];
        if (sx < 0) petalPts.reverse();
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            petalPts, 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
        ), 0.12);
        const petalMesh = makeMesh(`shield_leaf_petal_${tag}`, petalGeo, matPetal);
        petalMesh.position.set(0, 0, faceFrontZ + 0.004 * S);
        animGroup.add(petalMesh);
        petalGeo.dispose();
    }

    const midribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, -L.halfH * 0.94, faceFrontZ + 0.006 * S],
        [0, -L.halfH * 0.42, faceFrontZ + 0.018 * S],
        [0, 0, faceFrontZ + 0.024 * S],
        [0, L.halfH * 0.44, faceFrontZ + 0.020 * S],
        [0, L.halfH * 0.94, faceFrontZ + 0.008 * S]
    ], [0.013 * S, 0.022 * S, 0.026 * S, 0.020 * S, 0.011 * S], 18, 8, {
        profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1]
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('shield_leaf_midrib', midribGeo, matRim)));
    midribGeo.dispose();

    const veinSpecs = [
        { y0: -0.44, y1: -0.18, x1: 0.72, r0: 0.014, r1: 0.007 },
        { y0: -0.06, y1: 0.24, x1: 0.84, r0: 0.016, r1: 0.008 },
        { y0: 0.34, y1: 0.62, x1: 0.64, r0: 0.014, r1: 0.007 }
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [idx, v] of veinSpecs.entries()) {
            const p0 = [sx * 0.012 * S, v.y0 * L.halfH, faceFrontZ + 0.016 * S];
            const p1 = [sx * v.x1 * 0.52 * L.halfW, (v.y0 + v.y1) * 0.48 * L.halfH, faceFrontZ + 0.018 * S];
            const p2 = [sx * v.x1 * L.halfW, v.y1 * L.halfH, faceFrontZ + 0.010 * S];
            const vGeo = bakeConvexEdgeHighlight(makeTaperedTube([p0, p1, p2], [v.r0 * S, v.r0 * 0.82 * S, v.r1 * S], 10, 6, {
                profile: 'd_trim', aspect: 0.6, normalHint: [0, 0, 1]
            }), 0.12);
            animGroup.add(makeMesh(`shield_vein_${tag}_${idx}`, vGeo, matRim));
            vGeo.dispose();

            const riv = makeMesh(`shield_rim_rivet_${tag}_${idx}`, rivetGeo, matRim);
            riv.position.set(sx * v.x1 * 1.04 * L.halfW, v.y1 * 1.02 * L.halfH, L.rimZ + L.rimThick * 0.5 + 0.008 * S);
            animGroup.add(riv);
        }
        const topRiv = makeMesh(`shield_rim_rivet_${tag}_top`, rivetGeo, matRim);
        topRiv.position.set(sx * L.halfW * 0.44, L.halfH * 0.80, L.rimZ + L.rimThick * 0.5 + 0.008 * S);
        animGroup.add(topRiv);
    }

    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCore * 1.65, 0], [L.rCore * 1.52, 0.016 * S],
        [L.rCore * 1.18, 0.028 * S], [L.rCore * 0.78, 0.024 * S], [0, 0.018 * S]
    ], 16), 0.14);
    const coreBezel = markNamedPart(makeMesh('shield_core_bezel', coreBezelGeo, matRim));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, L.coreY, faceFrontZ + 0.008 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        const prongGeo = makeTaperedTube([
            [cx * L.rCore * 1.38, L.coreY + cy * L.rCore * 1.38, faceFrontZ + 0.014 * S],
            [cx * L.rCore * 1.06, L.coreY + cy * L.rCore * 1.06, faceFrontZ + 0.044 * S],
            [cx * L.rCore * 0.68, L.coreY + cy * L.rCore * 0.68, faceFrontZ + 0.056 * S]
        ], [0.011 * S, 0.009 * S, 0.005 * S], 8, 6);
        animGroup.add(makeMesh(`shield_core_prong_${i}`, prongGeo, matRim));
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, faceFrontZ + 0.042 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(0.84, 1.24, 0.66);
    corePivot.add(makeMesh('shield_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        runeGemGeo.scale(0.75, 1.3, 0.55);
        for (const sx of [-1, 1]) {
            const rGem = makeMesh(`shield_rune_gem_${sx > 0 ? 'l' : 'r'}`, runeGemGeo, matGem, false);
            rGem.position.set(sx * L.halfW * 0.42, L.halfH * 0.44, faceFrontZ + 0.018 * S);
            rGem.rotation.z = sx * -0.28;
            animGroup.add(rGem);
        }
        runeGemGeo.dispose();
    }

    const medBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBossOuter, 0], [L.rBossOuter * 0.94, 0.014 * S],
        [L.rBossCap, 0.022 * S], [0, 0.022 * S]
    ], 20), 0.14);
    const medBezel = markNamedPart(makeMesh('shield_heraldry_boss', medBezelGeo, matRim));
    medBezel.rotation.x = Math.PI * 0.5;
    medBezel.position.set(0, L.medallionY, faceFrontZ + 0.006 * S);
    animGroup.add(medBezel);
    medBezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.petal,
            primaryColor: pal.rim,
            accentColor: glowHex,
            transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });
    const decalDiam = L.rBossCap * 1.76;
    mountSurfaceDecal('shield_heraldry_decal', medBezel, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearZ = L.coreZ - L.coreThick * 0.5 - 0.004 * S;

    const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.42, L.h * 0.46, 0.024 * S, 0.010 * S, 2, 2.4));
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', armPadGeo, matLeather));
    armPad.position.set(0, 0, rearZ - 0.008 * S);
    animGroup.add(armPad);
    armPadGeo.dispose();

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const ribGeo = makeRoundedBox(L.w * 0.66, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const rib = makeMesh(`shield_rear_rib_${tag}`, ribGeo, matRim);
        rib.position.set(0, sy * L.halfH * 0.48, rearZ - 0.003 * S);
        animGroup.add(rib);
        ribGeo.dispose();

        for (const sx of [-1, 1]) {
            const rr = makeMesh(`shield_rear_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRim);
            rr.position.set(sx * L.w * 0.26, sy * L.halfH * 0.48, rearZ - 0.012 * S);
            animGroup.add(rr);
        }

        const strapY = sy * L.halfH * 0.38;
        const strapGeo = makeTaperedTube([
            [-L.w * 0.24, strapY, rearZ],
            [-L.w * 0.14, strapY, rearZ - 0.056 * S],
            [0, strapY, rearZ - 0.072 * S],
            [L.w * 0.14, strapY, rearZ - 0.056 * S],
            [L.w * 0.24, strapY, rearZ]
        ], 0.015 * S, 14, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`shield_arm_strap_${tag}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.5);
        const buckle = makeMesh(`shield_strap_buckle_${tag}`, buckleGeo, matRim);
        buckle.position.set(L.w * 0.12, strapY, rearZ - 0.060 * S);
        buckle.rotation.y = 0.38;
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    const halfGrip = L.gripLen * 0.5;
    const handleGeo = makeLatheProfile([
        [0, -halfGrip], [L.rGrip * 1.15, -halfGrip], [L.rGrip * 0.94, -halfGrip * 0.72],
        [L.rGrip * 1.06, 0], [L.rGrip * 0.94, halfGrip * 0.72],
        [L.rGrip * 1.15, halfGrip], [0, halfGrip]
    ], 14);
    const handleMesh = markNamedPart(makeMesh('shield_grip_handle', handleGeo, matWood));
    handleMesh.position.set(0, 0, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -halfGrip * 0.78, halfGrip * 0.78, {
        turns: 4.5, samples: 40, thickness: 0.005 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        makeStrutBetween(
            `shield_grip_bracket_${tag}`,
            [0, sy * (halfGrip - 0.006 * S), 0],
            [0, sy * (halfGrip + 0.032 * S), rearZ + 0.010 * S],
            [0.014 * S, 0.016 * S],
            matRim,
            { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
    }

    if (hasVineCrest) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const vineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * L.halfW * 0.86, L.halfH * 0.32, L.rimZ + 0.006 * S],
                [sx * L.halfW * 1.04, L.halfH * 0.56, L.rimZ + 0.014 * S],
                [sx * L.halfW * 0.88, L.halfH * 0.84, L.rimZ + 0.018 * S],
                [sx * L.halfW * 0.44, L.halfH * 0.98, L.rimZ + 0.014 * S],
                [sx * L.halfW * 0.14, L.halfH * 0.94, L.rimZ + 0.010 * S]
            ], [0.015 * S, 0.018 * S, 0.015 * S, 0.011 * S, 0.007 * S], 16, 8), 0.14);
            animGroup.add(markNamedPart(makeMesh(`shield_vine_crest_${tag}`, vineGeo, matRim)));
            vineGeo.dispose();
        }

        const budGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0.014 * S], [0.022 * S, 0.042 * S], [0.010 * S, 0.072 * S], [0, 0.084 * S]
        ], 10), 0.12);
        const asymmBud = makeMesh('shield_asymm_leaf_bud', budGeo, matLeaf);
        asymmBud.position.set(L.halfW * 0.96, L.halfH * 0.62, L.rimZ + 0.016 * S);
        asymmBud.rotation.set(0.12, 0, -0.52);
        animGroup.add(asymmBud);
        const asymmBudTip = makeMesh('shield_asymm_bud_collar', budGeo, matRim);
        asymmBudTip.scale.set(0.65, 0.52, 0.65);
        asymmBudTip.position.set(L.halfW * 0.92, L.halfH * 0.58, L.rimZ + 0.016 * S);
        asymmBudTip.rotation.set(0.12, 0, -0.52);
        animGroup.add(asymmBudTip);
        budGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.02 * S], [0.048 * S, 0.024 * S], [0.028 * S, 0.074 * S],
            [0, 0.128 * S], [-0.028 * S, 0.074 * S], [-0.048 * S, 0.024 * S]
        ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const crownMesh = markNamedPart(makeMesh('shield_crown_finial', crownGeo, matRim));
        crownMesh.position.set(0, L.halfH - 0.008 * S, L.rimZ + 0.008 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const stemRing = makeMesh('shield_stem_ring', ringGeo, matRim);
        stemRing.position.set(0, -L.halfH - 0.008 * S, L.rimZ);
        animGroup.add(stemRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.halfH - 0.014 * S, L.rimZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('shield_stem_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, 0.010 * S], [0.014 * S, -0.142 * S, 0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, faceFrontZ + 0.088 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}