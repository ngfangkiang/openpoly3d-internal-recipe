// Asset: speed_boost_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'speed_boost_pickup',
    name: 'Speed Boost Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_buff'],
    sceneTags: ['speed', 'boost', 'powerup', 'pickup', 'lightning', 'turbo', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boltScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasAeroWings: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Turbo Surge Core', values: { rarity: 'epic', accentColor: '', boltScale: 1.0, hasAeroWings: true, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprint Cell', values: { rarity: 'rare', accentColor: '', boltScale: 0.85, hasAeroWings: false, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Overdrive Apex Relic', values: { rarity: 'legendary', accentColor: '', boltScale: 1.20, hasAeroWings: true, hasOrbitRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Velocity Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', boltScale: 1.05, hasAeroWings: true, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wingless Gyro Bolt', values: { rarity: 'legendary', accentColor: '#FF9E2C', boltScale: 1.10, hasAeroWings: false, hasOrbitRings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shield_barrier_pickup', 'health_medkit_pickup', 'double_damage_pickup', 'magnet_coin_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boltScale = clamp(options.boltScale, 0.85, 1.20, 1.0);
    const hasAeroWings = options.hasAeroWings !== undefined ? Boolean(options.hasAeroWings) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, boltScale, hasAeroWings, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { primary: '#2F81F7', glow: '#00E5FF', metal: '#B8C4D0', plinth: '#3A414A' },
        epic: { primary: '#FFB81C', glow: '#00E5FF', metal: '#D4A24C', plinth: '#363D47' },
        legendary: { primary: '#FF5A36', glow: '#FFE066', metal: '#E6B84C', plinth: '#2E333B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxCoreR = (hasAeroWings ? 0.168 : 0.146) * S * boltScale;
    const L = strictLayout({
        S,
        boltScale,
        rBase: 0.148 * S,
        rCollar: 0.122 * S,
        rDish: 0.088 * S,
        baseH: 0.088 * S,
        coreY: 0.275 * S,
        boltH: 0.265 * S * boltScale,
        boltW: 0.156 * S * boltScale,
        boltD: 0.044 * S * boltScale,
        rHub: 0.056 * S * boltScale,
        hubD: 0.064 * S * boltScale,
        rGem: 0.028 * S * boltScale,
        rRing1: maxCoreR + 0.036 * S,
        rRing2: maxCoreR + 0.056 * S,
        rNozzle: 0.022 * S * boltScale
    });

    const matRubber = makeMat('mat_base_rubber', 'secondary_trim', {
        color: '#262B33', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_plinth_dark', 'secondary_trim', {
        color: pal.plinth, roughness: 0.68, metalness: 0.08, microKind: 'panel_lines'
    });
    const matBolt = makeMat('mat_bolt_body', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.10, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_ring_alloy', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matEnergy = makeMat('mat_energy_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_emitter_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });

    registerMaterialEffect(matEnergy, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.4,
        pulseAmpRange: [0.82, 1.22]
    });

    const decalDishMat = makeCanvasDecal('mat_emitter_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#1B222C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.48, cy + Math.sin(a) * r * 0.48);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOST', cx, cy, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    const decalHubMat = makeCanvasDecal('mat_hub_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#202630';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.30, cy + r * 0.18);
        ctx.lineTo(cx, cy - r * 0.32);
        ctx.lineTo(cx + r * 0.30, cy + r * 0.18);
        ctx.lineTo(cx + r * 0.14, cy + r * 0.18);
        ctx.lineTo(cx, cy - r * 0.06);
        ctx.lineTo(cx - r * 0.14, cy + r * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2X', cx, cy + r * 0.38, w * 0.42);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bolt_body) matByName.mat_bolt_body.color.set(p.primary);
        if (matByName.mat_plinth_dark) matByName.mat_plinth_dark.color.set(p.plinth);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_ring_alloy) matByName.mat_ring_alloy.color.set(p.metal);
        if (matByName.mat_energy_core) {
            matByName.mat_energy_core.color.set(g);
            setDayEmissive(matByName.mat_energy_core, g, 0.45);
            setNightEmissive(matByName.mat_energy_core, g, 1.45);
        }
        if (matByName.mat_emitter_decal) {
            setDayEmissive(matByName.mat_emitter_decal, g, 0.25);
            setNightEmissive(matByName.mat_emitter_decal, g, 1.15);
        }
    });

    const skirtGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 1.03, 0.012 * S], [L.rBase * 0.96, 0.024 * S], [0, 0.024 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pickup_rubber_skirt', skirtGeo, matRubber)));
    skirtGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.016 * S], [L.rBase * 0.92, 0.016 * S], [L.rBase * 0.96, 0.036 * S],
        [L.rCollar * 1.05, 0.068 * S], [L.rCollar * 0.92, L.baseH], [0, L.baseH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('pickup_plinth_body', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDish * 0.96, L.baseH - 0.014 * S], [L.rCollar * 1.02, L.baseH - 0.010 * S],
        [L.rCollar * 0.98, L.baseH + 0.008 * S], [L.rDish * 0.98, L.baseH + 0.008 * S], [L.rDish * 0.96, L.baseH - 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('pickup_plinth_collar', collarGeo, matMetal));
    collarGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, L.baseH - 0.012 * S], [L.rDish * 0.94, L.baseH - 0.012 * S],
        [L.rDish * 0.94, L.baseH + 0.002 * S], [0, L.baseH + 0.002 * S]
    ], 16);
    const dishMesh = makeMesh('pickup_emitter_dish', dishGeo, matPlinth);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const decalD = L.rDish * 1.62;
    mountSurfaceDecal('pickup_plinth_decal', dishMesh, decalDishMat, [decalD, decalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const emitterRingGeo = makeLatheProfile([
        [L.rDish * 0.72, L.baseH + 0.002 * S], [L.rDish * 0.88, L.baseH + 0.002 * S],
        [L.rDish * 0.88, L.baseH + 0.012 * S], [L.rDish * 0.72, L.baseH + 0.012 * S], [L.rDish * 0.72, L.baseH + 0.002 * S]
    ], 16);
    animGroup.add(makeMesh('pickup_emitter_ring', emitterRingGeo, matEnergy, false));
    emitterRingGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, L.baseH + 0.004 * S], [L.rDish * 0.82, L.baseH + 0.004 * S],
        [L.rDish * 0.66, L.baseH + 0.028 * S], [0, L.baseH + 0.036 * S]
    ], 16);
    animGroup.add(makeMesh('pickup_emitter_glass', glassGeo, matGlass, false));
    glassGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.046 * S, 0.008 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const lug = makeMesh(`pickup_plinth_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(c * L.rBase * 0.84, 0.036 * S, s * L.rBase * 0.84);
        lug.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(lug);

        const riv = makeMesh(`pickup_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(c * L.rCollar * 0.96, L.baseH - 0.002 * S, s * L.rCollar * 0.96);
        animGroup.add(riv);
    }
    lugGeo.dispose();

    const spindleH = L.coreY - L.baseH + 0.030 * S;
    const spindleGeo = makeLatheProfile([
        [0, L.baseH - 0.008 * S], [0.024 * S, L.baseH - 0.008 * S],
        [0.015 * S, L.baseH + spindleH * 0.45], [0.022 * S, L.baseH + spindleH],
        [0, L.baseH + spindleH]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('pickup_energy_spindle', spindleGeo, matEnergy, false)));
    spindleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 1.25 }
    });
    markNamedPart(corePivot);

    const bw = L.boltW, bh = L.boltH;
    const boltPts = [
        [0.10 * bw, 0.50 * bh],
        [-0.46 * bw, 0.04 * bh],
        [-0.08 * bw, 0.04 * bh],
        [-0.24 * bw, -0.50 * bh],
        [0.48 * bw, -0.02 * bh],
        [0.08 * bw, -0.02 * bh]
    ];
    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, L.boltD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true
    }));
    const boltMesh = markNamedPart(makeMesh('pickup_bolt_body', boltGeo, matBolt));
    corePivot.add(boltMesh);
    boltGeo.dispose();

    const inlayPts = [
        [0.05 * bw, 0.34 * bh],
        [-0.26 * bw, 0.06 * bh],
        [-0.02 * bw, 0.06 * bh],
        [-0.12 * bw, -0.34 * bh],
        [0.28 * bw, -0.04 * bh],
        [0.02 * bw, -0.04 * bh]
    ];
    const inlayGeo = makeBeveledExtrude(inlayPts, 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const inlay = makeMesh(`pickup_bolt_inlay_${tag}`, inlayGeo, matEnergy, false);
        inlay.position.set(0, 0, zSign * (L.boltD * 0.5 + 0.002 * S));
        corePivot.add(inlay);
    }
    inlayGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHub * 2.15, L.rHub * 1.55, L.hubD, 0.012 * S, 2, 2.3));
    const hubMesh = markNamedPart(makeMesh('pickup_core_hub', hubGeo, matPlinth));
    corePivot.add(hubMesh);
    hubGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.48, 0], [L.rGem * 1.54, 0.012 * S], [L.rGem * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 14));
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));

    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const bezel = makeMesh(`pickup_core_bezel_${tag}`, bezelGeo, matMetal);
        bezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bezel.position.set(0, 0, zSign * (L.hubD * 0.5 - 0.004 * S));
        corePivot.add(bezel);

        const gem = makeMesh(`pickup_core_gem_${tag}`, gemGeo, matEnergy, false);
        gem.scale.set(0.95, 1.12, 0.58);
        gem.position.set(0, 0, zSign * (L.hubD * 0.5 + 0.012 * S));
        corePivot.add(gem);
    }
    bezelGeo.dispose();
    gemGeo.dispose();

    const badgeD = L.rHub * 1.15;
    mountSurfaceDecal('pickup_hub_badge_top', hubMesh, decalHubMat, [badgeD, badgeD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    for (const [ri, rx, ry] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const hr = makeMesh(`pickup_hub_rivet_${ri}`, rivetGeo, matMetal);
        hr.position.set(rx * L.rHub * 0.88, ry * L.rHub * 0.56, L.hubD * 0.5 + 0.002 * S);
        corePivot.add(hr);
    }
    rivetGeo.dispose();

    if (hasAeroWings) {
        const upperWingPts = [
            [0.0, -0.018 * S],
            [0.105 * S * boltScale, 0.048 * S * boltScale],
            [0.125 * S * boltScale, 0.022 * S * boltScale],
            [0.032 * S * boltScale, -0.032 * S * boltScale]
        ];
        const lowerWingPts = [
            [0.0, -0.038 * S],
            [0.082 * S * boltScale, -0.012 * S * boltScale],
            [0.095 * S * boltScale, -0.034 * S * boltScale],
            [0.020 * S * boltScale, -0.056 * S * boltScale]
        ];
        const wingUpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperWingPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const wingLoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerWingPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const intakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.052 * S, 0.006 * S, 2, 2.3));
        const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rNozzle * 0.85, 0], [L.rNozzle * 1.15, 0.026 * S], [L.rNozzle * 0.72, 0.032 * S], [0, 0.014 * S]
        ], 12));

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const wUp = markNamedPart(makeMesh(`pickup_wing_upper_${sideTag}`, wingUpGeo, matMetal));
            wUp.position.set(sgn * (L.rHub * 0.82), 0.014 * S, -0.004 * S);
            if (sgn < 0) wUp.rotation.y = Math.PI;
            corePivot.add(wUp);

            const wLo = makeMesh(`pickup_wing_lower_${sideTag}`, wingLoGeo, matBolt);
            wLo.position.set(sgn * (L.rHub * 0.80), -0.006 * S, -0.006 * S);
            if (sgn < 0) wLo.rotation.y = Math.PI;
            corePivot.add(wLo);

            const pod = makeMesh(`pickup_intake_pod_${sideTag}`, intakeGeo, matPlinth);
            pod.position.set(sgn * (L.rHub * 1.12), 0, -0.008 * S);
            corePivot.add(pod);

            const noz = makeMesh(`pickup_rear_nozzle_${sideTag}`, nozzleGeo, matMetal);
            noz.rotation.x = -Math.PI * 0.5;
            noz.position.set(sgn * (L.rHub * 0.62), -0.010 * S, -(L.hubD * 0.5 - 0.006 * S));
            corePivot.add(noz);
        }
        wingUpGeo.dispose();
        wingLoGeo.dispose();
        intakeGeo.dispose();
        nozzleGeo.dispose();
    }

    if (hasOrbitRings) {
        const chevPts = [
            [-0.018 * S, 0.010 * S],
            [0.022 * S, 0],
            [-0.018 * S, -0.010 * S],
            [-0.008 * S, 0]
        ];
        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));

        const ringConfigs = [
            { name: 'ring_1_pivot', offName: 'ring_1_offset', r: L.rRing1, rot: [0.32, 0, 0.24], rpm: 36, chevCount: 3 },
            { name: 'ring_2_pivot', offName: 'ring_2_offset', r: L.rRing2, rot: [-0.28, 0, -0.30], rpm: -28, chevCount: 3 }
        ];
        for (const cfg of ringConfigs) {
            const rPivot = mountPivotAtLocal(cfg.name, animGroup, [0, L.coreY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y' }
            });
            markNamedPart(rPivot);
            const rOff = makeOffsetGroup(rPivot, cfg.offName, { rot: cfg.rot });

            const ringPts = [];
            for (let k = 0; k < 24; k++) {
                const a = (k / 24) * Math.PI * 2;
                ringPts.push([Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0075 * S, 28, 8, { closed: true, profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
            const ringMesh = makeMesh(`${cfg.name}_band`, ringGeo, matRing, false);
            ringMesh.userData.allowFloat = true;
            rOff.add(ringMesh);
            ringGeo.dispose();

            for (let c = 0; c < cfg.chevCount; c++) {
                const a = (c / cfg.chevCount) * Math.PI * 2;
                const ch = makeMesh(`${cfg.name}_chevron_${c + 1}`, chevGeo, matEnergy, false);
                ch.position.set(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r);
                ch.rotation.y = -a + Math.PI * 0.5;
                ch.userData.allowFloat = true;
                rOff.add(ch);
            }
        }
        chevGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_speed_boost_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}