// Asset: low_profile_pallet_jack | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'low_profile_pallet_jack',
    name: 'Low Profile Pallet Jack',
    pack: 'warehouse_logistics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_lift'],
    sceneTags: ['pallet_jack', 'lift', 'hydraulic', 'logistics', 'warehouse', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'safety_orange', 'stealth_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 0.20, step: 0.05 },
        handleAngle: { type: 'number', group: 'proportion', default: 0.0, min: -45, max: 45, step: 15 },
        hasReinforcementBars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Yellow Standard', values: { colorway: 'industrial_yellow', accentColor: '', liftHeight: 0.0, handleAngle: 0.0, hasReinforcementBars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Profile Lowered', values: { colorway: 'stealth_gray', accentColor: '', liftHeight: 0.0, handleAngle: -15.0, hasReinforcementBars: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Duty Fully Raised', values: { colorway: 'safety_orange', accentColor: '', liftHeight: 0.20, handleAngle: 15.0, hasReinforcementBars: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Yard Jack', values: { colorway: 'industrial_yellow', accentColor: '#00E5FF', liftHeight: 0.05, handleAngle: 0.0, hasReinforcementBars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raised Heavy Orange', values: { colorway: 'safety_orange', accentColor: '#FF3B6B', liftHeight: 0.15, handleAngle: 30.0, hasReinforcementBars: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_spider_mech', 'golden_steam_turbine_gear', 'golden_patrol_cruiser', 'golden_city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'safety_orange', 'stealth_gray'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 0.20, 0.0);
    const handleAngle = clamp(options.handleAngle, -45.0, 45.0, 0.0);
    const hasReinforcementBars = options.hasReinforcementBars !== undefined ? Boolean(options.hasReinforcementBars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, handleAngle, hasReinforcementBars, nightMode, scale: S });

    const PALETTES = {
        industrial_yellow: { primary: '#E2A92B', metal: '#4A4F58', tires: '#1F2226', glow: '#00FFCC' },
        safety_orange: { primary: '#D25B27', metal: '#3B3F46', tires: '#1A1C1F', glow: '#FF9E2C' },
        stealth_gray: { primary: '#5A626E', metal: '#2D3137', tires: '#15171A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        forkW: 0.16 * S,
        forkH: 0.055 * S,
        forkL: 1.15 * S,
        forkSpacing: 0.38 * S,
        chassisW: 0.62 * S,
        chassisH: 0.45 * S,
        chassisD: 0.38 * S,
        liftY: liftHeight * S,
        rWheelRear: 0.042 * S,
        rWheelFront: 0.09 * S
    });

    const matPrimary = makeMat('mat_jack_primary', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_jack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88 });
    const matTires = makeMat('mat_jack_tires', 'secondary_trim', { color: pal.tires, roughness: 0.85, metalness: 0.05, aoAxis: 'radial_x' });
    const matGlow = makeMat('mat_jack_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jack_primary) matByName.mat_jack_primary.color.set(p.primary);
        if (matByName.mat_jack_metal) matByName.mat_jack_metal.color.set(p.metal);
        if (matByName.mat_jack_tires) matByName.mat_jack_tires.color.set(p.tires);
        if (matByName.mat_jack_beacon) {
            matByName.mat_jack_beacon.color.set(g);
            setDayEmissive(matByName.mat_jack_beacon, g, 0.25);
            setNightEmissive(matByName.mat_jack_beacon, g, 1.4);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis', order: 'XYZ'
    }));

    const hydraulicPivot = markNamedPart(mountPivotAtLocal('hydraulic_pivot', chassisPivot, [0, L.liftY, 0], {
        role: 'elevator', order: 'XYZ', limitsMeters: { y: [0, 0.20 * S] }
    }));

    const frameBase = makeMesh('jack_main_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.024 * S, 2, 2.5)), matPrimary);
    frameBase.position.set(0, L.chassisH * 0.5 + 0.08 * S, -0.15 * S);
    hydraulicPivot.add(frameBase);

    const decalMat = makeCanvasDecal('mat_jack_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11151B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(10, 10, w - 20, 25);
        ctx2d.fillStyle = '#EBEFF4';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('RATED: 2500KG', 20, 95, w - 40);
        ctx2d.font = '24px monospace';
        ctx2d.fillText('L-PROFILE MK-V', 20, 160, w - 40);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w - 60, h - 50, 40, 30);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('jack_safety_label', frameBase, decalMat, [0.18 * S, 0.18 * S], { face: '+z', offsetUV: [0.15 * S, 0.12 * S], surfaceOffset: 0.005 * S, parent: hydraulicPivot });

    const pumpPistonGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.28 * S], [0, 0.28 * S]], 12);
    pumpPistonGeo.rotateX(-Math.PI * 0.5);
    const pumpPiston = makeMesh('jack_hydraulic_pump', pumpPistonGeo, matMetal);
    pumpPiston.position.set(0, 0.08 * S, -0.15 * S);
    hydraulicPivot.add(pumpPiston);
    pumpPistonGeo.dispose();

    const beaconBase = makeMesh('jack_beacon_base', makeLatheProfile([[0.035 * S, 0], [0.035 * S, 0.025 * S], [0.025 * S, 0.035 * S], [0, 0.035 * S]], 8), matMetal);
    beaconBase.position.set(-L.chassisW * 0.38, L.chassisH + 0.08 * S, -0.15 * S);
    const beacon = makeMesh('jack_safety_beacon', new THREE.SphereGeometry(0.028 * S, 8, 8), matGlow, false);
    beacon.position.set(-L.chassisW * 0.38, L.chassisH + 0.125 * S, -0.15 * S);
    hydraulicPivot.add(beaconBase, beacon);

    for (const sgn of [-1, 1]) {
        const forkX = sgn * (L.forkSpacing * 0.5 + L.forkW * 0.5);
        const fork = makeMesh(`jack_fork_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.forkW, L.forkH, L.forkL, 0.012 * S, 1, 2.5)), matPrimary);
        fork.position.set(forkX, L.forkH * 0.5 + L.rWheelRear, L.forkL * 0.5 + L.chassisD * 0.5 - 0.15 * S);
        hydraulicPivot.add(fork);

        if (hasReinforcementBars) {
            const bar = makeMesh(`jack_reinforce_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.024 * S, L.forkL * 0.85, 0.005 * S, 1, 2.5), matMetal);
            bar.position.set(forkX, -L.forkH * 0.25 + L.rWheelRear, L.forkL * 0.45 + L.chassisD * 0.5 - 0.15 * S);
            hydraulicPivot.add(bar);
        }

        const tandemForkWheelHousing = makeMesh(`jack_wheel_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.forkW * 0.85, L.forkH * 1.1, 0.22 * S, 0.005 * S, 1, 2.5), matMetal);
        tandemForkWheelHousing.position.set(forkX, L.rWheelRear * 1.1, L.forkL * 0.88 + L.chassisD * 0.5 - 0.15 * S);
        hydraulicPivot.add(tandemForkWheelHousing);

        const wheelGeo = makeLatheProfile([[0, -0.024 * S], [L.rWheelRear, -0.024 * S], [L.rWheelRear, 0.024 * S], [0, 0.024 * S]], 12);
        wheelGeo.rotateZ(Math.PI * 0.5);

        const wheelFwd = makeMesh(`jack_rear_wheel_${sgn > 0 ? 'l' : 'r'}_fwd`, wheelGeo, matTires);
        wheelFwd.position.set(forkX, L.rWheelRear, L.forkL * 0.84 + L.chassisD * 0.5 - 0.15 * S);
        hydraulicPivot.add(wheelFwd);

        const wheelAft = makeMesh(`jack_rear_wheel_${sgn > 0 ? 'l' : 'r'}_aft`, wheelGeo, matTires);
        wheelAft.position.set(forkX, L.rWheelRear, L.forkL * 0.92 + L.chassisD * 0.5 - 0.15 * S);
        hydraulicPivot.add(wheelAft);
    }

    const steeringPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.rWheelFront, -0.15 * S], {
        role: 'steering', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-80, 80] }
    }));

    const frontWheelGeo = makeLatheProfile([[0, -0.038 * S], [L.rWheelFront, -0.038 * S], [L.rWheelFront, 0.038 * S], [0, 0.038 * S]], 14);
    frontWheelGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const frontWheel = makeMesh(`jack_front_wheel_${sgn > 0 ? 'l' : 'r'}`, frontWheelGeo, matTires);
        frontWheel.position.set(sgn * 0.07 * S, 0, 0);
        steeringPivot.add(frontWheel);
    }
    frontWheelGeo.dispose();

    const axleShaft = makeMesh('jack_front_axle', makeRoundedBox(0.18 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.5), matMetal);
    steeringPivot.add(axleShaft);

    const handleRotPivot = markNamedPart(mountPivotAtLocal('handle_pivot', steeringPivot, [0, L.rWheelFront * 1.5, 0], {
        role: 'lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));

    const handleOffset = makeOffsetGroup(handleRotPivot, 'handle_offset', { rot: [0, 0, handleAngle * Math.PI / 180] });

    const drawbarStem = makeMesh('jack_handle_stem', makeRoundedBox(0.045 * S, 0.82 * S, 0.045 * S, 0.010 * S, 1, 2.5), matMetal);
    drawbarStem.position.set(0, 0.41 * S, 0);
    handleOffset.add(drawbarStem);

    const handleGripRim = new THREE.TorusGeometry(0.12 * S, 0.02 * S, 8, 14);
    const gripPart = makeMesh('jack_handle_grip_loop', handleGripRim, matPrimary);
    gripPart.position.set(0, 0.82 * S, 0);
    handleOffset.add(gripPart);
    handleGripRim.dispose();

    const crossbar = makeMesh('jack_handle_crossbar', makeRoundedBox(0.18 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
    crossbar.position.set(0, 0.76 * S, 0);
    handleOffset.add(crossbar);

    addSocket('port_a', chassisPivot, [0, L.chassisH * 0.8, -0.32 * S], [0, 0, 0], { accepts: ['tool'] });
    addAutoCollider(chassisPivot, { name: 'col_jack_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}