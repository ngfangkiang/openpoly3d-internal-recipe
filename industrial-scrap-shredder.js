// Asset: industrial_scrap_shredder | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Twin Counter-Rotating X-Axis Shafts)
// Features: Flared Hopper, Interleaved Serrated Cutter Discs, Side Drive Motor & Gearbox, Operator Console, Optional Outfeed Chute & Safety Cage

export const meta = {
    id: 'industrial_scrap_shredder',
    name: 'Industrial Scrap Shredder',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_shredder'],
    sceneTags: ['shredder', 'scrap', 'factory', 'machinery', 'industrial', 'recycling'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'foundry_crimson', 'cobalt_recycle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasOutfeedChute: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Shredder',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 6, hasOutfeedChute: true, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Blade Unit',
            values: { colorway: 'cobalt_recycle', accentColor: '', bladeCount: 4, hasOutfeedChute: false, hasSafetyCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Foundry',
            values: { colorway: 'foundry_crimson', accentColor: '', bladeCount: 8, hasOutfeedChute: true, hasSafetyCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', bladeCount: 6, hasOutfeedChute: true, hasSafetyCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Bay Cobalt Rig',
            values: { colorway: 'cobalt_recycle', accentColor: '#FF9E2C', bladeCount: 6, hasOutfeedChute: false, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_conveyor_belt', 'hydraulic_scrap_baler', 'overhead_gantry_crane', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'foundry_crimson', 'cobalt_recycle'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasOutfeedChute = options.hasOutfeedChute !== undefined ? Boolean(options.hasOutfeedChute) : true;
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasOutfeedChute, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { body: '#D98A2B', hopper: '#C4771F', iron: '#3A414A', base: '#282C34', glow: '#FF9E2C', hmi: '#00E5FF' },
        foundry_crimson: { body: '#A8383B', hopper: '#8E2D31', iron: '#353B45', base: '#24272F', glow: '#FF5252', hmi: '#FFB74D' },
        cobalt_recycle: { body: '#2F65A8', hopper: '#25538C', iron: '#3C4450', base: '#262B33', glow: '#3FB950', hmi: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hmiHex = resolveHex(accentColor, pal.hmi);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 2.04 * S,
        baseH: 0.16 * S,
        baseD: 1.46 * S,
        chamberW: 1.08 * S,
        chamberD: 0.96 * S,
        chamberBotY: 0.62 * S,
        chamberTopY: 1.18 * S,
        wallThick: 0.085 * S,
        shaftY: 0.94 * S,
        shaftSepZ: 0.185 * S,
        rShaft: 0.068 * S,
        rBlade: 0.215 * S,
        rDriveGear: 0.175 * S,
        hopperH: 0.56 * S,
        hopperTopW: 1.48 * S,
        hopperTopD: 1.32 * S,
        motorX: -0.82 * S,
        motorY: 0.72 * S,
        rMotor: 0.21 * S,
        consoleX: 0.80 * S,
        consoleZ: 0.34 * S,
        rGauge: 0.078 * S,
        rBeacon: 0.058 * S
    });

    const matBase = makeMat('mat_shred_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_shred_rubber', 'secondary_trim', {
        color: '#1E222A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBody = makeMat('mat_shred_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.42, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHopper = makeMat('mat_shred_hopper', 'primary_surface', {
        color: pal.hopper, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.40, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_shred_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBlade = makeMat('mat_shred_blade', 'metal_hardware', {
        color: '#C2CEDB', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_shred_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStopRed = makeMat('mat_shred_estop', 'cloth_accent', {
        color: '#D9363E', roughness: 0.36, metalness: 0.08
    });
    const matGlass = makeMat('mat_shred_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_shred_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_shred_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        const stripeW = 34;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h, 0);
            ctx2d.lineTo(x + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.strokeStyle = '#E8B630';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.18, h * 0.26, w * 0.64, h * 0.48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION: SHREDDER', w * 0.5, h * 0.51, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.06, transparent: false });

    const matHmiDecal = makeCanvasDecal('mat_shred_hmi_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = hmiHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = hmiHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SHRED-X9 TORQUE', 26, 52, w - 52);
        const bars = [0.78, 0.92, 0.64, 0.85, 0.72, 0.95];
        for (let i = 0; i < bars.length; i++) {
            const bx = 28 + i * 48;
            const bh = bars[i] * 110;
            ctx2d.fillStyle = i === 1 || i === 5 ? '#FF9E2C' : '#3FB950';
            ctx2d.fillRect(bx, 196 - bh, 32, bh);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RPM: 16.0  LOAD: 84%', 26, 232, w - 52);
    }, {
        width: 384, height: 256, roughness: 0.22, metalness: 0.04, transparent: false,
        emissive: hmiHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: hmiHex, dayEmissiveIntensity: 0.28,
        nightEmissive: hmiHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_shred_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#252932';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#D9363E' : '#252932';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D9363E';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252932';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.hmi);
        if (matByName.mat_shred_body) matByName.mat_shred_body.color.set(p.body);
        if (matByName.mat_shred_hopper) matByName.mat_shred_hopper.color.set(p.hopper);
        if (matByName.mat_shred_iron) matByName.mat_shred_iron.color.set(p.iron);
        if (matByName.mat_shred_base) matByName.mat_shred_base.color.set(p.base);
        if (matByName.mat_shred_beacon) {
            matByName.mat_shred_beacon.color.set(g);
            setDayEmissive(matByName.mat_shred_beacon, g, 0.32);
            setNightEmissive(matByName.mat_shred_beacon, g, 1.65);
        }
        if (matByName.mat_shred_hmi_decal) {
            setDayEmissive(matByName.mat_shred_hmi_decal, h, 0.28);
            setNightEmissive(matByName.mat_shred_hmi_decal, h, 1.15);
        }
    });

    // 1. Heavy Concrete & Steel Isolation Base
    const basePlinth = markNamedPart(makeMesh(
        'shredder_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.07 * S, 0.18 * S, 0.015 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const skid = makeMesh(`shredder_base_skid_${sz > 0 ? 'f' : 'b'}`, skidGeo, matIron);
        skid.position.set(0, L.baseH + 0.025 * S, sz * (L.baseD * 0.36));
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const isoGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.014 * S, 1, L.smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.03 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const iso = makeMesh(`shredder_isolator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, isoGeo, matRubber);
            iso.position.set(sx * (L.baseW * 0.44), L.baseH + 0.015 * S, sz * (L.baseD * 0.42));
            const bolt = makeMesh(`shredder_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.032 * S, sz * (L.baseD * 0.42));
            animGroup.add(iso, bolt);
        }
    }
    isoGeo.dispose();
    boltGeo.dispose();

    // 2. Twin Cast-Iron Support Pedestals & Armored Shredder Chamber
    const frameH = L.chamberTopY - L.baseH;
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, frameH, L.chamberD + 0.16 * S, 0.028 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const frame = markNamedPart(makeMesh(`shredder_side_frame_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matIron));
        frame.position.set(sx * (L.chamberW * 0.5 + 0.06 * S), L.baseH + frameH * 0.5 - 0.01 * S, 0);
        animGroup.add(frame);
    }
    sideFrameGeo.dispose();

    const chamberWallH = L.chamberTopY - L.chamberBotY;
    const frontWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.04 * S, chamberWallH, L.wallThick, 0.022 * S, 2, L.smooth));
    const frontChamberWall = markNamedPart(makeMesh('shredder_chamber_front', frontWallGeo, matBody));
    frontChamberWall.position.set(0, L.chamberBotY + chamberWallH * 0.5, L.chamberD * 0.5 - L.wallThick * 0.35);
    animGroup.add(frontChamberWall);
    frontWallGeo.dispose();

    const rearFullH = L.chamberTopY - L.baseH;
    const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.04 * S, rearFullH, L.wallThick + 0.02 * S, 0.022 * S, 2, L.smooth));
    const rearChamberWall = markNamedPart(makeMesh('shredder_chamber_rear', rearWallGeo, matBody));
    rearChamberWall.position.set(0, L.baseH + rearFullH * 0.5 - 0.01 * S, -(L.chamberD * 0.5 - L.wallThick * 0.35));
    animGroup.add(rearChamberWall);
    rearWallGeo.dispose();

    // Rear Maintenance Hatch + Louvers + Hazard Stencil (Back-3/4 Polish)
    const rearHatchGeo = makeRecessedPanel(0.68 * S, 0.44 * S, 0.065 * S, 0.045 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' });
    const rearHatch = markNamedPart(makeMesh('shredder_rear_hatch', rearHatchGeo, matIron));
    rearHatch.position.set(0, L.baseH + 0.38 * S, -(L.chamberD * 0.5 + 0.03 * S));
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const latchGeo = makeRoundedBox(0.032 * S, 0.12 * S, 0.04 * S, 0.008 * S, 1, L.smooth);
    const rearLatch = makeMesh('shredder_rear_latch', latchGeo, matBrass);
    rearLatch.position.set(0.24 * S, L.baseH + 0.38 * S, -(L.chamberD * 0.5 + 0.062 * S));
    animGroup.add(rearLatch);
    latchGeo.dispose();

    // Hydraulic Oil Reservoir Tank on Rear-Right (-Z, -X)
    const tankGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.145 * S, 0.03 * S], [0.145 * S, 0.36 * S], [0.125 * S, 0.39 * S], [0, 0.39 * S]
    ], lodSeg(14, 10));
    const oilTank = markNamedPart(makeMesh('shredder_hydraulic_tank', tankGeo, matIron));
    oilTank.position.set(-0.42 * S, L.baseH + 0.02 * S, -0.56 * S);
    animGroup.add(oilTank);
    tankGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.04 * S], [0, 0.04 * S]], 10);
    const oilCap = makeMesh('shredder_hydraulic_cap', capGeo, matBrass);
    oilCap.position.set(-0.42 * S, L.baseH + 0.40 * S, -0.56 * S);
    animGroup.add(oilCap);
    capGeo.dispose();

    // Mount Front & Rear Hazard Decals
    mountSurfaceDecal('shredder_hazard_front', frontChamberWall, matHazardDecal, [0.84 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('shredder_hazard_rear', rearChamberWall, matHazardDecal, [0.82 * S, 0.19 * S], {
        face: '-z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Interior Dark Discharge Funnel Floor inside Chamber
    const funnelFloorGeo = makeRoundedBox(L.chamberW - 0.04 * S, 0.055 * S, L.chamberD - 0.14 * S, 0.012 * S, 1, L.smooth);
    const funnelFloor = makeMesh('shredder_chamber_floor', funnelFloorGeo, matIron);
    funnelFloor.position.set(0, L.chamberBotY - 0.16 * S, 0.04 * S);
    funnelFloor.rotation.x = 0.34;
    animGroup.add(funnelFloor);
    funnelFloorGeo.dispose();

    // Bearing Pillow Blocks on Left (+X) and Right (-X) Side Frames
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pillow = makeMesh(`shredder_bearing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillowGeo, matBody);
            pillow.position.set(sx * (L.chamberW * 0.5 + 0.13 * S), L.shaftY, sz * L.shaftSepZ);
            animGroup.add(pillow);
        }
    }
    pillowGeo.dispose();

    // 3. Twin Counter-Rotating Shredder Shafts (rotor_pivot + gear_pivot, X-axis, aoAxis: 'radial_x')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.shaftY, L.shaftSepZ], {
        role: 'shredder_shaft_front', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.shaftY, -L.shaftSepZ], {
        role: 'shredder_shaft_rear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftLen = L.chamberW + 0.44 * S;
    const shaftGeo = makeLatheProfile([
        [0, -shaftLen * 0.5], [L.rShaft, -shaftLen * 0.5], [L.rShaft, shaftLen * 0.5], [0, shaftLen * 0.5]
    ], lodSeg(12, 8));
    shaftGeo.rotateZ(Math.PI * 0.5);

    const bladeThick = (0.76 * S) / (bladeCount * 2.15);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(7, L.rBlade, L.rBlade * 0.72, 0.40),
        bladeThick, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const spacerGeo = makeLatheProfile([
        [0, -bladeThick * 0.55], [L.rShaft * 1.48, -bladeThick * 0.55], [L.rShaft * 1.48, bladeThick * 0.55], [0, bladeThick * 0.55]
    ], lodSeg(10, 8));
    spacerGeo.rotateZ(Math.PI * 0.5);

    const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rDriveGear, L.rDriveGear * 0.80, 0.45),
        0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));

    const spanX = L.chamberW - 0.16 * S;
    const stepX = spanX / bladeCount;
    const shaftDefs = [
        { pivot: rotorPivot, tag: 'f', xShift: -stepX * 0.24 },
        { pivot: gearPivot, tag: 'b', xShift: stepX * 0.24 }
    ];
    for (const def of shaftDefs) {
        def.pivot.add(markNamedPart(makeMesh(`shredder_shaft_${def.tag}`, shaftGeo, matBlade)));
        for (let i = 0; i < bladeCount; i++) {
            const xPos = -spanX * 0.5 + (i + 0.5) * stepX + def.xShift;
            const disc = makeMesh(`shredder_blade_${def.tag}_${i + 1}`, bladeGeo, matBlade);
            disc.position.set(xPos, 0, 0);
            disc.rotation.x = i * 0.52 + (def.tag === 'b' ? 0.26 : 0);
            def.pivot.add(disc);
            if (i < bladeCount - 1) {
                const spacer = makeMesh(`shredder_spacer_${def.tag}_${i + 1}`, spacerGeo, matIron);
                spacer.position.set(xPos + stepX * 0.5, 0, 0);
                def.pivot.add(spacer);
            }
        }
        const driveGear = markNamedPart(makeMesh(`shredder_timing_gear_${def.tag}`, driveGearGeo, matBlade));
        driveGear.position.set(-(L.chamberW * 0.5 + 0.22 * S), 0, 0);
        driveGear.rotation.x = def.tag === 'b' ? Math.PI / 12 : 0;
        def.pivot.add(driveGear);
    }
    shaftGeo.dispose();
    bladeGeo.dispose();
    spacerGeo.dispose();
    driveGearGeo.dispose();

    // 4. Flared Trapezoidal Feed Hopper (Open Top for Clear 4-View Blade Visibility)
    const hopperGroup = makeGroup('shredder_hopper_group');
    animGroup.add(hopperGroup);

    const hopMidY = L.chamberTopY + L.hopperH * 0.5 - 0.02 * S;
    const hopTilt = 0.34;
    const hopSlopeH = L.hopperH / Math.cos(hopTilt);
    const hopFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperTopW - 0.16 * S, hopSlopeH, 0.055 * S, 0.014 * S, 2, L.smooth, 1.24));
    for (const sz of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`shredder_hopper_wall_${sz > 0 ? 'f' : 'b'}`, hopFBGeo, matHopper));
        wall.position.set(0, hopMidY, sz * (L.chamberD * 0.5 + 0.075 * S));
        wall.rotation.x = sz * hopTilt;
        hopperGroup.add(wall);
    }
    hopFBGeo.dispose();

    const hopLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, hopSlopeH, L.hopperTopD - 0.16 * S, 0.014 * S, 2, L.smooth, 1.24));
    for (const sx of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`shredder_hopper_wall_${sx > 0 ? 'l' : 'r'}`, hopLRGeo, matHopper));
        wall.position.set(sx * (L.chamberW * 0.5 + 0.08 * S), hopMidY, 0);
        wall.rotation.z = -sx * hopTilt;
        hopperGroup.add(wall);
    }
    hopLRGeo.dispose();

    const lipY = L.chamberTopY + L.hopperH - 0.02 * S;
    const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperTopW + 0.04 * S, 0.065 * S, 0.085 * S, 0.016 * S, 2, L.smooth));
    const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, L.hopperTopD - 0.08 * S, 0.016 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const rim = makeMesh(`shredder_hopper_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matIron);
        rim.position.set(0, lipY, sz * (L.hopperTopD * 0.5));
        hopperGroup.add(rim);
    }
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`shredder_hopper_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matIron);
        rim.position.set(sx * (L.hopperTopW * 0.5), lipY, 0);
        hopperGroup.add(rim);
    }
    rimFBGeo.dispose();
    rimLRGeo.dispose();

    // 5. Heavy Asymmetric Side Drive Motor & Gearbox (-X Side)
    const motorPedestal = markNamedPart(makeMesh(
        'shredder_motor_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.motorY - L.baseH - 0.12 * S, 0.54 * S, 0.024 * S, 2, L.smooth)),
        matIron
    ));
    motorPedestal.position.set(L.motorX, L.baseH + (L.motorY - L.baseH - 0.12 * S) * 0.5 - 0.01 * S, -0.06 * S);
    animGroup.add(motorPedestal);

    const motorGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rMotor * 0.78, -0.26 * S], [L.rMotor, -0.20 * S],
        [L.rMotor, 0.20 * S], [L.rMotor * 0.82, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(16, 12));
    motorGeo.rotateZ(Math.PI * 0.5);
    const driveMotor = markNamedPart(makeMesh('shredder_drive_motor', motorGeo, matIron));
    driveMotor.position.set(L.motorX - 0.02 * S, L.motorY, -0.08 * S);
    animGroup.add(driveMotor);
    motorGeo.dispose();

    const motorFinGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, L.smooth);
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const fin = makeMesh(`shredder_motor_fin_${k + 1}`, motorFinGeo, matBody);
        fin.position.set(L.motorX - 0.02 * S, L.motorY + Math.cos(ang) * (L.rMotor + 0.006 * S), -0.08 * S + Math.sin(ang) * (L.rMotor + 0.006 * S));
        fin.rotation.x = ang;
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    // Gearbox Shroud (Partially Open on +Z Front so Timing Gears Remain Visible!)
    const gearShroud = markNamedPart(makeMesh(
        'shredder_gearbox_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.78 * S, 0.026 * S, 2, L.smooth)),
        matBody
    ));
    gearShroud.position.set(-(L.chamberW * 0.5 + 0.22 * S), L.shaftY - 0.04 * S, -0.06 * S);
    animGroup.add(gearShroud);

    // Flanged Hydraulic/Coolant Pipe Ports (port_a & port_b)
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], lodSeg(12, 8));
    const portA = markNamedPart(makeMesh('shredder_pipe_port_a', flangeGeo, matIron));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-(L.chamberW * 0.5 + 0.29 * S), L.baseH + 0.34 * S, -0.32 * S);
    const portB = markNamedPart(makeMesh('shredder_pipe_port_b', flangeGeo, matIron));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.chamberW * 0.5 + 0.13 * S, L.baseH + 0.34 * S, -0.32 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // 6. Front-Left Operator Control Console (+X, +Z Asymmetric Focal Point)
    const consolePedestal = markNamedPart(makeMesh(
        'shredder_console_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.86 * S, 0.16 * S, 0.022 * S, 2, L.smooth)),
        matIron
    ));
    consolePedestal.position.set(L.consoleX, L.baseH + 0.42 * S, L.consoleZ);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'shredder_console_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.24 * S, 0.024 * S, 2, L.smooth)),
        matBody
    ));
    consoleHead.position.set(L.consoleX, L.baseH + 0.92 * S, L.consoleZ + 0.02 * S);
    consoleHead.rotation.x = -0.36;
    animGroup.add(consoleHead);

    mountSurfaceDecal('shredder_hmi_screen', consoleHead, matHmiDecal, [0.28 * S, 0.18 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const eStopBase = makeMesh('shredder_estop_base', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
    eStopBase.rotation.x = Math.PI * 0.5 - 0.36;
    eStopBase.position.set(L.consoleX + 0.11 * S, L.baseH + 0.82 * S, L.consoleZ + 0.16 * S);
    const eStopCap = makeMesh('shredder_estop_button', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.040 * S, 0.024 * S], [0.036 * S, 0.044 * S], [0, 0.048 * S]], 12), matStopRed);
    eStopCap.rotation.x = Math.PI * 0.5 - 0.36;
    eStopCap.position.set(L.consoleX + 0.11 * S, L.baseH + 0.812 * S, L.consoleZ + 0.182 * S);
    animGroup.add(eStopBase, eStopCap);

    // Circular Analog Hydraulic Pressure Gauge on Right Side of Front Chamber
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [0, 0.055 * S]], lodSeg(16, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('shredder_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.38 * S, L.chamberBotY + 0.14 * S, L.chamberD * 0.5 + 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeGlassGeo = makeLatheProfile([[0, 0], [L.rGauge * 0.88, 0], [L.rGauge * 0.88, 0.012 * S], [0, 0.018 * S]], lodSeg(14, 10));
    gaugeGlassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('shredder_pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.position.set(-0.38 * S, L.chamberBotY + 0.14 * S, L.chamberD * 0.5 + 0.068 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    mountSurfaceDecal('shredder_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Armored Power Conduit connecting Console Pedestal to Drive Motor
    const conduitGeo = makeTaperedTube([
        [L.consoleX, L.baseH + 0.18 * S, L.consoleZ - 0.06 * S],
        [L.consoleX - 0.18 * S, L.baseH + 0.12 * S, -0.46 * S],
        [-0.36 * S, L.baseH + 0.14 * S, -0.52 * S],
        [L.motorX + 0.08 * S, L.motorY - 0.12 * S, -0.16 * S]
    ], 0.026 * S, lodSeg(18, 12), 8);
    animGroup.add(makeMesh('shredder_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 7. Optional Front Outfeed Discharge Chute (Structure Knob 1)
    let chuteMesh = null;
    if (hasOutfeedChute) {
        const chuteBedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW - 0.12 * S, 0.055 * S, 0.62 * S, 0.014 * S, 2, L.smooth));
        chuteMesh = markNamedPart(makeMesh('shredder_outfeed_chute', chuteBedGeo, matIron));
        chuteMesh.position.set(0, L.baseH + 0.24 * S, L.chamberD * 0.5 + 0.22 * S);
        chuteMesh.rotation.x = 0.34;
        animGroup.add(chuteMesh);
        chuteBedGeo.dispose();

        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.18 * S, 0.60 * S, 0.012 * S, 1, L.smooth));
        for (const sx of [-1, 1]) {
            const skirt = makeMesh(`shredder_chute_skirt_${sx > 0 ? 'l' : 'r'}`, skirtGeo, matBody);
            skirt.position.set(sx * (L.chamberW * 0.5 - 0.08 * S), L.baseH + 0.32 * S, L.chamberD * 0.5 + 0.22 * S);
            skirt.rotation.x = 0.34;
            animGroup.add(skirt);

            makeStrutBetween(
                `shredder_chute_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.chamberW * 0.5 - 0.10 * S), L.baseH + 0.02 * S, L.chamberD * 0.5 + 0.36 * S],
                [sx * (L.chamberW * 0.5 - 0.10 * S), L.baseH + 0.18 * S, L.chamberD * 0.5 + 0.36 * S],
                0.024 * S, matIron, { embed: 0.025 * S, parent: animGroup }
            );
        }
        skirtGeo.dispose();

        const flapGeo = makeRoundedBox(0.14 * S, 0.17 * S, 0.018 * S, 0.005 * S, 1, L.smooth);
        for (let f = 0; f < 5; f++) {
            const fx = -0.34 * S + f * 0.17 * S;
            const flap = makeMesh(`shredder_splash_flap_${f + 1}`, flapGeo, matRubber);
            flap.position.set(fx, L.chamberBotY - 0.07 * S, L.chamberD * 0.5 + 0.02 * S);
            flap.rotation.x = 0.14;
            animGroup.add(flap);
        }
        flapGeo.dispose();
    }

    // 8. Optional Hopper Safety Cage & Elevated Beacon Tower (Structure Knob 2)
    if (hasSafetyCage) {
        const railH = 0.30 * S;
        const railTopY = lipY + railH;
        const postCorners = [
            [-L.hopperTopW * 0.48, -L.hopperTopD * 0.48],
            [L.hopperTopW * 0.48, -L.hopperTopD * 0.48],
            [L.hopperTopW * 0.48, L.hopperTopD * 0.48],
            [-L.hopperTopW * 0.48, L.hopperTopD * 0.48]
        ];
        for (let i = 0; i < postCorners.length; i++) {
            const [cx, cz] = postCorners[i];
            makeStrutBetween(
                `shredder_cage_post_${i + 1}`,
                [cx, lipY + 0.01 * S, cz],
                [cx, railTopY, cz],
                0.022 * S, matBody, { embed: 0.02 * S, parent: animGroup }
            );
            const [nx, nz] = postCorners[(i + 1) % postCorners.length];
            makeStrutBetween(
                `shredder_cage_rail_${i + 1}`,
                [cx, railTopY - 0.015 * S, cz],
                [nx, railTopY - 0.015 * S, nz],
                0.020 * S, matBody, { embed: 0.015 * S, parent: animGroup }
            );
        }

        // Elevated Status Beacon Mast on Rear-Left Corner (+X, -Z)
        const mastX = L.hopperTopW * 0.48;
        const mastZ = -L.hopperTopD * 0.48;
        makeStrutBetween(
            'shredder_beacon_mast',
            [mastX, railTopY - 0.02 * S, mastZ],
            [mastX, railTopY + 0.24 * S, mastZ],
            0.020 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
        const beaconBase = makeMesh(
            'shredder_beacon_base',
            makeLatheProfile([[0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.12, 0.036 * S], [L.rBeacon * 0.88, 0.052 * S], [0, 0.052 * S]], 12),
            matBrass
        );
        beaconBase.position.set(mastX, railTopY + 0.23 * S, mastZ);
        const beaconDome = markNamedPart(makeMesh(
            'shredder_status_beacon',
            makeLatheProfile([
                [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon, 0.035 * S],
                [L.rBeacon * 0.92, 0.085 * S], [L.rBeacon * 0.55, 0.115 * S], [0, 0.125 * S]
            ], 12),
            matBeacon, false
        ));
        beaconDome.position.set(mastX, railTopY + 0.275 * S, mastZ);
        animGroup.add(beaconBase, beaconDome);
    } else {
        // Compact Low-Profile Beacon on Console Head when Safety Cage is Off
        const beaconDome = markNamedPart(makeMesh(
            'shredder_status_beacon',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.042 * S], [0, 0.068 * S]], 10),
            matBeacon, false
        ));
        beaconDome.position.set(L.consoleX - 0.11 * S, L.baseH + 1.07 * S, L.consoleZ - 0.02 * S);
        animGroup.add(beaconDome);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.chamberW * 0.5 + 0.43 * S), L.baseH + 0.34 * S, -0.32 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chamberW * 0.5 + 0.27 * S, L.baseH + 0.34 * S, -0.32 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, frontChamberWall, rearChamberWall, driveMotor, consoleHead], {
        name: 'col_shredder_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(hopperGroup, {
        name: 'col_shredder_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (chuteMesh) {
        addAutoCollider(chuteMesh, {
            name: 'col_shredder_chute', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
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