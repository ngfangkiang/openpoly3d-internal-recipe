// Asset: industrial_drill_rig | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy rotary drill rig on skid deck with outriggers, power pack, derrick mast, spinning auger (Y) & winch drive (X).

export const meta = {
    id: 'industrial_drill_rig',
    name: 'Industrial Drill Rig',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_drilling'],
    sceneTags: ['drill', 'rig', 'auger', 'derrick', 'factory', 'machinery', 'industrial', 'mining', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'arctic_cobalt', 'foundry_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.55, min: 2.15, max: 3.05, step: 0.15 },
        augerFlutes: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasMudManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Rig', values: { colorway: 'hazard_yellow', accentColor: '', mastHeight: 2.55, augerFlutes: 4, hasMudManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Rig', values: { colorway: 'arctic_cobalt', accentColor: '', mastHeight: 2.15, augerFlutes: 3, hasMudManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Bore Heavy Rig', values: { colorway: 'foundry_crimson', accentColor: '', mastHeight: 3.05, augerFlutes: 6, hasMudManifold: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', mastHeight: 2.70, augerFlutes: 4, hasMudManifold: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dry-Bore Field Rig', values: { colorway: 'arctic_cobalt', accentColor: '#FF9E2C', mastHeight: 2.40, augerFlutes: 5, hasMudManifold: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydraulic_mud_pump', 'industrial_generator_unit', 'heavy_crawler_crane', 'ore_crusher_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'arctic_cobalt', 'foundry_crimson'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 2.15, 3.05, 2.55);
    const augerFlutes = clampInt(options.augerFlutes, 3, 6, 4);
    const hasMudManifold = options.hasMudManifold !== undefined ? Boolean(options.hasMudManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, augerFlutes, hasMudManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#E5A924', frame: '#363D47', trim: '#252A32', steel: '#BCC8D4', brass: '#D4A24C', rubber: '#1F2329', glow: '#FF9E2C' },
        arctic_cobalt: { primary: '#2F6FD6', frame: '#3B4452', trim: '#232830', steel: '#CBD5E1', brass: '#D6A856', rubber: '#1E2228', glow: '#00E5FF' },
        foundry_crimson: { primary: '#C63D44', frame: '#343942', trim: '#22262D', steel: '#B4C0CC', brass: '#D49E48', rubber: '#1D2126', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidW: 1.44 * S,
        skidD: 1.92 * S,
        runnerH: 0.14 * S,
        deckH: 0.12 * S,
        deckTopY: 0.26 * S,
        mastTopY: (0.26 + mastHeight) * S,
        mastHalfW: 0.34 * S,
        mastFrontZ: 0.42 * S,
        mastRearZ: 0.04 * S,
        drillZ: 0.64 * S,
        rotaryDeckY: 0.26 * S,
        driveHeadY: (0.26 + mastHeight * 0.56) * S,
        augerTopY: (mastHeight * 0.52) * S,
        rKelly: 0.062 * S,
        rAuger: 0.155 * S,
        rTable: 0.24 * S,
        powerW: 1.12 * S,
        powerH: 0.74 * S,
        powerD: 0.86 * S,
        powerZ: -0.46 * S,
        winchX: -0.44 * S,
        winchY: 0.62 * S,
        winchZ: 0.22 * S,
        rWinchDrum: 0.115 * S,
        rWinchCog: 0.195 * S,
        rSheave: 0.16 * S,
        rGauge: 0.088 * S,
        rExhaust: 0.052 * S,
        outriggerX: 0.94 * S,
        outriggerFrontZ: 0.72 * S,
        outriggerRearZ: -0.76 * S,
        consoleX: 0.54 * S,
        consoleZ: 0.24 * S,
        manifoldX: -0.78 * S,
        manifoldY: 0.56 * S,
        manifoldZ: -0.36 * S,
        hasMudManifold
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_rig_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rig_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rig_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.66
    });
    const matDrillSteel = makeMat('mat_rig_drill_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matWinchGear = makeMat('mat_rig_winch_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_rig_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rig_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rig_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_rig_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, h);
            ctx2d.lineTo(i * 68 + 34, h);
            ctx2d.lineTo(i * 68 + 64, h - 56);
            ctx2d.lineTo(i * 68 + 30, h - 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F1F5F9';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RIG-01', w * 0.5, h * 0.36, w * 0.86);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ROTARY TORQUE 480 kN', w * 0.5, h * 0.62, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.15 });

    const matGauge = makeCanvasDecal('mat_rig_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F4EC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.72); ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#252B33';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * w * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });

    const matScreen = makeCanvasDecal('mat_rig_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A5F';
        ctx2d.lineWidth = 4;
        for (let i = 1; i < 4; i++) {
            ctx2d.beginPath(); ctx2d.moveTo(16, i * 60); ctx2d.lineTo(w - 16, i * 60); ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 138, 42, 86);
        ctx2d.fillRect(84, 96, 42, 128);
        ctx2d.fillRect(142, 114, 42, 110);
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.fillRect(200, 74, 34, 150);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RPM 142', 24, 42, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_primary) matByName.mat_rig_primary.color.set(p.primary);
        if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
        if (matByName.mat_rig_trim) matByName.mat_rig_trim.color.set(p.trim);
        if (matByName.mat_rig_drill_steel) matByName.mat_rig_drill_steel.color.set(p.steel);
        if (matByName.mat_rig_winch_gear) matByName.mat_rig_winch_gear.color.set(p.brass);
        if (matByName.mat_rig_brass) matByName.mat_rig_brass.color.set(p.brass);
        if (matByName.mat_rig_beacon) {
            matByName.mat_rig_beacon.color.set(g);
            setDayEmissive(matByName.mat_rig_beacon, g, 0.28);
            setNightEmissive(matByName.mat_rig_beacon, g, 1.65);
        }
        if (matByName.mat_rig_screen) {
            setDayEmissive(matByName.mat_rig_screen, g, 0.26);
            setNightEmissive(matByName.mat_rig_screen, g, 1.25);
        }
    });

    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.runnerH, L.skidD, 0.025 * S, 2, smooth));
    for (const sx of [-1, 1]) {
        const runner = markNamedPart(makeMesh(`rig_skid_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matTrim));
        runner.position.set(sx * (L.skidW * 0.40), L.runnerH * 0.5, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const skidDeck = markNamedPart(makeMesh(
        'rig_skid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.deckH, L.skidD - 0.06 * S, 0.024 * S, 2, smooth)),
        matFrame
    ));
    skidDeck.position.set(0, L.runnerH + L.deckH * 0.5, 0);
    animGroup.add(skidDeck);

    const bumperGeo = makeRoundedBox(L.skidW - 0.08 * S, 0.075 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    const frontBumper = makeMesh('rig_front_bumper', bumperGeo, matPrimary);
    frontBumper.position.set(0, L.deckTopY - 0.02 * S, L.skidD * 0.5 - 0.02 * S);
    const rearBumper = makeMesh('rig_rear_bumper', bumperGeo, matPrimary);
    rearBumper.position.set(0, L.deckTopY - 0.02 * S, -L.skidD * 0.5 + 0.02 * S);
    animGroup.add(frontBumper, rearBumper);
    bumperGeo.dispose();

    const jackBodyGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.34 * S], [0.062 * S, 0.37 * S], [0, 0.37 * S]
    ], 12);
    const footPadGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const oz = sz > 0 ? L.outriggerFrontZ : L.outriggerRearZ;
            const ox = sx * L.outriggerX;
            const beam = makeStrutBetween(
                `rig_outrigger_arm_${tag}`,
                [sx * (L.skidW * 0.42), L.deckTopY - 0.04 * S, oz * 0.88],
                [ox, L.deckTopY + 0.02 * S, oz],
                [0.056 * S, 0.048 * S], matPrimary, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
            );
            const jack = makeMesh(`rig_jack_cyl_${tag}`, jackBodyGeo, matFrame);
            jack.position.set(ox, 0.04 * S, oz);
            const pad = makeMesh(`rig_jack_pad_${tag}`, footPadGeo, matRubber);
            pad.position.set(ox, 0.03 * S, oz);
            animGroup.add(jack, pad);
            void beam;
        }
    }
    jackBodyGeo.dispose();
    footPadGeo.dispose();

    const powerPack = markNamedPart(makeMesh(
        'rig_power_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.powerW, L.powerH, L.powerD, 0.04 * S, 2, smooth)),
        matPrimary
    ));
    powerPack.position.set(0, L.deckTopY + L.powerH * 0.5 - 0.015 * S, L.powerZ);
    animGroup.add(powerPack);

    const roofCap = makeMesh(
        'rig_power_roof_cap',
        makeRoundedBox(L.powerW - 0.06 * S, 0.07 * S, L.powerD - 0.06 * S, 0.02 * S, 2, 2.5),
        matFrame
    );
    roofCap.position.set(0, L.deckTopY + L.powerH + 0.015 * S, L.powerZ);
    animGroup.add(roofCap);

    const rearGrille = makeMesh(
        'rig_rear_radiator_grille',
        makeRecessedPanel(0.76 * S, 0.46 * S, 0.07 * S, 0.05 * S, 0.035 * S, 0.012 * S, { upAxis: '-z' }),
        matTrim
    );
    rearGrille.position.set(0, L.deckTopY + L.powerH * 0.50, L.powerZ - L.powerD * 0.5 - 0.024 * S);
    animGroup.add(rearGrille);

    const slatGeo = makeRoundedBox(0.62 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`rig_radiator_slat_${i + 1}`, slatGeo, matFrame);
        slat.position.set(0, L.deckTopY + 0.22 * S + i * 0.092 * S, L.powerZ - L.powerD * 0.5 - 0.022 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    mountSurfaceDecal('rig_side_stencil_l', powerPack, matStencil, [0.56 * S, 0.28 * S], {
        face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('rig_side_stencil_r', powerPack, matStencil, [0.56 * S, 0.28 * S], {
        face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    const exhaustBaseY = L.deckTopY + L.powerH + 0.02 * S;
    const exhaustTopY = exhaustBaseY + 0.72 * S;
    const exhaustStack = markNamedPart(makeMesh(
        'rig_exhaust_stack',
        makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.088 * S, 0.06 * S], [L.rExhaust, 0.07 * S],
            [L.rExhaust, 0.22 * S], [0.084 * S, 0.24 * S], [0.084 * S, 0.52 * S],
            [L.rExhaust, 0.54 * S], [L.rExhaust, 0.72 * S], [0.038 * S, 0.72 * S], [0, 0.68 * S]
        ], 12),
        matTrim
    ));
    exhaustStack.position.set(0.36 * S, exhaustBaseY, L.powerZ - 0.24 * S);
    animGroup.add(exhaustStack);

    const fuelTank = markNamedPart(makeMesh(
        'rig_fuel_tank',
        makeLatheProfile([
            [0, -0.30 * S], [0.14 * S, -0.30 * S], [0.16 * S, -0.24 * S],
            [0.16 * S, 0.24 * S], [0.14 * S, 0.30 * S], [0, 0.30 * S]
        ], 14),
        matFrame
    ));
    fuelTank.rotation.z = Math.PI * 0.5;
    fuelTank.position.set(-0.14 * S, L.deckTopY + L.powerH + 0.17 * S, L.powerZ + 0.14 * S);
    animGroup.add(fuelTank);

    const consoleBody = markNamedPart(makeMesh(
        'rig_operator_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.76 * S, 0.42 * S, 0.028 * S, 2, smooth)),
        matFrame
    ));
    consoleBody.position.set(L.consoleX, L.deckTopY + 0.36 * S, L.consoleZ);
    animGroup.add(consoleBody);

    const consoleHood = makeMesh(
        'rig_console_hood',
        makeRoundedBox(0.38 * S, 0.24 * S, 0.36 * S, 0.024 * S, 2, 2.4),
        matPrimary
    );
    consoleHood.position.set(L.consoleX, L.deckTopY + 0.80 * S, L.consoleZ - 0.02 * S);
    animGroup.add(consoleHood);

    mountSurfaceDecal('rig_console_screen', consoleHood, matScreen, [0.22 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeCase = makeMesh(
        'rig_pressure_gauge_case',
        makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.068 * S], [0, 0.068 * S]
        ], 16),
        matBrass
    );
    gaugeCase.rotation.z = -Math.PI * 0.5;
    gaugeCase.position.set(L.consoleX + 0.17 * S, L.deckTopY + 0.56 * S, L.consoleZ);
    animGroup.add(gaugeCase);

    mountSurfaceDecal('rig_pressure_gauge_dial', gaugeCase, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    for (let lv = 0; lv < 2; lv++) {
        const lz = L.consoleZ + 0.11 * S;
        const lx = L.consoleX - 0.06 * S + lv * 0.12 * S;
        makeStrutBetween(`rig_control_lever_${lv + 1}`, [lx, L.deckTopY + 0.72 * S, lz], [lx, L.deckTopY + 0.90 * S, lz + 0.06 * S], [0.012 * S, 0.012 * S], matBrass, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
        const knob = makeMesh(`rig_lever_knob_${lv + 1}`, new THREE.SphereGeometry(0.026 * S, 8, 8), matTrim);
        knob.position.set(lx, L.deckTopY + 0.90 * S, lz + 0.06 * S);
        animGroup.add(knob);
    }

    const mastFrameGroup = makeGroup('rig_mast_frame_group');
    animGroup.add(mastFrameGroup);

    const mastCols = [
        [-L.mastHalfW, L.mastFrontZ, 'fl'],
        [L.mastHalfW, L.mastFrontZ, 'fr'],
        [-L.mastHalfW, L.mastRearZ, 'rl'],
        [L.mastHalfW, L.mastRearZ, 'rr']
    ];
    for (const [cx, cz, tag] of mastCols) {
        makeStrutBetween(
            `rig_mast_column_${tag}`,
            [cx, L.deckTopY - 0.02 * S, cz],
            [cx, L.mastTopY + 0.02 * S, cz],
            [0.044 * S, 0.040 * S], matPrimary, { embed: 0.02 * S, radialSeg: 8, parent: mastFrameGroup }
        );
    }

    const bayCount = clampInt(Math.round(mastHeight / 0.58), 3, 5, 4);
    const bayH = (L.mastTopY - L.deckTopY - 0.18 * S) / bayCount;
    for (let b = 0; b < bayCount; b++) {
        const y0 = L.deckTopY + 0.10 * S + b * bayH;
        const y1 = y0 + bayH;
        makeStrutBetween(`rig_mast_rear_h_${b}`, [-L.mastHalfW, y1, L.mastRearZ], [L.mastHalfW, y1, L.mastRearZ], [0.024 * S, 0.024 * S], matFrame, { embed: 0.02 * S, radialSeg: 6, parent: mastFrameGroup });
        makeStrutBetween(`rig_mast_rear_xa_${b}`, [-L.mastHalfW, y0, L.mastRearZ - 0.012 * S], [L.mastHalfW, y1, L.mastRearZ - 0.012 * S], [0.018 * S, 0.018 * S], matTrim, { embed: 0.02 * S, radialSeg: 6, parent: mastFrameGroup });
        makeStrutBetween(`rig_mast_rear_xb_${b}`, [L.mastHalfW, y0, L.mastRearZ + 0.012 * S], [-L.mastHalfW, y1, L.mastRearZ + 0.012 * S], [0.018 * S, 0.018 * S], matTrim, { embed: 0.02 * S, radialSeg: 6, parent: mastFrameGroup });
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`rig_mast_side_h_${sideTag}_${b}`, [sx * L.mastHalfW, y1, L.mastRearZ], [sx * L.mastHalfW, y1, L.mastFrontZ], [0.022 * S, 0.022 * S], matFrame, { embed: 0.02 * S, radialSeg: 6, parent: mastFrameGroup });
            const zFrom = b % 2 === 0 ? L.mastRearZ : L.mastFrontZ;
            const zTo = b % 2 === 0 ? L.mastFrontZ : L.mastRearZ;
            makeStrutBetween(`rig_mast_side_d_${sideTag}_${b}`, [sx * L.mastHalfW, y0, zFrom], [sx * L.mastHalfW, y1, zTo], [0.018 * S, 0.018 * S], matTrim, { embed: 0.02 * S, radialSeg: 6, parent: mastFrameGroup });
        }
    }

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rig_mast_backstay_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.mastHalfW + 0.08 * S), L.deckTopY + L.powerH - 0.04 * S, L.powerZ + 0.24 * S],
            [sx * L.mastHalfW, L.deckTopY + (L.mastTopY - L.deckTopY) * 0.58, L.mastRearZ],
            [0.030 * S, 0.028 * S], matFrame, { embed: 0.03 * S, radialSeg: 8, parent: mastFrameGroup }
        );
    }

    const crownBlock = markNamedPart(makeMesh(
        'rig_crown_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mastHalfW * 2.38, 0.18 * S, 0.68 * S, 0.026 * S, 2, smooth)),
        matFrame
    ));
    crownBlock.position.set(0, L.mastTopY + 0.07 * S, (L.mastFrontZ + L.mastRearZ) * 0.5 + 0.08 * S);
    mastFrameGroup.add(crownBlock);

    const sheaveGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rSheave, -0.045 * S], [L.rSheave, -0.022 * S],
        [L.rSheave * 0.78, 0], [L.rSheave, 0.022 * S], [L.rSheave, 0.045 * S], [0, 0.045 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveWheel = markNamedPart(makeMesh('rig_crown_sheave', sheaveGeo, matBrass));
    sheaveWheel.position.set(0, L.mastTopY + 0.22 * S, L.drillZ - 0.14 * S);
    mastFrameGroup.add(sheaveWheel);
    sheaveGeo.dispose();

    const beaconBase = makeMesh(
        'rig_beacon_mount',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matTrim
    );
    beaconBase.position.set(L.mastHalfW * 0.86, L.mastTopY + 0.155 * S, L.mastFrontZ);
    const beaconDome = markNamedPart(makeMesh('rig_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false));
    beaconDome.position.set(L.mastHalfW * 0.86, L.mastTopY + 0.225 * S, L.mastFrontZ);
    mastFrameGroup.add(beaconBase, beaconDome);

    const lampHousing = makeMesh(
        'rig_worklamp_housing',
        makeRoundedBox(0.24 * S, 0.095 * S, 0.11 * S, 0.018 * S, 2, 2.5),
        matTrim
    );
    lampHousing.position.set(-L.mastHalfW * 0.72, L.mastTopY + 0.18 * S, L.mastFrontZ + 0.12 * S);
    const lampLens = makeMesh('rig_worklamp_lens', makeRoundedBox(0.18 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlow, false);
    lampLens.position.set(-L.mastHalfW * 0.72, L.mastTopY + 0.18 * S, L.mastFrontZ + 0.175 * S);
    mastFrameGroup.add(lampHousing, lampLens);

    const rotaryTable = markNamedPart(makeMesh(
        'rig_rotary_table',
        makeLatheProfile([
            [0, 0], [L.rTable + 0.04 * S, 0], [L.rTable + 0.04 * S, 0.07 * S],
            [L.rTable, 0.14 * S], [L.rTable * 0.76, 0.14 * S], [L.rTable * 0.76, 0.04 * S], [0, 0.04 * S]
        ], 16),
        matTrim
    ));
    rotaryTable.position.set(0, L.deckTopY - 0.01 * S, L.drillZ);
    animGroup.add(rotaryTable);

    const driveCarriage = markNamedPart(makeMesh(
        'rig_rotary_drive_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.42 * S, 0.032 * S, 2, smooth)),
        matPrimary
    ));
    driveCarriage.position.set(0, L.driveHeadY, L.drillZ - 0.08 * S);
    animGroup.add(driveCarriage);

    const carriageMotor = makeMesh(
        'rig_drive_motor',
        makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.24 * S], [0.095 * S, 0.28 * S], [0, 0.28 * S]], 12),
        matFrame
    );
    carriageMotor.position.set(0, L.driveHeadY + 0.15 * S, L.drillZ - 0.02 * S);
    animGroup.add(carriageMotor);

    makeStrutBetween(
        'rig_hoist_cable_main',
        [0, L.driveHeadY + 0.40 * S, L.drillZ - 0.02 * S],
        [0, L.mastTopY + 0.20 * S, L.drillZ - 0.02 * S],
        [0.014 * S, 0.014 * S], matRubber, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'rig_hoist_cable_back',
        [0, L.mastTopY + 0.20 * S, L.drillZ - 0.24 * S],
        [L.winchX + 0.12 * S, L.winchY + 0.08 * S, L.winchZ],
        [0.014 * S, 0.014 * S], matRubber, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotaryDeckY, L.drillZ], {
        role: 'drill_spindle', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const kellyGeo = makeLatheProfile([
        [0, -0.22 * S], [0.032 * S, -0.18 * S], [0.095 * S, -0.06 * S],
        [0.095 * S, 0.02 * S], [L.rKelly, 0.04 * S], [L.rKelly, L.augerTopY + 0.24 * S],
        [0.105 * S, L.augerTopY + 0.26 * S], [0.105 * S, L.augerTopY + 0.34 * S], [0, L.augerTopY + 0.34 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('rig_kelly_shaft', kellyGeo, matDrillSteel)));
    kellyGeo.dispose();

    const helixPts = [];
    const helixSamples = augerFlutes * 14;
    const hStart = 0.04 * S;
    const hSpan = L.augerTopY - 0.08 * S;
    for (let i = 0; i <= helixSamples; i++) {
        const u = i / helixSamples;
        const ang = u * augerFlutes * Math.PI * 2;
        const rad = L.rKelly + (L.rAuger - L.rKelly) * (0.68 + 0.22 * Math.sin(u * Math.PI));
        helixPts.push([Math.cos(ang) * rad, hStart + u * hSpan, Math.sin(ang) * rad]);
    }
    const augerFlightGeo = makeTaperedTube(helixPts, 0.044 * S, {
        tubularSeg: Math.min(84, augerFlutes * 14), radialSeg: 7, profile: 'strap', aspect: 0.38, capEnds: true
    });
    rotorPivot.add(markNamedPart(makeMesh('rig_auger_flights', augerFlightGeo, matDrillSteel)));
    augerFlightGeo.dispose();

    const bitBladeGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    for (let b = 0; b < 3; b++) {
        const ang = (b / 3) * Math.PI * 2;
        const blade = makeMesh(`rig_drill_bit_blade_${b + 1}`, bitBladeGeo, matDrillSteel);
        blade.position.set(Math.cos(ang) * 0.072 * S, -0.11 * S, Math.sin(ang) * 0.072 * S);
        blade.rotation.y = -ang;
        rotorPivot.add(blade);
    }
    bitBladeGeo.dispose();

    const winchBracketGeo = makeRoundedBox(0.055 * S, 0.42 * S, 0.34 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`rig_winch_cheek_${sx > 0 ? 'l' : 'r'}`, winchBracketGeo, matFrame);
        cheek.position.set(L.winchX + sx * 0.18 * S, L.deckTopY + 0.20 * S, L.winchZ);
        animGroup.add(cheek);
    }
    winchBracketGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.winchX, L.winchY, L.winchZ], {
        role: 'hoist_winch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.13 * S], [0.165 * S, -0.13 * S], [0.165 * S, -0.105 * S],
        [L.rWinchDrum, -0.105 * S], [L.rWinchDrum, 0.105 * S],
        [0.165 * S, 0.105 * S], [0.165 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('rig_winch_drum', drumGeo, matWinchGear)));
    drumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rWinchCog, L.rWinchCog * 0.78, 0.46),
        0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const winchCog = markNamedPart(makeMesh('rig_winch_drive_cog', cogGeo, matWinchGear));
    winchCog.position.set(-0.22 * S, 0, 0);
    gearPivot.add(winchCog);
    cogGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.068 * S, 0], [0.132 * S, 0], [0.132 * S, 0.036 * S],
        [0.098 * S, 0.036 * S], [0.098 * S, 0.14 * S], [0.068 * S, 0.14 * S]
    ], 14);
    const portL = makeMesh('rig_pipe_port_l', flangeGeo, matFrame);
    portL.rotation.z = -Math.PI * 0.5;
    portL.position.set(L.powerW * 0.5 + 0.02 * S, L.deckTopY + 0.28 * S, L.powerZ - 0.10 * S);
    const portR = makeMesh('rig_pipe_port_r', flangeGeo, matFrame);
    portR.rotation.z = Math.PI * 0.5;
    portR.position.set(-L.powerW * 0.5 - 0.02 * S, L.deckTopY + 0.28 * S, L.powerZ - 0.10 * S);
    animGroup.add(portL, portR);
    flangeGeo.dispose();

    if (hasMudManifold) {
        const pumpCyl = markNamedPart(makeMesh(
            'rig_mud_pump_cylinder',
            makeLatheProfile([
                [0, -0.22 * S], [0.13 * S, -0.22 * S], [0.145 * S, -0.18 * S],
                [0.145 * S, 0.18 * S], [0.13 * S, 0.22 * S], [0, 0.22 * S]
            ], 14),
            matFrame
        ));
        pumpCyl.rotation.x = Math.PI * 0.5;
        pumpCyl.position.set(L.manifoldX, L.manifoldY, L.manifoldZ);
        animGroup.add(pumpCyl);

        makeStrutBetween(
            'rig_mud_mount_strut',
            [-L.powerW * 0.46, L.deckTopY + 0.28 * S, L.manifoldZ],
            [L.manifoldX, L.manifoldY, L.manifoldZ],
            [0.042 * S, 0.042 * S], matTrim, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );

        const hosePts = [
            [L.manifoldX, L.manifoldY + 0.12 * S, L.manifoldZ + 0.14 * S],
            [L.manifoldX - 0.06 * S, L.manifoldY + 0.62 * S, L.manifoldZ + 0.42 * S],
            [-0.22 * S, L.driveHeadY + 0.22 * S, L.drillZ - 0.08 * S]
        ];
        const mudHose = makeMesh('rig_mud_pressure_hose', makeTaperedTube(hosePts, 0.034 * S, { tubularSeg: 18, radialSeg: 8, capEnds: true }), matRubber);
        animGroup.add(mudHose);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.manifoldX, L.manifoldY, L.manifoldZ + 0.24 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 14);
        valvePivot.add(makeMesh('rig_mud_valve_rim', vRimGeo, matBrass));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.20 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
        const vSp1 = makeMesh('rig_mud_valve_spoke_1', vSpokeGeo, matTrim);
        const vSp2 = makeMesh('rig_mud_valve_spoke_2', vSpokeGeo, matTrim);
        vSp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        vSpokeGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.powerW * 0.5 - 0.16 * S, L.deckTopY + 0.28 * S, L.powerZ - 0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.powerW * 0.5 + 0.16 * S, L.deckTopY + 0.28 * S, L.powerZ - 0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0.36 * S, exhaustTopY + 0.02 * S, L.powerZ - 0.24 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([skidDeck, powerPack, consoleBody], { name: 'col_rig_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mastFrameGroup, { name: 'col_rig_mast', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_rig_auger', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}