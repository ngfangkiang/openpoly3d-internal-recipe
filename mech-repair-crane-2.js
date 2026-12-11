// Asset: mech_repair_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Articulated 360° Mech Hangar Repair Crane with coupled hydraulic pistons, winch, grapple & telemetry console

export const meta = {
    id: 'mech_repair_crane',
    name: 'Mech Repair Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'mech_service_crane', 'pipe_ports'],
    sceneTags: ['crane', 'mech', 'repair', 'hangar', 'industrial', 'machinery', 'robotic_arm', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'hangar_slate', 'gundam_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasWelderRig: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Bay Crane', values: { colorway: 'hazard_amber', accentColor: '', boomLength: 1.0, hasWelderRig: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hoist Unit', values: { colorway: 'hangar_slate', accentColor: '', boomLength: 0.85, hasWelderRig: false, hasTelemetryConsole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titan Gantry', values: { colorway: 'gundam_white', accentColor: '', boomLength: 1.2, hasWelderRig: true, hasTelemetryConsole: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Diagnostic', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', boomLength: 1.05, hasWelderRig: true, hasTelemetryConsole: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slate Heavy Lifter', values: { colorway: 'hangar_slate', accentColor: '#FF9E2C', boomLength: 1.1, hasWelderRig: false, hasTelemetryConsole: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_gantry_scaffold', 'hydraulic_coolant_manifold', 'hangar_ammo_loader_bot', 'heavy_mech_bay_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'hangar_slate', 'gundam_white'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.2, 1.0);
    const hasWelderRig = options.hasWelderRig !== undefined ? Boolean(options.hasWelderRig) : true;
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasWelderRig, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { primary: '#E09A2B', trim: '#2E343E', frame: '#3D4552', gear: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        hangar_slate: { primary: '#4F5D6E', trim: '#252B33', frame: '#3A414A', gear: '#B8C4D0', base: '#20242C', glow: '#00E5FF' },
        gundam_white: { primary: '#DCE4EC', trim: '#2F5FA8', frame: '#3E4652', gear: '#D4A24C', base: '#262B34', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomLength,
        baseW: 1.56 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        rPedestal: 0.52 * S,
        pedestalH: 0.32 * S,
        slewY: 0.54 * S,
        rSlew: 0.56 * S,
        deckW: 0.96 * S,
        deckH: 0.22 * S,
        deckD: 1.22 * S,
        boomPivotY: 0.52 * S,
        boomPivotZ: 0.14 * S,
        boomLen: 1.65 * S * boomLength,
        jibLen: 1.18 * S * boomLength,
        boomPitchRad: -0.62,
        jibPitchRad: 0.85,
        clawCompRad: -0.23,
        clawDrop: 0.58 * S,
        rDrum: 0.15 * S,
        rSheave: 0.11 * S,
        rGauge: 0.11 * S,
        rBeacon: 0.065 * S,
        pipeY: 0.36 * S,
        consoleX: 1.12 * S,
        consoleZ: 0.72 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.58, microKind: 'metal'
    });
    const matFrame = makeMat('mat_crane_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGearX = makeMat('mat_crane_gear_x', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSlewY = makeMat('mat_crane_slew_y', 'metal_hardware', {
        color: pal.gear, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A229';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - h * 0.65 + 22, h); ctx2d.lineTo(i - h * 0.65, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.26, w * 0.72, h * 0.48);
        ctx2d.strokeStyle = '#E6A229';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.14, h * 0.26, w * 0.72, h * 0.48);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH BAY 04', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#9EB2C8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matConsoleScreen = makeCanvasDecal('mat_crane_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 3;
        for (let gx = 32; gx < w; gx += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 24, w * 0.44, h - 48);
        ctx2d.beginPath();
        ctx2d.arc(24 + w * 0.22, h * 0.38, 34, 0, Math.PI * 2);
        ctx2d.moveTo(24 + w * 0.22, h * 0.38 + 34); ctx2d.lineTo(24 + w * 0.22, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CRANE SYNC', w * 0.52, h * 0.28, w * 0.42);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillText('HYD: 98.4%', w * 0.52, h * 0.52, w * 0.42);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.fillText('LOAD: OK', w * 0.52, h * 0.76, w * 0.42);
    }, {
        width: 384, height: 256, transparent: false,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_gear_x) matByName.mat_crane_gear_x.color.set(p.gear);
        if (matByName.mat_crane_slew_y) matByName.mat_crane_slew_y.color.set(p.gear);
        if (matByName.mat_crane_base) matByName.mat_crane_base.color.set(p.base);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
        if (matByName.mat_crane_gauge) {
            setDayEmissive(matByName.mat_crane_gauge, g, 0.22);
            setNightEmissive(matByName.mat_crane_gauge, g, 1.25);
        }
        if (matByName.mat_crane_console_ui) {
            setNightEmissive(matByName.mat_crane_console_ui, g, 1.35);
        }
    });

    // ---- 1. Static Plinth, Outriggers, Slew Pedestal & Pipe Ports ----
    const baseSlab = markNamedPart(makeMesh(
        'crane_anchor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.55)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const outriggerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`crane_outrigger_${tag}`, outriggerPadGeo, matFrame);
            pad.position.set(sx * 0.74 * S, 0.07 * S, sz * 0.74 * S);
            pad.rotation.y = Math.atan2(sx, sz);
            animGroup.add(pad);

            const strut = makeStrutBetween(
                `crane_outrigger_strut_${tag}`,
                [sx * 0.38 * S, L.baseH + 0.16 * S, sz * 0.38 * S],
                [sx * 0.72 * S, 0.10 * S, sz * 0.72 * S],
                [0.055 * S, 0.065 * S], matTrim, { embed: 0.025 * S, parent: animGroup }
            );
            void strut;

            const bolt = makeMesh(`crane_anchor_bolt_${tag}`, boltGeo, matSlewY);
            bolt.position.set(sx * 0.76 * S, 0.155 * S, sz * 0.76 * S);
            animGroup.add(bolt);
        }
    }
    outriggerPadGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal + 0.08 * S, 0], [L.rPedestal + 0.08 * S, 0.06 * S],
        [L.rPedestal, 0.10 * S], [L.rPedestal, L.pedestalH - 0.04 * S],
        [L.rSlew, L.pedestalH - 0.04 * S], [L.rSlew, L.pedestalH], [0, L.pedestalH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('crane_slew_pedestal', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew + 0.03 * S, L.rSlew - 0.03 * S, 0.45),
        0.07 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matSlewY));
    slewGear.position.set(0, L.slewY - 0.045 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S],
        [0.10 * S, 0.04 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`crane_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        pipe.rotation.z = -sgn * Math.PI * 0.5;
        pipe.position.set(sgn * (L.rPedestal - 0.03 * S), L.pipeY, 0);
        animGroup.add(pipe);
    }
    flangeGeo.dispose();

    // ---- 2. 360° Rotating Turntable (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh(
        'crane_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, 2.55)),
        matPrimary
    ));
    deck.position.set(0, L.deckH * 0.5 - 0.01 * S, -0.08 * S);
    turretYawPivot.add(deck);

    // Counterweight + back_34 radiator & hazard decal
    const counterweight = markNamedPart(makeMesh(
        'crane_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.44 * S, 0.42 * S, 0.04 * S, 2, 2.5)),
        matFrame
    ));
    counterweight.position.set(0, L.deckH + 0.20 * S, -0.46 * S);
    turretYawPivot.add(counterweight);

    const rearGrille = makeMesh(
        'crane_rear_radiator_bay',
        makeRecessedPanel(0.56 * S, 0.22 * S, 0.06 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }),
        matTrim
    );
    rearGrille.position.set(0, L.deckH + 0.28 * S, -0.68 * S);
    turretYawPivot.add(rearGrille);

    mountSurfaceDecal('crane_rear_hazard_decal', counterweight, matHazardDecal, [0.76 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, -0.11 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Twin raised trunnion cheek plates
    const cheekPts = [
        [-0.36 * S, 0], [0.28 * S, 0], [0.22 * S, 0.42 * S], [-0.14 * S, 0.44 * S], [-0.36 * S, 0.18 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.09 * S, 0.015 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matPrimary);
        cheek.position.set(sgn * 0.28 * S, L.deckH - 0.02 * S, 0.06 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Asymmetric Left (+X) Hydraulic Power Pack + Spinning Cooling Fan (rotor_pivot) + Exhaust Stacks
    const powerPack = markNamedPart(makeMesh(
        'crane_hydraulic_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.56 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    powerPack.position.set(0.46 * S, L.deckH + 0.15 * S, -0.16 * S);
    turretYawPivot.add(powerPack);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.61 * S, L.deckH + 0.15 * S, -0.16 * S], {
        role: 'cooling_fan', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.03 * S], [0.045 * S, -0.03 * S], [0.045 * S, 0.03 * S], [0, 0.03 * S]], 10);
    fanHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('crane_fan_hub', fanHubGeo, matGearX));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.038 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`crane_fan_blade_${b + 1}`, bladeGeo, matGearX);
        const ang = (b / 4) * Math.PI * 2;
        blade.position.set(0, Math.cos(ang) * 0.065 * S, Math.sin(ang) * 0.065 * S);
        blade.rotation.x = ang;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.24 * S], [0.055 * S, 0.27 * S], [0.045 * S, 0.30 * S], [0, 0.30 * S]
    ], 10);
    for (let e = 0; e < 2; e++) {
        const stack = makeMesh(`crane_exhaust_stack_${e + 1}`, exhaustGeo, matFrame);
        stack.position.set(0.46 * S, L.deckH + 0.30 * S, -0.26 * S + e * 0.14 * S);
        turretYawPivot.add(stack);
    }
    exhaustGeo.dispose();

    // Asymmetric Right (-X) Pressure Gauge Housing + Rotary Warning Beacon
    const gaugeCaseGeo = makeLatheProfile([
        [0, 0], [L.rGauge + 0.025 * S, 0], [L.rGauge + 0.025 * S, 0.08 * S], [L.rGauge, 0.10 * S], [0, 0.10 * S]
    ], 16);
    gaugeCaseGeo.rotateZ(Math.PI * 0.5);
    const gaugeCase = makeMesh('crane_pressure_gauge_case', gaugeCaseGeo, matFrame);
    gaugeCase.position.set(-0.46 * S, L.deckH + 0.18 * S, -0.06 * S);
    turretYawPivot.add(gaugeCase);
    gaugeCaseGeo.dispose();

    mountSurfaceDecal('crane_pressure_gauge_face', gaugeCase, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconBase = makeMesh('crane_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.34 * S, L.deckH + 0.41 * S, -0.46 * S);
    const beaconLens = makeMesh('crane_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false);
    beaconLens.position.set(-0.34 * S, L.deckH + 0.49 * S, -0.46 * S);
    turretYawPivot.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // ---- 3. Concentric Winch Drum (gear_pivot, parent: turret_yaw_pivot) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [0, L.deckH + 0.22 * S, -0.14 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rDrum + 0.04 * S, -0.20 * S], [L.rDrum + 0.04 * S, -0.17 * S],
        [L.rDrum, -0.16 * S], [L.rDrum, 0.16 * S],
        [L.rDrum + 0.04 * S, 0.17 * S], [L.rDrum + 0.04 * S, 0.20 * S], [0, 0.20 * S]
    ], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matRubber)));
    drumGeo.dispose();

    const winchCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDrum + 0.065 * S, L.rDrum + 0.015 * S, 0.46),
        0.045 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const winchCog = makeMesh('crane_winch_gear', winchCogGeo, matGearX);
    winchCog.position.set(0.22 * S, 0, 0);
    gearPivot.add(winchCog);
    winchCogGeo.dispose();

    // ---- 4. Link 1: Primary Boom (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPitchRad, 0, 0] });

    const pinGeo = makeLatheProfile([[0, -0.36 * S], [0.065 * S, -0.36 * S], [0.065 * S, 0.36 * S], [0, 0.36 * S]], 12);
    pinGeo.rotateZ(-Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_boom_hinge_pin', pinGeo, matChrome));
    pinGeo.dispose();

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, L.boomLen, 0.02 * S, 2, 2.5));
    const sideRecessGeo = makeRecessedPanel(0.04 * S, 0.15 * S, L.boomLen * 0.62, 0.03 * S, 0.02 * S, 0.006 * S, { upAxis: '+x' });
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`crane_boom_girder_${sgn > 0 ? 'l' : 'r'}`, girderGeo, matPrimary);
        beam.position.set(sgn * 0.17 * S, 0, L.boomLen * 0.5);
        boomOffset.add(beam);

        const panel = makeMesh(`crane_boom_truss_bay_${sgn > 0 ? 'l' : 'r'}`, sideRecessGeo, matFrame);
        panel.position.set(sgn * 0.225 * S, 0, L.boomLen * 0.5);
        if (sgn < 0) panel.rotation.y = Math.PI;
        boomOffset.add(panel);
    }
    girderGeo.dispose();
    sideRecessGeo.dispose();

    const braceGeo = makeRoundedBox(0.32 * S, 0.06 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const tz = L.boomLen * (0.18 + i * 0.22);
        const topBrace = makeMesh(`crane_boom_brace_${i + 1}`, braceGeo, matFrame);
        topBrace.position.set(0, 0.095 * S, tz);
        boomOffset.add(topBrace);
    }
    braceGeo.dispose();

    const boomHoseGeo = makeTaperedTube([
        [0, 0.14 * S, 0.10 * S], [0.06 * S, 0.16 * S, L.boomLen * 0.45],
        [0.06 * S, 0.15 * S, L.boomLen * 0.88]
    ], 0.024 * S, 14, 8);
    boomOffset.add(makeMesh('crane_boom_hydraulic_hose', boomHoseGeo, matRubber));
    boomHoseGeo.dispose();

    // Coupled Hydraulic Piston 1: Turret Deck -> Primary Boom
    buildTelescopingPiston(
        'boom_lift_piston',
        turretYawPivot, [0, L.deckH + 0.04 * S, 0.44 * S],
        boomOffset, [0, -0.10 * S, L.boomLen * 0.48],
        [0.065 * S, 0.036 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 0.45 }
    );

    // ---- 5. Link 2: Articulated Jib / Forearm (jib_pivot -> jib_offset) ----
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomOffset, [0, 0, L.boomLen], {
        role: 'jib_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 55] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [L.jibPitchRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([[0, -0.25 * S], [0.13 * S, -0.25 * S], [0.13 * S, 0.25 * S], [0, 0.25 * S]], 14);
    knuckleGeo.rotateZ(-Math.PI * 0.5);
    jibOffset.add(markNamedPart(makeMesh('crane_elbow_knuckle', knuckleGeo, matFrame)));
    knuckleGeo.dispose();

    const jibBody = markNamedPart(makeMesh(
        'crane_jib_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, L.jibLen, 0.028 * S, 2, 2.55)),
        matPrimary
    ));
    jibBody.position.set(0, 0, L.jibLen * 0.5);
    jibOffset.add(jibBody);

    mountSurfaceDecal('crane_jib_stencil_l', jibBody, matHazardDecal, [L.jibLen * 0.58, 0.13 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: jibOffset
    });
    mountSurfaceDecal('crane_jib_stencil_r', jibBody, matHazardDecal, [L.jibLen * 0.58, 0.13 * S], {
        face: '-x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: jibOffset
    });

    // Jib-tip work floodlight bar
    const lightBar = makeMesh('crane_jib_floodlight_housing', makeRoundedBox(0.32 * S, 0.075 * S, 0.10 * S, 0.015 * S, 1, 2.5), matTrim);
    lightBar.position.set(0, 0.13 * S, L.jibLen * 0.78);
    const lightLens = makeMesh('crane_jib_floodlight_lens', makeRoundedBox(0.26 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    lightLens.position.set(0, 0.13 * S, L.jibLen * 0.78 + 0.045 * S);
    jibOffset.add(lightBar, lightLens);

    // Coupled Hydraulic Piston 2: Primary Boom -> Jib Arm
    buildTelescopingPiston(
        'jib_pitch_piston',
        boomOffset, [0, 0.14 * S, L.boomLen * 0.62],
        jibOffset, [0, 0.13 * S, L.jibLen * 0.34],
        [0.052 * S, 0.028 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 0.45 }
    );

    // Optional Structure Knob 1: Twin Plasma Welder & Diagnostic Rig
    if (hasWelderRig) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.34 * S, 0.02 * S, 2, 2.5));
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.028 * S, 0.08 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]
        ], 10);
        nozzleGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`crane_welder_pod_${tag}`, podGeo, matFrame);
            pod.position.set(sgn * 0.19 * S, -0.05 * S, L.jibLen * 0.56);
            jibOffset.add(pod);

            const nozzle = makeMesh(`crane_welder_nozzle_${tag}`, nozzleGeo, matGearX);
            nozzle.position.set(sgn * 0.19 * S, -0.06 * S, L.jibLen * 0.56 + 0.15 * S);
            jibOffset.add(nozzle);

            const emitter = makeMesh(`crane_welder_tip_${tag}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
            emitter.position.set(sgn * 0.19 * S, -0.06 * S, L.jibLen * 0.56 + 0.29 * S);
            jibOffset.add(emitter);
        }
        podGeo.dispose();
        nozzleGeo.dispose();
    }

    // ---- 6. Link 3: Plumb Hoist Block & 3-Jaw Mech Repair Grapple (claw_pivot -> claw_offset) ----
    const clawPivot = markNamedPart(mountPivotAtLocal('claw_pivot', jibOffset, [0, -0.05 * S, L.jibLen], {
        role: 'hoist_grapple', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const clawOffset = makeOffsetGroup(clawPivot, 'claw_offset', { rot: [L.clawCompRad, 0, 0] });

    const sheaveGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rSheave, -0.05 * S], [L.rSheave, -0.025 * S],
        [L.rSheave * 0.78, 0], [L.rSheave, 0.025 * S], [L.rSheave, 0.05 * S], [0, 0.05 * S]
    ], 14);
    sheaveGeo.rotateZ(-Math.PI * 0.5);
    clawOffset.add(makeMesh('crane_tip_sheave', sheaveGeo, matGearX));
    sheaveGeo.dispose();

    const hoistStemGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.042 * S, -0.26 * S], [0.13 * S, -0.32 * S],
        [0.14 * S, -0.40 * S], [0.11 * S, -0.44 * S], [0, -0.44 * S]
    ], 14);
    clawOffset.add(markNamedPart(makeMesh('crane_grapple_collar', hoistStemGeo, matFrame)));
    hoistStemGeo.dispose();

    const scanLens = makeMesh('crane_grapple_scanner', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    scanLens.position.set(0, -0.43 * S, 0);
    clawOffset.add(scanLens);

    const jawPts = [
        [0, 0], [0.075 * S, -0.02 * S], [0.11 * S, -0.11 * S],
        [0.04 * S, -0.22 * S], [0.005 * S, -0.21 * S], [0.045 * S, -0.11 * S], [0, -0.06 * S]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, 0.055 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    for (let j = 0; j < 3; j++) {
        const jawHolder = makeGroup(`crane_jaw_holder_${j + 1}`);
        jawHolder.position.set(0, -0.38 * S, 0);
        jawHolder.rotation.y = (j / 3) * Math.PI * 2;
        const jaw = makeMesh(`crane_grapple_jaw_${j + 1}`, jawGeo, matPrimary);
        jaw.position.set(0.095 * S, 0, 0);
        jawHolder.add(jaw);
        clawOffset.add(jawHolder);
    }
    jawGeo.dispose();

    // ---- 7. Optional Structure Knob 2: Ground Telemetry Console (Outside 360° Turret Sweep) ----
    let consoleGroup = null;
    if (hasTelemetryConsole) {
        consoleGroup = makeGroup('crane_telemetry_console_group');
        consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
        consoleGroup.rotation.y = -Math.PI * 0.22;
        animGroup.add(consoleGroup);

        const cBase = makeMesh('crane_console_plinth', makeRoundedBox(0.56 * S, 0.14 * S, 0.44 * S, 0.02 * S, 1, 2.5), matBase);
        cBase.position.set(0, 0.07 * S, 0);
        const cPed = makeMesh('crane_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.72 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matFrame);
        cPed.position.set(0, 0.48 * S, 0);
        const cHood = makeMesh('crane_console_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.32 * S, 0.36 * S, 0.028 * S, 2, 2.5)), matPrimary);
        cHood.position.set(0, 0.88 * S, 0.02 * S);
        cHood.rotation.x = -0.26;
        consoleGroup.add(cBase, cPed, cHood);

        mountSurfaceDecal('crane_console_display', cHood, matConsoleScreen, [0.40 * S, 0.24 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: consoleGroup
        });

        const cableGeo = makeTaperedTube([
            [0.64 * S, 0.06 * S, 0.42 * S],
            [0.86 * S, 0.045 * S, 0.56 * S],
            [L.consoleX - 0.12 * S, 0.06 * S, L.consoleZ - 0.08 * S]
        ], 0.032 * S, 12, 8);
        animGroup.add(makeMesh('crane_umbilical_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.66 * S, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.66 * S, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', clawOffset, [0, -L.clawDrop, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_crane_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(jibOffset, { name: 'col_crane_jib', type: 'box', parentNode: jibOffset, layer: 'mechanism' });
    addAutoCollider(clawOffset, { name: 'col_crane_claw', type: 'box', parentNode: clawOffset, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_crane_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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