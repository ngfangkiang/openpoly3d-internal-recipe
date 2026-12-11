// Asset: mining_drill_rig | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Twin-column hydraulic mining drill rig with spinning Y-axis auger, Z-axis drive gear, and telescoping lift pistons.

export const meta = {
    id: 'mining_drill_rig',
    name: 'Mining Drill Rig',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mining_drill'],
    sceneTags: ['mining', 'drill', 'rig', 'auger', 'factory', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'cobalt_heavy', 'slate_underground'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillFlutes: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        hasCoreRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', drillFlutes: 4, hasExhaustStack: true, hasCoreRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tunnel Bore',
            values: { colorway: 'slate_underground', accentColor: '', drillFlutes: 3, hasExhaustStack: false, hasCoreRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Core Heavy Rig',
            values: { colorway: 'cobalt_heavy', accentColor: '', drillFlutes: 6, hasExhaustStack: true, hasCoreRack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Rig',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', drillFlutes: 5, hasExhaustStack: true, hasCoreRack: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Electric Core Rig',
            values: { colorway: 'cobalt_heavy', accentColor: '#FF9E2C', drillFlutes: 4, hasExhaustStack: false, hasCoreRack: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['ore_crusher_mill', 'hydraulic_rock_breaker', 'mine_ventilation_fan', 'industrial_cable_reel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'cobalt_heavy', 'slate_underground'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillFlutes = clampInt(options.drillFlutes, 3, 6, 4);
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const hasCoreRack = options.hasCoreRack !== undefined ? Boolean(options.hasCoreRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillFlutes, hasExhaustStack, hasCoreRack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E0A122', frame: '#363D47', steel: '#BCC8D4', brass: '#D4A24C', rubber: '#262A32', glow: '#FF9E2C' },
        cobalt_heavy: { body: '#2F6FD6', frame: '#333A44', steel: '#C2CEDB', brass: '#D4A24C', rubber: '#242830', glow: '#00E5FF' },
        slate_underground: { body: '#5D6B7A', frame: '#2E343D', steel: '#B4C0CC', brass: '#C89242', rubber: '#22262D', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drillFlutes,
        hasExhaustStack: hasExhaustStack ? 1 : 0,
        hasCoreRack: hasCoreRack ? 1 : 0,
        skidW: 1.56 * S,
        skidH: 0.16 * S,
        skidD: 1.48 * S,
        padH: 0.07 * S,
        deckY: 0.22 * S,
        powerW: 1.06 * S,
        powerH: 0.72 * S,
        powerD: 0.66 * S,
        powerZ: -0.34 * S,
        mastZ: 0.34 * S,
        mastHalfX: 0.32 * S,
        mastH: 2.18 * S,
        mastTopY: 2.40 * S,
        carriageY: 1.42 * S,
        rAuger: 0.14 * S,
        rStem: 0.075 * S,
        rChuck: 0.16 * S,
        rCollar: 0.24 * S,
        rGear: 0.18 * S,
        rDial: 0.095 * S,
        rTank: 0.115 * S,
        rPipe: 0.045 * S
    });

    const matBody = makeMat('mat_drill_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.38,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drill_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSteel = makeMat('mat_drill_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDrill = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_drill_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_drill_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_drill_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_drill_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A122';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 32, h);
            ctx2d.lineTo(x + 32 + h * 0.45, 0);
            ctx2d.lineTo(x + h * 0.45, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRILL-04', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 192, transparent: false, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_body) matByName.mat_drill_body.color.set(p.body);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_steel) matByName.mat_drill_steel.color.set(p.steel);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.steel);
        if (matByName.mat_drill_gear) matByName.mat_drill_gear.color.set(p.brass);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_rubber) matByName.mat_drill_rubber.color.set(p.rubber);
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(g);
            setDayEmissive(matByName.mat_drill_beacon, g, 0.28);
            setNightEmissive(matByName.mat_drill_beacon, g, 1.6);
        }
        if (matByName.mat_drill_gauge) {
            setDayEmissive(matByName.mat_drill_gauge, g, 0.20);
            setNightEmissive(matByName.mat_drill_gauge, g, 1.25);
        }
    });

    // 1. Primary Skid Base & 4 Stabilizer Outriggers
    const skidBase = markNamedPart(makeMesh(
        'drill_skid_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.028 * S, 2, 2.45)),
        matFrame
    ));
    skidBase.position.set(0, L.deckY - L.skidH * 0.5, 0);
    animGroup.add(skidBase);

    const sideRailGeo = makeRoundedBox(0.11 * S, 0.14 * S, L.skidD * 0.94, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`drill_skid_runner_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
        rail.position.set(sx * (L.skidW * 0.46), L.deckY - 0.09 * S, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const padGeo = makeRoundedBox(0.26 * S, L.padH, 0.26 * S, 0.018 * S, 2, 2.5);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.26 * S], [0.072 * S, 0.26 * S], [0.072 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    const armGeo = makeRoundedBox(0.28 * S, 0.095 * S, 0.13 * S, 0.016 * S, 1, 2.5);
    const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.04 * S], [0, 0.04 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ox = sx * (L.skidW * 0.5 + 0.16 * S);
            const oz = sz * (L.skidD * 0.42);
            const pad = makeMesh(`drill_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(ox, L.padH * 0.5, oz);
            const jack = makeMesh(`drill_outrigger_jack_${tag}`, jackGeo, matSteel);
            jack.position.set(ox, L.padH - 0.01 * S, oz);
            const arm = makeMesh(`drill_outrigger_arm_${tag}`, armGeo, matBody);
            arm.position.set(sx * (L.skidW * 0.5 + 0.05 * S), L.deckY - 0.02 * S, oz);
            const cap = makeMesh(`drill_outrigger_cap_${tag}`, capGeo, matBrass);
            cap.position.set(ox, L.padH + 0.32 * S, oz);
            animGroup.add(pad, jack, arm, cap);
        }
    }
    padGeo.dispose();
    jackGeo.dispose();
    armGeo.dispose();
    capGeo.dispose();

    // 2. Rear Powerpack, Radiator Grille, Hydraulic Tanks & Control Console
    const powerpack = markNamedPart(makeMesh(
        'drill_powerpack_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.powerW, L.powerH, L.powerD, 0.036 * S, 2, 2.45)),
        matBody
    ));
    powerpack.position.set(0, L.deckY + L.powerH * 0.5 - 0.015 * S, L.powerZ);
    animGroup.add(powerpack);

    mountSurfaceDecal('drill_hazard_plate', powerpack, matHazard, [0.58 * S, 0.21 * S], {
        face: '+x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const radPanel = makeMesh(
        'drill_rear_radiator',
        makeRecessedPanel(0.76 * S, 0.46 * S, 0.06 * S, 0.05 * S, 0.035 * S, 0.01 * S, { face: '-z' }),
        matFrame
    );
    radPanel.position.set(0, L.deckY + L.powerH * 0.52, L.powerZ - L.powerD * 0.5 - 0.022 * S);
    animGroup.add(radPanel);

    const louverGeo = makeRoundedBox(0.62 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`drill_rear_louver_${i + 1}`, louverGeo, matSteel);
        louver.position.set(0, L.deckY + 0.23 * S + i * 0.095 * S, L.powerZ - L.powerD * 0.5 - 0.035 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.04 * S], [L.rTank, 0.44 * S], [L.rTank * 0.85, 0.48 * S], [0, 0.48 * S]
    ], 14);
    const tankCapGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.05 * S], [0, 0.05 * S]], 10);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`drill_hydraulic_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matFrame);
        tank.position.set(sx * 0.30 * S, L.deckY + L.powerH - 0.03 * S, L.powerZ - 0.14 * S);
        const tCap = makeMesh(`drill_tank_cap_${sx > 0 ? 'l' : 'r'}`, tankCapGeo, matBrass);
        tCap.position.set(sx * 0.30 * S, L.deckY + L.powerH + 0.44 * S, L.powerZ - 0.14 * S);
        animGroup.add(tank, tCap);
    }
    tankGeo.dispose();
    tankCapGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.075 * S, 0.035 * S], [0.075 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`drill_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.powerW * 0.5 - 0.02 * S), L.deckY + 0.24 * S, L.powerZ - 0.12 * S);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Operator Control Console on -X side
    const consoleBox = markNamedPart(makeMesh(
        'drill_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.36 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(-L.powerW * 0.5 - 0.10 * S, L.deckY + 0.52 * S, L.powerZ + 0.14 * S);
    animGroup.add(consoleBox);

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.036 * S], [L.rDial * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 16);
    dialGeo.rotateZ(Math.PI * 0.5);
    const dialBody = makeMesh('drill_pressure_dial', dialGeo, matBrass);
    dialBody.position.set(-L.powerW * 0.5 - 0.21 * S, L.deckY + 0.57 * S, L.powerZ + 0.14 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    mountSurfaceDecal('drill_gauge_face', dialBody, matGauge, [L.rDial * 1.65, L.rDial * 1.65], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const leverStemGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.16 * S], [0, 0.16 * S]], 8);
    const leverKnobGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (let i = 0; i < 2; i++) {
        const lz = L.powerZ + 0.07 * S + i * 0.14 * S;
        const stem = makeMesh(`drill_control_lever_${i + 1}`, leverStemGeo, matSteel);
        stem.position.set(-L.powerW * 0.5 - 0.10 * S, L.deckY + 0.68 * S, lz);
        stem.rotation.z = 0.24;
        const knob = makeMesh(`drill_lever_knob_${i + 1}`, leverKnobGeo, i === 0 ? matBody : matRubber);
        knob.position.set(-L.powerW * 0.5 - 0.14 * S, L.deckY + 0.84 * S, lz);
        animGroup.add(stem, knob);
    }
    leverStemGeo.dispose();
    leverKnobGeo.dispose();

    // 3. Vertical Twin-Column Derrick Mast & Crown Block
    const mastRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.mastH, 0.14 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const col = markNamedPart(makeMesh(`drill_mast_column_${sx > 0 ? 'l' : 'r'}`, mastRailGeo, matBody));
        col.position.set(sx * L.mastHalfX, L.deckY + L.mastH * 0.5 - 0.02 * S, L.mastZ);
        animGroup.add(col);
    }
    mastRailGeo.dispose();

    const crownBlock = markNamedPart(makeMesh(
        'drill_crown_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mastHalfX * 2 + 0.22 * S, 0.22 * S, 0.30 * S, 0.026 * S, 2, 2.45)),
        matFrame
    ));
    crownBlock.position.set(0, L.mastTopY + 0.06 * S, L.mastZ);
    animGroup.add(crownBlock);

    const sheaveGeo = makeLatheProfile([
        [0, -0.05 * S], [0.14 * S, -0.05 * S], [0.11 * S, 0], [0.14 * S, 0.05 * S], [0, 0.05 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const crownSheave = makeMesh('drill_crown_sheave', sheaveGeo, matBrass);
    crownSheave.position.set(0, L.mastTopY + 0.20 * S, L.mastZ);
    animGroup.add(crownSheave);
    sheaveGeo.dispose();

    const crossGeo = makeRoundedBox(L.mastHalfX * 2 - 0.06 * S, 0.075 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    for (let i = 0; i < 2; i++) {
        const braceY = L.deckY + (0.62 + i * 1.16) * S;
        const brace = makeMesh(`drill_mast_crossbar_${i + 1}`, crossGeo, matFrame);
        brace.position.set(0, braceY, L.mastZ - 0.08 * S);
        animGroup.add(brace);
    }
    crossGeo.dispose();

    makeStrutBetween('drill_mast_truss_1', [-L.mastHalfX, L.deckY + 0.62 * S, L.mastZ - 0.08 * S], [L.mastHalfX, L.deckY + 1.78 * S, L.mastZ - 0.08 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('drill_mast_truss_2', [L.mastHalfX, L.deckY + 0.62 * S, L.mastZ - 0.08 * S], [-L.mastHalfX, L.deckY + 1.78 * S, L.mastZ - 0.08 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup });

    // Status Beacon on +X crown corner
    const beaconBase = makeMesh(
        'drill_beacon_base',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 10),
        matFrame
    );
    beaconBase.position.set(L.mastHalfX + 0.02 * S, L.mastTopY + 0.16 * S, L.mastZ);
    const beaconDome = makeMesh('drill_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.mastHalfX + 0.02 * S, L.mastTopY + 0.23 * S, L.mastZ);
    animGroup.add(beaconBase, beaconDome);

    // Twin Telescoping Hydraulic Mast-Lift Pistons
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `mast_lift_piston_${sx > 0 ? 'l' : 'r'}`,
            animGroup, [sx * (L.mastHalfX + 0.02 * S), L.deckY + L.powerH - 0.08 * S, L.powerZ + L.powerD * 0.42],
            animGroup, [sx * (L.mastHalfX + 0.02 * S), L.deckY + 1.54 * S, L.mastZ - 0.04 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matBody, rod: matSteel },
            { embed: 0.02 * S }
        );
    }

    // 4. Drill Head Gearbox, Z-Axis Drive Gear & Y-Axis Spinning Auger
    const gearbox = markNamedPart(makeMesh(
        'drill_head_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.38 * S, 0.028 * S, 2, 2.45)),
        matFrame
    ));
    gearbox.position.set(0, L.carriageY, L.mastZ);
    animGroup.add(gearbox);

    const shoeGeo = makeRoundedBox(0.15 * S, 0.28 * S, 0.19 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const shoe = makeMesh(`drill_rail_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matBody);
        shoe.position.set(sx * L.mastHalfX, L.carriageY, L.mastZ);
        animGroup.add(shoe);
    }
    shoeGeo.dispose();

    const motorGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.04 * S], [0.12 * S, 0.26 * S], [0.09 * S, 0.30 * S], [0, 0.30 * S]
    ], 12);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const driveMotor = makeMesh('drill_drive_motor', motorGeo, matBody);
    driveMotor.position.set(-0.22 * S, L.carriageY + 0.02 * S, L.mastZ - 0.02 * S);
    animGroup.add(driveMotor);
    motorGeo.dispose();

    // Z-Axis Drive Gear (strictly concentric at local [0,0,0], radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.22 * S, L.carriageY, L.mastZ + 0.24 * S], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.07 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('drill_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.065 * S, -0.055 * S], [0.065 * S, 0.055 * S], [0, 0.055 * S]], 10);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // Heavy Bore Collar Ring on Forward Skid Deck
    const collarGeo = makeLatheProfile([
        [L.rCollar * 0.76, 0], [L.rCollar, 0], [L.rCollar, 0.08 * S], [L.rCollar * 0.90, 0.12 * S], [L.rCollar * 0.76, 0.12 * S]
    ], 16);
    const boreCollar = markNamedPart(makeMesh('drill_bore_collar', collarGeo, matFrame));
    boreCollar.position.set(0, L.deckY - 0.015 * S, L.mastZ);
    animGroup.add(boreCollar);
    collarGeo.dispose();

    // Y-Axis Spinning Drill Auger & Carbide Cutter Bit (strictly concentric at local [0,0,0], radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.carriageY - 0.16 * S, L.mastZ], {
        role: 'drill_auger', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const augerLen = L.carriageY - 0.22 * S;
    const chuckGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rChuck, 0.04 * S], [L.rChuck, -0.08 * S], [L.rChuck * 0.75, -0.14 * S], [0, -0.14 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('drill_rotary_chuck', chuckGeo, matDrill)));
    chuckGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rStem, -0.12 * S], [L.rStem * 0.88, -augerLen + 0.16 * S],
        [L.rAuger * 0.88, -augerLen + 0.12 * S], [0.02 * S, -augerLen], [0, -augerLen]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_stem', stemGeo, matDrill)));
    stemGeo.dispose();

    for (let f = 0; f < L.drillFlutes; f++) {
        const startDeg = (f / L.drillFlutes) * 360;
        const fluteGeo = wrapRibbonOnSurface(
            (y) => {
                const u = (y + augerLen - 0.14 * S) / Math.max(0.1 * S, augerLen - 0.28 * S);
                return L.rStem + (L.rAuger - L.rStem) * (0.35 + 0.65 * Math.min(1, Math.max(0, u)));
            },
            -augerLen + 0.14 * S,
            -0.14 * S,
            { turns: 1.65, samples: 22, thickness: 0.024 * S, width: 0.055 * S, embed: 0.012 * S, startDeg, profile: 'ribbon' }
        );
        rotorPivot.add(makeMesh(`drill_auger_flute_${f + 1}`, fluteGeo, matDrill));
    }

    const toothGeo = makeRoundedBox(0.036 * S, 0.085 * S, 0.055 * S, 0.008 * S, 1, 2.6);
    for (let t = 0; t < L.drillFlutes; t++) {
        const ang = (t / L.drillFlutes) * Math.PI * 2;
        const tooth = makeMesh(`drill_carbide_tooth_${t + 1}`, toothGeo, matGear);
        tooth.position.set(Math.sin(ang) * L.rAuger * 0.65, -augerLen + 0.11 * S, Math.cos(ang) * L.rAuger * 0.65);
        tooth.rotation.y = ang;
        rotorPivot.add(tooth);
    }
    toothGeo.dispose();

    // 5. Structure Option 1: Asymmetric Exhaust Stack & Worklight Boom (+X rear, clear of rotor/gear sweep)
    if (hasExhaustStack) {
        const exX = L.powerW * 0.5 + 0.10 * S;
        const exZ = L.powerZ - 0.16 * S;
        const mufflerGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.085 * S, 0.44 * S], [0.055 * S, 0.48 * S], [0, 0.48 * S]
        ], 12);
        const muffler = markNamedPart(makeMesh('drill_exhaust_muffler', mufflerGeo, matFrame));
        muffler.position.set(exX, L.deckY + 0.44 * S, exZ);
        animGroup.add(muffler);
        mufflerGeo.dispose();

        makeStrutBetween('drill_exhaust_bracket', [L.powerW * 0.5 - 0.02 * S, L.deckY + 0.54 * S, exZ], [exX, L.deckY + 0.54 * S, exZ], 0.026 * S, matFrame, { embed: 0.015 * S, parent: animGroup });

        const tipGeo = makeTaperedTube(
            [[exX, L.deckY + 0.90 * S, exZ], [exX, L.deckY + 1.18 * S, exZ], [exX + 0.08 * S, L.deckY + 1.28 * S, exZ - 0.06 * S]],
            [0.042 * S, 0.040 * S, 0.036 * S], 10, 10
        );
        animGroup.add(makeMesh('drill_exhaust_stack', tipGeo, matSteel));

        const lampHousing = makeMesh('drill_worklight_housing', makeRoundedBox(0.20 * S, 0.11 * S, 0.10 * S, 0.014 * S, 1, 2.5), matFrame);
        lampHousing.position.set(exX, L.deckY + 1.02 * S, L.powerZ + 0.24 * S);
        const lampGlow = makeMesh('drill_worklight_emitter', makeRoundedBox(0.16 * S, 0.075 * S, 0.025 * S, 0.006 * S, 1, 2.6), matGlow, false);
        lampGlow.position.set(exX, L.deckY + 1.02 * S, L.powerZ + 0.295 * S);
        const lampLens = makeMesh('drill_worklight_lens', makeRoundedBox(0.17 * S, 0.082 * S, 0.014 * S, 0.005 * S, 1, 2.6), matGlass, false);
        lampLens.position.set(exX, L.deckY + 1.02 * S, L.powerZ + 0.308 * S);
        makeStrutBetween('drill_worklight_arm', [L.powerW * 0.5 - 0.02 * S, L.deckY + L.powerH - 0.06 * S, L.powerZ + 0.20 * S], [exX, L.deckY + 1.00 * S, L.powerZ + 0.24 * S], 0.022 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
        animGroup.add(lampHousing, lampGlow, lampLens);
    }

    // 6. Structure Option 2: Asymmetric Spare Drill-Pipe Core Rack (-X forward deck, clear of rotor sweep)
    if (hasCoreRack) {
        const rackX = -L.skidW * 0.38;
        const rackZ = L.mastZ - 0.06 * S;
        const rackFrame = markNamedPart(makeMesh('drill_core_rack_frame', makeRoundedBox(0.22 * S, 0.72 * S, 0.30 * S, 0.016 * S, 1, 2.5), matFrame));
        rackFrame.position.set(rackX, L.deckY + 0.35 * S, rackZ);
        animGroup.add(rackFrame);

        const pipeGeo = makeLatheProfile([[0, 0], [L.rPipe, 0], [L.rPipe, 0.96 * S], [0, 0.96 * S]], 10);
        const pipeCapGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.16, 0], [L.rPipe * 1.16, 0.05 * S], [0, 0.05 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const pz = rackZ - 0.095 * S + i * 0.095 * S;
            const pipe = makeMesh(`drill_spare_core_${i + 1}`, pipeGeo, matSteel);
            pipe.position.set(rackX, L.deckY + 0.02 * S, pz);
            const cap = makeMesh(`drill_spare_core_cap_${i + 1}`, pipeCapGeo, matBrass);
            cap.position.set(rackX, L.deckY + 0.96 * S, pz);
            animGroup.add(pipe, cap);
        }
        pipeGeo.dispose();
        pipeCapGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.powerW * 0.5 - 0.12 * S, L.deckY + 0.24 * S, L.powerZ - 0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.powerW * 0.5 + 0.12 * S, L.deckY + 0.24 * S, L.powerZ - 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_drill_tip', animGroup, [0, 0.06 * S, L.mastZ], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([skidBase], { name: 'col_drill_skid', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([powerpack, consoleBox], { name: 'col_drill_powerpack', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownBlock, gearbox, boreCollar], { name: 'col_drill_mast', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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