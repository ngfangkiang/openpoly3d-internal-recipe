// Asset: rocket_reaction_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Aerospace attitude-control flywheel with recessed electromagnetic stator, vacuum shroud & telemetry module.

export const meta = {
    id: 'rocket_reaction_wheel',
    name: 'Rocket Reaction Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rocket', 'reaction_wheel', 'spacecraft', 'gyroscope', 'flywheel', 'space', 'machinery', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_gold', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasProtectiveDome: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Flight Unit',
            values: { colorway: 'orbital_white', accentColor: '', spokeCount: 6, hasProtectiveDome: true, hasTelemetryModule: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Core Rotor',
            values: { colorway: 'deep_space_slate', accentColor: '', spokeCount: 4, hasProtectiveDome: false, hasTelemetryModule: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Spoke Gold Gyro',
            values: { colorway: 'titanium_gold', accentColor: '', spokeCount: 8, hasProtectiveDome: true, hasTelemetryModule: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', spokeCount: 6, hasProtectiveDome: true, hasTelemetryModule: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed 5-Spoke Bench Unit',
            values: { colorway: 'titanium_gold', accentColor: '#FF9E2C', spokeCount: 5, hasProtectiveDome: false, hasTelemetryModule: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_star_tracker', 'rcs_thruster_quad', 'cryo_fuel_turbopump', 'satellite_solar_drive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_gold', 'deep_space_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasProtectiveDome = options.hasProtectiveDome !== undefined ? Boolean(options.hasProtectiveDome) : true;
    const hasTelemetryModule = options.hasTelemetryModule !== undefined ? Boolean(options.hasTelemetryModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasProtectiveDome, hasTelemetryModule, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', trim: '#363E4B', flywheel: '#D4A24C', copper: '#C87838', steel: '#C2CDD8', base: '#242933', glow: '#00E5FF' },
        titanium_gold: { housing: '#4A5362', trim: '#282E38', flywheel: '#DFB054', copper: '#C46D32', steel: '#D0D8E2', base: '#1E222B', glow: '#FF9E2C' },
        deep_space_slate: { housing: '#343D4D', trim: '#222833', flywheel: '#B8C4D0', copper: '#D48842', steel: '#DCE4EC', base: '#1A1E26', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spokeCount,
        hasProtectiveDome,
        hasTelemetryModule,
        rBase: 0.68 * S,
        baseH: 0.14 * S,
        rDrum: 0.56 * S,
        rCavity: 0.48 * S,
        drumH: 0.42 * S,
        cavityFloorY: 0.24 * S,
        drumTopY: 0.56 * S,
        rotorY: 0.44 * S,
        rFlywheelOuter: 0.43 * S,
        rFlywheelInner: 0.31 * S,
        flywheelH: 0.12 * S,
        rHub: 0.135 * S,
        hubH: 0.18 * S,
        rDome: 0.53 * S,
        domeH: 0.30 * S,
        rGauge: 0.095 * S,
        flangeY: 0.34 * S,
        telemX: 0.72 * S,
        telemY: 0.38 * S,
        telemZ: 0.10 * S,
        telemW: 0.28 * S,
        telemH: 0.30 * S,
        telemD: 0.22 * S,
        telemRecess: 0.026 * S
    });

    const matBase = makeMat('mat_rw_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matHousing = makeMat('mat_rw_housing', 'primary_surface', { color: pal.housing, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_rw_trim', 'secondary_trim', { color: pal.trim, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.64, microKind: 'carbon_weave' });
    const matFlywheel = makeMat('mat_rw_flywheel', 'metal_hardware', { color: pal.flywheel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRotorSteel = makeMat('mat_rw_rotor_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matHardware = makeMat('mat_rw_hardware', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_rw_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'knurled_grip' });
    const matGlass = makeMat('mat_rw_glass', 'glass_clear', {
        color: '#9CD8F6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matGlow = makeMat('mat_rw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rw_base) matByName.mat_rw_base.color.set(p.base);
        if (matByName.mat_rw_housing) matByName.mat_rw_housing.color.set(p.housing);
        if (matByName.mat_rw_trim) matByName.mat_rw_trim.color.set(p.trim);
        if (matByName.mat_rw_flywheel) matByName.mat_rw_flywheel.color.set(p.flywheel);
        if (matByName.mat_rw_rotor_steel) matByName.mat_rw_rotor_steel.color.set(p.steel);
        if (matByName.mat_rw_hardware) matByName.mat_rw_hardware.color.set(p.steel);
        if (matByName.mat_rw_copper) matByName.mat_rw_copper.color.set(p.copper);
        if (matByName.mat_rw_glow) {
            matByName.mat_rw_glow.color.set(g);
            setDayEmissive(matByName.mat_rw_glow, g, 0.30);
            setNightEmissive(matByName.mat_rw_glow, g, 1.55);
        }
    });

    // 1. Vibration-Isolated Spacecraft Mounting Plinth
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.52],
        [L.rBase * 0.94, L.baseH * 0.72],
        [L.rDrum * 1.07, L.baseH * 0.78],
        [L.rDrum * 1.05, L.baseH],
        [0, L.baseH]
    ], lodSeg(28, 18));
    const plinthMesh = markNamedPart(makeMesh('rw_plinth_base', bakeConvexEdgeHighlight(plinthGeo), matBase));
    animGroup.add(plinthMesh);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.baseH * 0.76, 0.24 * S, 0.022 * S, 2, 2.5));
    const damperGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.056 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang) * (L.rBase * 0.92);
        const cz = Math.sin(ang) * (L.rBase * 0.92);
        const lug = makeMesh(`rw_mount_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(cx, L.baseH * 0.42, cz);
        lug.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(lug);

        const damper = makeMesh(`rw_damper_${i + 1}`, damperGeo, matBase);
        damper.position.set(Math.cos(ang) * (L.rBase * 0.98), L.baseH * 0.78, Math.sin(ang) * (L.rBase * 0.98));
        animGroup.add(damper);

        const bolt = makeMesh(`rw_lug_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.98), L.baseH * 0.78 + 0.052 * S, Math.sin(ang) * (L.rBase * 0.98));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    lugGeo.dispose();
    damperGeo.dispose();
    boltGeo.dispose();

    // 2. Recessed Aerospace Stator Drum & Cooling Fins
    const drumGeo = makeLatheProfile([
        [0, L.baseH - 0.015 * S],
        [L.rDrum * 1.02, L.baseH - 0.015 * S],
        [L.rDrum * 1.02, L.baseH + 0.05 * S],
        [L.rDrum, L.baseH + 0.07 * S],
        [L.rDrum, L.drumTopY - 0.04 * S],
        [L.rDrum * 0.97, L.drumTopY],
        [L.rCavity + 0.012 * S, L.drumTopY],
        [L.rCavity, L.drumTopY - 0.025 * S],
        [L.rCavity, L.cavityFloorY + 0.02 * S],
        [L.rCavity - 0.03 * S, L.cavityFloorY],
        [0, L.cavityFloorY]
    ], lodSeg(32, 20));
    const drumMesh = markNamedPart(makeMesh('rw_stator_drum', bakeConvexEdgeHighlight(drumGeo), matHousing));
    animGroup.add(drumMesh);

    const spindleGeo = makeLatheProfile([
        [0, L.cavityFloorY - 0.015 * S],
        [0.145 * S, L.cavityFloorY - 0.015 * S],
        [0.145 * S, L.cavityFloorY + 0.05 * S],
        [0.092 * S, L.cavityFloorY + 0.08 * S],
        [0.092 * S, L.rotorY + 0.04 * S],
        [0, L.rotorY + 0.04 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('rw_stator_spindle', spindleGeo, matTrim));

    // Cooling ribs around outer stator (skipping front gauge & side ports)
    const ribGeo = makeRoundedBox(0.052 * S, L.drumH * 0.72, 0.075 * S, 0.012 * S, 1, 2.5);
    const ribAnglesDeg = [35, 58, 122, 145, -145, -122, -58, -35];
    for (let i = 0; i < ribAnglesDeg.length; i++) {
        const rad = (ribAnglesDeg[i] * Math.PI) / 180;
        const rib = makeMesh(`rw_cooling_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.sin(rad) * (L.rDrum + 0.012 * S), L.baseH + L.drumH * 0.48, Math.cos(rad) * (L.rDrum + 0.012 * S));
        rib.rotation.y = rad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Stationary Electromagnetic Stator Coils inside the recessed cavity
    const coilCoreGeo = makeRoundedBox(0.088 * S, 0.085 * S, 0.135 * S, 0.014 * S, 1, 2.5);
    const coilWrapGeo = makeRoundedBox(0.112 * S, 0.072 * S, 0.095 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
        const rCoilPos = 0.22 * S;
        const cx = Math.sin(ang) * rCoilPos;
        const cz = Math.cos(ang) * rCoilPos;
        const core = makeMesh(`rw_stator_core_${i + 1}`, coilCoreGeo, matTrim);
        core.position.set(cx, L.cavityFloorY + 0.045 * S, cz);
        core.rotation.y = ang;
        animGroup.add(core);

        const wrap = makeMesh(`rw_stator_coil_${i + 1}`, coilWrapGeo, matCopper);
        wrap.position.set(cx, L.cavityFloorY + 0.048 * S, cz);
        wrap.rotation.y = ang;
        animGroup.add(wrap);
    }
    coilCoreGeo.dispose();
    coilWrapGeo.dispose();

    // Front (+Z) Torque / RPM Gauge Pod & Stencil
    const frontBezel = markNamedPart(makeMesh(
        'rw_front_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.25 * S, 0.08 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    frontBezel.position.set(0, L.baseH + L.drumH * 0.50, L.rDrum + 0.012 * S);
    animGroup.add(frontBezel);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.06, 0], [L.rGauge * 1.06, 0.036 * S], [L.rGauge * 0.96, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(20, 14));
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('rw_gauge_housing', gaugeGeo, matHardware));
    gaugeHousing.position.set(0, L.baseH + L.drumH * 0.50, L.rDrum + 0.042 * S);
    animGroup.add(gaugeHousing);

    const matGaugeDecal = makeCanvasDecal('mat_rw_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.80, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM x1K', w * 0.5, h * 0.78, w * 0.66);
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rw_gauge_decal', gaugeHousing, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) Heat-Exchanger Manifold & Braided Power Umbilical (back_34 detail)
    const rearManifold = markNamedPart(makeMesh(
        'rw_rear_manifold',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.38 * S, 0.24 * S, 0.085 * S, 0.028 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' })),
        matTrim
    ));
    rearManifold.position.set(0, L.baseH + L.drumH * 0.48, -(L.rDrum + 0.028 * S));
    animGroup.add(rearManifold);

    const rearConduitGeo = makeTaperedTube([
        [-0.12 * S, L.baseH + 0.14 * S, -(L.rDrum + 0.05 * S)],
        [-0.15 * S, L.baseH + 0.08 * S, -(L.rDrum + 0.11 * S)],
        [0.0, L.baseH + 0.05 * S, -(L.rDrum + 0.12 * S)],
        [0.15 * S, L.baseH + 0.08 * S, -(L.rDrum + 0.11 * S)],
        [0.12 * S, L.baseH + 0.14 * S, -(L.rDrum + 0.05 * S)]
    ], 0.022 * S, lodSeg(14, 10), lodSeg(8, 6));
    animGroup.add(makeMesh('rw_rear_conduit', rearConduitGeo, matCopper));

    // Left & Right Cryo/Power Umbilical Pipe Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.086 * S, 0.038 * S], [0.086 * S, 0.125 * S], [0.055 * S, 0.125 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`rw_pipe_flange_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matHardware));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDrum - 0.015 * S), L.flangeY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Hall-effect optical sensor LED indicator on stator rim
    const rimLed = makeMesh('rw_core_status_led', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    rimLed.position.set(0, L.drumTopY + 0.008 * S, L.rDrum * 0.92);
    animGroup.add(rimLed);

    // 3. Concentric High-Inertia Spinning Flywheel Assembly (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringSeg = lodSeg(28, 18);
    const outerRingPts = [];
    const innerHolePts = [];
    for (let i = 0; i < ringSeg; i++) {
        const aOut = (i / ringSeg) * Math.PI * 2;
        outerRingPts.push([Math.cos(aOut) * L.rFlywheelOuter, Math.sin(aOut) * L.rFlywheelOuter]);
        const aIn = -(i / ringSeg) * Math.PI * 2;
        innerHolePts.push([Math.cos(aIn) * L.rFlywheelInner, Math.sin(aIn) * L.rFlywheelInner]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.flywheelH, 0.014 * S, {
        axis: 'y', holes: [innerHolePts], bevelSegments: 2
    }));
    rotorPivot.add(markNamedPart(makeMesh('rw_flywheel_rim', rimGeo, matFlywheel)));

    const hubGeo = makeLatheProfile([
        [0, -L.hubH * 0.44],
        [L.rHub, -L.hubH * 0.44],
        [L.rHub, L.hubH * 0.24],
        [L.rHub * 0.84, L.hubH * 0.44],
        [L.rHub * 0.72, L.hubH * 0.56],
        [0, L.hubH * 0.56]
    ], lodSeg(22, 14));
    const hubMesh = markNamedPart(makeMesh('rw_flywheel_hub', bakeConvexEdgeHighlight(hubGeo), matRotorSteel));
    rotorPivot.add(hubMesh);

    const matEncoderDecal = makeCanvasDecal('mat_rw_encoder_cap', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        for (let s = 0; s < 12; s++) {
            ctx2d.fillStyle = s % 2 === 0 ? '#DCE4EC' : '#2A313D';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, (s * Math.PI) / 6, ((s + 1) * Math.PI) / 6);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181D26';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rw_hub_cap_decal', hubMesh, matEncoderDecal, [L.rHub * 1.32, L.rHub * 1.32], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const spokeSpan = (L.rFlywheelInner - L.rHub) + 0.055 * S;
    const spokeMidR = (L.rHub + L.rFlywheelInner) * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, spokeSpan, 0.010 * S, 1, 2.5));
    const weightGeo = makeRoundedBox(0.088 * S, L.flywheelH * 0.62, 0.052 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i * Math.PI * 2) / L.spokeCount;
        const spoke = makeMesh(`rw_spoke_${i + 1}`, spokeGeo, matRotorSteel);
        spoke.position.set(Math.sin(ang) * spokeMidR, 0, Math.cos(ang) * spokeMidR);
        spoke.rotation.y = ang;
        rotorPivot.add(spoke);

        const weight = makeMesh(`rw_rim_weight_${i + 1}`, weightGeo, matFlywheel);
        const rWeightPos = L.rFlywheelOuter - 0.012 * S;
        weight.position.set(Math.sin(ang) * rWeightPos, 0.025 * S, Math.cos(ang) * rWeightPos);
        weight.rotation.y = ang;
        rotorPivot.add(weight);
    }
    spokeGeo.dispose();
    weightGeo.dispose();

    // 4. Optional Vacuum Protective Shroud Dome (structure knob)
    if (L.hasProtectiveDome) {
        const clampRingGeo = new THREE.TorusGeometry(L.rDome + 0.012 * S, 0.024 * S, 8, lodSeg(28, 18));
        clampRingGeo.rotateX(Math.PI * 0.5);
        const clampRing = markNamedPart(makeMesh('rw_dome_clamp_ring', clampRingGeo, matTrim));
        clampRing.position.set(0, L.drumTopY + 0.006 * S, 0);
        animGroup.add(clampRing);

        const domePts = [];
        const domeSteps = 10;
        for (let k = 0; k <= domeSteps; k++) {
            const t = k / domeSteps;
            const phi = t * Math.PI * 0.5;
            const r = Math.cos(phi) * L.rDome;
            const y = Math.sin(phi) * L.domeH;
            domePts.push([k === domeSteps ? 0 : r, y]);
        }
        const domeGeo = makeLatheProfile(domePts, lodSeg(28, 18));
        const domeMesh = markNamedPart(makeMesh('rw_vacuum_dome', domeGeo, matGlass, false));
        domeMesh.position.set(0, L.drumTopY + 0.004 * S, 0);
        animGroup.add(domeMesh);

        const valveCapGeo = makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]
        ], lodSeg(16, 12));
        const valveCap = markNamedPart(makeMesh('rw_dome_relief_valve', bakeConvexEdgeHighlight(valveCapGeo), matHardware));
        valveCap.position.set(0, L.drumTopY + L.domeH - 0.012 * S, 0);
        animGroup.add(valveCap);

        const latchGeo = makeRoundedBox(0.056 * S, 0.064 * S, 0.064 * S, 0.010 * S, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
            const latch = makeMesh(`rw_dome_latch_${i + 1}`, latchGeo, matHardware);
            latch.position.set(Math.sin(ang) * (L.rDome + 0.025 * S), L.drumTopY + 0.002 * S, Math.cos(ang) * (L.rDome + 0.025 * S));
            latch.rotation.y = ang;
            animGroup.add(latch);
        }
        latchGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const ang = (r * Math.PI * 2) / 3 + Math.PI / 6;
            const ribCurvePts = [];
            for (let s = 0; s <= 5; s++) {
                const phi = (s / 5) * Math.PI * 0.45;
                const rr = Math.cos(phi) * (L.rDome + 0.014 * S);
                const yy = L.drumTopY + 0.006 * S + Math.sin(phi) * (L.domeH + 0.008 * S);
                ribCurvePts.push([Math.sin(ang) * rr, yy, Math.cos(ang) * rr]);
            }
            const archGeo = makeTaperedTube(ribCurvePts, 0.016 * S, lodSeg(10, 8), lodSeg(6, 6));
            animGroup.add(makeMesh(`rw_dome_rib_${r + 1}`, archGeo, matTrim));
        }
    }

    // 5. Optional Side Telemetry & Torque Controller Module (structure knob + macro asymmetry)
    let telemGroup = null;
    if (L.hasTelemetryModule) {
        telemGroup = markNamedPart(makeMesh(
            'rw_telemetry_box',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.telemW, L.telemH, L.telemD, 0.028 * S, L.telemRecess, 0.012 * S, { upAxis: '+z' })),
            matHousing
        ));
        telemGroup.position.set(L.telemX, L.telemY, L.telemZ);
        animGroup.add(telemGroup);

        const stanchion = makeMesh(
            'rw_telemetry_stanchion',
            makeRoundedBox(0.18 * S, L.telemY - L.baseH * 0.45, 0.14 * S, 0.016 * S, 1, 2.5),
            matTrim
        );
        stanchion.position.set(L.telemX - 0.04 * S, (L.baseH * 0.5 + L.telemY) * 0.5, L.telemZ);
        animGroup.add(stanchion);

        const bridgeArm = makeMesh(
            'rw_telemetry_bridge',
            makeRoundedBox(0.24 * S, 0.10 * S, 0.12 * S, 0.014 * S, 1, 2.5),
            matTrim
        );
        bridgeArm.position.set(L.rDrum + 0.06 * S, L.telemY - 0.02 * S, L.telemZ);
        animGroup.add(bridgeArm);

        const cableGeo = makeTaperedTube([
            [L.telemX - 0.06 * S, L.telemY - 0.12 * S, L.telemZ - 0.08 * S],
            [L.telemX - 0.09 * S, L.telemY - 0.16 * S, L.telemZ - 0.17 * S],
            [L.rDrum - 0.02 * S, L.telemY - 0.10 * S, L.telemZ - 0.14 * S]
        ], 0.020 * S, lodSeg(12, 8), lodSeg(8, 6));
        animGroup.add(makeMesh('rw_telemetry_cable', cableGeo, matCopper));

        const beaconCollar = makeMesh(
            'rw_beacon_collar',
            makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.028 * S], [0.038 * S, 0.044 * S], [0, 0.044 * S]], lodSeg(12, 8)),
            matTrim
        );
        beaconCollar.position.set(L.telemX + 0.05 * S, L.telemY + L.telemH * 0.5 - 0.008 * S, L.telemZ);
        animGroup.add(beaconCollar);

        const beaconDome = markNamedPart(makeMesh('rw_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false));
        beaconDome.position.set(L.telemX + 0.05 * S, L.telemY + L.telemH * 0.5 + 0.052 * S, L.telemZ);
        animGroup.add(beaconDome);

        const matTelemScreen = makeCanvasDecal('mat_rw_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('RW-01 SYNC', 24, 52, w - 48);
            ctx2d.fillStyle = '#9BB2C8';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('TORQ: 0.42 Nm', 24, 96, w - 48);
            ctx2d.fillText('BIAS: +3.8 kRPM', 24, 130, w - 48);
            const bars = [0.55, 0.82, 0.68, 0.92, 0.74, 0.88];
            for (let b = 0; b < bars.length; b++) {
                const bh = bars[b] * 72;
                ctx2d.fillStyle = b === 3 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(26 + b * 34, h - 26 - bh, 22, bh);
            }
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('rw_telemetry_screen', telemGroup, matTelemScreen, [L.telemW * 0.72, L.telemH * 0.62], {
            face: '+z', insideRecess: true, recessDepth: L.telemRecess, surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDrum + 0.11 * S), L.flangeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.11 * S, L.flangeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, drumMesh, rotorPivot], { name: 'col_rw_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (telemGroup) {
        addAutoCollider(telemGroup, { name: 'col_rw_telemetry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}