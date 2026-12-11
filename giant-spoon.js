// Asset: giant_spoon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'giant_spoon',
    name: 'Giant Spoon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'spoon', 'giant_spoon', 'culinary', 'chef', 'novelty', 'blunt', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'silver_steel', options: ['silver_steel', 'golden_chef', 'copper_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.08 },
        bowlWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.04 },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Silver Ladle', values: { finish: 'silver_steel', accentColor: '', handleLength: 0.78, bowlWidth: 0.36, hasRibbonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Copper Spoon', values: { finish: 'copper_hearth', accentColor: '', handleLength: 0.58, bowlWidth: 0.26, hasRibbonTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Golden Greatspoon', values: { finish: 'golden_chef', accentColor: '', handleLength: 1.02, bowlWidth: 0.48, hasRibbonTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth-Ember Spoon', values: { finish: 'silver_steel', accentColor: '#FF9E2C', handleLength: 0.86, bowlWidth: 0.38, hasRibbonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Cauldron Scoop', values: { finish: 'copper_hearth', accentColor: '#00E5FF', handleLength: 0.66, bowlWidth: 0.44, hasRibbonTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_fork_trident', 'cast_iron_skillet_shield', 'royal_chef_hat', 'bubbling_soup_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['silver_steel', 'golden_chef', 'copper_hearth'], 'silver_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.58, 1.02, 0.78);
    const bowlWidth = clamp(options.bowlWidth, 0.26, 0.48, 0.36);
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, handleLength, bowlWidth, hasRibbonTassel, nightMode, scale: S });

    const rarityMap = { silver_steel: 'rare', copper_hearth: 'epic', golden_chef: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        silver_steel: { bowl: '#D6E0EA', trim: '#D4A24C', core: '#363E49', wood: '#8B5A33', grip: '#5A3A22', ribbon: '#C93B4B', glaze: '#F2A93B', glow: '#FF9E2C' },
        golden_chef: { bowl: '#E8BC58', trim: '#F4D88A', core: '#3C322A', wood: '#6E4224', grip: '#4A2B1C', ribbon: '#2F6FD6', glaze: '#FF7043', glow: '#FFD166' },
        copper_hearth: { bowl: '#D47B52', trim: '#C8A054', core: '#32353D', wood: '#7A4C2A', grip: '#4A3123', ribbon: '#3B8C5A', glaze: '#F4B942', glow: '#FF7A2F' }
    };
    const pal = PALETTES[finish] || PALETTES.silver_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.026 * S,
        collarW: 0.22 * S,
        collarH: 0.088 * S,
        collarThickZ: 0.072 * S,
        shaftLen: handleLength * S,
        bowlW: bowlWidth * S,
        bowlH: bowlWidth * 1.48 * S,
        bowlDepth: bowlWidth * 0.38 * S,
        rRivet: 0.011 * S,
        rGem: 0.036 * S
    });

    const matBowl = makeMat('mat_spoon_bowl', 'metal_hardware', { color: pal.bowl, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_spoon_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_spoon_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_spoon_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_spoon_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matRibbon = makeMat('mat_spoon_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlaze = makeMat('mat_spoon_glaze', 'glass_clear', { color: pal.glaze, roughness: 0.12, metalness: 0.10, clearcoat: 0.9, clearcoatRoughness: 0.1 });
    const matGem = makeMat('mat_spoon_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.silver_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spoon_bowl) matByName.mat_spoon_bowl.color.set(p.bowl);
        if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
        if (matByName.mat_spoon_core) matByName.mat_spoon_core.color.set(p.core);
        if (matByName.mat_spoon_wood) matByName.mat_spoon_wood.color.set(p.wood);
        if (matByName.mat_spoon_grip) matByName.mat_spoon_grip.color.set(p.grip);
        if (matByName.mat_spoon_ribbon) matByName.mat_spoon_ribbon.color.set(p.ribbon);
        if (matByName.mat_spoon_glaze) matByName.mat_spoon_glaze.color.set(p.glaze);
        if (matByName.mat_spoon_gem) {
            matByName.mat_spoon_gem.color.set(g);
            setDayEmissive(matByName.mat_spoon_gem, g, 0.35);
            setNightEmissive(matByName.mat_spoon_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const finialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.038 * S, 0.024 * S],
        [0.032 * S, 0.048 * S], [0.018 * S, 0.058 * S], [0, 0.062 * S]
    ], 14);
    const pommelFinial = markNamedPart(makeMesh('spoon_pommel_finial', finialGeo, matBowl));
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.048 * S, 0);
    animGroup.add(pommelFinial);
    finialGeo.dispose();

    const collarY = gripRes.topY + 0.024 * S;
    const hw = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.65, -0.028 * S], [0, -0.042 * S],
        [hw * 0.65, -0.028 * S], [hw, 0.024 * S], [hw * 0.86, 0.052 * S],
        [hw * 0.34, 0.034 * S], [0, 0.056 * S], [-hw * 0.34, 0.034 * S], [-hw * 0.86, 0.052 * S]
    ], L.collarThickZ, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterGuard = markNamedPart(makeMesh('spoon_bolster_guard', collarGeo, matTrim));
    bolsterGuard.position.set(0, collarY, 0);
    animGroup.add(bolsterGuard);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, L.collarThickZ * 0.74, 0.012 * S, 2, 2.5));
        const wingCap = makeMesh(`bolster_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matCore);
        wingCap.position.set(sx * (hw - 0.010 * S), collarY + 0.026 * S, 0);
        animGroup.add(wingCap);
        wingGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBowl);
            riv.position.set(sx * (hw * 0.54), collarY + 0.008 * S, sz * (L.collarThickZ * 0.50));
            animGroup.add(riv);
        }
    }

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.18, 0.009 * S, 8, 16);
    const coreBezel = makeMesh('spoon_core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, collarY + 0.008 * S, 0);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('spoon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const shaftStartY = collarY + 0.032 * S;
    const bowlStartY = collarY + L.shaftLen;
    const shaftEndY = bowlStartY + 0.038 * S;
    const shaftPath = [
        [0, shaftStartY, 0],
        [0, shaftStartY + L.shaftLen * 0.30, -0.012 * S],
        [0, shaftStartY + L.shaftLen * 0.65, -0.020 * S],
        [0, shaftStartY + L.shaftLen * 0.88, -0.014 * S],
        [0, shaftEndY, -0.002 * S]
    ];
    const shaftOctProfile = [
        [0.42, -1.0], [1.0, -0.45], [1.0, 0.45], [0.42, 1.0],
        [-0.42, 1.0], [-1.0, 0.45], [-1.0, -0.45], [-0.42, -1.0]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLoftSurface(shaftPath, [
        { t: 0.00, profile: shaftOctProfile, scaleX: 0.036 * S, scaleY: 0.026 * S },
        { t: 0.28, profile: shaftOctProfile, scaleX: 0.044 * S, scaleY: 0.028 * S },
        { t: 0.56, profile: shaftOctProfile, scaleX: 0.032 * S, scaleY: 0.024 * S },
        { t: 0.82, profile: shaftOctProfile, scaleX: 0.028 * S, scaleY: 0.023 * S },
        { t: 1.00, profile: shaftOctProfile, scaleX: 0.048 * S, scaleY: 0.028 * S }
    ], { tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }), 0.12);
    const shaftMesh = markNamedPart(makeMesh('spoon_shaft', shaftGeo, matBowl));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandY = shaftStartY + L.shaftLen * 0.30;
    const midBandZ = -0.012 * S;
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.118 * S, 0.068 * S, 0.014 * S, 2, 2.5));
    const crestPlate = markNamedPart(makeMesh('shaft_crest_plate', crestPlateGeo, matCore));
    crestPlate.position.set(0, midBandY, midBandZ);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    for (const sz of [-1, 1]) {
        const inlayGeo = makeRoundedBox(0.050 * S, L.shaftLen * 0.24, 0.014 * S, 0.006 * S, 2, 2.4);
        const inlay = makeMesh(`shaft_wood_inlay_${sz > 0 ? 'f' : 'b'}`, inlayGeo, matWood);
        inlay.position.set(0, shaftStartY + L.shaftLen * 0.54, -0.018 * S + sz * 0.022 * S);
        animGroup.add(inlay);
        inlayGeo.dispose();

        for (const sx of [-1, 1]) {
            const crRiv = makeMesh(`crest_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            crRiv.position.set(sx * 0.036 * S, midBandY + 0.038 * S, midBandZ + sz * 0.033 * S);
            animGroup.add(crRiv);
        }
    }

    const chefCrestMat = makeCanvasDecal('mat_chef_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        const drawStar = (cx, cy, rOut, rIn) => {
            ctx2d.beginPath();
            for (let i = 0; i < 10; i++) {
                const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
                const r = i % 2 === 0 ? rOut : rIn;
                const px = cx + Math.cos(ang) * r;
                const py = cy + Math.sin(ang) * r;
                if (i === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fill();
        };
        drawStar(w * 0.5, h * 0.34, w * 0.16, w * 0.07);
        drawStar(w * 0.28, h * 0.64, w * 0.11, w * 0.05);
        drawStar(w * 0.72, h * 0.64, w * 0.11, w * 0.05);
        ctx2d.strokeStyle = pal.bowl;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.82);
        ctx2d.lineTo(w * 0.74, h * 0.82);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('shaft_crest_front', crestPlate, chefCrestMat, [0.074 * S, 0.082 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('shaft_hallmark_back', crestPlate, chefCrestMat, [0.068 * S, 0.076 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.045 * S], [0.036 * S, -0.045 * S],
        [0.068 * S, 0.020 * S], [0.054 * S, 0.072 * S],
        [0, 0.095 * S], [-0.054 * S, 0.072 * S], [-0.068 * S, 0.020 * S]
    ], 0.062 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const heelGusset = markNamedPart(makeMesh('spoon_heel_gusset', gussetGeo, matTrim));
    heelGusset.position.set(0, bowlStartY + 0.010 * S, -0.012 * S);
    animGroup.add(heelGusset);
    gussetGeo.dispose();

    const bowlTopY = bowlStartY + L.bowlH;
    const bowlTipZ = 0.022 * S;
    const bowlPath = [
        [0, bowlStartY, -0.004 * S],
        [0, bowlStartY + L.bowlH * 0.18, -0.026 * S],
        [0, bowlStartY + L.bowlH * 0.42, -0.046 * S],
        [0, bowlStartY + L.bowlH * 0.66, -0.038 * S],
        [0, bowlStartY + L.bowlH * 0.86, -0.010 * S],
        [0, bowlTopY, bowlTipZ]
    ];
    const bowlCrescent = [
        [0.0, -0.52], [0.38, -0.47], [0.74, -0.34], [0.96, -0.10],
        [1.00, 0.05], [0.90, 0.15], [0.72, 0.02], [0.38, -0.14],
        [0.0, -0.20], [-0.38, -0.14], [-0.72, 0.02], [-0.90, 0.15],
        [-1.00, 0.05], [-0.96, -0.10], [-0.74, -0.34], [-0.38, -0.47]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLoftSurface(bowlPath, [
        { t: 0.00, profile: bowlCrescent, scaleX: L.bowlW * 0.14, scaleY: L.bowlDepth * 0.36 },
        { t: 0.14, profile: bowlCrescent, scaleX: L.bowlW * 0.34, scaleY: L.bowlDepth * 0.72 },
        { t: 0.34, profile: bowlCrescent, scaleX: L.bowlW * 0.48, scaleY: L.bowlDepth * 0.96 },
        { t: 0.56, profile: bowlCrescent, scaleX: L.bowlW * 0.50, scaleY: L.bowlDepth * 1.00 },
        { t: 0.78, profile: bowlCrescent, scaleX: L.bowlW * 0.42, scaleY: L.bowlDepth * 0.82 },
        { t: 0.92, profile: bowlCrescent, scaleX: L.bowlW * 0.24, scaleY: L.bowlDepth * 0.48 },
        { t: 1.00, profile: bowlCrescent, scaleX: L.bowlW * 0.08, scaleY: L.bowlDepth * 0.22 }
    ], { tubularSeg: 20, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }), 0.15);
    const bowlMesh = markNamedPart(makeMesh('spoon_bowl_main', bowlGeo, matBowl));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (const sx of [-1, 1]) {
        const strapGeo = makeTaperedTube([
            [sx * 0.032 * S, bowlStartY - 0.036 * S, -0.014 * S],
            [sx * (L.bowlW * 0.24), bowlStartY + L.bowlH * 0.10, -0.022 * S],
            [sx * (L.bowlW * 0.38), bowlStartY + L.bowlH * 0.24, -0.024 * S]
        ], [0.015 * S, 0.014 * S, 0.009 * S], 10, 8, { profile: 'strap', aspect: 0.55 });
        animGroup.add(makeMesh(`heel_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matCore));
        strapGeo.dispose();

        const rimGeo = makeTaperedTube([
            [sx * (L.bowlW * 0.34), bowlStartY + L.bowlH * 0.16, -0.014 * S],
            [sx * (L.bowlW * 0.49), bowlStartY + L.bowlH * 0.48, -0.034 * S],
            [sx * (L.bowlW * 0.42), bowlStartY + L.bowlH * 0.76, -0.016 * S],
            [sx * (L.bowlW * 0.18), bowlStartY + L.bowlH * 0.94, 0.012 * S]
        ], [0.010 * S, 0.014 * S, 0.012 * S, 0.008 * S], 14, 8, { profile: 'round' });
        animGroup.add(makeMesh(`bowl_rim_rail_${sx > 0 ? 'l' : 'r'}`, rimGeo, matTrim));
        rimGeo.dispose();

        const flankRibGeo = makeTaperedTube([
            [sx * 0.030 * S, bowlStartY + L.bowlH * 0.08, -0.034 * S - L.bowlDepth * 0.34],
            [sx * (L.bowlW * 0.22), bowlStartY + L.bowlH * 0.34, -0.044 * S - L.bowlDepth * 0.42],
            [sx * (L.bowlW * 0.18), bowlStartY + L.bowlH * 0.62, -0.038 * S - L.bowlDepth * 0.38]
        ], [0.014 * S, 0.016 * S, 0.008 * S], 10, 8, { profile: 'd_trim', aspect: 0.65 });
        animGroup.add(makeMesh(`bowl_flank_rib_${sx > 0 ? 'l' : 'r'}`, flankRibGeo, matCore));
        flankRibGeo.dispose();
    }

    const keelGeo = makeTaperedTube([
        [0, bowlStartY + L.bowlH * 0.04, -0.022 * S - L.bowlDepth * 0.36],
        [0, bowlStartY + L.bowlH * 0.30, -0.044 * S - L.bowlDepth * 0.48],
        [0, bowlStartY + L.bowlH * 0.58, -0.042 * S - L.bowlDepth * 0.48],
        [0, bowlStartY + L.bowlH * 0.78, -0.022 * S - L.bowlDepth * 0.36]
    ], [0.020 * S, 0.024 * S, 0.018 * S, 0.009 * S], 12, 8, { profile: 'd_trim', aspect: 0.75 });
    animGroup.add(markNamedPart(makeMesh('bowl_dorsal_keel', keelGeo, matTrim)));
    keelGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.20 + i * 0.22;
        const dRiv = makeMesh(`dorsal_keel_rivet_${i + 1}`, rivetGeo, matBowl);
        dRiv.position.set(0, bowlStartY + L.bowlH * t, -0.044 * S - L.bowlDepth * 0.50);
        animGroup.add(dRiv);
    }
    rivetGeo.dispose();

    const innerBossGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.002 * S], [0.036 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.020 * S]
    ], 14);
    const innerBoss = makeMesh('bowl_inner_medallion', innerBossGeo, matTrim);
    innerBoss.rotation.x = Math.PI * 0.5;
    innerBoss.position.set(0, bowlStartY + L.bowlH * 0.24, -0.034 * S - L.bowlDepth * 0.16);
    animGroup.add(innerBoss);
    innerBossGeo.dispose();

    const glazeGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.68, seed: 19 });
    const glazeDrop = markNamedPart(makeMesh('bowl_lip_glaze_drop', glazeGeo, matGlaze));
    glazeDrop.position.set(L.bowlW * 0.46, bowlStartY + L.bowlH * 0.62, -0.020 * S);
    glazeDrop.rotation.z = -0.22;
    animGroup.add(glazeDrop);
    glazeGeo.dispose();

    if (hasRibbonTassel) {
        for (const sx of [-1, 1]) {
            const scrollGeo = makeTaperedTube([
                [sx * (hw * 0.66), collarY + 0.038 * S, 0],
                [sx * (hw * 0.96), collarY + 0.072 * S, -0.008 * S],
                [sx * (hw * 0.76), collarY + 0.098 * S, -0.012 * S]
            ], [0.013 * S, 0.015 * S, 0.009 * S], 10, 8, { profile: 'round' });
            animGroup.add(makeMesh(`collar_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matTrim));
            scrollGeo.dispose();
        }

        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12);
        const pommelRing = makeMesh('spoon_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.062 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 7 });
        const tasselKnot = makeMesh('spoon_tassel_knot', knotGeo, matRibbon);
        tasselKnot.position.set(0, gripRes.pommelBottomY - 0.078 * S, 0);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.080 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spoon_ribbon_tassel', [
            [0, 0, 0], [0.010 * S, -0.072 * S, -0.010 * S], [0.016 * S, -0.145 * S, -0.016 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.42, -0.016 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bowlTopY, bowlTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_giant_spoon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}