// Asset: conveyor_belt_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Industrial motorized conveyor belt platform with spinning X-axis drums, side drive gear, and modular arch.

export const meta = {
    id: 'conveyor_belt_platform',
    name: 'Conveyor Belt Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'conveyor_transport', 'pipe_ports'],
    sceneTags: ['conveyor', 'belt', 'platform', 'factory', 'machinery', 'industrial', 'warehouse', 'automation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'cobalt_automation'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        hasSensorArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Line',
            values: { colorway: 'hazard_yellow', accentColor: '', beltLength: 2.2, hasSideRails: true, hasSensorArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Conveyor',
            values: { colorway: 'factory_steel', accentColor: '', beltLength: 1.6, hasSideRails: false, hasSensorArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Automated Line',
            values: { colorway: 'cobalt_automation', accentColor: '', beltLength: 2.8, hasSideRails: true, hasSensorArch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Scanner',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', beltLength: 2.2, hasSideRails: true, hasSensorArch: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Guarded Belt',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', beltLength: 2.4, hasSideRails: true, hasSensorArch: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['factory_robotic_arm', 'industrial_sorting_chute', 'warehouse_pallet_crate', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'cobalt_automation'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 1.6, 2.8, 2.2);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const hasSensorArch = options.hasSensorArch !== undefined ? Boolean(options.hasSensorArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasSideRails, hasSensorArch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { chassis: '#D89E28', iron: '#363D47', steel: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#1D2128' },
        factory_steel: { chassis: '#5A6675', iron: '#2F353F', steel: '#C8D2DC', brass: '#CFA052', glow: '#3FB950', stripe: '#E0A82E' },
        cobalt_automation: { chassis: '#2D62A8', iron: '#2B313B', steel: '#CCD6E0', brass: '#D8AD58', glow: '#00E5FF', stripe: '#F0B429' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrumVal = 0.115 * S;
    const beltThickVal = 0.024 * S;
    const beltWVal = 0.86 * S;
    const railWVal = 0.11 * S;
    const L = strictLayout({
        S,
        beltL: beltLength * S,
        halfL: beltLength * 0.5 * S,
        beltW: beltWVal,
        railW: railWVal,
        railX: beltWVal * 0.5 + railWVal * 0.5 + 0.014 * S,
        deckY: 0.78 * S,
        bedH: 0.21 * S,
        rDrum: rDrumVal,
        beltThick: beltThickVal,
        rBeltOut: rDrumVal + beltThickVal,
        rBeltIn: rDrumVal + 0.004 * S,
        beltTopY: 0.78 * S + rDrumVal + beltThickVal,
        footH: 0.055 * S,
        rRoller: 0.036 * S,
        rGear: 0.145 * S,
        rGauge: 0.088 * S,
        archZ: 0.12 * S,
        archH: 0.72 * S,
        cleatCount: Math.max(8, Math.round(beltLength * 5)),
        idlerCount: Math.max(3, Math.round(beltLength * 2) - 1)
    });

    const matChassis = makeMat('mat_conv_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.76,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_conv_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDrumSteel = makeMat('mat_conv_drum', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matDriveGear = makeMat('mat_conv_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBelt = makeMat('mat_conv_belt', 'secondary_trim', {
        color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    registerMaterialEffect(matBelt, { scrollUV: [0, 0.45] });
    const matRubberPad = makeMat('mat_conv_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matStopRed = makeMat('mat_conv_stop_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.06
    });
    const matStartGreen = makeMat('mat_conv_start_green', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.36, metalness: 0.06
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matBeacon = makeMat('mat_conv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_conv_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe === '#1D2128' ? '#E5A823' : pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.lineTo(i + 48, 0);
            ctx2d.lineTo(i + 26, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.25, h * 0.18, w * 0.50, h * 0.64);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LINE 04 // BELT', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.48, metalness: 0.12 });

    const matBeltArrow = makeCanvasDecal('mat_conv_belt_arrow', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B43C';
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        for (let row = 0; row < 3; row++) {
            const cy = h * (0.24 + row * 0.26);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.26, cy - h * 0.08);
            ctx2d.lineTo(w * 0.50, cy + h * 0.08);
            ctx2d.lineTo(w * 0.74, cy - h * 0.08);
            ctx2d.stroke();
        }
    }, { width: 256, height: 512, transparent: true, roughness: 0.78, metalness: 0.04 });

    const matGaugeDecal = makeCanvasDecal('mat_conv_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF4D5A' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + h * 0.24, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_chassis) matByName.mat_conv_chassis.color.set(p.chassis);
        if (matByName.mat_conv_iron) matByName.mat_conv_iron.color.set(p.iron);
        if (matByName.mat_conv_steel) matByName.mat_conv_steel.color.set(p.steel);
        if (matByName.mat_conv_drum) matByName.mat_conv_drum.color.set(p.steel);
        if (matByName.mat_conv_gear) matByName.mat_conv_gear.color.set(p.brass);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.28);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    const deckGroup = makeGroup('conveyor_deck_group');
    animGroup.add(deckGroup);

    // 1. Support Trestle Legs, Anti-Vibration Footpads & Cross-Bracing
    const legZs = beltLength >= 2.4 ? [-(L.halfL - 0.28 * S), 0, L.halfL - 0.28 * S] : [-(L.halfL - 0.28 * S), L.halfL - 0.28 * S];
    const colH = L.deckY - L.bedH * 0.35 - L.footH + 0.02 * S;
    const footPadGeo = makeRoundedBox(0.20 * S, L.footH, 0.22 * S, 0.012 * S, 2, 2.4);
    const footPlateGeo = makeRoundedBox(0.16 * S, 0.024 * S, 0.18 * S, 0.006 * S, 1, 2.5);
    const colGeo = makeRoundedBox(0.088 * S, colH, 0.095 * S, 0.014 * S, 2, 2.45, 0.88);
    const anchorBoltGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.5);

    for (const [zi, lz] of legZs.entries()) {
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const pad = makeMesh(`conv_foot_pad_${zi + 1}_${sideTag}`, footPadGeo, matRubberPad);
            pad.position.set(sx * L.railX, L.footH * 0.5, lz);
            const plate = makeMesh(`conv_foot_plate_${zi + 1}_${sideTag}`, footPlateGeo, matIron);
            plate.position.set(sx * L.railX, L.footH + 0.008 * S, lz);
            const col = makeMesh(`conv_leg_col_${zi + 1}_${sideTag}`, colGeo, matIron);
            col.position.set(sx * L.railX, L.footH + colH * 0.5 - 0.006 * S, lz);
            deckGroup.add(pad, plate, col);

            for (const bz of [-1, 1]) {
                const ab = makeMesh(`conv_anchor_bolt_${zi + 1}_${sideTag}_${bz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
                ab.position.set(sx * (L.railX + sx * 0.052 * S), L.footH + 0.024 * S, lz + bz * 0.062 * S);
                deckGroup.add(ab);
            }
        }
        const xBar = makeMesh(`conv_trestle_crossbar_${zi + 1}`, makeRoundedBox(L.railX * 2 - 0.04 * S, 0.064 * S, 0.068 * S, 0.010 * S, 1, 2.5), matIron);
        xBar.position.set(0, 0.28 * S, lz);
        deckGroup.add(xBar);

        const gussetYBot = 0.28 * S;
        const gussetYTop = L.deckY - L.bedH * 0.42;
        makeStrutBetween(`conv_brace_l_${zi + 1}`, [L.railX, gussetYBot, lz], [L.railX - 0.24 * S, gussetYTop, lz], 0.022 * S, matIron, { embed: 0.02 * S, parent: deckGroup });
        makeStrutBetween(`conv_brace_r_${zi + 1}`, [-L.railX, gussetYBot, lz], [-(L.railX - 0.24 * S), gussetYTop, lz], 0.022 * S, matIron, { embed: 0.02 * S, parent: deckGroup });
    }
    footPadGeo.dispose();
    footPlateGeo.dispose();
    colGeo.dispose();
    anchorBoltGeo.dispose();

    const tieLen = (L.halfL - 0.28 * S) * 2 + 0.04 * S;
    const tieBeamGeo = makeRoundedBox(0.056 * S, 0.058 * S, tieLen, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tie = makeMesh(`conv_lower_tie_${sx > 0 ? 'l' : 'r'}`, tieBeamGeo, matIron);
        tie.position.set(sx * (L.railX - 0.012 * S), 0.28 * S, 0);
        deckGroup.add(tie);
    }
    tieBeamGeo.dispose();

    // 2. Main Side Chassis Beams, Recessed Flanks, Decals & Internal Slide Deck
    const railLen = L.beltL + 0.14 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.bedH, railLen, 0.018 * S, 2, 2.45));
    const flankPanelLen = Math.min(L.beltL * 0.62, 1.38 * S);
    const sideBoltGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`conv_side_chassis_${sideTag}`, sideRailGeo, matChassis));
        rail.position.set(sx * L.railX, L.deckY, 0);
        deckGroup.add(rail);

        const recess = makeMesh(
            `conv_flank_bay_${sideTag}`,
            makeRecessedPanel(0.032 * S, L.bedH * 0.68, flankPanelLen, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matIron
        );
        recess.position.set(sx * (L.railX + L.railW * 0.5 + 0.008 * S), L.deckY, 0);
        deckGroup.add(recess);

        mountSurfaceDecal(`conv_hazard_stencil_${sideTag}`, recess, matHazardDecal, [flankPanelLen * 0.86, L.bedH * 0.42], {
            face: sx > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            insideRecess: true,
            recessDepth: 0.016 * S,
            parent: deckGroup
        });

        for (let b = 0; b < 5; b++) {
            const bz = -L.halfL * 0.82 + (b / 4) * (L.halfL * 1.64);
            const bolt = makeMesh(`conv_rail_bolt_${sideTag}_${b + 1}`, sideBoltGeo, matSteel);
            bolt.position.set(sx * (L.railX + L.railW * 0.5 + 0.006 * S), L.deckY + L.bedH * 0.36, bz);
            deckGroup.add(bolt);
        }
    }
    sideRailGeo.dispose();
    sideBoltGeo.dispose();

    const slideBed = makeMesh('conv_internal_slide_bed', makeRoundedBox(L.beltW + 0.06 * S, 0.055 * S, L.beltL - 0.16 * S, 0.010 * S, 1, 2.5), matIron);
    slideBed.position.set(0, L.deckY + L.rDrum - 0.040 * S, 0);
    deckGroup.add(slideBed);

    // 3. Continuous Stadium-Loop Conveyor Belt & Traction Cleats
    const outerPts = [];
    const innerPts = [];
    const arcSegs = 12;
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        outerPts.push([L.halfL + Math.cos(a) * L.rBeltOut, Math.sin(a) * L.rBeltOut]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        outerPts.push([-L.halfL + Math.cos(a) * L.rBeltOut, Math.sin(a) * L.rBeltOut]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 - (i / arcSegs) * Math.PI;
        innerPts.push([L.halfL + Math.cos(a) * L.rBeltIn, Math.sin(a) * L.rBeltIn]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 - (i / arcSegs) * Math.PI;
        innerPts.push([-L.halfL + Math.cos(a) * L.rBeltIn, Math.sin(a) * L.rBeltIn]);
    }

    const beltLoopGeo = makeBeveledExtrude(outerPts, L.beltW, 0.006 * S, {
        axis: 'x',
        bevelSegments: 2,
        holes: [innerPts]
    });
    const beltLoop = markNamedPart(makeMesh('conv_belt_loop', beltLoopGeo, matBelt));
    beltLoop.position.set(0, L.deckY, 0);
    deckGroup.add(beltLoop);
    beltLoopGeo.dispose();

    const cleatSideW = L.beltW * 0.24;
    const cleatGeo = makeRoundedBox(cleatSideW, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5);
    for (let c = 0; c < L.cleatCount; c++) {
        const cz = -L.halfL * 0.88 + (c / (L.cleatCount - 1)) * (L.halfL * 1.76);
        for (const sx of [-1, 1]) {
            const cleatTop = makeMesh(`conv_cleat_top_${c + 1}_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matRubberPad);
            cleatTop.position.set(sx * (L.beltW * 0.34), L.beltTopY + 0.004 * S, cz);
            deckGroup.add(cleatTop);
        }
        if (c % 2 === 0) {
            const cleatBot = makeMesh(`conv_cleat_bot_${c + 1}`, makeRoundedBox(L.beltW * 0.88, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRubberPad);
            cleatBot.position.set(0, L.deckY - L.rBeltOut - 0.003 * S, cz);
            deckGroup.add(cleatBot);
        }
    }
    cleatGeo.dispose();

    mountSurfaceDecal('conv_belt_direction_decal', beltLoop, matBeltArrow, [L.beltW * 0.36, L.beltL * 0.72], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: deckGroup
    });

    // 4. Articulated Front & Rear Drive Drums (Zeroed X-Axis Rotary Pivots) + Pillow Blocks + Idler Rollers
    const drumHalfW = L.beltW * 0.5 + 0.010 * S;
    const shaftHalfW = L.railX + L.railW * 0.5 + 0.045 * S;
    const drumGeo = makeLatheProfile([
        [0, -shaftHalfW],
        [0.036 * S, -shaftHalfW],
        [0.036 * S, -drumHalfW],
        [L.rDrum * 0.96, -drumHalfW],
        [L.rDrum, -drumHalfW + 0.018 * S],
        [L.rDrum, drumHalfW - 0.018 * S],
        [L.rDrum * 0.96, drumHalfW],
        [0.036 * S, drumHalfW],
        [0.036 * S, shaftHalfW],
        [0, shaftHalfW]
    ], 18);
    drumGeo.rotateZ(-Math.PI * 0.5);

    const drumEndCapGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.068 * S, -0.028 * S],
        [0.068 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    drumEndCapGeo.rotateZ(-Math.PI * 0.5);

    const frontDrumPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY, L.halfL], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    frontDrumPivot.add(markNamedPart(makeMesh('conv_front_drive_drum', drumGeo, matDrumSteel)));
    const frontCapL = makeMesh('conv_front_cap_l', drumEndCapGeo, matIron);
    frontCapL.position.set(L.beltW * 0.5 + 0.022 * S, 0, 0);
    const frontCapR = makeMesh('conv_front_cap_r', drumEndCapGeo, matIron);
    frontCapR.position.set(-(L.beltW * 0.5 + 0.022 * S), 0, 0);
    frontDrumPivot.add(frontCapL, frontCapR);

    const rearDrumPivot = markNamedPart(mountPivotAtLocal('roller_rear_pivot', animGroup, [0, L.deckY, -L.halfL], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    rearDrumPivot.add(markNamedPart(makeMesh('conv_rear_tail_drum', drumGeo, matDrumSteel)));
    drumGeo.dispose();
    drumEndCapGeo.dispose();

    const gearPivotX = -(L.railX + L.railW * 0.5 + 0.044 * S);
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [gearPivotX, L.deckY, L.halfL], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_spur_gear', spurGeo, matDriveGear)));
    spurGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.036 * S], [0.056 * S, -0.036 * S], [0.056 * S, 0.036 * S], [0, 0.036 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_drive_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Pillow-Block Bearings Bridging Drums into Chassis
    const pillowGeo = makeRoundedBox(0.058 * S, 0.135 * S, 0.155 * S, 0.014 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const pb = makeMesh(`conv_pillow_block_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, pillowGeo, matIron);
            pb.position.set(sx * (L.railX + L.railW * 0.5 + 0.010 * S), L.deckY, sz * L.halfL);
            deckGroup.add(pb);
        }
    }
    pillowGeo.dispose();

    // Intermediate Return Idler Rollers
    const idlerGeo = makeLatheProfile([
        [0, -L.railX],
        [L.rRoller * 0.55, -L.railX],
        [L.rRoller * 0.55, -L.beltW * 0.48],
        [L.rRoller, -L.beltW * 0.46],
        [L.rRoller, L.beltW * 0.46],
        [L.rRoller * 0.55, L.beltW * 0.48],
        [L.rRoller * 0.55, L.railX],
        [0, L.railX]
    ], 12);
    idlerGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < L.idlerCount; i++) {
        const iz = -L.halfL * 0.65 + (i / (L.idlerCount - 1)) * (L.halfL * 1.30);
        const idler = makeMesh(`conv_return_idler_${i + 1}`, idlerGeo, matSteel);
        idler.position.set(0, L.deckY - L.rDrum + L.rRoller + 0.008 * S, iz);
        deckGroup.add(idler);
    }
    idlerGeo.dispose();

    // 5. Asymmetric Hero Accent: Side Electric Drive Motor, Gearbox & Control Console (-X Side)
    const driveGroup = makeGroup('conveyor_drive_unit');
    animGroup.add(driveGroup);

    const motorX = -(L.railX + L.railW * 0.5 + 0.155 * S);
    const motorZ = L.halfL - 0.34 * S;
    const mountBracket = makeMesh('conv_motor_bracket', makeRoundedBox(0.22 * S, 0.12 * S, 0.34 * S, 0.012 * S, 2, 2.5), matIron);
    mountBracket.position.set(-(L.railX + L.railW * 0.5 + 0.07 * S), L.deckY - 0.05 * S, motorZ);
    driveGroup.add(mountBracket);

    const gearbox = markNamedPart(makeMesh('conv_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.20 * S, 0.016 * S, 2, 2.5)), matIron));
    gearbox.position.set(motorX + 0.02 * S, L.deckY, L.halfL - 0.14 * S);
    driveGroup.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.095 * S, -0.18 * S],
        [0.115 * S, -0.15 * S],
        [0.115 * S, -0.09 * S],
        [0.126 * S, -0.08 * S],
        [0.126 * S, -0.04 * S],
        [0.115 * S, -0.03 * S],
        [0.126 * S, -0.02 * S],
        [0.126 * S, 0.03 * S],
        [0.115 * S, 0.04 * S],
        [0.126 * S, 0.05 * S],
        [0.126 * S, 0.10 * S],
        [0.112 * S, 0.12 * S],
        [0.112 * S, 0.17 * S],
        [0, 0.17 * S]
    ], 16);
    motorGeo.rotateX(Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('conv_electric_motor', motorGeo, matChassis));
    motorBody.position.set(motorX, L.deckY - 0.01 * S, motorZ - 0.04 * S);
    driveGroup.add(motorBody);
    motorGeo.dispose();

    const junctionBox = makeMesh('conv_motor_jbox', makeRoundedBox(0.09 * S, 0.075 * S, 0.11 * S, 0.010 * S, 1, 2.5), matIron);
    junctionBox.position.set(motorX, L.deckY + 0.13 * S, motorZ - 0.04 * S);
    driveGroup.add(junctionBox);

    const ctrlZ = -L.halfL * 0.34;
    const ctrlX = -(L.railX + L.railW * 0.5 + 0.095 * S);
    const ctrlBox = markNamedPart(makeMesh('conv_control_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.30 * S, 0.016 * S, 2, 2.5)), matIron));
    ctrlBox.position.set(ctrlX, L.deckY + 0.02 * S, ctrlZ);
    driveGroup.add(ctrlBox);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.06, 0],
        [L.rGauge * 1.06, 0.022 * S],
        [L.rGauge * 0.94, 0.032 * S],
        [0, 0.032 * S]
    ], 18);
    gaugeBezelGeo.rotateZ(Math.PI * 0.5);
    const gaugeBezel = makeMesh('conv_speed_gauge_bezel', gaugeBezelGeo, matSteel);
    gaugeBezel.position.set(ctrlX - 0.076 * S, L.deckY + 0.03 * S, ctrlZ + 0.04 * S);
    driveGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('conv_speed_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: driveGroup
    });

    const eStopBtn = makeMesh('conv_estop_button', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.034 * S, 0.022 * S], [0.032 * S, 0.038 * S], [0, 0.040 * S]], 12), matStopRed);
    eStopBtn.position.set(ctrlX - 0.01 * S, L.deckY + 0.155 * S, ctrlZ + 0.065 * S);
    const startBtn = makeMesh('conv_start_button', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0, 0.024 * S]], 12), matStartGreen);
    startBtn.position.set(ctrlX - 0.01 * S, L.deckY + 0.155 * S, ctrlZ - 0.055 * S);
    driveGroup.add(eStopBtn, startBtn);

    const conduitPts = [
        [ctrlX, L.deckY + 0.02 * S, ctrlZ + 0.14 * S],
        [ctrlX - 0.04 * S, L.deckY - 0.08 * S, (ctrlZ + motorZ) * 0.5],
        [motorX, L.deckY + 0.06 * S, motorZ - 0.04 * S]
    ];
    const conduit = makeMesh('conv_power_conduit', makeTaperedTube(conduitPts, 0.020 * S, 14, 8), matRubberPad);
    driveGroup.add(conduit);

    // 6. Structure Knob 1: Safety Side Guide Rails & Corner Bumpers
    if (hasSideRails) {
        const railY = L.beltTopY + 0.115 * S;
        const railBarLen = L.beltL - 0.04 * S;
        const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, railBarLen, 0.009 * S, 2, 2.4));
        const postCount = beltLength >= 2.4 ? 4 : 3;
        const postGeo = makeRoundedBox(0.034 * S, 0.18 * S, 0.042 * S, 0.006 * S, 1, 2.5);
        const bumperGeo = makeRoundedBox(0.085 * S, 0.12 * S, 0.065 * S, 0.014 * S, 2, 2.4);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bar = markNamedPart(makeMesh(`conv_guard_rail_${sideTag}`, railBarGeo, matSteel));
            bar.position.set(sx * (L.beltW * 0.5 + 0.042 * S), railY, 0);
            deckGroup.add(bar);

            for (let p = 0; p < postCount; p++) {
                const pz = -L.halfL * 0.84 + (p / (postCount - 1)) * (L.halfL * 1.68);
                const post = makeMesh(`conv_rail_post_${sideTag}_${p + 1}`, postGeo, matIron);
                post.position.set(sx * (L.beltW * 0.5 + 0.052 * S), L.deckY + L.bedH * 0.5 + 0.06 * S, pz);
                deckGroup.add(post);
            }

            for (const sz of [-1, 1]) {
                const flare = makeMesh(`conv_guide_flare_${sideTag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.032 * S, 0.046 * S, 0.14 * S, 0.008 * S, 1, 2.5), matChassis);
                flare.position.set(sx * (L.beltW * 0.5 + 0.068 * S), railY, sz * (L.halfL + 0.02 * S));
                flare.rotation.y = sx * sz * 0.34;
                deckGroup.add(flare);

                const bumper = makeMesh(`conv_end_bumper_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubberPad);
                bumper.position.set(sx * L.railX, L.deckY, sz * (L.halfL + 0.092 * S));
                deckGroup.add(bumper);
            }
        }
        railBarGeo.dispose();
        postGeo.dispose();
        bumperGeo.dispose();
    }

    // 7. Structure Knob 2: Overhead Optical Scanner Gantry Arch & Status Beacon
    let archGroup = null;
    if (hasSensorArch) {
        archGroup = makeGroup('conveyor_sensor_arch');
        animGroup.add(archGroup);

        const archColH = L.archH + L.rBeltOut + 0.06 * S;
        const archColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, archColH, 0.145 * S, 0.016 * S, 2, 2.45));
        const archTopY = L.beltTopY + L.archH;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(`conv_arch_col_${sideTag}`, archColGeo, matChassis));
            col.position.set(sx * L.railX, L.deckY + archColH * 0.5 + 0.04 * S, L.archZ);
            archGroup.add(col);
        }
        archColGeo.dispose();

        const headerW = L.railX * 2 + 0.14 * S;
        const header = markNamedPart(makeMesh('conv_arch_header', bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.45)), matIron));
        header.position.set(0, archTopY + 0.06 * S, L.archZ);
        archGroup.add(header);

        const scanLens = makeMesh('conv_scanner_lens', makeRoundedBox(L.beltW * 0.78, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5), matGlass, false);
        scanLens.position.set(0, archTopY - 0.022 * S, L.archZ);
        const scanEmit = makeMesh('conv_scanner_emitter', makeRoundedBox(L.beltW * 0.72, 0.016 * S, 0.030 * S, 0.004 * S, 1, 2.5), matBeacon, false);
        scanEmit.position.set(0, archTopY - 0.012 * S, L.archZ);
        archGroup.add(scanLens, scanEmit);

        const plaqueGeo = makeRoundedBox(headerW * 0.56, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const plaque = makeMesh(`conv_arch_plaque_${sz > 0 ? 'f' : 'b'}`, plaqueGeo, matChassis);
            plaque.position.set(0, archTopY + 0.06 * S, L.archZ + sz * 0.114 * S);
            archGroup.add(plaque);
        }
        plaqueGeo.dispose();

        const beaconBase = makeMesh('conv_beacon_base', makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.04 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 12), matIron);
        beaconBase.position.set(L.railX * 0.86, archTopY + 0.135 * S, L.archZ);
        const beaconDome = markNamedPart(makeMesh('conv_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matBeacon, false));
        beaconDome.position.set(L.railX * 0.86, archTopY + 0.215 * S, L.archZ);
        archGroup.add(beaconBase, beaconDome);
    } else {
        const lowBeaconBase = makeMesh('conv_low_beacon_base', makeLatheProfile([[0, 0], [0.054 * S, 0], [0.054 * S, 0.032 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 10), matIron);
        lowBeaconBase.position.set(ctrlX, L.deckY + 0.155 * S, ctrlZ - 0.11 * S);
        const lowBeacon = markNamedPart(makeMesh('conv_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matBeacon, false));
        lowBeacon.position.set(ctrlX, L.deckY + 0.222 * S, ctrlZ - 0.11 * S);
        driveGroup.add(lowBeaconBase, lowBeacon);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.deckY, -(L.halfL + L.rBeltOut)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.deckY, L.halfL + L.rBeltOut], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', animGroup, [0, L.beltTopY, -L.halfL * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', animGroup, [0, L.beltTopY, L.halfL * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(deckGroup, { name: 'col_conveyor_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(driveGroup, { name: 'col_drive_motor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_sensor_arch', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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