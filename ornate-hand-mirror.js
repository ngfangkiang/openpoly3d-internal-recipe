// Asset: ornate_hand_mirror | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ornate_hand_mirror',
    name: 'Ornate Hand Mirror',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inspectable_relic'],
    sceneTags: ['mirror', 'hand_mirror', 'ornate', 'relic', 'royal', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.18, step: 0.06 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gilded Mirror', values: { rarity: 'epic', accentColor: '', frameWidthRatio: 1.0, hasCrownCrest: true, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Pocket Mirror', values: { rarity: 'rare', accentColor: '', frameWidthRatio: 0.84, hasCrownCrest: false, hasTassel: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Relic Mirror', values: { rarity: 'legendary', accentColor: '', frameWidthRatio: 1.18, hasCrownCrest: true, hasTassel: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Scrying Mirror', values: { rarity: 'epic', accentColor: '#00E5FF', frameWidthRatio: 1.04, hasCrownCrest: true, hasTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Heirloom Mirror', values: { rarity: 'legendary', accentColor: '#FF3B6B', frameWidthRatio: 0.90, hasCrownCrest: true, hasTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_jewelry_box', 'gilded_perfume_flacon', 'ornate_silver_comb', 'velvet_vanity_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, wrapRibbonOnSurface,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameWidthRatio = clamp(options.frameWidthRatio, 0.84, 1.18, 1.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, frameWidthRatio, hasCrownCrest, hasTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { frame: '#B8C4D0', trim: '#525964', grip: '#2F5FA8', enamel: '#2A4365', tassel: '#3B6FD4', gem: '#00E5FF' },
        epic: { frame: '#D4A24C', trim: '#7A5524', grip: '#6B2D5C', enamel: '#4A2246', tassel: '#8E3A72', gem: '#A371F7' },
        legendary: { frame: '#E6B84C', trim: '#8A4E1F', grip: '#9E2238', enamel: '#6E1828', tassel: '#C93B4B', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rFoot: 0.044 * S,
        footH: 0.042 * S,
        rGrip: 0.019 * S,
        gripBotY: 0.040 * S,
        gripTopY: 0.212 * S,
        gripMidY: 0.126 * S,
        rNeck: 0.032 * S,
        frameCenterY: 0.344 * S,
        rFrameX: 0.106 * frameWidthRatio * S,
        rFrameY: 0.138 * S,
        rInnerX: 0.078 * frameWidthRatio * S,
        rInnerY: 0.108 * S,
        frameDepth: 0.028 * S,
        rMedallion: Math.min(0.078 * frameWidthRatio, 0.108) * 0.62 * S,
        rPearl: 0.0068 * S,
        crownGemY: 0.506 * S,
        rGem: 0.019 * S,
        rBail: 0.011 * S
    });

    const matFrame = makeMat('mat_mirror_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mirror_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_mirror_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matEnamel = makeMat('mat_mirror_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.44, metalness: 0.08
    });
    const matSilver = makeMat('mat_mirror_silver', 'primary_surface', {
        color: '#D2E8F7', roughness: 0.09, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: '#E8F7FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
    });
    const matPearl = makeMat('mat_mirror_pearl', 'stone_mineral', {
        color: '#FFF6E5', roughness: 0.22, metalness: 0.06
    });
    const matTassel = makeMat('mat_mirror_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_mirror_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_mirror_back_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.enamel,
            primaryColor: pal.frame,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mirror_frame) matByName.mat_mirror_frame.color.set(p.frame);
        if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
        if (matByName.mat_mirror_grip) matByName.mat_mirror_grip.color.set(p.grip);
        if (matByName.mat_mirror_enamel) matByName.mat_mirror_enamel.color.set(p.enamel);
        if (matByName.mat_mirror_tassel) matByName.mat_mirror_tassel.color.set(p.tassel);
        if (matByName.mat_mirror_gem) {
            matByName.mat_mirror_gem.color.set(g);
            setDayEmissive(matByName.mat_mirror_gem, g, 0.32);
            setNightEmissive(matByName.mat_mirror_gem, g, 1.45);
        }
    });

    const segLathe = lodSeg(16, 10);
    const segOval = lodSeg(28, 18);

    // 1. Sculpted Baroque Pommel Foot & Turned Handle
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, 0.010 * S],
        [L.rFoot * 0.82, 0.022 * S], [L.rFoot * 0.56, 0.032 * S],
        [L.rGrip * 1.18, L.footH], [0, L.footH]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('mirror_pommel_foot', footGeo, matFrame)));
    footGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY - 0.008 * S],
        [L.rGrip * 1.12, L.gripBotY],
        [L.rGrip * 0.96, L.gripBotY + 0.022 * S],
        [L.rGrip * 1.06, L.gripMidY],
        [L.rGrip * 0.92, L.gripTopY - 0.034 * S],
        [L.rNeck * 0.92, L.gripTopY - 0.014 * S],
        [L.rNeck * 1.08, L.gripTopY + 0.008 * S],
        [0, L.gripTopY + 0.014 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('mirror_handle_shaft', shaftGeo, matTrim)));
    shaftGeo.dispose();

    const gripWrapGeo = makeLatheProfile([
        [0, L.gripBotY + 0.024 * S],
        [L.rGrip * 1.14, L.gripBotY + 0.028 * S],
        [L.rGrip * 1.24, L.gripMidY],
        [L.rGrip * 1.10, L.gripTopY - 0.038 * S],
        [0, L.gripTopY - 0.034 * S]
    ], segLathe);
    animGroup.add(markNamedPart(makeMesh('mirror_grip_wrap', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGrip * (1.14 + 0.10 * Math.sin(t * Math.PI)),
        L.gripBotY + 0.032 * S,
        L.gripTopY - 0.044 * S,
        { turns: 3.0, samples: 28, thickness: 0.0038 * S, width: 0.0075 * S, embed: 0.0012 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('mirror_grip_ribbon', ribbonGeo, matFrame));
    ribbonGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY + 0.014 * S],
        [L.rGrip * 1.44, L.gripBotY + 0.018 * S],
        [L.rGrip * 1.50, L.gripBotY + 0.026 * S],
        [L.rGrip * 1.32, L.gripBotY + 0.034 * S],
        [0, L.gripBotY + 0.034 * S]
    ], segLathe));
    animGroup.add(makeMesh('mirror_pommel_collar', pommelCollarGeo, matFrame));
    pommelCollarGeo.dispose();

    const neckBolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripTopY - 0.044 * S],
        [L.rNeck * 0.88, L.gripTopY - 0.038 * S],
        [L.rNeck * 1.18, L.gripTopY - 0.018 * S],
        [L.rNeck * 1.32, L.gripTopY + 0.004 * S],
        [L.rNeck * 0.96, L.gripTopY + 0.024 * S],
        [0, L.gripTopY + 0.024 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('mirror_neck_bolster', neckBolsterGeo, matFrame)));
    neckBolsterGeo.dispose();

    // 2. Beveled Oval Frame, Recessed Mirror Plate, Clear Lens & Enamel Backplate
    const outerOval = [];
    const innerOvalHole = [];
    const plateOval = [];
    const backOval = [];
    for (let i = 0; i < segOval; i++) {
        const a = (i / segOval) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const swell = 1.0 + 0.032 * Math.cos(4 * a);
        outerOval.push([c * L.rFrameX * swell, s * L.rFrameY * swell]);
        plateOval.push([c * (L.rInnerX + 0.006 * S), s * (L.rInnerY + 0.006 * S)]);
        backOval.push([c * (L.rFrameX * 0.89), s * (L.rFrameY * 0.89)]);
    }
    for (let i = segOval - 1; i >= 0; i--) {
        const a = (i / segOval) * Math.PI * 2;
        innerOvalHole.push([Math.cos(a) * L.rInnerX, Math.sin(a) * L.rInnerY]);
    }

    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerOval, L.frameDepth, 0.0055 * S, {
        holes: [innerOvalHole], bevelSegments: 2, smoothBevel: true
    }));
    const frameMesh = markNamedPart(makeMesh('mirror_frame_outer', frameGeo, matFrame));
    frameMesh.position.set(0, L.frameCenterY, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const silverGeo = makeBeveledExtrude(plateOval, 0.008 * S, 0.0012 * S, { bevelSegments: 1 });
    const silverMesh = markNamedPart(makeMesh('mirror_plate_silver', silverGeo, matSilver));
    silverMesh.position.set(0, L.frameCenterY, 0.002 * S);
    animGroup.add(silverMesh);
    silverGeo.dispose();

    const glassGeo = makeBeveledExtrude(plateOval, 0.0024 * S, 0.0008 * S, { bevelSegments: 1 });
    const glassMesh = markNamedPart(makeMesh('mirror_glass_lens', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.frameCenterY, 0.0095 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const bezelPts = [];
    for (let i = 0; i < segOval; i++) {
        const a = (i / segOval) * Math.PI * 2;
        bezelPts.push([
            Math.cos(a) * (L.rInnerX + 0.003 * S),
            L.frameCenterY + Math.sin(a) * (L.rInnerY + 0.003 * S),
            L.frameDepth * 0.44
        ]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.0052 * S, segOval, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('mirror_bezel_inner', bezelGeo, matTrim));
    bezelGeo.dispose();

    const backGeo = makeBeveledExtrude(backOval, 0.011 * S, 0.0035 * S, { bevelSegments: 2, smoothBevel: true });
    const backMesh = markNamedPart(makeMesh('mirror_backplate_dome', backGeo, matEnamel));
    backMesh.position.set(0, L.frameCenterY, -L.frameDepth * 0.36);
    animGroup.add(backMesh);
    backGeo.dispose();

    // 3. Rear Cameo Medallion & Unobstructed Filigree Decal (Back-3/4 Polish)
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.08, 0], [L.rMedallion * 1.04, 0.006 * S],
        [L.rMedallion * 0.94, 0.010 * S], [0, 0.010 * S]
    ], segLathe));
    const medMesh = markNamedPart(makeMesh('mirror_back_medallion', medGeo, matTrim));
    medMesh.rotation.x = -Math.PI * 0.5;
    medMesh.position.set(0, L.frameCenterY, -L.frameDepth * 0.48);
    animGroup.add(medMesh);
    medGeo.dispose();

    const medDecalSize = L.rMedallion * 1.68;
    mountSurfaceDecal('mirror_back_decal', medMesh, matBackDecal, [medDecalSize, medDecalSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 4. Baroque Shoulder Volute Scrolls, Pearl Cabochons & Rear Clasps
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const scrollPts = [
            [sgn * L.rNeck * 0.82, L.gripTopY - 0.010 * S, 0.002 * S],
            [sgn * (L.rFrameX * 0.52), L.frameCenterY - L.rFrameY * 0.94, 0.004 * S],
            [sgn * (L.rFrameX * 0.86), L.frameCenterY - L.rFrameY * 0.72, 0.003 * S],
            [sgn * (L.rFrameX * 1.04), L.frameCenterY - L.rFrameY * 0.36, 0.001 * S],
            [sgn * (L.rFrameX * 0.94), L.frameCenterY - L.rFrameY * 0.16, 0.002 * S]
        ];
        const scrollGeo = makeTaperedTube(
            scrollPts,
            [0.009 * S, 0.011 * S, 0.0095 * S, 0.0075 * S, 0.0055 * S],
            14, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
        );
        animGroup.add(markNamedPart(makeMesh(`mirror_scroll_${tag}`, scrollGeo, matFrame)));
        scrollGeo.dispose();
    }

    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
    const pearlMidX = (L.rFrameX + L.rInnerX) * 0.50;
    const pearlMidY = (L.rFrameY + L.rInnerY) * 0.50;
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.PI * 0.1;
        const pearl = makeMesh(`mirror_pearl_${i + 1}`, pearlGeo, matPearl);
        pearl.position.set(
            Math.cos(a) * pearlMidX,
            L.frameCenterY + Math.sin(a) * pearlMidY,
            L.frameDepth * 0.46
        );
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    const claspGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
    for (const [ci, cx, cy, matC] of [
        [1, 0, L.rFrameY * 0.80, matGem],
        [2, 0, -L.rFrameY * 0.80, matGem],
        [3, L.rFrameX * 0.78, 0, matFrame],
        [4, -L.rFrameX * 0.78, 0, matFrame]
    ]) {
        const clasp = makeMesh(`mirror_rear_clasp_${ci}`, claspGeo, matC);
        clasp.position.set(cx, L.frameCenterY + cy, -L.frameDepth * 0.54);
        clasp.scale.set(1.0, 1.25, 0.55);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 5. Optional Top Crown Crest & Animated Energy Core Gem (core_pivot)
    if (hasCrownCrest) {
        const crownTopY = L.frameCenterY + L.rFrameY;
        const archPts = [
            [-0.044 * S, -0.012 * S], [-0.052 * S, 0.012 * S], [-0.032 * S, 0.032 * S],
            [-0.018 * S, 0.052 * S], [0, 0.068 * S], [0.018 * S, 0.052 * S],
            [0.032 * S, 0.032 * S], [0.052 * S, 0.012 * S], [0.044 * S, -0.012 * S]
        ];
        const archHole = [];
        const rHole = L.rGem * 1.28;
        for (let i = 15; i >= 0; i--) {
            const a = (i / 16) * Math.PI * 2;
            archHole.push([Math.cos(a) * rHole, 0.024 * S + Math.sin(a) * rHole]);
        }
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.018 * S, 0.0038 * S, {
            holes: [archHole], bevelSegments: 2, smoothBevel: true
        }));
        const crownMesh = markNamedPart(makeMesh('mirror_crown_arch', crownGeo, matFrame));
        crownMesh.position.set(0, crownTopY - 0.008 * S, 0);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const curlPts = [
                [sgn * 0.042 * S, crownTopY - 0.006 * S, 0],
                [sgn * 0.066 * S, crownTopY + 0.008 * S, 0.003 * S],
                [sgn * 0.072 * S, crownTopY + 0.028 * S, 0.002 * S],
                [sgn * 0.054 * S, crownTopY + 0.032 * S, 0]
            ];
            const curlGeo = makeTaperedTube(curlPts, [0.008 * S, 0.007 * S, 0.0055 * S, 0.004 * S], 10, 6);
            animGroup.add(makeMesh(`mirror_crown_curl_${tag}`, curlGeo, matFrame));
            curlGeo.dispose();
        }

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownGemY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-180, 180] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.8 }
        });
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        const gemMesh = markNamedPart(makeMesh('mirror_crown_gem', gemGeo, matGem, false));
        gemMesh.scale.set(0.86, 1.18, 0.72);
        corePivot.add(gemMesh);
        gemGeo.dispose();
    }

    // 6. Optional Collar Bail Ring & Skinned Silk Tassel (Hero Asymmetry)
    if (hasTassel) {
        const bailX = L.rNeck * 1.18;
        const bailY = L.gripTopY - 0.018 * S;
        const bailGeo = new THREE.TorusGeometry(L.rBail, 0.0032 * S, 8, 14);
        const bailMesh = makeMesh('mirror_tassel_bail', bailGeo, matFrame);
        bailMesh.position.set(bailX, bailY, -0.004 * S);
        bailMesh.rotation.y = Math.PI * 0.35;
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [bailX + 0.008 * S, bailY - 0.006 * S, -0.005 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-28, 18] }
        });

        const tasselPts = [
            [0, 0, 0],
            [0.014 * S, -0.036 * S, -0.004 * S],
            [0.020 * S, -0.082 * S, -0.006 * S],
            [0.016 * S, -0.128 * S, -0.004 * S]
        ];
        const tasselRadii = [0.0042 * S, 0.0048 * S, 0.0135 * S, 0.0185 * S];
        const tasselRig = makeSkinnedTube('mirror_tassel_cord', tasselPts, tasselRadii, matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
        });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.050 * S], [0.0085 * S, -0.050 * S],
            [0.0125 * S, -0.068 * S], [0.006 * S, -0.072 * S], [0, -0.072 * S]
        ], 10));
        const capMesh = makeMesh('mirror_tassel_cap', capGeo, matFrame);
        capMesh.position.set(0.016 * S, 0, -0.005 * S);
        tasselRig.bones[1].add(capMesh);
        capGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.frameCenterY * 0.72, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.gripMidY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_mirror_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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