// Asset: giant_fork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi two-handed giant banquet fork polearm with curved faceted tines, heraldic bolster, core gem, and skinned chef ribbon.
// Rig: handheld_showcase | Pivot: grip-center (alignMode: locked) | Tip: +Y, Tine Spread: ±Z, Scoop Curve: +X

export const meta = {
    id: 'giant_fork',
    name: 'Giant Banquet Fork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'fork', 'cutlery', 'polearm', 'culinary', 'banquet', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'silverware', options: ['silverware', 'royal_brass', 'cast_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 1.04, step: 0.08 },
        tineCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4'] },
        hasChefRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Silver Banquet Fork', values: { finish: 'silverware', accentColor: '', shaftLength: 0.78, tineCount: '4', hasChefRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Carving Fork', values: { finish: 'cast_iron', accentColor: '', shaftLength: 0.56, tineCount: '3', hasChefRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Feast Halberd', values: { finish: 'royal_brass', accentColor: '', shaftLength: 1.04, tineCount: '4', hasChefRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Enchanted Midnight Fork', values: { finish: 'silverware', accentColor: '#00E5FF', shaftLength: 0.86, tineCount: '4', hasChefRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Trident Fork', values: { finish: 'royal_brass', accentColor: '#FF9E2C', shaftLength: 0.72, tineCount: '3', hasChefRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_soup_spoon', 'giant_butter_knife', 'royal_feast_platter_shield', 'chef_banquet_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['silverware', 'royal_brass', 'cast_iron'], 'silverware');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 1.04, 0.78);
    const tineCountStr = pick(String(options.tineCount ?? '4'), ['3', '4'], '4');
    const tineCount = Number(tineCountStr);
    const hasChefRibbon = options.hasChefRibbon !== undefined ? Boolean(options.hasChefRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, tineCount: tineCountStr, hasChefRibbon, nightMode, scale: S });

    const roleRarity = finish === 'royal_brass' ? 'legendary' : finish === 'silverware' ? 'epic' : 'rare';
    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: roleRarity });

    const PALETTES = {
        silverware: { steel: '#D8E2EC', trim: '#D4A24C', core: '#3A414A', wood: '#8B5A32', leather: '#5A3A22', ribbon: '#C93B4B', glow: '#FF9E2C' },
        royal_brass: { steel: '#E4C170', trim: '#B87E2A', core: '#3B2F2A', wood: '#6E4124', leather: '#4A2B1D', ribbon: '#2F6FD6', glow: '#FFE066' },
        cast_iron: { steel: '#8B95A2', trim: '#B87A44', core: '#2E333B', wood: '#5E3D24', leather: '#3F2B1D', ribbon: '#3B8C5A', glow: '#FF6B2B' }
    };
    const pal = PALETTES[finish] || PALETTES.silverware;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.027 * S,
        shaftLen: shaftLength * S,
        rNeckMin: 0.022 * S,
        rNeckMax: 0.044 * S,
        bolsterW: 0.135 * S,
        bolsterH: 0.105 * S,
        bolsterThickX: 0.072 * S,
        headW: (tineCount === 4 ? 0.36 : 0.32) * S,
        shoulderH: 0.20 * S,
        shoulderThickX: 0.056 * S,
        tineLen: (tineCount === 4 ? 0.44 : 0.48) * S,
        tineCurveX: 0.058 * S,
        tineWidthZ: (tineCount === 4 ? 0.036 : 0.046) * S,
        tineThickX: 0.032 * S,
        rGem: 0.038 * S,
        rRivet: 0.011 * S,
        rRing: 0.024 * S,
        tineCount
    });

    const matSteel = makeMat('mat_fork_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_fork_trim', 'metal_hardware', { color: pal.trim, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_fork_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_fork_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_fork_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matRibbon = makeMat('mat_fork_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.silverware;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.steel);
        if (matByName.mat_fork_trim) matByName.mat_fork_trim.color.set(p.trim);
        if (matByName.mat_fork_core) matByName.mat_fork_core.color.set(p.core);
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.wood);
        if (matByName.mat_fork_leather) matByName.mat_fork_leather.color.set(p.leather);
        if (matByName.mat_fork_ribbon) matByName.mat_fork_ribbon.color.set(p.ribbon);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(g);
            setDayEmissive(matByName.mat_fork_gem, g, 0.30);
            setNightEmissive(matByName.mat_fork_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'fork_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFlareGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.020 * S, 0.008 * S],
        [0.044 * S, 0.032 * S],
        [0.048 * S, 0.068 * S],
        [0.034 * S, 0.102 * S],
        [0, 0.112 * S]
    ], 14, [0.78, 1.0, 1.24]));
    const pommelFlare = markNamedPart(makeMesh('fork_handle_tail', pommelFlareGeo, matSteel));
    pommelFlare.position.set(0, gripRes.pommelBottomY - 0.088 * S, 0);
    animGroup.add(pommelFlare);
    pommelFlareGeo.dispose();

    const shaftStartY = gripRes.topY - 0.015 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const offhandY = shaftStartY + L.shaftLen * 0.42;

    const shaftProfile = [
        [0.42, 0.0], [0.30, 0.36], [0.0, 0.50], [-0.30, 0.36],
        [-0.42, 0.0], [-0.30, -0.36], [0.0, -0.50], [0.30, -0.36]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLoftSurface([
        [0, shaftStartY, 0],
        [0, shaftStartY + L.shaftLen * 0.28, 0],
        [0, shaftStartY + L.shaftLen * 0.58, 0],
        [0, shaftStartY + L.shaftLen * 0.84, 0],
        [0, shaftEndY + 0.025 * S, 0]
    ], [
        { t: 0.0, profile: shaftProfile, scaleX: L.rNeckMax * 1.48, scaleY: L.rNeckMax * 1.65 },
        { t: 0.28, profile: shaftProfile, scaleX: L.rNeckMin * 1.55, scaleY: L.rNeckMin * 1.85 },
        { t: 0.58, profile: shaftProfile, scaleX: L.rNeckMin * 1.38, scaleY: L.rNeckMin * 1.68 },
        { t: 0.84, profile: shaftProfile, scaleX: L.rNeckMax * 1.35, scaleY: L.rNeckMax * 1.90 },
        { t: 1.0, profile: shaftProfile, scaleX: L.rNeckMax * 1.62, scaleY: L.rNeckMax * 2.55 }
    ], { tubularSeg: 16, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), 0.14);
    const shaftMesh = markNamedPart(makeMesh('fork_neck_shaft', shaftGeo, matSteel));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const offhandSleeveGeo = makeLatheProfile([
        [0, -0.095 * S],
        [0.030 * S, -0.090 * S],
        [0.032 * S, 0.0],
        [0.030 * S, 0.090 * S],
        [0, 0.095 * S]
    ], 14, [0.92, 1.0, 1.08]);
    const offhandSleeve = markNamedPart(makeMesh('fork_offhand_wood_sleeve', offhandSleeveGeo, matWood));
    offhandSleeve.position.set(0, offhandY, 0);
    animGroup.add(offhandSleeve);
    offhandSleeveGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(() => 0.032 * S, offhandY - 0.072 * S, offhandY + 0.072 * S, {
        turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('fork_offhand_leather_wrap', offhandWrapGeo, matLeather));
    offhandWrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.038 * S, 0.004 * S], [0.044 * S, 0.018 * S], [0.038 * S, 0.032 * S], [0, 0.036 * S]
    ], 14, [0.90, 1.0, 1.12]));
    for (const [idx, cy] of [offhandY - 0.104 * S, offhandY + 0.074 * S].entries()) {
        const collar = makeMesh(`fork_shaft_collar_${idx}`, collarGeo, matTrim);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    for (const sz of [-1, 1]) {
        const ribGeo = makeTaperedTube([
            [0, shaftStartY + 0.03 * S, sz * 0.028 * S],
            [0, offhandY - 0.10 * S, sz * 0.022 * S],
            [0, offhandY + 0.10 * S, sz * 0.024 * S],
            [0, shaftEndY - 0.01 * S, sz * 0.046 * S]
        ], [0.010 * S, 0.008 * S, 0.009 * S, 0.012 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 0, sz] });
        animGroup.add(makeMesh(`fork_neck_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matCore));
        ribGeo.dispose();
    }

    const bolsterY = shaftEndY + 0.035 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX, L.bolsterH, L.bolsterW, 0.015 * S, 2, 2.45
    ), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('fork_heraldic_bolster', bolsterGeo, matCore));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bolsterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX * 1.12, 0.034 * S, L.bolsterW * 1.10, 0.010 * S, 2, 2.4
    ), 0.12);
    const bolsterBand = makeMesh('fork_bolster_band', bolsterBandGeo, matTrim);
    bolsterBand.position.set(0, bolsterY - L.bolsterH * 0.42, 0);
    animGroup.add(bolsterBand);
    bolsterBandGeo.dispose();

    const crestMat = makeCanvasDecal('mat_fork_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.68);
        ctx2d.lineTo(w * 0.28, h * 0.34);
        ctx2d.lineTo(w * 0.40, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.60, h * 0.50);
        ctx2d.lineTo(w * 0.72, h * 0.34);
        ctx2d.lineTo(w * 0.72, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, h * 0.07);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('fork_bolster_crest_l', bolsterMesh, crestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fork_bolster_crest_r', bolsterMesh, crestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const charmRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const charmRing = makeMesh('fork_bolster_charm_ring', charmRingGeo, matTrim);
    charmRing.position.set(0, bolsterY - 0.012 * S, L.bolsterW * 0.52);
    charmRing.rotation.y = Math.PI * 0.5;
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const charmTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0.022 * S], [0.014 * S, 0.022 * S], [0.022 * S, -0.024 * S], [0, -0.044 * S], [-0.022 * S, -0.024 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const charmTag = markNamedPart(makeMesh('fork_chef_seal_charm', charmTagGeo, matTrim));
    charmTag.position.set(0, bolsterY - 0.052 * S, L.bolsterW * 0.55);
    charmTag.rotation.x = 0.14;
    animGroup.add(charmTag);
    charmTagGeo.dispose();

    const headGroup = markNamedPart(makeGroup('fork_head_assembly'));
    const shoulderBaseY = bolsterY + L.bolsterH * 0.36;
    const hw = L.headW * 0.5;
    const sh = L.shoulderH;

    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bolsterW * 0.38, 0],
        [L.bolsterW * 0.38, 0],
        [hw * 0.78, sh * 0.34],
        [hw, sh * 0.84],
        [hw * 0.96, sh],
        [-hw * 0.96, sh],
        [-hw, sh * 0.84],
        [-hw * 0.78, sh * 0.34]
    ], L.shoulderThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.16);
    const shoulderMesh = markNamedPart(makeMesh('fork_shoulder_bowl', shoulderGeo, matSteel));
    shoulderMesh.position.set(0, shoulderBaseY, 0);
    headGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const archTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.76, sh * 0.24],
        [hw * 0.76, sh * 0.24],
        [hw * 0.88, sh * 0.76],
        [hw * 0.64, sh * 0.76],
        [hw * 0.52, sh * 0.42],
        [-hw * 0.52, sh * 0.42],
        [-hw * 0.64, sh * 0.76],
        [-hw * 0.88, sh * 0.76]
    ], L.shoulderThickX + 0.016 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const archTrim = markNamedPart(makeMesh('fork_shoulder_filigree', archTrimGeo, matTrim));
    archTrim.position.set(0, shoulderBaseY, 0);
    headGroup.add(archTrim);
    archTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`fork_shoulder_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.shoulderThickX * 0.52), shoulderBaseY + sh * 0.62, sz * (hw * 0.72));
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const coreY = shoulderBaseY + sh * 0.56;
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.15, 0.011 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`fork_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.position.set(sx * (L.shoulderThickX * 0.46), coreY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.22, 1.0, 1.0);
    corePivot.add(makeMesh('fork_banquet_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tineBaseY = shoulderBaseY + sh - 0.026 * S;
    const tineTopY = tineBaseY + L.tineLen;
    const tineSpanZ = hw * 0.80;
    const tineProfile = [
        [0.50, 0.0],
        [0.24, 0.50],
        [-0.28, 0.44],
        [-0.50, 0.0],
        [-0.28, -0.44],
        [0.24, -0.50]
    ];
    const rootCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.shoulderThickX * 1.06, 0.044 * S, L.tineWidthZ * 1.32, 0.008 * S, 2, 2.4
    ), 0.12);
    const studGeo = new THREE.OctahedronGeometry(0.009 * S, 0);

    for (let i = 0; i < L.tineCount; i++) {
        const u = L.tineCount === 1 ? 0 : (i / (L.tineCount - 1)) * 2 - 1;
        const isOuter = Math.abs(u) > 0.85;
        const zBase = u * tineSpanZ;
        const zTip = u * (tineSpanZ * 1.04);
        const wScale = isOuter ? 1.14 : 0.94;
        const tLen = isOuter ? L.tineLen * 0.96 : L.tineLen;

        const tinePath = [
            [0, tineBaseY, zBase],
            [L.tineCurveX * 0.12, tineBaseY + tLen * 0.30, zBase + (zTip - zBase) * 0.30],
            [L.tineCurveX * 0.48, tineBaseY + tLen * 0.65, zBase + (zTip - zBase) * 0.65],
            [L.tineCurveX * 0.86, tineBaseY + tLen * 0.90, zBase + (zTip - zBase) * 0.90],
            [L.tineCurveX, tineBaseY + tLen, zTip]
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeLoftSurface(tinePath, [
            { t: 0.0, profile: tineProfile, scaleX: L.tineThickX * 1.15, scaleY: L.tineWidthZ * wScale * 1.15 },
            { t: 0.30, profile: tineProfile, scaleX: L.tineThickX * 1.02, scaleY: L.tineWidthZ * wScale * 0.98 },
            { t: 0.65, profile: tineProfile, scaleX: L.tineThickX * 0.84, scaleY: L.tineWidthZ * wScale * 0.78 },
            { t: 0.90, profile: tineProfile, scaleX: L.tineThickX * 0.48, scaleY: L.tineWidthZ * wScale * 0.44 },
            { t: 1.0, profile: tineProfile, scaleX: 0.007 * S, scaleY: 0.007 * S }
        ], { tubularSeg: 14, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), 0.16);
        headGroup.add(markNamedPart(makeMesh(`fork_tine_${i}`, tineGeo, matSteel)));
        tineGeo.dispose();

        const rootCollar = makeMesh(`fork_tine_collar_${i}`, rootCollarGeo, matCore);
        rootCollar.position.set(0, tineBaseY + 0.022 * S, zBase);
        headGroup.add(rootCollar);

        if (roleProfile.enableEnergyCore || nightMode) {
            const stud = makeMesh(`fork_tine_stud_${i}`, studGeo, matGem, false);
            stud.position.set(L.shoulderThickX * 0.54, tineBaseY + 0.024 * S, zBase);
            headGroup.add(stud);
        }
    }
    rootCollarGeo.dispose();
    studGeo.dispose();
    animGroup.add(headGroup);

    if (hasChefRibbon) {
        const ringY = gripRes.pommelBottomY - 0.094 * S;
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 6, 12);
        const pommelRing = makeMesh('fork_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, ringY, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.4));
        const knot = makeMesh('fork_ribbon_knot', knotGeo, matRibbon);
        knot.position.set(0, ringY - 0.018 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('fork_chef_ribbon', [
            [0, 0, 0],
            [0.010 * S, -0.070 * S, -0.012 * S],
            [0.016 * S, -0.145 * S, -0.018 * S]
        ], [0.020 * S, 0.028 * S, 0.012 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.tineCurveX, tineTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_giant_fork_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_giant_fork_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}