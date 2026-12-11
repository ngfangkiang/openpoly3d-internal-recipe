// Asset: nanite_swarm_canister | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sci-Fi Containment Canister

export const meta = {
    id: 'nanite_swarm_canister',
    name: 'Nanite Swarm Canister',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_nanite', 'energy_canister'],
    sceneTags: ['nanite', 'swarm', 'canister', 'scifi', 'cyberpunk', 'pickup', 'powerup', 'containment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        swarmTier: { type: 'select', group: 'style', default: 'overclocked', options: ['standard', 'overclocked', 'apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.92, step: 0.08 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Overclocked Swarm Cell',
            values: { swarmTier: 'overclocked', accentColor: '', canisterHeight: 1.0, fillRatio: 0.76, hasContainmentCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Vial',
            values: { swarmTier: 'standard', accentColor: '', canisterHeight: 0.80, fillRatio: 0.48, hasContainmentCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Apex Heavy Containment',
            values: { swarmTier: 'apex', accentColor: '', canisterHeight: 1.20, fillRatio: 0.92, hasContainmentCage: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Active Night Discharge',
            values: { swarmTier: 'overclocked', accentColor: '#00E5FF', canisterHeight: 1.05, fillRatio: 0.80, hasContainmentCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Swarm',
            values: { swarmTier: 'apex', accentColor: '#FF3B6B', canisterHeight: 0.90, fillRatio: 0.68, hasContainmentCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_med_stim', 'cyber_ammo_crate', 'holo_shield_battery', 'tactical_emp_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const swarmTier = pick(options.swarmTier, ['standard', 'overclocked', 'apex'], 'overclocked');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.80, 1.25, 1.0);
    const fillRatio = clamp(options.fillRatio, 0.45, 0.92, 0.76);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ swarmTier, accentColor, canisterHeight, fillRatio, hasContainmentCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper',
        rarity: swarmTier === 'apex' ? 'legendary' : (swarmTier === 'overclocked' ? 'epic' : 'rare')
    });

    const PALETTES = {
        standard: { body: '#D4DCE4', metal: '#8F9AA8', brass: '#D4A24C', rubber: '#2C323B', core: '#38E89A' },
        overclocked: { body: '#46515E', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262B33', core: '#00E5FF' },
        apex: { body: '#2E3440', metal: '#9AA8B8', brass: '#E6B84C', rubber: '#1F242B', core: '#FF3B6B' }
    };
    const pal = PALETTES[swarmTier] || PALETTES.overclocked;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseH = 0.088 * S;
    const chamberH = 0.245 * S * canisterHeight;
    const capH = 0.082 * S;
    const rBase = 0.112 * S;
    const rGlass = 0.086 * S;
    const rCap = 0.106 * S;
    const rGaugeCap = 0.056 * S;
    const rRibOrbit = rGlass + 0.020 * S;
    const maxBodyOuterR = hasContainmentCage ? (rRibOrbit + 0.012 * S) : rBase;
    const rRingInner = maxBodyOuterR + 0.030 * S;
    const rRingOuter = rRingInner + 0.016 * S;

    const L = strictLayout({
        S,
        canisterHeight,
        fillRatio,
        hasContainmentCage,
        baseH,
        chamberH,
        capH,
        totalH: baseH + chamberH + capH,
        chamberMidY: baseH + chamberH * 0.5,
        rBase,
        rGlass,
        rCap,
        rGaugeCap,
        rRibOrbit,
        maxBodyOuterR,
        rRingInner,
        rRingOuter
    });

    const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_canister_chassis', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_canister_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
        color: '#CBEFFF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_nanite_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matSwarmNode = makeMat('mat_nanite_nodes', 'emissive_core', {
        color: '#202A36',
        roughness: 0.20,
        metalness: 0.54,
        hdrMetalness: 0.88,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.10 : 0.30,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    const matRing = makeMat('mat_mag_ring', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });

    const matDecalTelemetry = makeCanvasDecal('mat_canister_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        const cx = 78, cy = h * 0.5, hr = 36;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * hr;
            const py = cy + Math.sin(a) * hr;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NANO-SWARM', 136, h * 0.34, w - 156);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CLASS IV // SEALED', 136, h * 0.64, w - 156);
        const barX = 136, barY = h * 0.78, barW = w - 166, barH = 18;
        ctx.fillStyle = '#26303D';
        ctx.fillRect(barX, barY, barW, barH);
        ctx.fillStyle = coreHex;
        ctx.fillRect(barX, barY, barW * fillRatio, barH);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.22,
        metalness: 0.08,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matDecalGauge = makeCanvasDecal('mat_canister_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#141B24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.strokeStyle = i >= 9 ? '#FF3B6B' : coreHex;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.68), cy + Math.sin(a) * (r * 0.68));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#E6EEF6';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.48, r * 0.9);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.16,
        metalness: 0.10,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.swarmTier] || PALETTES.overclocked;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_canister_chassis) matByName.mat_canister_chassis.color.set(p.body);
        if (matByName.mat_canister_metal) matByName.mat_canister_metal.color.set(p.metal);
        if (matByName.mat_mag_ring) matByName.mat_mag_ring.color.set(p.metal);
        if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
        if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
        if (matByName.mat_nanite_core) {
            matByName.mat_nanite_core.color.set(glow);
            setDayEmissive(matByName.mat_nanite_core, glow, 0.45);
            setNightEmissive(matByName.mat_nanite_core, glow, 1.50);
        }
        if (matByName.mat_nanite_nodes) {
            setDayEmissive(matByName.mat_nanite_nodes, glow, 0.30);
            setNightEmissive(matByName.mat_nanite_nodes, glow, 1.10);
        }
        if (matByName.mat_canister_telemetry) {
            setDayEmissive(matByName.mat_canister_telemetry, glow, 0.22);
            setNightEmissive(matByName.mat_canister_telemetry, glow, 0.85);
        }
        if (matByName.mat_canister_gauge) {
            setDayEmissive(matByName.mat_canister_gauge, glow, 0.18);
            setNightEmissive(matByName.mat_canister_gauge, glow, 0.65);
        }
    });

    // 1. Primary Base Plinth & Shock Foot (grounded flat on y = 0)
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase, 0.012 * S],
        [L.rBase * 0.94, 0.028 * S], [0, 0.028 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_rubber_foot', footGeo, matRubber)));
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S], [L.rBase * 0.96, 0.022 * S], [L.rBase * 1.02, 0.046 * S],
        [L.rBase * 0.96, L.baseH * 0.84], [L.rGlass * 1.06, L.baseH], [0, L.baseH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_base_housing', baseGeo, matChassis)));
    baseGeo.dispose();

    const lowerClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S], [L.rGlass * 1.14, L.baseH - 0.008 * S],
        [L.rGlass * 1.14, L.baseH + 0.014 * S], [L.rGlass * 0.92, L.baseH + 0.018 * S], [0, L.baseH + 0.014 * S]
    ], 18));
    animGroup.add(makeMesh('canister_lower_clamp', lowerClampGeo, matMetal));
    lowerClampGeo.dispose();

    // 4 Chunky Rubber Corner Bumpers around base
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.007 * S, 2, 2.35));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const bump = makeMesh(`canister_base_bumper_${i + 1}`, bumperGeo, matRubber);
        bump.position.set(Math.sin(ang) * (L.rBase * 0.92), 0.026 * S, Math.cos(ang) * (L.rBase * 0.92));
        bump.rotation.y = ang;
        animGroup.add(bump);
    }
    bumperGeo.dispose();

    // 2. Front (+Z) Recessed Telemetry Plate + Decal
    const frontBadgeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.046 * S, 0.022 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }));
    const frontBadge = markNamedPart(makeMesh('canister_front_telemetry_plate', frontBadgeGeo, matMetal));
    frontBadge.position.set(0, L.baseH * 0.56, L.rBase * 0.96);
    animGroup.add(frontBadge);
    frontBadgeGeo.dispose();

    mountSurfaceDecal('canister_telemetry_decal', frontBadge, matDecalTelemetry, [0.072 * S, 0.034 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.005 * S,
        surfaceOffset: 0.0025 * S,
        parent: animGroup
    });

    // 3. Rear (-Z) Docking Charge Port & Heatsink Fins (Back-3/4 Polish)
    const rearPortGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.074 * S, 0.042 * S, 0.020 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }));
    const rearPort = markNamedPart(makeMesh('canister_rear_charge_port', rearPortGeo, matMetal));
    rearPort.position.set(0, L.baseH * 0.54, -L.rBase * 0.96);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    for (const [pi, px] of [[-0.016, 1], [0.016, 2]]) {
        const pin = makeMesh(`canister_charge_pin_${px}`, pinGeo, matBrass);
        pin.position.set(pi * S, L.baseH * 0.54, -L.rBase * 0.99);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 4. Outer Glass Containment Chamber
    const glassGeo = makeLatheProfile([
        [0, L.baseH + 0.004 * S],
        [L.rGlass * 0.96, L.baseH + 0.004 * S],
        [L.rGlass, L.baseH + 0.024 * S],
        [L.rGlass, L.baseH + L.chamberH - 0.024 * S],
        [L.rGlass * 0.96, L.baseH + L.chamberH - 0.004 * S],
        [0, L.baseH + L.chamberH - 0.004 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('canister_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 5. Animated Energy Core Pivot (core_pivot) & Opaque Glossy/Emissive Nanite Swarm
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.25 }
    });

    const usableCoreH = L.chamberH - 0.036 * S;
    const activeCoreH = usableCoreH * L.fillRatio;
    const coreBotLocalY = -L.chamberH * 0.5 + 0.018 * S;

    const spindleGeo = makeLatheProfile([
        [0, -L.chamberH * 0.5 + 0.010 * S],
        [0.022 * S, -L.chamberH * 0.5 + 0.010 * S],
        [0.014 * S, -L.chamberH * 0.34],
        [0.018 * S, 0],
        [0.014 * S, L.chamberH * 0.34],
        [0.022 * S, L.chamberH * 0.5 - 0.010 * S],
        [0, L.chamberH * 0.5 - 0.010 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('nanite_core_spindle', spindleGeo, matMetal)));
    spindleGeo.dispose();

    // Opaque glossy/emissive core column (strictly opaque for zero glTF Z-sort flicker)
    const swarmColGeo = makeLatheProfile([
        [0, coreBotLocalY],
        [L.rGlass * 0.44, coreBotLocalY + 0.008 * S],
        [L.rGlass * 0.54, coreBotLocalY + activeCoreH * 0.48],
        [L.rGlass * 0.46, coreBotLocalY + activeCoreH - 0.008 * S],
        [0, coreBotLocalY + activeCoreH]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('nanite_swarm_column', swarmColGeo, matCore, false)));
    swarmColGeo.dispose();

    // Swirling Faceted Nanite Cluster Nodes (strictly inside rGlass * 0.72)
    const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const nodeCount = 10;
    for (let i = 0; i < nodeCount; i++) {
        const t = i / (nodeCount - 1);
        const ang = t * Math.PI * 3.4 + (i % 2) * Math.PI;
        const rOrbit = L.rGlass * (0.58 + 0.12 * Math.sin(t * Math.PI));
        const yLocal = coreBotLocalY + 0.016 * S + t * Math.max(0.03 * S, activeCoreH - 0.028 * S);
        const node = makeMesh(`nanite_cluster_${i + 1}`, nodeGeo, i % 3 === 0 ? matCore : matSwarmNode, false);
        node.position.set(Math.cos(ang) * rOrbit, yLocal, Math.sin(ang) * rOrbit);
        node.rotation.set(t * 2.2, ang, t * 1.5);
        node.scale.setScalar(0.80 + 0.35 * Math.sin(t * Math.PI));
        corePivot.add(node);
    }
    nodeGeo.dispose();

    // 6. Top Valve Cap, Heatsink Collar & Circular Pressure Gauge (Top-Down Polish)
    const upperClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.chamberH - 0.016 * S],
        [L.rGlass * 1.14, L.baseH + L.chamberH - 0.014 * S],
        [L.rGlass * 1.14, L.baseH + L.chamberH + 0.008 * S],
        [0, L.baseH + L.chamberH + 0.008 * S]
    ], 18));
    animGroup.add(makeMesh('canister_upper_clamp', upperClampGeo, matMetal));
    upperClampGeo.dispose();

    const capBaseY = L.baseH + L.chamberH;
    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY],
        [L.rCap * 0.96, capBaseY],
        [L.rCap * 1.02, capBaseY + L.capH * 0.34],
        [L.rCap * 0.88, capBaseY + L.capH * 0.78],
        [L.rGaugeCap * 1.18, capBaseY + L.capH * 0.92],
        [L.rGaugeCap * 1.12, capBaseY + L.capH],
        [0, capBaseY + L.capH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_top_cap', topCapGeo, matChassis)));
    topCapGeo.dispose();

    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBaseY + L.capH - 0.004 * S],
        [L.rGaugeCap * 1.04, capBaseY + L.capH - 0.004 * S],
        [L.rGaugeCap * 1.04, capBaseY + L.capH + 0.014 * S],
        [L.rGaugeCap * 0.88, capBaseY + L.capH + 0.014 * S],
        [0, capBaseY + L.capH + 0.010 * S]
    ], 18));
    const gaugeBezel = markNamedPart(makeMesh('canister_top_gauge_bezel', gaugeBezelGeo, matBrass));
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeDia = L.rGaugeCap * 1.66;
    mountSurfaceDecal('canister_top_gauge_dial', gaugeBezel, matDecalGauge, [gaugeDia, gaugeDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear Upper Heatsink Fins (-Z)
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.2));
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`canister_rear_heatsink_${i + 1}`, finGeo, matRubber);
        fin.position.set(0, capBaseY + (0.018 + i * 0.016) * S, -L.rCap * 0.96);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 7. Asymmetric Hero Details: +X Cryo-Regulator Conduit & -X Release Latch
    const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.028 * S, 0.005 * S, 2, 2.3));
    const valveNode = makeMesh('canister_side_regulator', valveGeo, matBrass);
    valveNode.position.set(L.rBase * 0.98, L.baseH * 0.56, 0.012 * S);
    animGroup.add(valveNode);
    valveGeo.dispose();

    const conduitPts = [
        [L.rBase * 0.98, L.baseH * 0.68, 0.012 * S],
        [L.rRibOrbit + 0.008 * S, L.baseH + L.chamberH * 0.28, 0.018 * S],
        [L.rRibOrbit + 0.008 * S, L.baseH + L.chamberH * 0.72, 0.014 * S],
        [L.rCap * 0.92, capBaseY + L.capH * 0.36, 0.010 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.0075 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('canister_cryo_conduit', conduitGeo, matRubber)));
    conduitGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    const latchMesh = makeMesh('canister_release_latch', latchGeo, matBrass);
    latchMesh.position.set(-L.rCap * 0.98, capBaseY + L.capH * 0.38, 0);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    // 8. Conditional Structure Knob: Outer Containment Cage & Carry Bail Handle
    if (hasContainmentCage) {
        const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
        boltGeo.rotateX(Math.PI * 0.5);

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sx = Math.sin(ang), cz = Math.cos(ang);
            const ribPts = [
                [sx * (L.rBase * 0.92), L.baseH * 0.76, cz * (L.rBase * 0.92)],
                [sx * L.rRibOrbit, L.baseH + 0.022 * S, cz * L.rRibOrbit],
                [sx * L.rRibOrbit, capBaseY - 0.022 * S, cz * L.rRibOrbit],
                [sx * (L.rCap * 0.90), capBaseY + L.capH * 0.32, cz * (L.rCap * 0.90)]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.0095 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`canister_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const boltTop = makeMesh(`canister_cage_bolt_top_${i + 1}`, boltGeo, matBrass);
            boltTop.position.set(sx * (L.rCap * 0.99), capBaseY + L.capH * 0.32, cz * (L.rCap * 0.99));
            boltTop.rotation.y = ang;
            animGroup.add(boltTop);

            const boltBot = makeMesh(`canister_cage_bolt_bot_${i + 1}`, boltGeo, matBrass);
            boltBot.position.set(sx * (L.rBase * 0.99), L.baseH * 0.76, cz * (L.rBase * 0.99));
            boltBot.rotation.y = ang;
            animGroup.add(boltBot);
        }
        boltGeo.dispose();

        // Top Carry Bail Handle arching cleanly over the circular gauge
        const bailTopY = capBaseY + L.capH + 0.068 * S;
        const bailPts = [
            [-L.rCap * 0.86, capBaseY + L.capH * 0.58, 0],
            [-L.rCap * 0.92, capBaseY + L.capH + 0.036 * S, 0],
            [-L.rCap * 0.52, bailTopY, 0],
            [L.rCap * 0.52, bailTopY, 0],
            [L.rCap * 0.92, capBaseY + L.capH + 0.036 * S, 0],
            [L.rCap * 0.86, capBaseY + L.capH * 0.58, 0]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('canister_carry_handle', bailGeo, matMetal)));
        bailGeo.dispose();

        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.4));
        const gripMesh = makeMesh('canister_handle_grip', gripGeo, matRubber);
        gripMesh.position.set(0, bailTopY, 0);
        animGroup.add(gripMesh);
        gripGeo.dispose();

        // Twin Structural Side Braces linking cage ribs at mid-height
        makeStrutBetween(
            'canister_cage_brace_l',
            [Math.sin(0.25 * Math.PI) * L.rRibOrbit, L.chamberMidY, Math.cos(0.25 * Math.PI) * L.rRibOrbit],
            [Math.sin(0.75 * Math.PI) * L.rRibOrbit, L.chamberMidY, Math.cos(0.75 * Math.PI) * L.rRibOrbit],
            0.0055 * S, matBrass, { embed: 0.004 * S, parent: animGroup }
        );
        makeStrutBetween(
            'canister_cage_brace_r',
            [Math.sin(-0.25 * Math.PI) * L.rRibOrbit, L.chamberMidY, Math.cos(-0.25 * Math.PI) * L.rRibOrbit],
            [Math.sin(-0.75 * Math.PI) * L.rRibOrbit, L.chamberMidY, Math.cos(-0.75 * Math.PI) * L.rRibOrbit],
            0.0055 * S, matBrass, { embed: 0.004 * S, parent: animGroup }
        );
    }

    // 9. Orbiting Magnetic Containment Ring (ring_1_pivot — strictly clears maxBodyOuterR + 0.030*S)
    const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 32, spinAxis: 'y' }
    });
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRingInner, -0.007 * S],
        [L.rRingOuter, -0.009 * S],
        [L.rRingOuter, 0.009 * S],
        [L.rRingInner, 0.007 * S],
        [L.rRingInner, -0.007 * S]
    ], 24));
    const ringMesh = markNamedPart(makeMesh('canister_mag_stabilizer_ring', ringGeo, matRing));
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const emitterNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.3));
    for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        const emNode = makeMesh(`canister_ring_emitter_${i + 1}`, emitterNodeGeo, matCore, false);
        emNode.position.set(Math.cos(a) * ((L.rRingInner + L.rRingOuter) * 0.5), 0, Math.sin(a) * ((L.rRingInner + L.rRingOuter) * 0.5));
        emNode.rotation.y = -a;
        emNode.userData.allowFloat = true;
        ringPivot.add(emNode);
    }
    emitterNodeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.chamberMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nanite_canister_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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