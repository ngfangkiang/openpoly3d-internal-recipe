// Asset: industrial_hydraulic_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Articulated Hydraulic Boom + Telescoping Pistons

export const meta = {
    id: 'industrial_hydraulic_crane',
    name: 'Industrial Hydraulic Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_boom', 'pipe_ports', 'cargo_hoist'],
    sceneTags: ['crane', 'hydraulic', 'industrial', 'factory', 'machinery', 'hoist', 'construction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'port_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        hasOperatorCab: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Yard Crane',
            values: { colorway: 'hazard_yellow', accentColor: '', boomLength: 1.0, hasOutriggers: true, hasOperatorCab: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pedestal Hoist',
            values: { colorway: 'factory_steel', accentColor: '', boomLength: 0.85, hasOutriggers: false, hasOperatorCab: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Port Gantry Crane',
            values: { colorway: 'port_crimson', accentColor: '', boomLength: 1.25, hasOutriggers: true, hasOperatorCab: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Floodlight Crane',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', boomLength: 1.05, hasOutriggers: true, hasOperatorCab: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unmanned Remote Crane',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', boomLength: 1.15, hasOutriggers: true, hasOperatorCab: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_press_station', 'overhead_gantry_hoist', 'factory_conveyor_sorter', 'industrial_forklift_loader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'port_crimson'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.25, 1.0);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const hasOperatorCab = options.hasOperatorCab !== undefined ? Boolean(options.hasOperatorCab) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasOutriggers, hasOperatorCab, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#E8A828', trim: '#2E343D', frame: '#3D4552', counterweight: '#4B5361', glow: '#FF9E2C' },
        factory_steel: { primary: '#5A7896', trim: '#282E37', frame: '#3C4450', counterweight: '#48505C', glow: '#00E5FF' },
        port_crimson: { primary: '#C93B4B', trim: '#2A2F38', frame: '#3E4652', counterweight: '#525A66', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.4);
    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.22 * S,
        baseD: 1.48 * S,
        pedestalH: 0.56 * S,
        rPedestal: 0.48 * S,
        rSlew: 0.44 * S,
        slewY: 0.84 * S,
        deckW: 1.18 * S,
        deckH: 0.16 * S,
        deckD: 1.38 * S,
        boomPivotY: 0.54 * S,
        boomPivotZ: 0.12 * S,
        boomLen: 2.15 * S * boomLength,
        jibLen: 1.32 * S * boomLength,
        pistonX: 0.22 * S,
        rGear: 0.19 * S,
        rDrum: 0.14 * S,
        rGauge: 0.085 * S,
        rSheave: 0.11 * S,
        rPad: 0.20 * S,
        hookDropY: 0.78 * S,
        outReach: 1.24 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.38, clearcoat: 0.22, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_crane_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84
    });
    const matCounterweight = makeMat('mat_crane_counterweight', 'stone_mineral', {
        color: pal.counterweight, roughness: 0.78, metalness: 0.10
    });
    const matConcrete = makeMat('mat_crane_base', 'stone_mineral', {
        color: '#2B3038', roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGear = makeMat('mat_crane_gear', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matDrum = makeMat('mat_crane_drum', 'metal_hardware', {
        color: '#6C7582', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWorklight = makeMat('mat_crane_worklight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.08,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_counterweight) matByName.mat_crane_counterweight.color.set(p.counterweight);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Pedestal, Hydraulic Manifold & Optional Outriggers ----
    const basePlinth = markNamedPart(makeMesh('crane_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smooth)), matConcrete));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperBasePlate = makeMesh('crane_base_steel_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, 0.08 * S, L.baseD * 0.84, 0.02 * S, 2, smooth)), matTrim);
    upperBasePlate.position.set(0, L.baseH + 0.025 * S, 0);
    animGroup.add(upperBasePlate);

    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.14, 0], [L.rPedestal * 1.14, 0.09 * S],
        [L.rPedestal, 0.14 * S], [L.rPedestal * 0.92, L.pedestalH * 0.82],
        [L.rSlew * 1.06, L.pedestalH * 0.86], [L.rSlew * 1.06, L.pedestalH], [0, L.pedestalH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('crane_pedestal_column', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH + 0.05 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rSlew, -0.05 * S], [L.rSlew * 1.05, -0.02 * S],
        [L.rSlew * 1.05, 0.04 * S], [L.rSlew, 0.06 * S], [0, 0.06 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('crane_slew_bearing', slewRingGeo, matTrim));
    slewRing.position.set(0, L.slewY - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`crane_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * L.baseW * 0.43, L.baseH + 0.012 * S, sz * L.baseD * 0.43);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Hydraulic manifold block + pipe ports + circular pressure gauge (below slewY for 360° clearance)
    const manifold = markNamedPart(makeMesh('crane_hydraulic_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.28 * S, 0.025 * S, 2, smooth)), matFrame));
    manifold.position.set(0, L.baseH + 0.20 * S, L.baseD * 0.32);
    animGroup.add(manifold);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S],
        [0.08 * S, 0.035 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const fl = makeMesh(`crane_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        fl.rotation.z = -sgn * Math.PI * 0.5;
        fl.position.set(sgn * 0.27 * S, L.baseH + 0.20 * S, L.baseD * 0.32);
        animGroup.add(fl);
    }
    flangeGeo.dispose();

    const dialCaseGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge, 0.055 * S], [0, 0.055 * S]
    ], 16);
    dialCaseGeo.rotateX(Math.PI * 0.5);
    const dialCase = makeMesh('crane_pressure_dial_case', dialCaseGeo, matTrim);
    dialCase.position.set(-0.14 * S, L.baseH + 0.24 * S, L.baseD * 0.32 + 0.13 * S);
    animGroup.add(dialCase);
    dialCaseGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#252A32';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
        ctx2d.strokeStyle = '#1E232B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('crane_pressure_gauge', dialCase, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasOutriggers) {
        const padGeo = makeLatheProfile([
            [0, 0], [L.rPad, 0], [L.rPad, 0.05 * S], [L.rPad * 0.72, 0.09 * S], [0, 0.09 * S]
        ], 14);
        const jackGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.26 * S], [0.048 * S, 0.26 * S], [0.048 * S, 0.38 * S], [0, 0.38 * S]
        ], 12);
        const corners = [
            { tag: 'fl', sx: 1, sz: 1 },
            { tag: 'fr', sx: -1, sz: 1 },
            { tag: 'rl', sx: 1, sz: -1 },
            { tag: 'rr', sx: -1, sz: -1 }
        ];
        for (const c of corners) {
            const pInner = [c.sx * L.baseW * 0.34, L.baseH + 0.14 * S, c.sz * L.baseD * 0.34];
            const pOuter = [c.sx * L.outReach * 0.72, L.baseH + 0.12 * S, c.sz * L.outReach * 0.72];
            const beam = makeStrutBetween(`crane_outrigger_beam_${c.tag}`, pInner, pOuter, [0.075 * S, 0.062 * S], matPrimary, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
            const brace = makeStrutBetween(`crane_outrigger_brace_${c.tag}`, [c.sx * L.rPedestal * 0.75, L.baseH + 0.40 * S, c.sz * L.rPedestal * 0.75], [c.sx * L.outReach * 0.56, L.baseH + 0.13 * S, c.sz * L.outReach * 0.56], 0.036 * S, matTrim, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
            const jack = makeMesh(`crane_outrigger_jack_${c.tag}`, jackGeo, matChrome);
            jack.position.set(pOuter[0], 0.06 * S, pOuter[2]);
            const pad = makeMesh(`crane_outrigger_pad_${c.tag}`, padGeo, matRubber);
            pad.position.set(pOuter[0], 0, pOuter[2]);
            animGroup.add(jack, pad);
            if (c.tag === 'fl') markNamedPart(beam);
            if (c.tag === 'fr') markNamedPart(brace);
        }
        padGeo.dispose();
        jackGeo.dispose();
    }

    // ---- 2. Turret Yaw Assembly (360° Slew Superstructure) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh('crane_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, smooth)), matTrim));
    deck.position.set(0, L.deckH * 0.5, -0.08 * S);
    turretYaw.add(deck);

    // Twin mast trunnion cheeks supporting the boom pivot
    const cheekPts = [
        [-0.36 * S, 0], [0.30 * S, 0], [0.24 * S, 0.62 * S],
        [0.02 * S, 0.68 * S], [-0.22 * S, 0.52 * S], [-0.36 * S, 0.18 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_mast_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matPrimary);
        cheek.position.set(sgn * 0.22 * S, L.deckH - 0.02 * S, 0.06 * S);
        turretYaw.add(cheek);
        if (sgn > 0) markNamedPart(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight block + cooling louver recess + hazard stripe decal (back_34 detail)
    const counterweight = markNamedPart(makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.54 * S, 0.46 * S, 0.04 * S, 2, smooth)), matCounterweight));
    counterweight.position.set(0, L.deckH + 0.25 * S, -0.58 * S);
    turretYaw.add(counterweight);

    const louverPanel = makeMesh('crane_engine_louver', makeRecessedPanel(0.64 * S, 0.28 * S, 0.08 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    louverPanel.position.set(0, L.deckH + 0.30 * S, -0.80 * S);
    turretYaw.add(louverPanel);

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A828';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        const stripeW = 48;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + stripeW, 0);
            ctx2d.lineTo(i + stripeW - h, h); ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(w * 0.22, h * 0.24, w * 0.56, h * 0.52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION 360°', w * 0.5, h * 0.62, w * 0.50);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('crane_hazard_bumper_decal', counterweight, matHazardDecal, [0.92 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, -0.16 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Asymmetric rear-right exhaust stack + hydraulic pump housing + spinning slew drive gear
    const pumpBox = makeMesh('crane_hydraulic_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 0.44 * S, 0.03 * S, 2, smooth)), matFrame);
    pumpBox.position.set(-0.46 * S, L.deckH + 0.17 * S, -0.16 * S);
    turretYaw.add(pumpBox);

    const exhaustGeo = makeTaperedTube([
        [-0.44 * S, L.deckH + 0.30 * S, -0.44 * S],
        [-0.48 * S, L.deckH + 0.72 * S, -0.48 * S],
        [-0.50 * S, L.deckH + 0.94 * S, -0.56 * S]
    ], [0.046 * S, 0.042 * S, 0.038 * S], 12, 10);
    turretYaw.add(makeMesh('crane_exhaust_stack', exhaustGeo, matTrim));
    exhaustGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.46 * S, L.deckH + 0.20 * S, 0.10 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.48), 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('crane_slew_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.05 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.05 * S], [0, 0.05 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_slew_gear_hub', gearHubGeo, matTrim));
    gearHubGeo.dispose();

    // Status beacon on counterweight top
    const beaconMount = makeMesh('crane_beacon_mount', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.06 * S, 0.04 * S], [0.045 * S, 0.07 * S], [0, 0.07 * S]], 10), matTrim);
    beaconMount.position.set(-0.34 * S, L.deckH + 0.51 * S, -0.56 * S);
    const beaconDome = markNamedPart(makeMesh('crane_warning_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(-0.34 * S, L.deckH + 0.61 * S, -0.56 * S);
    turretYaw.add(beaconMount, beaconDome);

    // Optional asymmetric side-mounted Operator Cabin (+X side of turretYaw)
    if (hasOperatorCab) {
        const cabSupport = makeMesh('crane_cab_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.12 * S, 0.68 * S, 0.02 * S, 1, smooth)), matTrim);
        cabSupport.position.set(0.68 * S, L.deckH * 0.52, 0.10 * S);
        turretYaw.add(cabSupport);

        const cabShell = markNamedPart(makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.86 * S, 0.78 * S, 0.04 * S, 2, smooth)), matPrimary));
        cabShell.position.set(0.76 * S, L.deckH + 0.42 * S, 0.12 * S);
        turretYaw.add(cabShell);

        const cabRoof = makeMesh('crane_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.07 * S, 0.84 * S, 0.02 * S, 2, smooth)), matTrim);
        cabRoof.position.set(0.76 * S, L.deckH + 0.87 * S, 0.12 * S);
        turretYaw.add(cabRoof);

        const frontGlass = makeMesh('crane_cab_windshield', makeRoundedBox(0.46 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlass, false);
        frontGlass.position.set(0.76 * S, L.deckH + 0.50 * S, 0.505 * S);
        const sideGlass = makeMesh('crane_cab_side_glass', makeRoundedBox(0.04 * S, 0.44 * S, 0.56 * S, 0.01 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(1.035 * S, L.deckH + 0.50 * S, 0.12 * S);
        turretYaw.add(frontGlass, sideGlass);

        const lampHousing = makeMesh('crane_cab_worklight_housing', makeRoundedBox(0.14 * S, 0.09 * S, 0.10 * S, 0.015 * S, 1, 2.4), matTrim);
        lampHousing.position.set(0.76 * S, L.deckH + 0.94 * S, 0.46 * S);
        const lampLens = makeMesh('crane_cab_worklight_lens', makeRoundedBox(0.11 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.4), matWorklight, false);
        lampLens.position.set(0.76 * S, L.deckH + 0.94 * S, 0.505 * S);
        turretYaw.add(lampHousing, lampLens);
    }

    // ---- 3. Nested Articulated Hydraulic Boom -> Jib -> Hook Chain ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.52, 0, 0] });

    const boomTrunnionGeo = makeLatheProfile([[0, -0.30 * S], [0.085 * S, -0.30 * S], [0.085 * S, 0.30 * S], [0, 0.30 * S]], 12);
    boomTrunnionGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_boom_pin', boomTrunnionGeo, matChrome));
    boomTrunnionGeo.dispose();

    const boomGirder = markNamedPart(makeMesh('crane_main_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, L.boomLen, 0.03 * S, 2, smooth)), matPrimary));
    boomGirder.position.set(0, 0.02 * S, L.boomLen * 0.48);
    boomOffset.add(boomGirder);

    const ribGeo = makeRoundedBox(0.35 * S, 0.31 * S, 0.07 * S, 0.012 * S, 1, 2.5);
    for (const frac of [0.22, 0.52, 0.80]) {
        const rib = makeMesh(`crane_boom_rib_${Math.round(frac * 100)}`, ribGeo, matTrim);
        rib.position.set(0, 0.02 * S, L.boomLen * frac);
        boomOffset.add(rib);
    }
    ribGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [0.14 * S, 0.14 * S, 0.10 * S],
        [0.14 * S, 0.19 * S, L.boomLen * 0.50],
        [0.12 * S, 0.16 * S, L.boomLen * 0.92]
    ], 0.022 * S, 12, 8);
    boomOffset.add(makeMesh('crane_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    const matBoomPlate = makeCanvasDecal('mat_crane_load_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A828';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8A828';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX 25T', w * 0.5, h * 0.48, w * 0.82);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HYD-CRANE MK.IV', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 192, transparent: false });
    mountSurfaceDecal('crane_boom_load_decal', boomGirder, matBoomPlate, [0.56 * S, 0.19 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: boomOffset
    });

    // Cable winch drum mounted atop the main boom (centered at local [0, 0, 0] with radial_x AO)
    const winchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', boomOffset, [0, 0.24 * S, L.boomLen * 0.18], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rDrum * 1.18, -0.14 * S], [L.rDrum * 1.18, -0.11 * S],
        [L.rDrum * 0.86, -0.11 * S], [L.rDrum * 0.86, 0.11 * S],
        [L.rDrum * 1.18, 0.11 * S], [L.rDrum * 1.18, 0.14 * S], [0, 0.14 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    // Nested Jib Arm Pivot
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomOffset, [0, 0.02 * S, L.boomLen], {
        role: 'jib_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 75] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [0.85, 0, 0] });

    const jibPinGeo = makeLatheProfile([[0, -0.20 * S], [0.065 * S, -0.20 * S], [0.065 * S, 0.20 * S], [0, 0.20 * S]], 12);
    jibPinGeo.rotateZ(Math.PI * 0.5);
    jibOffset.add(makeMesh('crane_jib_knuckle', jibPinGeo, matChrome));
    jibPinGeo.dispose();

    const jibOuter = markNamedPart(makeMesh('crane_jib_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, L.jibLen * 0.72, 0.025 * S, 2, smooth)), matPrimary));
    jibOuter.position.set(0, 0, L.jibLen * 0.34);
    jibOffset.add(jibOuter);

    const jibInner = makeMesh('crane_jib_extension', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, L.jibLen * 0.42, 0.02 * S, 2, smooth)), matFrame);
    jibInner.position.set(0, 0, L.jibLen * 0.79);
    jibOffset.add(jibInner);

    // Pulley head at jib tip
    const headBracket = makeMesh('crane_sheave_head', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.02 * S, 2, smooth)), matTrim);
    headBracket.position.set(0, -0.02 * S, L.jibLen);
    jibOffset.add(headBracket);

    const sheaveGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rSheave, -0.03 * S], [L.rSheave * 0.84, 0], [L.rSheave, 0.03 * S], [0, 0.03 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveWheel = makeMesh('crane_head_sheave', sheaveGeo, matDrum);
    sheaveWheel.position.set(0, -0.06 * S, L.jibLen + 0.06 * S);
    jibOffset.add(sheaveWheel);
    sheaveGeo.dispose();

    const tipLight = makeMesh('crane_jib_tip_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matBeacon, false);
    tipLight.position.set(0, 0.13 * S, L.jibLen);
    jibOffset.add(tipLight);

    // Nested Hoist Hook Pivot (gravity-compensated offset so cable & hook hang plumb -Y)
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', jibOffset, [0, -0.08 * S, L.jibLen + 0.06 * S], {
        role: 'hook_pendulum', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_offset', { rot: [-0.33, 0, 0] });

    const cableGeo = makeTaperedTube([[0, 0.02 * S, 0], [0, -L.hookDropY * 0.62, 0]], 0.016 * S, 6, 8);
    hookOffset.add(makeMesh('crane_hoist_cable', cableGeo, matChrome));
    cableGeo.dispose();

    const hookBlock = markNamedPart(makeMesh('crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.14 * S, 0.022 * S, 2, smooth)), matPrimary));
    hookBlock.position.set(0, -L.hookDropY * 0.66, 0);
    hookOffset.add(hookBlock);

    const hookCurveGeo = makeTaperedTube([
        [0, -L.hookDropY * 0.74, 0],
        [0, -L.hookDropY * 0.86, -0.03 * S],
        [0, -L.hookDropY * 0.98, 0.02 * S],
        [0, -L.hookDropY * 0.96, 0.10 * S],
        [0, -L.hookDropY * 0.86, 0.11 * S]
    ], [0.032 * S, 0.034 * S, 0.036 * S, 0.026 * S, 0.016 * S], 14, 10);
    hookOffset.add(markNamedPart(makeMesh('crane_forged_hook', hookCurveGeo, matTrim)));
    hookCurveGeo.dispose();

    // ---- 4. Coupled Hydraulic Actuators (buildTelescopingPiston -> look_at_pair) ----
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_lift_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * L.pistonX, L.deckH + 0.16 * S, 0.34 * S],
            boomOffset,
            [sgn * L.pistonX, -0.08 * S, L.boomLen * 0.42],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    buildTelescopingPiston(
        'jib_luff',
        boomOffset,
        [0, 0.16 * S, L.boomLen * 0.56],
        jibOffset,
        [0, 0.14 * S, L.jibLen * 0.28],
        [0.044 * S, 0.026 * S],
        { cylinder: matTrim, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.65 }
    );

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.41 * S, L.baseH + 0.20 * S, L.baseD * 0.32], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.41 * S, L.baseH + 0.20 * S, L.baseD * 0.32], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hookOffset, [0, -L.hookDropY * 0.94, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, pedestal, manifold], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, counterweight, pumpBox], { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomGirder], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider([jibOuter, jibInner, headBracket], { name: 'col_crane_jib', type: 'box', parentNode: jibOffset, layer: 'mechanism' });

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