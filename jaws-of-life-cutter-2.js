// Asset: jaws_of_life_cutter | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Blueprint: A stylized, high-fidelity hydraulic rescue cutter with massive dual cutting blades, 
// a heavy-duty cylindrical actuator housing, a wrap-around handle, and safety decals/indicator beacons.

export const meta = {
    id: 'jaws_of_life_cutter',
    name: 'Jaws of Life Cutter',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'power_tools'],
    sceneTags: ['rescue', 'hydraulic', 'cutter', 'jaws_of_life', 'emergency', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'hazard_yellow', 'tactical_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeOpeningDeg: { type: 'number', group: 'proportion', default: 28, min: 0, max: 45, step: 5 },
        hasGuardShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Orange Standard', values: { colorway: 'rescue_orange', accentColor: '', bladeOpeningDeg: 28, hasGuardShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Closed Tactical', values: { colorway: 'tactical_charcoal', accentColor: '', bladeOpeningDeg: 0, hasGuardShield: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Wide Rescue', values: { colorway: 'rescue_orange', accentColor: '', bladeOpeningDeg: 45, hasGuardShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Night Beacon', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', bladeOpeningDeg: 22, hasGuardShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Stripped Cutter', values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', bladeOpeningDeg: 35, hasGuardShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'golden_patrol_cruiser', 'golden_spider_mech', 'golden_dungeon_arch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options & clamp values safely
    const colorway = pick(options.colorway, ['rescue_orange', 'hazard_yellow', 'tactical_charcoal'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeOpeningDeg = clamp(options.bladeOpeningDeg, 0, 45, 28);
    const hasGuardShield = options.hasGuardShield !== undefined ? Boolean(options.hasGuardShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeOpeningDeg, hasGuardShield, nightMode, scale: S });

    // Design-approved rescue colorways
    const PALETTES = {
        rescue_orange: { housing: '#C93B4B', metal: '#B8C4D0', frame: '#2E333B', glow: '#FF9E2C' },
        hazard_yellow: { housing: '#D4A24C', metal: '#3A414A', frame: '#20242C', glow: '#FF3B6B' },
        tactical_charcoal: { housing: '#3A414A', metal: '#8FD3F4', frame: '#181C24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration scaled linearly
    const L = strictLayout({
        S,
        baseH: 0.22 * S,
        cylinderL: 0.65 * S,
        cylinderR: 0.16 * S,
        jawOffsetZ: 0.35 * S,
        handleW: 0.32 * S
    });

    // Material setups keeping PBR roughness spreads >= 0.24
    const matHousing = makeMat('mat_cutter_housing', 'metal_hardware', { color: pal.housing, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_cutter_steel', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matFrame = makeMat('mat_cutter_frame', 'metal_hardware', { color: pal.frame, roughness: 0.72, metalness: 0.12 });
    const matBeacon = makeMat('mat_cutter_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_housing) matByName.mat_cutter_housing.color.set(p.housing);
        if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.metal);
        if (matByName.mat_cutter_beacon) {
            matByName.mat_cutter_beacon.color.set(g);
            setDayEmissive(matByName.mat_cutter_beacon, g, 0.2);
            setNightEmissive(matByName.mat_cutter_beacon, g, 1.6);
        }
    });

    // 1. Base Stand / Mounting Plinth (Ground-safe structure)
    const baseSlab = markNamedPart(makeMesh('cutter_base_plinth', makeRoundedBox(0.42 * S, L.baseH, 0.56 * S, 0.03 * S, 2, 2.5), matFrame));
    baseSlab.position.set(0, L.baseH * 0.5, -0.15 * S);
    animGroup.add(baseSlab);

    // 2. Main Hydraulic Cylinder Housing (Rotary center target)
    const cylCenterY = L.baseH + L.cylinderR;
    const cylGeo = makeLatheProfile([
        [0, -L.cylinderL * 0.5],
        [L.cylinderR * 0.9, -L.cylinderL * 0.5],
        [L.cylinderR, -L.cylinderL * 0.3],
        [L.cylinderR, L.cylinderL * 0.3],
        [L.cylinderR * 0.8, L.cylinderL * 0.5],
        [0, L.cylinderL * 0.5]
    ], 16);
    cylGeo.rotateX(Math.PI * 0.5); // Align Z-forward

    const mainCylinder = markNamedPart(makeMesh('cutter_hydraulic_cylinder', bakeConvexEdgeHighlight(cylGeo), matHousing));
    mainCylinder.position.set(0, cylCenterY, -0.05 * S);
    animGroup.add(mainCylinder);

    // 3. Pressure/Fluid Gauges Decal
    const matGauge = makeCanvasDecal('mat_cutter_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.8, Math.PI * 1.5); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('cutter_pressure_dial', mainCylinder, matGauge, [0.12 * S, 0.12 * S], { face: '+z', offsetUV: [-0.08 * S, 0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Heavy-duty Guard Shield
    if (hasGuardShield) {
        const shieldGeo = makeRoundedBox(0.42 * S, 0.14 * S, 0.26 * S, 0.02 * S, 2, 2.5);
        const shield = makeMesh('cutter_guard_shield', bakeConvexEdgeHighlight(shieldGeo), matFrame);
        shield.position.set(0, cylCenterY + L.cylinderR * 0.6, L.cylinderL * 0.15);
        animGroup.add(shield);
    }

    // 5. Dual Jaws and Cutting Blades (Hinged Pivot System)
    const bladeYRad = 0.38 * S;
    const bladeThickness = 0.045 * S;
    const bladeCurvePts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.08 * S, 0.05 * S),
        new THREE.Vector2(0.16 * S, 0.12 * S),
        new THREE.Vector2(0.24 * S, 0.24 * S),
        new THREE.Vector2(0.30 * S, 0.38 * S),
        new THREE.Vector2(0.18 * S, 0.40 * S),
        new THREE.Vector2(0.06 * S, 0.28 * S),
        new THREE.Vector2(-0.02 * S, 0.12 * S)
    ];

    const bladeShape = new THREE.Shape(bladeCurvePts);
    const extrudeSettings = { depth: bladeThickness, bevelEnabled: true, bevelThickness: 0.008 * S, bevelSize: 0.008 * S, bevelSegments: 1 };
    const leftBladeGeo = new THREE.ExtrudeGeometry(bladeShape, extrudeSettings);
    leftBladeGeo.center();

    const radToOpen = THREE.MathUtils.degToRad(bladeOpeningDeg);

    // Left Jaw Assembly
    const jawLeftPivot = markNamedPart(mountPivotAtLocal('jaw_left_pivot', animGroup, [0, cylCenterY, L.jawOffsetZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 45] }
    }));
    const leftOffsetGroup = makeOffsetGroup(jawLeftPivot, 'jaw_left_offset', { rot: [0, 0, radToOpen] });
    const leftBladeMesh = makeMesh('cutter_blade_left', leftBladeGeo, matMetal);
    leftBladeMesh.position.set(-0.10 * S, 0.16 * S, 0);
    leftBladeMesh.rotation.z = Math.PI * 0.08;
    leftOffsetGroup.add(leftBladeMesh);

    // Right Jaw Assembly (Symmetric reflection)
    const rightBladeGeo = leftBladeGeo.clone();
    rightBladeGeo.scale(-1, 1, 1); // Flip x axis

    const jawRightPivot = markNamedPart(mountPivotAtLocal('jaw_right_pivot', animGroup, [0, cylCenterY, L.jawOffsetZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 0] }
    }));
    const rightOffsetGroup = makeOffsetGroup(jawRightPivot, 'jaw_right_offset', { rot: [0, 0, -radToOpen] });
    const rightBladeMesh = makeMesh('cutter_blade_right', rightBladeGeo, matMetal);
    rightBladeMesh.position.set(0.10 * S, 0.16 * S, 0);
    rightBladeMesh.rotation.z = -Math.PI * 0.08;
    rightOffsetGroup.add(rightBladeMesh);

    // 6. Wrap-around Heavy Control Handle (Protects the rear of the tool)
    const handleBarGeo = new THREE.TorusGeometry(L.handleW, 0.024 * S, 8, 16, Math.PI);
    const handleBar = makeMesh('cutter_handle_bar', handleBarGeo, matFrame);
    handleBar.rotation.x = Math.PI * 0.5;
    handleBar.position.set(0, cylCenterY, -L.cylinderL * 0.35);
    animGroup.add(handleBar);

    const handleBaseLGeo = makeRoundedBox(0.04 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const support = makeMesh(`cutter_handle_support_${sgn > 0 ? 'l' : 'r'}`, handleBaseLGeo, matHousing);
        support.position.set(sgn * L.handleW, cylCenterY - 0.10 * S, -L.cylinderL * 0.35);
        animGroup.add(support);
    }

    // 7. Status Beacon & Warning Indicators
    const beaconBase = makeMesh('cutter_beacon_base', makeLatheProfile([[0.05 * S, 0], [0.05 * S, 0.03 * S], [0.035 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconBase.position.set(0, cylCenterY + L.cylinderR, -L.cylinderL * 0.25);
    const beacon = makeMesh('cutter_status_beacon', new THREE.SphereGeometry(0.04 * S, 10, 8), matBeacon, false);
    beacon.position.set(0, cylCenterY + L.cylinderR + 0.06 * S, -L.cylinderL * 0.25);
    animGroup.add(beaconBase, beacon);

    // Clean up temporary geometries
    handleBarGeo.dispose();
    handleBaseLGeo.dispose();
    leftBladeGeo.dispose();
    rightBladeGeo.dispose();
    cylGeo.dispose();

    // Sockets & Colliders for physical compliance
    addSocket('port_hydraulic_in', animGroup, [0, cylCenterY - 0.08 * S, -L.cylinderL * 0.52 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_cutter_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}