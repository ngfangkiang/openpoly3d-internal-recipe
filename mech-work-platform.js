// Asset: mech_work_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_work_platform',
    name: 'Mech Work Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_lift', 'pipe_ports', 'repair_gantry'],
    sceneTags: ['mech', 'work_platform', 'gantry', 'factory', 'hydraulic', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'hangar_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasRepairArm: { type: 'boolean', group: 'structure', default: true },
        hasFloodlightMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Gantry',
            values: { colorway: 'hazard_yellow', accentColor: '', liftHeight: 0.35, hasRepairArm: true, hasFloodlightMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low-Profile Deck',
            values: { colorway: 'factory_steel', accentColor: '', liftHeight: 0.0, hasRepairArm: false, hasFloodlightMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Elevation Heavy Bay',
            values: { colorway: 'hangar_teal', accentColor: '', liftHeight: 0.95, hasRepairArm: true, hasFloodlightMast: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Diagnostic',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', liftHeight: 0.50, hasRepairArm: true, hasFloodlightMast: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Welder Rig',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', liftHeight: 0.20, hasRepairArm: true, hasFloodlightMast: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_overhead_crane', 'hydraulic_power_unit', 'mech_weapon_rack', 'hangar_diagnostic_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'hangar_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const hasRepairArm = options.hasRepairArm !== undefined ? Boolean(options.hasRepairArm) : true;
    const hasFloodlightMast = options.hasFloodlightMast !== undefined ? Boolean(options.hasFloodlightMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasRepairArm, hasFloodlightMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#E0A82E', frame: '#3A414A', deck: '#2E343D', gear: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        factory_steel: { primary: '#5B6775', frame: '#343B44', deck: '#272C34', gear: '#B8C4D0', base: '#20242C', glow: '#00E5FF' },
        hangar_teal: { primary: '#2E6E65', frame: '#363F48', deck: '#283036', gear: '#D4A24C', base: '#22282E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxLiftStroke = 0.54 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 2.10 * S,
        baseH: 0.20 * S,
        baseD: 1.56 * S,
        deckW: 2.02 * S,
        deckH: 0.14 * S,
        deckD: 1.44 * S,
        deckBaseY: 1.04 * S,
        maxLiftStroke,
        liftStroke: liftHeight * maxLiftStroke,
        ramX: 0.62 * S,
        ramZ: -0.08 * S,
        pumpX: 0.0,
        pumpY: 0.56 * S,
        pumpZ: 0.36 * S,
        rGear: 0.20 * S,
        rGauge: 0.095 * S,
        rPost: 0.026 * S,
        rRail: 0.019 * S,
        railH: 0.54 * S,
        armPedX: 0.72 * S,
        armPedZ: 0.36 * S,
        pedestalH: 0.52 * S,
        boomLen: 0.56 * S,
        forearmLen: 0.44 * S,
        consoleX: -0.64 * S,
        consoleZ: 0.28 * S,
        mastX: -0.82 * S,
        mastZ: -0.52 * S,
        mastH: 1.38 * S,
        hasRepairArm,
        hasFloodlightMast
    });

    const matPrimary = makeMat('mat_plat_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_plat_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_plat_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.64, microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_plat_chrome', 'metal_hardware', {
        color: '#C4D0DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_plat_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_plat_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_plat_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_plat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_plat_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLamp = makeMat('mat_plat_lamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_primary) matByName.mat_plat_primary.color.set(p.primary);
        if (matByName.mat_plat_frame) matByName.mat_plat_frame.color.set(p.frame);
        if (matByName.mat_plat_deck) matByName.mat_plat_deck.color.set(p.deck);
        if (matByName.mat_plat_gear) matByName.mat_plat_gear.color.set(p.gear);
        if (matByName.mat_plat_beacon) {
            matByName.mat_plat_beacon.color.set(g);
            setDayEmissive(matByName.mat_plat_beacon, g, 0.28);
            setNightEmissive(matByName.mat_plat_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Heavy Base, Power Pack & Outriggers ----
    const baseGroup = makeGroup('platform_base_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh(
        'plat_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const baseRim = makeMesh(
        'plat_base_frame_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.10 * S, 0.07 * S, L.baseD - 0.10 * S, 0.018 * S, 2, L.smooth)),
        matFrame
    );
    baseRim.position.set(0, L.baseH + 0.025 * S, 0);
    baseGroup.add(baseRim);

    const outriggerGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.26 * S, 0.02 * S, 2, L.smooth);
    const padGeo = makeRoundedBox(0.24 * S, 0.04 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const outrig = makeMesh(`plat_outrigger_${tag}`, outriggerGeo, matPrimary);
            outrig.position.set(sx * (L.baseW * 0.46), 0.08 * S, sz * (L.baseD * 0.44));
            baseGroup.add(outrig);

            const foot = makeMesh(`plat_rubber_pad_${tag}`, padGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.46), 0.02 * S, sz * (L.baseD * 0.44));
            baseGroup.add(foot);

            const bolt = makeMesh(`plat_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.46), 0.13 * S, sz * (L.baseD * 0.44));
            baseGroup.add(bolt);
        }
    }
    outriggerGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    // Central telescoping outer mast sleeve (anchored to base)
    const outerMast = markNamedPart(makeMesh(
        'plat_outer_mast_sleeve',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.80 * S, 0.50 * S, 0.028 * S, 2, L.smooth)),
        matFrame
    ));
    outerMast.position.set(0, L.baseH + 0.38 * S, -0.06 * S);
    baseGroup.add(outerMast);

    // Front hydraulic pump housing & recessed bay
    const pumpHousing = markNamedPart(makeMesh(
        'plat_pump_housing',
        makeRecessedPanel(0.50 * S, 0.44 * S, 0.24 * S, 0.045 * S, 0.035 * S, 0.014 * S, { upAxis: '+z' }),
        matPrimary
    ));
    pumpHousing.position.set(0, L.pumpY, 0.24 * S);
    baseGroup.add(pumpHousing);

    // Rear power pack & cooling fins (back-3/4 detail)
    const powerPack = markNamedPart(makeMesh(
        'plat_rear_powerpack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.56 * S, 0.34 * S, 0.03 * S, 2, L.smooth)),
        matFrame
    ));
    powerPack.position.set(0, L.baseH + 0.30 * S, -0.44 * S);
    baseGroup.add(powerPack);

    const finGeo = makeRoundedBox(0.68 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`plat_cooling_fin_${i + 1}`, finGeo, matDeck);
        fin.position.set(0, L.baseH + 0.16 * S + i * 0.105 * S, -0.62 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    // Rear dual hydraulic pipe flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S],
        [0.095 * S, 0.15 * S], [0.065 * S, 0.15 * S], [0.065 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`plat_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.42 * S, L.baseH + 0.32 * S, -0.46 * S);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Flexible hydraulic supply hose connecting rear power pack to central mast
    const hoseGeo = makeTaperedTube([
        [-0.26 * S, L.baseH + 0.54 * S, -0.44 * S],
        [-0.36 * S, L.baseH + 0.68 * S, -0.32 * S],
        [-0.32 * S, L.baseH + 0.66 * S, -0.14 * S],
        [-0.24 * S, L.baseH + 0.58 * S, -0.06 * S]
    ], 0.028 * S, 12, 8);
    baseGroup.add(makeMesh('plat_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    // Circular pressure gauge on right side of pump housing (clipCircle + shape: 'circle')
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [L.rGauge * 0.90, 0.052 * S], [0, 0.052 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('plat_pressure_gauge_body', gaugeBodyGeo, matChrome);
    gaugeHousing.position.set(-0.34 * S, L.baseH + 0.42 * S, 0.22 * S);
    baseGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_plat_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.1, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 11;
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
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    const gaugeDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('plat_pressure_gauge_dial', gaugeHousing, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // ---- 2. Continuous Rotary Hydraulic Flywheel Gear (Mandatory Rotary Core) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX, L.pumpY, L.pumpZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.07 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('plat_pump_flywheel_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S], [0, 0.055 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('plat_pump_flywheel_hub', hubGeo, matFrame));
    hubGeo.dispose();

    // ---- 3. Prismatic Lift Platform Assembly ----
    const liftPivot = markNamedPart(mountPivotAtLocal('lift_platform_pivot', animGroup, [0, L.deckBaseY, 0], {
        role: 'lift_carriage', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.maxLiftStroke] }, defaultOpenRatio: liftHeight
    }));
    const liftOffset = makeOffsetGroup(liftPivot, 'lift_platform_offset', [0, 0, 0], [0, L.liftStroke, 0]);

    // Inner telescoping column (always stays embedded inside outerMast across liftHeight 0..1)
    const innerMast = markNamedPart(makeMesh(
        'plat_inner_mast_column',
        makeRoundedBox(0.42 * S, 0.84 * S, 0.36 * S, 0.022 * S, 2, L.smooth),
        matChrome
    ));
    innerMast.position.set(0, -0.40 * S, -0.06 * S);
    liftOffset.add(innerMast);

    // Twin coupled telescoping hydraulic lift rams (look_at_pair)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `lift_ram_${sgn > 0 ? 'l' : 'r'}`,
            animGroup, [sgn * L.ramX, L.baseH - 0.01 * S, L.ramZ],
            liftOffset, [sgn * L.ramX, 0.02 * S, L.ramZ],
            [0.072 * S, 0.044 * S],
            { cylinder: matPrimary, rod: matChrome },
            { embed: 0.02 * S, maxExtensionMeters: L.maxLiftStroke + 0.25 * S }
        );
    }

    // Main Work Deck Slab & Grated Walkway Inlay
    const deckSlab = markNamedPart(makeMesh(
        'plat_work_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 2, L.smooth)),
        matPrimary
    ));
    deckSlab.position.set(0, L.deckH * 0.5, 0);
    liftOffset.add(deckSlab);

    const deckGrate = makeMesh(
        'plat_deck_grating',
        makeRoundedBox(L.deckW - 0.18 * S, 0.026 * S, L.deckD - 0.18 * S, 0.008 * S, 1, 2.5),
        matDeck
    );
    deckGrate.position.set(0, L.deckH + 0.008 * S, 0);
    liftOffset.add(deckGrate);

    // Front Hazard Bumper & 512px Bay Stencil Decal
    const frontApron = makeMesh(
        'plat_front_bumper',
        makeRoundedBox(L.deckW - 0.08 * S, L.deckH * 0.72, 0.05 * S, 0.012 * S, 1, 2.5),
        matFrame
    );
    frontApron.position.set(0, L.deckH * 0.5, L.deckD * 0.5 + 0.02 * S);
    liftOffset.add(frontApron);

    const matHazardDecal = makeCanvasDecal('mat_plat_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B22C';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 22, h);
            ctx2d.lineTo(x + 22 + h * 0.6, 0);
            ctx2d.lineTo(x + h * 0.6, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
        ctx2d.strokeStyle = '#E6B22C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH BAY-04', w * 0.5, h * 0.52, w * 0.40);
    }, { width: 512, height: 128, transparent: false, roughness: 0.48 });

    mountSurfaceDecal('plat_front_hazard_decal', frontApron, matHazardDecal, [L.deckW * 0.86, L.deckH * 0.56], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: liftOffset
    });

    // ---- 4. Safety Guardrails (Left, Right, Rear — Open +Z Mech Service Bay) ----
    const postCoords = [
        [-L.deckW * 0.45, -L.deckD * 0.44],
        [0, -L.deckD * 0.44],
        [L.deckW * 0.45, -L.deckD * 0.44],
        [-L.deckW * 0.45, 0.04 * S],
        [L.deckW * 0.45, 0.04 * S]
    ];
    const postGeo = makeLatheProfile([[0, 0], [L.rPost, 0], [L.rPost, L.railH], [L.rPost * 0.85, L.railH + 0.015 * S], [0, L.railH + 0.015 * S]], 8);
    for (let i = 0; i < postCoords.length; i++) {
        const [px, pz] = postCoords[i];
        const post = makeMesh(`plat_rail_post_${i + 1}`, postGeo, matPrimary);
        post.position.set(px, L.deckH - 0.01 * S, pz);
        liftOffset.add(post);
    }
    postGeo.dispose();

    // Horizontal rails (cleanly stepped in height vs posts to prevent coplanar z-fighting)
    for (const [rIdx, yFrac] of [[1, 0.52], [2, 0.96]]) {
        const ry = L.deckH + L.railH * yFrac;
        makeStrutBetween(`plat_rear_rail_${rIdx}`, [-L.deckW * 0.45, ry, -L.deckD * 0.44], [L.deckW * 0.45, ry, -L.deckD * 0.44], L.rRail, matPrimary, { embed: 0.006 * S, radialSeg: 8, parent: liftOffset });
        makeStrutBetween(`plat_left_rail_${rIdx}`, [L.deckW * 0.45, ry, -L.deckD * 0.44], [L.deckW * 0.45, ry, 0.04 * S], L.rRail, matPrimary, { embed: 0.006 * S, radialSeg: 8, parent: liftOffset });
        makeStrutBetween(`plat_right_rail_${rIdx}`, [-L.deckW * 0.45, ry, -L.deckD * 0.44], [-L.deckW * 0.45, ry, 0.04 * S], L.rRail, matPrimary, { embed: 0.006 * S, radialSeg: 8, parent: liftOffset });
    }

    // Rear Boarding Ladder (mounted on liftOffset extending down cleanly toward base)
    const ladderX = 0.52 * S;
    const ladderZ = -L.deckD * 0.5 - 0.04 * S;
    const ladderDrop = 0.88 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `plat_ladder_stanchion_${sgn > 0 ? 'l' : 'r'}`,
            [ladderX + sgn * 0.14 * S, -ladderDrop, ladderZ],
            [ladderX + sgn * 0.14 * S, L.deckH + 0.18 * S, ladderZ],
            0.016 * S, matFrame, { radialSeg: 8, parent: liftOffset }
        );
    }
    for (let r = 0; r < 4; r++) {
        const ry = -ladderDrop + 0.18 * S + r * 0.24 * S;
        makeStrutBetween(
            `plat_ladder_rung_${r + 1}`,
            [ladderX - 0.14 * S, ry, ladderZ],
            [ladderX + 0.14 * S, ry, ladderZ],
            0.012 * S, matChrome, { radialSeg: 8, parent: liftOffset }
        );
    }

    // ---- 5. Operator Control Console & Tool Crate (Right / Rear Deck Detail) ----
    const consolePed = markNamedPart(makeMesh(
        'plat_control_console_pedestal',
        makeRoundedBox(0.38 * S, 0.56 * S, 0.30 * S, 0.022 * S, 2, L.smooth),
        matFrame
    ));
    consolePed.position.set(L.consoleX, L.deckH + 0.27 * S, L.consoleZ);
    liftOffset.add(consolePed);

    const consoleHead = markNamedPart(makeMesh(
        'plat_control_console_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.24 * S, 0.024 * S, 2, L.smooth)),
        matPrimary
    ));
    consoleHead.position.set(L.consoleX, L.deckH + 0.64 * S, L.consoleZ - 0.02 * S);
    consoleHead.rotation.x = -0.34;
    liftOffset.add(consoleHead);

    const matScreenDecal = makeCanvasDecal('mat_plat_telemetry_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = '#1E5B70';
        ctx2d.lineWidth = 2;
        for (let g = 48; g < w - 24; g += 40) {
            ctx2d.beginPath(); ctx2d.moveTo(g, 16); ctx2d.lineTo(g, h - 16); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(16, g); ctx2d.lineTo(w - 16, g); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.36, h * 0.52, w * 0.20, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.64, h * 0.28, w * 0.22, 18);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.64, h * 0.48, w * 0.18, 18);
        ctx2d.fillRect(w * 0.64, h * 0.64, w * 0.24, 18);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('HYD OK', w * 0.64, h * 0.20, w * 0.28);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    mountSurfaceDecal('plat_console_screen', consoleHead, matScreenDecal, [0.36 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: liftOffset
    });

    const joystickStick = makeMesh('plat_console_joystick', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.09 * S], [0.026 * S, 0.11 * S], [0, 0.125 * S]], 8), matRubber);
    joystickStick.position.set(L.consoleX + 0.12 * S, L.deckH + 0.55 * S, L.consoleZ + 0.12 * S);
    liftOffset.add(joystickStick);

    // Industrial Tool Chest on rear-left deck
    const toolCrate = markNamedPart(makeMesh(
        'plat_tool_chest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.30 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    ));
    toolCrate.position.set(0.12 * S, L.deckH + 0.14 * S, -0.40 * S);
    liftOffset.add(toolCrate);

    const crateLid = makeMesh('plat_tool_chest_lid', makeRoundedBox(0.48 * S, 0.06 * S, 0.32 * S, 0.014 * S, 1, 2.5), matPrimary);
    crateLid.position.set(0.12 * S, L.deckH + 0.29 * S, -0.40 * S);
    liftOffset.add(crateLid);

    // ---- 6. Optional Structure #1: Articulated Robotic Repair Arm ----
    let turretYawPivot = null;
    let forearmOffset = null;
    if (L.hasRepairArm) {
        const armPedestal = markNamedPart(makeMesh(
            'plat_arm_pedestal',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.18 * S, 0], [0.16 * S, 0.06 * S], [0.13 * S, 0.08 * S],
                [0.12 * S, L.pedestalH - 0.04 * S], [0.15 * S, L.pedestalH], [0, L.pedestalH]
            ], 14)),
            matFrame
        ));
        armPedestal.position.set(L.armPedX, L.deckH - 0.01 * S, L.armPedZ);
        liftOffset.add(armPedestal);

        turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', liftOffset, [L.armPedX, L.deckH + L.pedestalH, L.armPedZ], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-140, 140] }
        }));

        const slewHousing = markNamedPart(makeMesh(
            'plat_arm_slew_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.28 * S, 0.024 * S, 2, L.smooth)),
            matPrimary
        ));
        slewHousing.position.set(0, 0.09 * S, -0.02 * S);
        turretYawPivot.add(slewHousing);

        // Nested parent->child articulated robotic arm chain
        const armBoomPivot = markNamedPart(mountPivotAtLocal('arm_boom_pivot', turretYawPivot, [0, 0.14 * S, 0.04 * S], {
            role: 'arm_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 35] }
        }));
        const boomOffset = makeOffsetGroup(armBoomPivot, 'arm_boom_offset', [-0.36, 0, 0], [0, 0, 0]);

        const boomBeam = markNamedPart(makeMesh(
            'plat_arm_boom_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.boomLen, 0.13 * S, 0.02 * S, 2, L.smooth)),
            matPrimary
        ));
        boomBeam.position.set(0, L.boomLen * 0.5, 0);
        boomOffset.add(boomBeam);

        const elbowHub = makeMesh('plat_arm_elbow_hub', makeLatheProfile([[0, -0.08 * S], [0.082 * S, -0.08 * S], [0.082 * S, 0.08 * S], [0, 0.08 * S]], 12), matChrome);
        elbowHub.rotation.z = Math.PI * 0.5;
        elbowHub.position.set(0, L.boomLen, 0);
        boomOffset.add(elbowHub);

        // Coupled hydraulic actuator bridging turret_yaw_pivot -> boomOffset
        buildTelescopingPiston(
            'arm_boom_piston',
            turretYawPivot, [0, 0.05 * S, -0.13 * S],
            boomOffset, [0, L.boomLen * 0.52, -0.07 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.015 * S, maxStrokeRatio: 1.75 }
        );

        const armForearmPivot = markNamedPart(mountPivotAtLocal('arm_forearm_pivot', boomOffset, [0, L.boomLen, 0], {
            role: 'arm_forearm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 45] }
        }));
        forearmOffset = makeOffsetGroup(armForearmPivot, 'arm_forearm_offset', [1.18, 0, 0], [0, 0, 0]);

        const forearmBeam = markNamedPart(makeMesh(
            'plat_arm_forearm_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.forearmLen, 0.10 * S, 0.018 * S, 2, L.smooth)),
            matFrame
        ));
        forearmBeam.position.set(0, L.forearmLen * 0.5, 0);
        forearmOffset.add(forearmBeam);

        const torchHead = markNamedPart(makeMesh(
            'plat_welding_torch_head',
            makeLatheProfile([[0, 0], [0.062 * S, 0], [0.052 * S, 0.08 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]], 10),
            matChrome
        ));
        torchHead.position.set(0, L.forearmLen - 0.01 * S, 0);
        forearmOffset.add(torchHead);

        const arcEmitter = makeMesh('plat_welding_arc_tip', new THREE.SphereGeometry(0.024 * S, 8, 8), matGlow, false);
        arcEmitter.position.set(0, L.forearmLen + 0.13 * S, 0);
        forearmOffset.add(arcEmitter);

        for (const sgn of [-1, 1]) {
            const prong = makeMesh(`plat_claw_prong_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.11 * S, 0.036 * S, 0.006 * S, 1, 2.5), matPrimary);
            prong.position.set(sgn * 0.058 * S, L.forearmLen + 0.05 * S, 0);
            prong.rotation.z = sgn * 0.16;
            forearmOffset.add(prong);
        }

        addSocket('claw_tip', forearmOffset, [0, L.forearmLen + 0.14 * S, 0], [0, 0, 0], { accepts: ['tool', 'vfx_muzzle'] });
    }

    // ---- 7. Optional Structure #2: Overhead Floodlight Mast & Status Beacon ----
    if (L.hasFloodlightMast) {
        const mastBase = makeMesh('plat_mast_collar', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.5), matFrame);
        mastBase.position.set(L.mastX, L.deckH + 0.06 * S, L.mastZ);
        liftOffset.add(mastBase);

        const mastPole = markNamedPart(makeMesh(
            'plat_floodlight_mast',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, L.mastH], [0, L.mastH]], 10),
            matFrame
        ));
        mastPole.position.set(L.mastX, L.deckH + 0.04 * S, L.mastZ);
        liftOffset.add(mastPole);

        const mastArm = makeMesh('plat_mast_cantilever', makeRoundedBox(0.10 * S, 0.08 * S, 0.36 * S, 0.016 * S, 1, 2.5), matPrimary);
        mastArm.position.set(L.mastX, L.deckH + L.mastH, L.mastZ + 0.14 * S);
        liftOffset.add(mastArm);

        const lampHood = markNamedPart(makeMesh(
            'plat_floodlight_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.15 * S, 0.18 * S, 0.02 * S, 2, L.smooth)),
            matFrame
        ));
        lampHood.position.set(L.mastX, L.deckH + L.mastH - 0.04 * S, L.mastZ + 0.30 * S);
        lampHood.rotation.x = 0.42;
        liftOffset.add(lampHood);

        const lampLens = makeMesh('plat_floodlight_emitter', makeRoundedBox(0.30 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.4), matLamp, false);
        lampLens.position.set(L.mastX, L.deckH + L.mastH - 0.065 * S, L.mastZ + 0.38 * S);
        lampLens.rotation.x = 0.42;
        liftOffset.add(lampLens);

        const lampGlass = makeMesh('plat_floodlight_glass', makeRoundedBox(0.32 * S, 0.12 * S, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false);
        lampGlass.position.set(L.mastX, L.deckH + L.mastH - 0.072 * S, L.mastZ + 0.395 * S);
        lampGlass.rotation.x = 0.42;
        liftOffset.add(lampGlass);

        // Top warning status beacon
        const beaconSeat = makeMesh('plat_beacon_base', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.04 * S], [0, 0.04 * S]], 10), matFrame);
        beaconSeat.position.set(L.mastX, L.deckH + L.mastH + 0.03 * S, L.mastZ);
        liftOffset.add(beaconSeat);

        const beaconDome = makeMesh('plat_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beaconDome.position.set(L.mastX, L.deckH + L.mastH + 0.08 * S, L.mastZ);
        liftOffset.add(beaconDome);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.56 * S, L.baseH + 0.32 * S, -0.46 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.56 * S, L.baseH + 0.32 * S, -0.46 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('work_deck_center', liftOffset, [0, L.deckH + 0.02 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(baseGroup, { name: 'col_platform_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckSlab, consolePed, toolCrate], { name: 'col_platform_deck', type: 'box', parentNode: liftOffset, layer: 'mechanism' });
    if (turretYawPivot) {
        addAutoCollider(turretYawPivot, { name: 'col_repair_arm', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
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