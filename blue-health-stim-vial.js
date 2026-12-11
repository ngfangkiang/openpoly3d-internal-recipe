// Asset: blue_health_stim_vial | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Medical Stim Vial (alchemical_vessel / scifi_trooper)
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'blue_health_stim_vial',
    name: 'Blue Health Stim Vial',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_stim'],
    sceneTags: ['stim', 'vial', 'health', 'medkit', 'scifi', 'powerup', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.35, max: 0.92, step: 0.05 },
        hasArmorCage: { type: 'boolean', group: 'structure', default: true },
        hasInjectorHead: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Blue Stim',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.78, hasArmorCage: true, hasInjectorHead: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Ampoule',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.45, hasArmorCage: false, hasInjectorHead: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Overcharged Cryo-Stim',
            values: { rarity: 'legendary', accentColor: '#00E5FF', fillRatio: 0.92, hasArmorCage: true, hasInjectorHead: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Night Stim',
            values: { rarity: 'rare', accentColor: '#00E5FF', fillRatio: 0.80, hasArmorCage: true, hasInjectorHead: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Syringe Vial',
            values: { rarity: 'epic', accentColor: '#2F6FD6', fillRatio: 0.65, hasArmorCage: false, hasInjectorHead: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['med_kit_crate', 'shield_cell_battery', 'nano_repair_canister', 'combat_stim_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.92, 0.78);
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const hasInjectorHead = options.hasInjectorHead !== undefined ? Boolean(options.hasInjectorHead) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasArmorCage, hasInjectorHead, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { liquid: '#2D9CDB', body: '#DCE4EC', metal: '#8E9AA8', trim: '#2E343E', safety: '#FF9E2C' },
        rare: { liquid: '#00A8FF', body: '#E8F0F8', metal: '#B8C4D0', trim: '#2A313C', safety: '#FF4D5A' },
        epic: { liquid: '#2F6FD6', body: '#D4DFEE', metal: '#C6D0DC', trim: '#232934', safety: '#00E5FF' },
        legendary: { liquid: '#00E5FF', body: '#EEF5FB', metal: '#D4A24C', trim: '#252B36', safety: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        fillRatio,
        hasArmorCage,
        hasInjectorHead,
        rFoot: 0.098 * S,
        rBase: 0.106 * S,
        rGlass: 0.088 * S,
        rLiquid: 0.076 * S,
        rShoulder: 0.102 * S,
        rNeck: 0.056 * S,
        rCap: 0.068 * S,
        rPlunger: 0.044 * S,
        footH: 0.018 * S,
        baseH: 0.076 * S,
        glassY0: 0.068 * S,
        glassH: 0.240 * S,
        shoulderH: 0.064 * S,
        neckH: 0.036 * S,
        capH: hasInjectorHead ? 0.078 * S : 0.048 * S,
        totalH: (0.068 + 0.240 + 0.064 + 0.036 + (hasInjectorHead ? 0.078 : 0.048)) * S
    });

    const glassTopY = L.glassY0 + L.glassH;
    const shoulderTopY = glassTopY + L.shoulderH;
    const neckTopY = shoulderTopY + L.neckH;
    const coreCenterY = L.glassY0 + L.glassH * 0.5;
    const liqBotY = L.glassY0 + 0.014 * S;
    const liqTopY = liqBotY + (L.glassH - 0.032 * S) * L.fillRatio;

    const matBody = makeMat('mat_stim_polymer', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stim_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_stim_knurled', 'secondary_trim', {
        color: '#3A414A', roughness: 0.78, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_stim_titanium', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSafety = makeMat('mat_stim_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.36, metalness: 0.08
    });
    const matGlass = makeMat('mat_stim_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_stim_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.42,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matBubble = makeMat('mat_stim_bubble', 'emissive_core', {
        color: '#B8F2FF', roughness: 0.10, metalness: 0.05,
        emissive: '#80EAFF', emissiveIntensity: nightMode ? 1.85 : 0.68,
        dayEmissive: '#80EAFF', dayEmissiveIntensity: 0.68,
        nightEmissive: '#80EAFF', nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_stim_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#182230';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00C8FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00D8FF';
        ctx.fillRect(28, h * 0.26, 22, h * 0.48);
        ctx.fillRect(16, h * 0.41, 46, h * 0.18);
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STIM-B4', 82, h * 0.46, w - 96);
        ctx.fillStyle = '#66E0FF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HP +100 NANO', 82, h * 0.74, w - 96);
    }, {
        width: 256, height: 128, roughness: 0.24, metalness: 0.05, transparent: false,
        dayEmissive: '#00A8FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const rearDecalMat = makeCanvasDecal('mat_stim_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E7D90';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#DCE6F2';
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx.fillRect(18 + i * 13, 18, bw, 52);
        }
        ctx.fillStyle = '#9CB0C8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOT-094-BLU', 18, 102, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

    const topCrossDecalMat = makeCanvasDecal('mat_stim_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#14202E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00D8FF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8F8FF';
        ctx.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        dayEmissive: '#00A8FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_stim_polymer) matByName.mat_stim_polymer.color.set(p.body);
        if (matByName.mat_stim_titanium) matByName.mat_stim_titanium.color.set(p.metal);
        if (matByName.mat_stim_rubber) matByName.mat_stim_rubber.color.set(p.trim);
        if (matByName.mat_stim_safety) matByName.mat_stim_safety.color.set(p.safety);
        if (matByName.mat_stim_liquid) {
            matByName.mat_stim_liquid.color.set(g);
            setDayEmissive(matByName.mat_stim_liquid, g, 0.42);
            setNightEmissive(matByName.mat_stim_liquid, g, 1.45);
        }
    });

    const evalOuterR = (y) => {
        if (y <= L.baseH) return L.rBase;
        if (y >= glassTopY) return L.rShoulder;
        const u = (y - L.glassY0) / Math.max(1e-4, L.glassH);
        return L.rGlass + 0.004 * S * Math.sin(u * Math.PI);
    };

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.006 * S], [L.rFoot, L.footH], [0, L.footH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('stim_rubber_foot', footGeo, matTrim)));
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.004 * S], [L.rBase * 0.96, L.footH - 0.004 * S],
        [L.rBase, L.footH + 0.010 * S], [L.rBase, L.baseH - 0.012 * S],
        [L.rGlass * 1.08, L.baseH], [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('stim_base_housing', baseGeo, matBody)));
    baseGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGlass * 0.92, L.baseH - 0.010 * S], [L.rBase * 1.03, L.baseH - 0.010 * S],
        [L.rBase * 1.03, L.baseH + 0.004 * S], [L.rGlass * 0.92, L.baseH + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('stim_base_bevel_ring', baseRingGeo, matMetal));
    baseRingGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const bolt = makeMesh(`stim_base_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.sin(a) * (L.rBase - 0.001 * S), L.footH + (L.baseH - L.footH) * 0.45, Math.cos(a) * (L.rBase - 0.001 * S));
        bolt.rotation.y = a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, L.glassY0], [L.rGlass * 0.96, L.glassY0],
        [L.rGlass, L.glassY0 + 0.016 * S],
        [L.rGlass + 0.004 * S, coreCenterY],
        [L.rGlass, glassTopY - 0.016 * S],
        [L.rGlass * 0.94, glassTopY + 0.012 * S],
        [0, glassTopY + 0.012 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('stim_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqGeo = makeLatheProfile([
        [0, liqBotY], [L.rLiquid * 0.94, liqBotY],
        [L.rLiquid, liqBotY + 0.012 * S],
        [L.rLiquid + 0.003 * S, Math.min(liqTopY - 0.010 * S, coreCenterY)],
        [L.rLiquid, liqTopY], [0, liqTopY - 0.005 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('stim_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [L.rLiquid * 0.72, liqTopY - 0.004 * S], [L.rLiquid * 1.01, liqTopY - 0.002 * S],
        [L.rLiquid * 1.01, liqTopY + 0.005 * S], [L.rLiquid * 0.76, liqTopY + 0.002 * S]
    ], 18);
    animGroup.add(makeMesh('stim_meniscus_rim', meniscusGeo, matBubble, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    });
    markNamedPart(corePivot);

    const siphonGeo = makeLatheProfile([
        [0, -L.glassH * 0.44], [0.014 * S, -L.glassH * 0.44],
        [0.010 * S, -L.glassH * 0.36], [0.009 * S, L.glassH * 0.48],
        [0.016 * S, L.glassH * 0.48], [0, L.glassH * 0.50]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('stim_siphon_rod', siphonGeo, matMetal)));
    siphonGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.032, -0.26, 0.024, 1.05],
        [2, -0.036, -0.08, 0.018, 0.85],
        [3, 0.022, 0.14, -0.030, 0.95],
        [4, -0.024, 0.24, -0.022, 0.75],
        [5, 0.008, -0.16, -0.034, 0.80]
    ];
    for (const [bi, bx, byFrac, bz, bs] of bubbleSpecs) {
        const yWorld = Math.min(liqTopY - 0.016 * S, Math.max(liqBotY + 0.016 * S, coreCenterY + L.glassH * byFrac));
        const bub = makeMesh(`stim_bubble_${bi}`, bubbleGeo, matBubble, false);
        bub.position.set(bx * S, yWorld - coreCenterY, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, glassTopY - 0.006 * S], [L.rGlass * 1.04, glassTopY - 0.006 * S],
        [L.rShoulder, glassTopY + 0.010 * S], [L.rShoulder, shoulderTopY - 0.012 * S],
        [L.rNeck * 1.18, shoulderTopY], [0, shoulderTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('stim_shoulder_collar', shoulderGeo, matBody)));
    shoulderGeo.dispose();

    const shoulderRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGlass * 0.96, glassTopY - 0.012 * S], [L.rShoulder * 1.03, glassTopY - 0.012 * S],
        [L.rShoulder * 1.03, glassTopY + 0.004 * S], [L.rGlass * 0.96, glassTopY + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('stim_shoulder_metal_rim', shoulderRimGeo, matMetal));
    shoulderRimGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, shoulderTopY - 0.008 * S], [L.rNeck, shoulderTopY - 0.008 * S],
        [L.rNeck, neckTopY], [0, neckTopY]
    ], 14);
    animGroup.add(makeMesh('stim_neck_gasket', neckGeo, matGrip));
    neckGeo.dispose();

    const badgeMidY = glassTopY + L.shoulderH * 0.50;
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.024 * S, 0.005 * S, 2, 2.6));
    const frontPlate = makeMesh('stim_front_badge_plate', frontPlateGeo, matTrim);
    frontPlate.position.set(0, badgeMidY, L.rShoulder - 0.002 * S);
    animGroup.add(markNamedPart(frontPlate));
    frontPlateGeo.dispose();
    mountSurfaceDecal('stim_front_telemetry_decal', frontPlate, frontDecalMat, [0.074 * S, 0.034 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.038 * S, 0.022 * S, 0.004 * S, 2, 2.6));
    const rearPlate = makeMesh('stim_rear_badge_plate', rearPlateGeo, matTrim);
    rearPlate.position.set(0, badgeMidY, -(L.rShoulder - 0.002 * S));
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();
    mountSurfaceDecal('stim_rear_serial_decal', rearPlate, rearDecalMat, [0.064 * S, 0.030 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    if (hasInjectorHead) {
        const injCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, neckTopY - 0.006 * S], [L.rCap, neckTopY - 0.006 * S],
            [L.rCap, neckTopY + 0.026 * S], [L.rCap * 0.88, neckTopY + 0.034 * S],
            [0, neckTopY + 0.034 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('stim_injector_collar', injCollarGeo, matMetal)));
        injCollarGeo.dispose();

        const safetyRingGeo = makeLatheProfile([
            [L.rPlunger * 0.95, neckTopY + 0.032 * S], [L.rCap * 0.92, neckTopY + 0.032 * S],
            [L.rCap * 0.92, neckTopY + 0.048 * S], [L.rPlunger * 0.95, neckTopY + 0.048 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('stim_safety_ring', safetyRingGeo, matSafety)));
        safetyRingGeo.dispose();

        const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4));
        const pinMesh = makeMesh('stim_safety_pull_tab', pinGeo, matSafety);
        pinMesh.position.set(L.rCap * 0.94 + 0.006 * S, neckTopY + 0.040 * S, 0);
        animGroup.add(pinMesh);
        pinGeo.dispose();

        const plungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, neckTopY + 0.044 * S], [L.rPlunger * 0.86, neckTopY + 0.044 * S],
            [L.rPlunger, neckTopY + 0.056 * S], [L.rPlunger, neckTopY + L.capH],
            [L.rPlunger * 0.88, neckTopY + L.capH + 0.004 * S], [0, neckTopY + L.capH + 0.004 * S]
        ], 16));
        const plungerMesh = makeMesh('stim_injector_plunger', plungerGeo, matBody);
        animGroup.add(markNamedPart(plungerMesh));
        plungerGeo.dispose();
        mountSurfaceDecal('stim_top_cross_decal', plungerMesh, topCrossDecalMat, [L.rPlunger * 1.48, L.rPlunger * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const ventGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.018 * S, 8);
        ventGeo.rotateZ(Math.PI * 0.5);
        for (const [si, sx] of [[-1, -1], [1, 1]]) {
            const vent = makeMesh(`stim_vent_nozzle_${si < 0 ? 'r' : 'l'}`, ventGeo, matTrim);
            vent.position.set(sx * (L.rCap + 0.002 * S), neckTopY + 0.014 * S, 0);
            animGroup.add(vent);
        }
        ventGeo.dispose();
    } else {
        const capBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, neckTopY - 0.006 * S], [L.rCap * 0.96, neckTopY - 0.006 * S],
            [L.rCap * 0.96, neckTopY + 0.022 * S], [L.rCap * 0.78, neckTopY + L.capH],
            [0, neckTopY + L.capH]
        ], 16));
        const capBaseMesh = makeMesh('stim_cryo_cap_dome', capBaseGeo, matMetal);
        animGroup.add(markNamedPart(capBaseMesh));
        capBaseGeo.dispose();
        mountSurfaceDecal('stim_top_cross_decal', capBaseMesh, topCrossDecalMat, [L.rCap * 1.24, L.rCap * 1.24], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const valveGeo = makeLatheProfile([
            [0, neckTopY + 0.006 * S], [L.rCap * 1.02, neckTopY + 0.006 * S],
            [L.rCap * 1.02, neckTopY + 0.018 * S], [0, neckTopY + 0.018 * S]
        ], 14);
        animGroup.add(makeMesh('stim_cryo_seal_band', valveGeo, matSafety));
        valveGeo.dispose();
    }

    if (hasArmorCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = L.baseH - 0.014 * S + (k / 6) * (L.glassH + 0.028 * S);
                const r = evalOuterR(y) + 0.011 * S;
                ribPts.push([ca * r, y, sa * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 1.35 });
            animGroup.add(markNamedPart(makeMesh(`stim_cage_strut_${i + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }

        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.glassH * 0.54, 0.046 * S, 0.005 * S, 2, 2.5));
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const grip = makeMesh(`stim_side_grip_${sideTag}`, gripGeo, matGrip);
            grip.position.set(sx * (L.rGlass + 0.015 * S), coreCenterY, 0);
            animGroup.add(markNamedPart(grip));
        }
        gripGeo.dispose();

        const loopPts = [
            [-L.rShoulder * 0.72, shoulderTopY - 0.018 * S, -L.rShoulder * 0.68],
            [-L.rShoulder * 0.96, shoulderTopY - 0.006 * S, -L.rShoulder * 0.88],
            [-L.rShoulder * 0.84, shoulderTopY + 0.016 * S, -L.rShoulder * 0.78],
            [-L.rNeck * 0.92, shoulderTopY + 0.008 * S, -L.rNeck * 0.62]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.007 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('stim_lanyard_loop', loopGeo, matMetal));
        loopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stim_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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