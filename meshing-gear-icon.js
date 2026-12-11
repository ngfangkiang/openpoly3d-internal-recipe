// Asset: meshing_gear_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Dual counter-rotating precision meshing gears on an anodized backplate chassis with optional showcase plinth
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'meshing_gear_icon',
    name: 'Meshing Gear Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'rotary_gear_pair'],
    sceneTags: ['ui', 'icon', 'gear', 'settings', 'automation', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'anodized_brass', 'mint_titanium', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        toothCount: { type: 'integer', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Gears', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, toothCount: 12, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Mint Emblem', values: { colorway: 'mint_titanium', accentColor: '', extrudeDepth: 0.14, toothCount: 8, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Mechanism', values: { colorway: 'anodized_brass', accentColor: '', extrudeDepth: 0.26, toothCount: 16, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Core', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', extrudeDepth: 0.20, toothCount: 12, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Compact Brass Cog Pair', values: { colorway: 'anodized_brass', accentColor: '#FF9E2C', extrudeDepth: 0.22, toothCount: 10, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cloud_sync_badge_icon', 'analytics_pie_chart_icon', 'security_shield_lock_icon', 'workflow_node_hub_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeCogPoints,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'anodized_brass', 'mint_titanium', 'obsidian_amber'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const rawTeeth = clampInt(options.toothCount, 8, 16, 12);
    const toothCount = rawTeeth % 2 === 0 ? rawTeeth : rawTeeth + 1;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, toothCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { primary: '#2F6FD6', secondary: '#C4D0DC', chassis: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        anodized_brass: { primary: '#D4A24C', secondary: '#525964', chassis: '#2B2420', glass: '#DCEEF8', glow: '#FF9E2C' },
        mint_titanium: { primary: '#3B8C5A', secondary: '#DCE4EC', chassis: '#263038', glass: '#A8E6CF', glow: '#3FB950' },
        obsidian_amber: { primary: '#3A414A', secondary: '#D4A24C', chassis: '#1C2026', glass: '#B8D8E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const N1 = toothCount;
    const N2 = N1 <= 10 ? 6 : (N1 <= 14 ? 8 : 10);
    const rPitch1 = 0.285 * S;
    const moduleSize = (2 * rPitch1) / N1;
    const addendum = Math.min(0.88 * moduleSize, 0.052 * S);
    const rOuter1 = rPitch1 + addendum;
    const rInner1 = rPitch1 - 1.12 * addendum;
    const rBore1 = rInner1 * 0.62;
    const rHub1 = rBore1 * 0.56;

    const rPitch2 = 0.5 * moduleSize * N2;
    const rOuter2 = rPitch2 + addendum;
    const rInner2 = rPitch2 - 1.12 * addendum;
    const rBore2 = rInner2 * 0.54;
    const rHub2 = rBore2 * 0.58;

    const meshAng = Math.PI * 0.23;
    const centerDist = rPitch1 + rPitch2 + 0.008 * S;
    const dx = Math.cos(meshAng) * centerDist;
    const dy = Math.sin(meshAng) * centerDist;

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const baseLift = hasPedestal ? (plinthH + 0.14 * S) : 0.04 * S;
    const gear1X = -dx * 0.36;
    const gear1Y = baseLift + rOuter1 + 0.04 * S;
    const gear2X = gear1X + dx;
    const gear2Y = gear1Y + dy;

    const L = strictLayout({
        S, N1, N2, hasPedestal: hasPedestal ? 1 : 0,
        gearD: extrudeDepth * S,
        pinionD: extrudeDepth * 0.88 * S,
        chassisD: Math.max(0.085 * S, extrudeDepth * 0.48 * S),
        rPitch1, rOuter1, rInner1, rBore1, rHub1,
        rPitch2, rOuter2, rInner2, rBore2, rHub2,
        rAxle1: rHub1 * 0.46,
        rAxle2: rHub2 * 0.48,
        meshAng, centerDist,
        gear1X, gear1Y, gear2X, gear2Y,
        midX: (gear1X + gear2X) * 0.5,
        midY: (gear1Y + gear2Y) * 0.5,
        chassisZ: -extrudeDepth * 0.5 * S - 0.042 * S,
        plinthW: 0.92 * S,
        plinthH: 0.16 * S,
        plinthD: 0.54 * S
    });

    const matPrimary = makeMat('mat_gear_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.86, hdrClearcoat: 0.50
    });
    const matSecondary = makeMat('mat_gear_secondary', 'metal_hardware', {
        color: pal.secondary, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matChassis = makeMat('mat_gear_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gear_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gear_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gear_primary) matByName.mat_gear_primary.color.set(p.primary);
        if (matByName.mat_gear_secondary) matByName.mat_gear_secondary.color.set(p.secondary);
        if (matByName.mat_gear_chassis) matByName.mat_gear_chassis.color.set(p.chassis);
        if (matByName.mat_gear_glass) matByName.mat_gear_glass.color.set(p.glass);
        if (matByName.mat_gear_glow) {
            matByName.mat_gear_glow.color.set(g);
            setDayEmissive(matByName.mat_gear_glow, g, 0.35);
            setNightEmissive(matByName.mat_gear_glow, g, 1.45);
        }
    });

    const makeCircleHole = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeSteppedBossGeo = (rBase, rTop, depth) => {
        const half = depth * 0.5;
        return makeLatheProfile([
            [0, -half],
            [rBase * 0.94, -half],
            [rBase, -half + 0.012 * S],
            [rBase, half * 0.25],
            [rTop, half * 0.45],
            [rTop, half - 0.010 * S],
            [rTop * 0.88, half],
            [0, half]
        ], 20);
    };

    // 1. Rear Gearbox Backplate Chassis & Dual Axles (Zero Floating, Rich Back-3/4)
    const chassisSpan = L.centerDist + L.rInner1 * 0.65 + L.rInner2 * 0.65;
    const chassisH = Math.max(L.rInner1 * 1.18, 0.24 * S);
    const chassisBody = markNamedPart(makeMesh(
        'gear_chassis_backplate',
        makeRoundedBox(chassisSpan, chassisH, L.chassisD, 0.042 * S, 3, roleProfile.smoothness),
        matChassis
    ));
    chassisBody.position.set(L.midX, L.midY, L.chassisZ);
    chassisBody.rotation.z = L.meshAng;
    animGroup.add(chassisBody);

    const rearVent = makeMesh(
        'gear_chassis_rear_vent',
        makeRecessedPanel(chassisSpan * 0.56, chassisH * 0.52, 0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S),
        matSecondary
    );
    rearVent.position.set(L.midX, L.midY, L.chassisZ - L.chassisD * 0.5 + 0.008 * S);
    rearVent.rotation.set(0, Math.PI, -L.meshAng);
    animGroup.add(rearVent);

    const rearStrip = makeMesh(
        'gear_chassis_status_strip',
        makeRoundedBox(chassisSpan * 0.36, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.5),
        matGlow,
        false
    );
    rearStrip.position.set(L.midX, L.midY, L.chassisZ - L.chassisD * 0.5 - 0.003 * S);
    rearStrip.rotation.z = L.meshAng;
    animGroup.add(rearStrip);

    const axleLen1 = L.gearD + L.chassisD + 0.04 * S;
    const axle1Geo = makeSteppedBossGeo(L.rAxle1, L.rAxle1 * 0.92, axleLen1);
    const axle1 = markNamedPart(makeMesh('gear_main_axle', axle1Geo, matSecondary));
    axle1.rotation.x = Math.PI * 0.5;
    axle1.position.set(L.gear1X, L.gear1Y, L.chassisZ * 0.45);
    animGroup.add(axle1);

    const axleLen2 = L.pinionD + L.chassisD + 0.04 * S;
    const axle2Geo = makeSteppedBossGeo(L.rAxle2, L.rAxle2 * 0.92, axleLen2);
    const axle2 = markNamedPart(makeMesh('gear_pinion_axle', axle2Geo, matPrimary));
    axle2.rotation.x = Math.PI * 0.5;
    axle2.position.set(L.gear2X, L.gear2Y, L.chassisZ * 0.45);
    animGroup.add(axle2);

    const capGeo1 = makeSteppedBossGeo(L.rHub1 * 0.92, L.rHub1 * 0.68, 0.042 * S);
    const rearCap1 = makeMesh('gear_rear_bearing_main', capGeo1, matSecondary);
    rearCap1.rotation.x = -Math.PI * 0.5;
    rearCap1.position.set(L.gear1X, L.gear1Y, L.chassisZ - L.chassisD * 0.5 - 0.008 * S);
    animGroup.add(rearCap1);

    const capGeo2 = makeSteppedBossGeo(L.rHub2 * 0.95, L.rHub2 * 0.70, 0.038 * S);
    const rearCap2 = makeMesh('gear_rear_bearing_pinion', capGeo2, matPrimary);
    rearCap2.rotation.x = -Math.PI * 0.5;
    rearCap2.position.set(L.gear2X, L.gear2Y, L.chassisZ - L.chassisD * 0.5 - 0.008 * S);
    animGroup.add(rearCap2);

    const chassisBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.024 * S, 6);
    const cosM = Math.cos(L.meshAng);
    const sinM = Math.sin(L.meshAng);
    for (const [idx, [lx, ly]] of [
        [-chassisSpan * 0.40, chassisH * 0.34],
        [-chassisSpan * 0.40, -chassisH * 0.34],
        [chassisSpan * 0.40, chassisH * 0.34],
        [chassisSpan * 0.40, -chassisH * 0.34]
    ].entries()) {
        const bolt = makeMesh(`gear_chassis_bolt_${idx + 1}`, chassisBoltGeo, matSecondary);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(
            L.midX + lx * cosM - ly * sinM,
            L.midY + lx * sinM + ly * cosM,
            L.chassisZ - L.chassisD * 0.5 - 0.004 * S
        );
        animGroup.add(bolt);
    }
    chassisBoltGeo.dispose();

    // 2. Main Meshing Gear (ring_1_pivot -> gear_main_offset)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.gear1X, L.gear1Y, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gear1Offset = makeOffsetGroup(ring1Pivot, 'gear_main_offset', { rot: [0, 0, L.meshAng] });

    const cog1Pts = makeCogPoints(L.N1, L.rOuter1, L.rInner1, 0.44);
    const gear1RingGeo = makeBeveledExtrude(cog1Pts, L.gearD, 0.014 * S, {
        bevelSegments: 3, holes: [makeCircleHole(L.rBore1, 20)]
    });
    const gear1Ring = markNamedPart(makeMesh('gear_main_ring', gear1RingGeo, matPrimary));
    gear1Offset.add(gear1Ring);

    const gear1InnerTrimGeo = new THREE.TorusGeometry(L.rBore1 + 0.016 * S, 0.014 * S, 8, 24);
    const gear1InnerTrim = makeMesh('gear_main_inner_bezel', gear1InnerTrimGeo, matSecondary);
    gear1InnerTrim.position.set(0, 0, L.gearD * 0.5 + 0.002 * S);
    gear1Offset.add(gear1InnerTrim);

    const gear1RearTrim = makeMesh('gear_main_rear_bezel', gear1InnerTrimGeo, matSecondary);
    gear1RearTrim.position.set(0, 0, -L.gearD * 0.5 - 0.002 * S);
    gear1Offset.add(gear1RearTrim);
    gear1InnerTrimGeo.dispose();

    const spoke1Len = (L.rBore1 - L.rHub1) + 0.036 * S;
    const spoke1Geo = makeRoundedBox(spoke1Len, 0.044 * S, L.gearD * 0.54, 0.010 * S, 2, 2.5);
    const spoke1Mid = (L.rBore1 + L.rHub1) * 0.5;
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const spoke = makeMesh(`gear_main_spoke_${i + 1}`, spoke1Geo, matPrimary);
        spoke.position.set(Math.cos(a) * spoke1Mid, Math.sin(a) * spoke1Mid, 0);
        spoke.rotation.z = a;
        gear1Offset.add(spoke);
    }
    spoke1Geo.dispose();

    const hub1Geo = makeSteppedBossGeo(L.rHub1, L.rHub1 * 0.84, L.gearD * 1.06);
    const hub1 = markNamedPart(makeMesh('gear_main_hub', hub1Geo, matSecondary));
    hub1.rotation.x = Math.PI * 0.5;
    gear1Offset.add(hub1);

    const rivet1Geo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
    const rRivet1 = (L.rInner1 + L.rBore1) * 0.5;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`gear_main_rivet_${i + 1}`, rivet1Geo, matSecondary);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(Math.cos(a) * rRivet1, Math.sin(a) * rRivet1, L.gearD * 0.5 + 0.008 * S);
        gear1Offset.add(riv);
    }
    rivet1Geo.dispose();

    const glassLensGeo = makeLatheProfile([
        [0, 0],
        [L.rHub1 * 0.72, 0],
        [L.rHub1 * 0.72, 0.012 * S],
        [L.rHub1 * 0.54, 0.026 * S],
        [0, 0.032 * S]
    ], 18);
    const glassLens = makeMesh('gear_main_glass_lens', glassLensGeo, matGlass, false);
    glassLens.rotation.x = Math.PI * 0.5;
    glassLens.position.set(0, 0, L.gearD * 0.53);
    gear1Offset.add(glassLens);

    // 3. Energy Core Pivot inside Main Gear Hub (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.gear1X, L.gear1Y, L.gearD * 0.52], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub1 * 0.42, 0)));
    corePivot.add(makeMesh('gear_core_prism', coreGemGeo, matGlow, false));
    const coreRingGeo = new THREE.TorusGeometry(L.rHub1 * 0.62, 0.008 * S, 6, 20);
    corePivot.add(makeMesh('gear_core_halo_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    // 4. Secondary Counter-Rotating Meshing Pinion (ring_2_pivot -> gear_pinion_offset)
    const spinRatio = -(L.N1 / L.N2);
    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [L.gear2X, L.gear2Y, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: Number((12 * spinRatio).toFixed(2)), spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionPhase = L.meshAng + Math.PI + (Math.PI / L.N2);
    const gear2Offset = makeOffsetGroup(ring2Pivot, 'gear_pinion_offset', { rot: [0, 0, pinionPhase] });

    const cog2Pts = makeCogPoints(L.N2, L.rOuter2, L.rInner2, 0.44);
    const gear2RingGeo = makeBeveledExtrude(cog2Pts, L.pinionD, 0.012 * S, {
        bevelSegments: 3, holes: [makeCircleHole(L.rBore2, 16)]
    });
    const gear2Ring = markNamedPart(makeMesh('gear_pinion_ring', gear2RingGeo, matSecondary));
    gear2Offset.add(gear2Ring);

    const spoke2Len = (L.rBore2 - L.rHub2) + 0.030 * S;
    const spoke2Geo = makeRoundedBox(spoke2Len, 0.034 * S, L.pinionD * 0.56, 0.008 * S, 2, 2.5);
    const spoke2Mid = (L.rBore2 + L.rHub2) * 0.5;
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const spoke = makeMesh(`gear_pinion_spoke_${i + 1}`, spoke2Geo, matSecondary);
        spoke.position.set(Math.cos(a) * spoke2Mid, Math.sin(a) * spoke2Mid, 0);
        spoke.rotation.z = a;
        gear2Offset.add(spoke);
    }
    spoke2Geo.dispose();

    const hub2Geo = makeSteppedBossGeo(L.rHub2, L.rHub2 * 0.80, L.pinionD * 1.08);
    const hub2 = markNamedPart(makeMesh('gear_pinion_hub', hub2Geo, matPrimary));
    hub2.rotation.x = Math.PI * 0.5;
    gear2Offset.add(hub2);

    const rivet2Geo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);
    const rRivet2 = (L.rInner2 + L.rBore2) * 0.5;
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const riv = makeMesh(`gear_pinion_rivet_${i + 1}`, rivet2Geo, matPrimary);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(Math.cos(a) * rRivet2, Math.sin(a) * rRivet2, L.pinionD * 0.5 + 0.007 * S);
        gear2Offset.add(riv);
    }
    rivet2Geo.dispose();

    const pinionGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub2 * 0.36, 0)));
    const pinionGem = makeMesh('gear_pinion_indicator', pinionGemGeo, matGlow, false);
    pinionGem.position.set(0, 0, L.pinionD * 0.56);
    gear2Offset.add(pinionGem);

    // 5. Optional Showcase Pedestal, Stanchions & Telemetry Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'gear_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matChassis
        ));
        plinth.position.set(0, L.plinthH * 0.5, -0.02 * S);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.12 * S, 0.028 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`gear_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSecondary);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, -0.02 * S + sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh(
            'gear_plinth_top_trim',
            makeRoundedBox(L.plinthW * 0.86, 0.018 * S, L.plinthD * 0.80, 0.008 * S, 2, 2.5),
            matSecondary
        );
        plinthTrim.position.set(0, L.plinthH + 0.006 * S, -0.02 * S);
        animGroup.add(plinthTrim);

        // Twin rear support stanchions embedding into plinth and rear gearbox chassis
        const stanchionConfigs = [
            { tag: 'l', x: L.gear1X, topY: L.gear1Y },
            { tag: 'r', x: L.gear2X * 0.88, topY: L.gear2Y - L.rInner2 * 0.25 }
        ];
        for (const st of stanchionConfigs) {
            const stH = (st.topY - L.plinthH) + 0.04 * S;
            const stMesh = makeMesh(
                `gear_plinth_stanchion_${st.tag}`,
                makeRoundedBox(0.088 * S, stH, 0.082 * S, 0.018 * S, 2, 2.5),
                matSecondary
            );
            stMesh.position.set(st.x, L.plinthH + stH * 0.5 - 0.02 * S, L.chassisZ);
            animGroup.add(stMesh);

            const stCollar = makeMesh(
                `gear_stanchion_collar_${st.tag}`,
                makeRoundedBox(0.135 * S, 0.032 * S, 0.13 * S, 0.010 * S, 2, 2.5),
                matPrimary
            );
            stCollar.position.set(st.x, L.plinthH + 0.022 * S, L.chassisZ);
            animGroup.add(stCollar);
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'gear_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matSecondary
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const ratioText = `${L.N1}:${L.N2} MESH`;
        const matPlaque = makeCanvasDecal('mat_gear_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(54, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SYSTEM SYNC', 92, h * 0.36, w - 120);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText(ratioText, 92, h * 0.70, w - 120);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('gear_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const topAnchorY = Math.max(L.gear1Y + L.rOuter1, L.gear2Y + L.rOuter2) + 0.14 * S;
    addSocket('label_anchor', animGroup, [L.midX, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_meshing_gear_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}