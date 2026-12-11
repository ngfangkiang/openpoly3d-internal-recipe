// Asset: golden_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi royal ocean trident with faceted hero center prong, curved barbed wave prongs,
// rotating abyssal energy pearl under core_pivot, spiral dual-hand leather grips, and skinned sea ribbon.

export const meta = {
    id: 'golden_trident',
    name: 'Golden Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'staff', 'golden', 'ocean', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.22, min: 0.98, max: 1.46, step: 0.08 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasSeaRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Sea Trident', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.22, prongSpread: 0.36, hasSeaRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Corsair Short-Fork', values: { rarity: 'rare', accentColor: '', shaftLength: 0.98, prongSpread: 0.28, hasSeaRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Leviathan Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.46, prongSpread: 0.46, hasSeaRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Tidebreaker', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.30, prongSpread: 0.38, hasSeaRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sun-Forged Warfork', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.14, prongSpread: 0.44, hasSeaRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['atlantean_sea_guardian', 'coral_aegis_shield', 'tidal_wave_wings', 'sunken_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.98, 1.46, 1.22);
    const prongSpread = clamp(options.prongSpread, 0.28, 0.46, 0.36);
    const hasSeaRibbon = options.hasSeaRibbon !== undefined ? Boolean(options.hasSeaRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, prongSpread, hasSeaRibbon, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { goldBright: '#E0C070', gold: '#B89044', core: '#2E3B46', shaft: '#4A3626', grip: '#3A4E5C', ribbon: '#2F6FD6', glow: '#38D9F5' },
        epic: { goldBright: '#F2CA66', gold: '#C89238', core: '#272B3C', shaft: '#3A2C3E', grip: '#482E3A', ribbon: '#7C4DFF', glow: '#00E5FF' },
        legendary: { goldBright: '#F7D469', gold: '#D4A24C', core: '#2C3440', shaft: '#5A3A22', grip: '#3B2A1E', ribbon: '#1E88C8', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        shaftYBot: -shaftLength * 0.48 * S,
        shaftYTop: shaftLength * 0.52 * S,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        offhandY: -0.32 * S,
        crownW: prongSpread * S,
        crownThickX: 0.064 * S,
        centerBladeLen: 0.46 * S,
        sideProngH: 0.36 * S,
        prongThickX: 0.044 * S,
        buttSpikeLen: 0.145 * S,
        rCore: 0.036 * S
    });

    const matGoldBright = makeMat('mat_tri_gold_bright', 'metal_hardware', { color: pal.goldBright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matGold = makeMat('mat_tri_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_tri_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matShaft = makeMat('mat_tri_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.70, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_tri_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matRibbon = makeMat('mat_tri_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_tri_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tri_gold_bright) matByName.mat_tri_gold_bright.color.set(p.goldBright);
        if (matByName.mat_tri_gold) matByName.mat_tri_gold.color.set(p.gold);
        if (matByName.mat_tri_core) matByName.mat_tri_core.color.set(p.core);
        if (matByName.mat_tri_shaft) matByName.mat_tri_shaft.color.set(p.shaft);
        if (matByName.mat_tri_grip) matByName.mat_tri_grip.color.set(p.grip);
        if (matByName.mat_tri_ribbon) matByName.mat_tri_ribbon.color.set(p.ribbon);
        if (matByName.mat_tri_gem) {
            matByName.mat_tri_gem.color.set(g);
            setDayEmissive(matByName.mat_tri_gem, g, 0.38);
            setNightEmissive(matByName.mat_tri_gem, g, 1.5);
        }
    });

    // Primary sculpted polearm shaft (watertight closed lathe)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftYBot],
        [L.rShaft * 0.92, L.shaftYBot],
        [L.rShaft * 1.04, L.shaftYBot + 0.08 * S],
        [L.rShaft, L.offhandY - 0.10 * S],
        [L.rShaft * 1.02, L.offhandY],
        [L.rShaft, L.offhandY + 0.10 * S],
        [L.rShaft * 0.96, -0.14 * S],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 0.96, 0.14 * S],
        [L.rShaft * 1.05, L.shaftYTop - 0.14 * S],
        [L.rShaft * 1.24, L.shaftYTop],
        [0, L.shaftYTop]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('trident_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Primary grip wrap at [0, 0, 0] + offhand grip wrap
    const primaryWrapGeo = wrapRibbonOnSurface(L.rShaft, -0.115 * S, 0.115 * S, {
        turns: 5.5, samples: 72, thickness: 0.007 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_primary_wrap', primaryWrapGeo, matGrip)));
    primaryWrapGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.0, samples: 56, thickness: 0.007 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    // Sculpted gilded grip guard rings & shaft collars
    const ringProfile = [
        [0, -0.016 * S], [L.rGrip * 1.18, -0.016 * S], [L.rGrip * 1.38, -0.006 * S],
        [L.rGrip * 1.38, 0.006 * S], [L.rGrip * 1.18, 0.016 * S], [0, 0.016 * S]
    ];
    const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 14), 0.12);
    const gripRingPositions = [
        ['grip_primary_ring_top', 0.126 * S],
        ['grip_primary_ring_bot', -0.126 * S],
        ['grip_offhand_ring_top', L.offhandY + 0.095 * S],
        ['grip_offhand_ring_bot', L.offhandY - 0.095 * S]
    ];
    for (const [rName, rY] of gripRingPositions) {
        const ringMesh = makeMesh(rName, gripRingGeo, matGold);
        ringMesh.position.set(0, rY, 0);
        animGroup.add(ringMesh);
    }
    gripRingGeo.dispose();

    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [L.rShaft * 1.16, -0.036 * S], [L.rShaft * 1.42, -0.014 * S],
        [L.rShaft * 1.28, 0], [L.rShaft * 1.42, 0.014 * S], [L.rShaft * 1.16, 0.036 * S], [0, 0.036 * S]
    ], 14), 0.12);
    const midCollar = makeMesh('shaft_mid_collar', midCollarGeo, matCore);
    midCollar.position.set(0, (L.shaftYTop + 0.14 * S) * 0.5, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const upperFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.065 * S], [L.rShaft * 1.18, -0.065 * S], [L.rShaft * 1.48, -0.025 * S],
        [L.rShaft * 1.62, 0.018 * S], [L.rShaft * 1.92, 0.055 * S], [0, 0.055 * S]
    ], 16), 0.14);
    const upperFerrule = markNamedPart(makeMesh('shaft_upper_ferrule', upperFerruleGeo, matGold));
    upperFerrule.position.set(0, L.shaftYTop - 0.025 * S, 0);
    animGroup.add(upperFerrule);
    upperFerruleGeo.dispose();

    // Counterweight pommel ferrule + faceted butt-spike (sauroter)
    const lowerFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S], [L.rShaft * 1.48, -0.042 * S], [L.rShaft * 1.66, -0.012 * S],
        [L.rShaft * 1.32, 0.032 * S], [L.rShaft * 1.12, 0.055 * S], [0, 0.055 * S]
    ], 14), 0.14);
    const lowerFerrule = markNamedPart(makeMesh('butt_pommel_cap', lowerFerruleGeo, matGold));
    lowerFerrule.position.set(0, L.shaftYBot + 0.01 * S, 0);
    animGroup.add(lowerFerrule);
    lowerFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.buttSpikeLen, 0.056 * S, 0.068 * S, 0.038 * S, 0.25), 0.15);
    const buttSpike = markNamedPart(makeMesh('butt_spike', buttSpikeGeo, matGoldBright));
    buttSpike.rotation.x = Math.PI;
    buttSpike.position.set(0, L.shaftYBot - 0.028 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // Sculpted wave-crest trident crown crossguard (axis: 'x' -> 2D (u, v) maps to 3D (z, y))
    const crownY = L.shaftYTop + 0.045 * S;
    const hw = L.crownW * 0.5;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.94, 0.045 * S], [-hw * 0.72, -0.015 * S], [-hw * 0.26, -0.048 * S],
        [0, -0.056 * S], [hw * 0.26, -0.048 * S], [hw * 0.72, -0.015 * S],
        [hw * 0.94, 0.045 * S], [hw * 0.80, 0.088 * S], [hw * 0.48, 0.052 * S],
        [hw * 0.22, 0.072 * S], [0, 0.092 * S], [-hw * 0.22, 0.072 * S],
        [-hw * 0.48, 0.052 * S], [-hw * 0.80, 0.088 * S]
    ], L.crownThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('trident_crown_guard', crownGeo, matGold));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // Dark bronze-iron crown socket housing & circular bezel for energy core
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.92, 0.115 * S, 0.125 * S, 0.016 * S, 2, 2.5), 0.10);
    const housingMesh = markNamedPart(makeMesh('crown_socket_housing', housingGeo, matCore));
    housingMesh.position.set(0, crownY + 0.018 * S, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.010 * S, 8, 18);
    const bezelMesh = makeMesh('crown_ring_bezel', bezelGeo, matGoldBright);
    bezelMesh.rotation.y = Math.PI * 0.5;
    bezelMesh.position.set(0, crownY + 0.022 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Dual-sided 256px Atlantean crest decal on +X and -X housing faces
    const crestMat = makeCanvasDecal('mat_tri_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.goldBright;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.goldBright;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.56, w * 0.24, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('crown_crest_l', housingMesh, crestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('crown_crest_r', housingMesh, crestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Oversized domed crown rivets & prong collars
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const prongCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.82, 0.048 * S, 0.062 * S, 0.012 * S, 2, 2.5), 0.12);
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const collar = makeMesh(`prong_collar_${sideTag}`, prongCollarGeo, matCore);
        collar.position.set(0, crownY + 0.064 * S, sz * (hw * 0.76));
        animGroup.add(collar);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sideTag}`, rivetGeo, matGoldBright);
            riv.position.set(sx * (L.crownThickX * 0.50), crownY + 0.014 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    prongCollarGeo.dispose();

    // Rotating Abyssal Energy Pearl & Halo Ring under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.095 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    corePivot.add(makeMesh('trident_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const gyroGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.006 * S, 6, 16);
    const gyroRing = makeMesh('trident_core_ring', gyroGeo, matGoldBright, false);
    gyroRing.rotation.x = Math.PI * 0.36;
    corePivot.add(gyroRing);
    gyroGeo.dispose();

    // Central hero faceted spear-prong via buildHeroBlade
    const centerBladeBaseY = crownY + 0.082 * S;
    const centerProng = buildHeroBlade({ blade: matGoldBright, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.centerBladeLen,
        widthBase: 0.094 * S,
        widthShoulder: 0.118 * S,
        thickX: L.prongThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore,
        name: 'trident_center_prong'
    });
    centerProng.group.position.set(0, centerBladeBaseY, 0);
    animGroup.add(markNamedPart(centerProng.group));

    // Twin curved barbed side prongs (+Z and -Z) + sculpted spine ridges
    const sideProngPtsBase = [
        [hw * 0.56, 0.032 * S],
        [hw * 0.96, 0.072 * S],
        [hw * 1.06, 0.185 * S],
        [hw * 0.94, L.sideProngH * 0.80],
        [hw * 0.78, L.sideProngH],
        [hw * 0.68, L.sideProngH * 0.66],
        [hw * 0.52, L.sideProngH * 0.58],
        [hw * 0.65, L.sideProngH * 0.42],
        [hw * 0.50, 0.072 * S]
    ];
    const ridgePtsBase = [
        [hw * 0.68, 0.065 * S],
        [hw * 0.88, 0.16 * S],
        [hw * 0.82, L.sideProngH * 0.76],
        [hw * 0.73, L.sideProngH * 0.74],
        [hw * 0.78, 0.17 * S],
        [hw * 0.60, 0.068 * S]
    ];
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const pts = sz > 0 ? sideProngPtsBase : sideProngPtsBase.map(([u, v]) => [-u, v]).reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.prongThickX * 0.82, 0.009 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.16);
        const prongMesh = markNamedPart(makeMesh(`prong_side_${sideTag}`, prongGeo, matGoldBright));
        prongMesh.position.set(0, crownY + 0.02 * S, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const rPts = sz > 0 ? ridgePtsBase : ridgePtsBase.map(([u, v]) => [-u, v]).reverse();
        const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rPts, L.prongThickX * 0.98, 0.005 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const ridgeMesh = makeMesh(`prong_ridge_${sideTag}`, ridgeGeo, matGold);
        ridgeMesh.position.set(0, crownY + 0.02 * S, 0);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    // Optional structure feature: gilded collar tie-ring + skinned flowing sea ribbon
    if (hasSeaRibbon) {
        const tieY = L.shaftYTop - 0.088 * S;
        const tieRingGeo = new THREE.TorusGeometry(L.rShaft * 1.48, 0.009 * S, 8, 16);
        const tieRing = makeMesh('collar_ribbon_ring', tieRingGeo, matGoldBright);
        tieRing.rotation.x = Math.PI * 0.5;
        tieRing.position.set(0, tieY, 0);
        animGroup.add(tieRing);
        tieRingGeo.dispose();

        const charmGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const charm = makeMesh(`collar_pearl_charm_${sz > 0 ? 'f' : 'b'}`, charmGeo, matGem, false);
            charm.position.set(0, tieY - 0.012 * S, sz * (L.rShaft * 1.56));
            animGroup.add(charm);
        }
        charmGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tieY - 0.008 * S, -L.rShaft * 1.42], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('trident_sea_ribbon', [
            [0, 0, 0],
            [0.012 * S, -0.072 * S, -0.036 * S],
            [0.022 * S, -0.148 * S, -0.068 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const centerTipY = centerBladeBaseY + centerProng.tipY;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, centerTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_trident_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}