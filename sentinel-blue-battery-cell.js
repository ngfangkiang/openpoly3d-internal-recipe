// Asset: sentinel_blue_battery_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Energy Cell Pickup (handheld_showcase, vinyl_chibi G2 silhouette)
// Interfaces: core_pivot (energy_core), pickup_center (pickup), 512px telemetry decal

export const meta = {
    id: 'sentinel_blue_battery_cell',
    name: 'Sentinel Blue Battery Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'energy_cell', 'recharge_module'],
    sceneTags: ['scifi', 'battery', 'energy_cell', 'sentinel', 'blue', 'powerup', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sentinel_blue', options: ['sentinel_blue', 'cobalt_overdrive', 'arctic_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.00, step: 0.05 },
        cellHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sentinel Standard',
            values: { colorway: 'sentinel_blue', accentColor: '', chargeLevel: 0.80, cellHeight: 0.44, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reserve Cell',
            values: { colorway: 'arctic_stealth', accentColor: '', chargeLevel: 0.45, cellHeight: 0.34, hasRollCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Overdrive Cell',
            values: { colorway: 'cobalt_overdrive', accentColor: '', chargeLevel: 1.00, cellHeight: 0.54, hasRollCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Active Surge Night',
            values: { colorway: 'sentinel_blue', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 0.46, hasRollCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Core Module',
            values: { colorway: 'cobalt_overdrive', accentColor: '#38BDF8', chargeLevel: 0.65, cellHeight: 0.48, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sentinel_charging_dock', 'plasma_shield_capacitor', 'tactical_med_stim_pack', 'cyber_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sentinel_blue', 'cobalt_overdrive', 'arctic_stealth'], 'sentinel_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.00, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.34, 0.56, 0.44);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasRollCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        sentinel_blue: {
            armor: '#1E52B8',
            chassis: '#293240',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            core: '#00D8FF',
            grip: '#343D4B'
        },
        cobalt_overdrive: {
            armor: '#15368A',
            chassis: '#232A36',
            metal: '#C4D0DC',
            brass: '#E0AC48',
            core: '#25B6FF',
            grip: '#2B3340'
        },
        arctic_stealth: {
            armor: '#4A6FA5',
            chassis: '#353F4E',
            metal: '#CFD9E4',
            brass: '#C89B54',
            core: '#5CEBFF',
            grip: '#3E4856'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sentinel_blue;
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = cellHeight * S;
    const baseH = 0.056 * S;
    const skirtH = 0.044 * S;
    const topCrownH = 0.068 * S;
    const collarH = 0.028 * S;
    const termH = 0.030 * S;
    const chamberBotY = baseH + skirtH - 0.008 * S;
    const chamberTopY = Math.max(chamberBotY + 0.14 * S, bodyH - topCrownH - collarH - termH);
    const chamberH = chamberTopY - chamberBotY;

    const L = strictLayout({
        S,
        bodyH,
        baseH,
        skirtH,
        topCrownH,
        collarH,
        termH,
        wBase: 0.220 * S,
        dBase: 0.220 * S,
        wSkirt: 0.204 * S,
        dSkirt: 0.204 * S,
        wTop: 0.208 * S,
        dTop: 0.208 * S,
        chamberBotY,
        chamberTopY,
        chamberH,
        coreCenterY: chamberBotY + chamberH * 0.5,
        rGlass: 0.084 * S,
        rCore: 0.066 * S,
        rCoreRod: 0.024 * S,
        rCollar: 0.058 * S,
        rTerminal: 0.036 * S,
        rPillar: 0.098 * S,
        rCage: 0.114 * S,
        consoleW: 0.096 * S,
        consoleH: 0.092 * S,
        screenW: 0.078 * S,
        screenH: 0.072 * S,
        totalH: chamberTopY + topCrownH + collarH + termH - 0.012 * S
    });

    const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matChassis = makeMat('mat_cell_chassis', 'secondary_trim', {
        color: pal.chassis,
        roughness: 0.78,
        metalness: 0.08,
        microKind: 'rubber'
    });
    const matGrip = makeMat('mat_cell_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#BCEEFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false,
        renderOrder: 4
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.06,
        transparent: false,
        depthWrite: true,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.88, 1.12] });

    const chargePct = Math.round(chargeLevel * 100);
    const matTelemetryDecal = makeCanvasDecal('mat_cell_telemetry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1322';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E52B8';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#7DD3FC';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SENTINEL S-09', 36, 86, w - 72);

        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('48.0V // CELL', 36, 134, w - 72);

        const barCount = 8;
        const filled = Math.max(1, Math.round(chargeLevel * barCount));
        const bx0 = 38;
        const bw = (w - 76 - (barCount - 1) * 12) / barCount;
        for (let i = 0; i < barCount; i++) {
            ctx.fillStyle = i < filled ? coreHex : '#1A2B45';
            ctx.fillRect(bx0 + i * (bw + 12), 185, bw, 128);
        }

        ctx.fillStyle = '#E0F2FE';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${chargePct}%`, w * 0.5, 405, w - 72);

        ctx.fillStyle = '#60A5FA';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('STATUS: NOMINAL', w * 0.5, 456, w - 72);
    }, {
        width: 512,
        height: 512,
        transparent: false,
        roughness: 0.20,
        metalness: 0.05,
        emissive: '#38BDF8',
        emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: '#38BDF8',
        dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matPolarityDecal = makeCanvasDecal('mat_cell_polarity_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0AC48';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(w * 0.44, h * 0.24, w * 0.12, h * 0.52);
        ctx.fillRect(w * 0.24, h * 0.44, w * 0.52, h * 0.12);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        transparent: true,
        roughness: 0.30,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sentinel_blue;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
        if (matByName.mat_cell_chassis) matByName.mat_cell_chassis.color.set(p.chassis);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_grip) matByName.mat_cell_grip.color.set(p.grip);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(glow);
            setDayEmissive(matByName.mat_cell_core, glow, 0.42);
            setNightEmissive(matByName.mat_cell_core, glow, 1.50);
        }
        if (matByName.mat_cell_telemetry_decal) {
            setDayEmissive(matByName.mat_cell_telemetry_decal, '#38BDF8', 0.30);
            setNightEmissive(matByName.mat_cell_telemetry_decal, glow, 0.95);
        }
    });

    // 1. Primary Base Foot & Shock-Absorbing Corner Bumpers
    const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wBase, L.baseH, L.dBase, 0.018 * S, 2, 2.8));
    const baseFoot = makeMesh('cell_base_foot', baseFootGeo, matChassis);
    baseFoot.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseFoot));
    baseFootGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.88, 0.056 * S, 0.012 * S, 1, 2.5));
    const cornerSigns = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const bmp = makeMesh(`cell_base_bumper_${i + 1}`, bumperGeo, matGrip);
        bmp.position.set(sx * (L.wBase * 0.5 - 0.014 * S), L.baseH * 0.44, sz * (L.dBase * 0.5 - 0.014 * S));
        animGroup.add(bmp);
    }
    bumperGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wSkirt, L.skirtH, L.dSkirt, 0.014 * S, 2, 2.8));
    const lowerSkirt = makeMesh('cell_lower_armor_skirt', skirtGeo, matArmor);
    lowerSkirt.position.set(0, L.baseH + L.skirtH * 0.5 - 0.008 * S, 0);
    animGroup.add(markNamedPart(lowerSkirt));
    skirtGeo.dispose();

    // 2. Energy Core Pivot (core_pivot) & Luminous Plasma Containment
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const coreRodGeo = makeLatheProfile([
        [0, -L.chamberH * 0.52],
        [L.rCoreRod, -L.chamberH * 0.52],
        [L.rCoreRod * 1.15, -L.chamberH * 0.36],
        [L.rCoreRod * 0.92, 0],
        [L.rCoreRod * 1.15, L.chamberH * 0.36],
        [L.rCoreRod, L.chamberH * 0.52],
        [0, L.chamberH * 0.52]
    ], 14);
    corePivot.add(makeMesh('cell_core_spine_rod', coreRodGeo, matMetal));
    coreRodGeo.dispose();

    const plasmaBotLocal = -L.chamberH * 0.5 + 0.014 * S;
    const plasmaMaxSpan = L.chamberH - 0.028 * S;
    const plasmaTopLocal = plasmaBotLocal + plasmaMaxSpan * chargeLevel;
    const plasmaGeo = makeLatheProfile([
        [0, plasmaBotLocal],
        [L.rCore * 0.88, plasmaBotLocal],
        [L.rCore, plasmaBotLocal + 0.014 * S],
        [L.rCore, Math.max(plasmaBotLocal + 0.018 * S, plasmaTopLocal - 0.010 * S)],
        [L.rCore * 0.86, plasmaTopLocal],
        [0, plasmaTopLocal]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('cell_plasma_column', plasmaGeo, matCore, false)));
    plasmaGeo.dispose();

    const coilRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.92, -0.009 * S],
        [L.rCore * 1.10, -0.007 * S],
        [L.rCore * 1.10, 0.007 * S],
        [L.rCore * 0.92, 0.009 * S]
    ], 16));
    for (let i = 0; i < 3; i++) {
        const yOff = (-0.30 + i * 0.30) * L.chamberH;
        const ring = makeMesh(`cell_induction_coil_${i + 1}`, coilRingGeo, matMetal);
        ring.position.set(0, yOff, 0);
        corePivot.add(ring);
    }
    coilRingGeo.dispose();

    const capNodeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.chamberH * 0.72, 8);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const node = makeMesh(`cell_capacitor_rod_${i + 1}`, capNodeGeo, matBrass);
        node.position.set(Math.cos(a) * (L.rCore * 0.74), 0, Math.sin(a) * (L.rCore * 0.74));
        corePivot.add(node);
    }
    capNodeGeo.dispose();

    // Outer Borosilicate Containment Cylinder (FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY - 0.008 * S],
        [L.rGlass, L.chamberBotY - 0.008 * S],
        [L.rGlass, L.chamberTopY + 0.008 * S],
        [0, L.chamberTopY + 0.008 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('cell_containment_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 3. Structural Frame Pillars, Front Telemetry Console & Rear Cooling Radiator
    const pillarH = L.chamberH + 0.032 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, pillarH, 0.026 * S, 0.006 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const pillar = makeMesh(`cell_frame_pillar_${i + 1}`, pillarGeo, matArmor);
        pillar.position.set(Math.cos(ang) * L.rPillar, L.coreCenterY, Math.sin(ang) * L.rPillar);
        pillar.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, 0.024 * S, 0.006 * S, 1, 2.6));
    const frontConsole = makeMesh('cell_front_console', consoleGeo, matArmor);
    frontConsole.position.set(0, L.chamberBotY + L.consoleH * 0.52, L.rGlass + 0.016 * S);
    animGroup.add(markNamedPart(frontConsole));
    consoleGeo.dispose();

    const screenPlateGeo = makeRoundedBox(L.screenW, L.screenH, 0.008 * S, 0.002 * S, 1, 2.2);
    const screenPlate = makeMesh('cell_telemetry_plate', screenPlateGeo, matChassis);
    screenPlate.position.set(0, L.chamberBotY + L.consoleH * 0.52, L.rGlass + 0.028 * S);
    animGroup.add(screenPlate);
    screenPlateGeo.dispose();

    mountSurfaceDecal('cell_telemetry_screen', screenPlate, matTelemetryDecal, [L.screenW * 0.92, L.screenH * 0.92], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Back-3/4 Polish: Dorsal Heatsink Radiator & Docking Interlock Port
    const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.chamberH * 0.86, 0.024 * S, 0.006 * S, 1, 2.6));
    const rearSpine = makeMesh('cell_rear_radiator_spine', rearSpineGeo, matArmor);
    rearSpine.position.set(0, L.coreCenterY, -(L.rGlass + 0.016 * S));
    animGroup.add(markNamedPart(rearSpine));
    rearSpineGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const fy = L.chamberBotY + L.chamberH * (0.28 + i * 0.16);
        const fin = makeMesh(`cell_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, fy, -(L.rGlass + 0.028 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const dockPortGeo = makeRecessedPanel(0.056 * S, 0.036 * S, 0.016 * S, 0.008 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
    const dockPort = makeMesh('cell_rear_dock_port', dockPortGeo, matChassis);
    dockPort.position.set(0, L.chamberBotY + 0.028 * S, -(L.rGlass + 0.026 * S));
    animGroup.add(dockPort);
    dockPortGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.010 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const pin = makeMesh(`cell_dock_contact_${idx + 1}`, pinGeo, matBrass);
        pin.position.set(sx * 0.012 * S, L.chamberBotY + 0.028 * S, -(L.rGlass + 0.028 * S));
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 4. Top Armor Crown, Stepped Terminal Collar & High-Voltage Brass Lug
    const topCrownY = L.chamberTopY + L.topCrownH * 0.5 - 0.008 * S;
    const topCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wTop, L.topCrownH, L.dTop, 0.018 * S, 2, 2.8));
    const topCrown = makeMesh('cell_top_crown', topCrownGeo, matArmor);
    topCrown.position.set(0, topCrownY, 0);
    animGroup.add(markNamedPart(topCrown));
    topCrownGeo.dispose();

    const crownTopSurfaceY = topCrownY + L.topCrownH * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, crownTopSurfaceY - 0.008 * S],
        [L.rCollar * 1.12, crownTopSurfaceY - 0.008 * S],
        [L.rCollar * 1.04, crownTopSurfaceY + L.collarH * 0.65],
        [L.rCollar * 0.88, crownTopSurfaceY + L.collarH],
        [0, crownTopSurfaceY + L.collarH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('cell_terminal_collar', collarGeo, matChassis)));
    collarGeo.dispose();

    const termBotY = crownTopSurfaceY + L.collarH - 0.006 * S;
    const termTopY = termBotY + L.termH;
    const terminalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, termBotY],
        [L.rTerminal * 1.08, termBotY],
        [L.rTerminal * 1.08, termBotY + L.termH * 0.45],
        [L.rTerminal * 0.94, termBotY + L.termH * 0.55],
        [L.rTerminal * 0.94, termTopY],
        [0, termTopY]
    ], 18));
    const posTerminal = makeMesh('cell_positive_terminal', terminalGeo, matBrass);
    animGroup.add(markNamedPart(posTerminal));
    terminalGeo.dispose();

    const flatCapDiameter = L.rTerminal * 0.94 * 2;
    mountSurfaceDecal('cell_polarity_badge', posTerminal, matPolarityDecal, [flatCapDiameter * 0.84, flatCapDiameter * 0.84], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const ledGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (const [idx, sx] of [-1, 1].entries()) {
        const led = makeMesh(`cell_top_status_led_${idx + 1}`, ledGeo, matCore, false);
        led.position.set(sx * (L.wTop * 0.34), crownTopSurfaceY + 0.002 * S, L.dTop * 0.30);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 5. Structure Knob: Heavy Exoskeleton Roll-Cage, Carry Handle & Side Latches
    if (hasRollCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const barPts = [
                [c * (L.rPillar - 0.004 * S), L.baseH * 0.65, s * (L.rPillar - 0.004 * S)],
                [c * L.rCage, L.chamberBotY + 0.020 * S, s * L.rCage],
                [c * L.rCage, L.chamberTopY - 0.020 * S, s * L.rCage],
                [c * (L.rPillar - 0.004 * S), topCrownY + 0.006 * S, s * (L.rPillar - 0.004 * S)]
            ];
            const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPts, 0.009 * S, 12, 8, { profile: 'round' }));
            animGroup.add(makeMesh(`cell_rollcage_bar_${i + 1}`, barGeo, matMetal));
            barGeo.dispose();
        }

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.034 * S, 0.005 * S, 1, 2.4));
        const lugX = L.wTop * 0.38;
        const lugY = crownTopSurfaceY + 0.010 * S;
        for (const [idx, sx] of [-1, 1].entries()) {
            const lug = makeMesh(`cell_handle_lug_${idx + 1}`, lugGeo, matMetal);
            lug.position.set(sx * lugX, lugY, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const handleTopY = termTopY + 0.044 * S;
        const handlePts = [
            [-lugX, lugY + 0.006 * S, 0],
            [-lugX * 1.02, handleTopY - 0.014 * S, 0],
            [-lugX * 0.72, handleTopY, 0],
            [lugX * 0.72, handleTopY, 0],
            [lugX * 1.02, handleTopY - 0.014 * S, 0],
            [lugX, lugY + 0.006 * S, 0]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.009 * S, 18, 8, { profile: 'round' }));
        animGroup.add(markNamedPart(makeMesh('cell_carry_handle', handleGeo, matMetal)));
        handleGeo.dispose();

        const gripGeo = makeRoundedBox(lugX * 1.10, 0.026 * S, 0.026 * S, 0.010 * S, 1, 2.5);
        const handleGrip = makeMesh('cell_handle_grip', gripGeo, matGrip);
        handleGrip.position.set(0, handleTopY, 0);
        animGroup.add(handleGrip);
        gripGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.038 * S, 0.005 * S, 1, 2.4));
        for (const [idx, sx] of [-1, 1].entries()) {
            const latch = makeMesh(`cell_side_latch_${idx + 1}`, latchGeo, matBrass);
            latch.position.set(sx * (L.rGlass + 0.022 * S), L.coreCenterY, 0);
            animGroup.add(latch);
        }
        latchGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_battery_cell_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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