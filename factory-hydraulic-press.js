// Asset: factory_hydraulic_press | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: H-frame 250T industrial hydraulic press with prismatic ram, X-axis flywheel gear,
// Z-axis rear cooling fan, side control console, pressure gauge, and optional safety cage.

export const meta = {
    id: 'factory_hydraulic_press',
    name: 'Factory Hydraulic Press',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_press', 'pipe_ports'],
    sceneTags: ['hydraulic', 'press', 'factory', 'machinery', 'industrial', 'forge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'emerald_press'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ramStrokeRatio: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 0.85, step: 0.05 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow 250T Press', values: { colorway: 'hazard_yellow', accentColor: '', ramStrokeRatio: 0.25, hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open-Throat Steel', values: { colorway: 'factory_steel', accentColor: '', ramStrokeRatio: 0.10, hasSafetyCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Emerald Stamping Rig', values: { colorway: 'emerald_press', accentColor: '', ramStrokeRatio: 0.65, hasSafetyCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active Press', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', ramStrokeRatio: 0.45, hasSafetyCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full-Stroke Forge Press', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', ramStrokeRatio: 0.80, hasSafetyCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_conveyor_sorter', 'factory_robotic_welder_arm', 'factory_overhead_gantry_crane', 'factory_pressure_boiler_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'emerald_press'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ramStrokeRatio = clamp(options.ramStrokeRatio, 0.0, 0.85, 0.25);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ramStrokeRatio, hasSafetyCage, nightMode, scale: S });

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
        hazard_yellow: { primary: '#D89B28', iron: '#363D47', base: '#282C34', brass: '#D4A24C', chrome: '#C6D1DC', glow: '#FF9E2C' },
        factory_steel: { primary: '#4D5C6E', iron: '#2F353F', base: '#242830', brass: '#C89B4B', chrome: '#CFD8E2', glow: '#00E5FF' },
        emerald_press: { primary: '#2F6B55', iron: '#323A42', base: '#252A30', brass: '#D4A24C', chrome: '#C8D3DE', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.88 * S,
        baseH: 0.16 * S,
        baseD: 1.38 * S,
        bedW: 1.54 * S,
        bedH: 0.56 * S,
        bedD: 1.02 * S,
        bolsterH: 0.08 * S,
        anvilH: 0.09 * S,
        colX: 0.62 * S,
        colW: 0.26 * S,
        colH: 1.32 * S,
        colD: 0.62 * S,
        postX: 0.41 * S,
        rGuidePost: 0.048 * S,
        crownW: 1.66 * S,
        crownH: 0.34 * S,
        crownD: 0.86 * S,
        rMainCyl: 0.22 * S,
        cylH: 0.46 * S,
        rPistonRod: 0.095 * S,
        ramW: 0.96 * S,
        ramH: 0.18 * S,
        ramD: 0.68 * S,
        dieW: 0.52 * S,
        dieH: 0.13 * S,
        dieD: 0.44 * S,
        maxStroke: 0.54 * S,
        rFlywheel: 0.28 * S,
        rFan: 0.19 * S,
        rValve: 0.14 * S,
        rGauge: 0.105 * S,
        rPipe: 0.032 * S,
        bedTopY: (0.16 + 0.56) * S,
        anvilTopY: (0.16 + 0.56 + 0.08 + 0.09) * S,
        crownBotY: (0.16 + 0.56 + 1.24) * S,
        crownTopY: (0.16 + 0.56 + 1.24 + 0.34) * S,
        ramTopY: (0.16 + 0.56 + 1.12) * S
    });

    const matConcrete = makeMat('mat_press_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_press_rubber', 'secondary_trim', { color: '#1E2229', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matBody = makeMat('mat_press_body', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_press_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_press_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGearX = makeMat('mat_press_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matFanZ = makeMat('mat_press_fan_z', 'metal_hardware', {
        color: pal.chrome, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_press_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_press_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matStopRed = makeMat('mat_press_estop', 'cloth_accent', { color: '#C93B4B', roughness: 0.34, metalness: 0.08 });
    const matStartGreen = makeMat('mat_press_start', 'cloth_accent', { color: '#3B8C5A', roughness: 0.34, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_press_body) matByName.mat_press_body.color.set(p.primary);
        if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
        if (matByName.mat_press_base) matByName.mat_press_base.color.set(p.base);
        if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
        if (matByName.mat_press_gear_x) matByName.mat_press_gear_x.color.set(p.brass);
        if (matByName.mat_press_beacon) {
            matByName.mat_press_beacon.color.set(g);
            setDayEmissive(matByName.mat_press_beacon, g, 0.32);
            setNightEmissive(matByName.mat_press_beacon, g, 1.55);
        }
    });

    // ---- 1. Concrete Foundation Plinth & Lower Anvil Bed ----
    const basePlinth = markNamedPart(makeMesh(
        'press_concrete_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`press_vibration_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`press_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.040 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    const lowerBed = markNamedPart(makeMesh(
        'press_lower_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.038 * S, 2, L.smooth)),
        matIron
    ));
    lowerBed.position.set(0, L.baseH + L.bedH * 0.5 - 0.012 * S, 0);
    animGroup.add(lowerBed);

    const frontBay = makeMesh(
        'press_bed_front_recess',
        makeRecessedPanel(0.92 * S, 0.34 * S, 0.08 * S, 0.055 * S, 0.048 * S, 0.012 * S, { upAxis: '+z' }),
        matBody
    );
    frontBay.position.set(0, L.baseH + L.bedH * 0.48, L.bedD * 0.5 + 0.024 * S);
    animGroup.add(frontBay);

    const bolsterPlate = markNamedPart(makeMesh(
        'press_bolster_table',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, L.bolsterH, 0.84 * S, 0.018 * S, 2, 2.6)),
        matChrome
    ));
    bolsterPlate.position.set(0, L.bedTopY + L.bolsterH * 0.5 - 0.012 * S, 0);
    animGroup.add(bolsterPlate);

    const lowerDie = markNamedPart(makeMesh(
        'press_lower_die_anvil',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, L.anvilH, 0.50 * S, 0.016 * S, 2, 2.5)),
        matIron
    ));
    lowerDie.position.set(0, L.bedTopY + L.bolsterH + L.anvilH * 0.5 - 0.016 * S, 0);
    animGroup.add(lowerDie);

    const dieBillet = makeMesh(
        'press_steel_workpiece',
        makeRoundedBox(0.28 * S, 0.046 * S, 0.24 * S, 0.010 * S, 2, 2.4),
        matChrome
    );
    dieBillet.position.set(0, L.anvilTopY + 0.014 * S, 0);
    animGroup.add(dieBillet);

    // ---- 2. Twin H-Frame Columns, Chrome Guide Posts & Upper Crown ----
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.032 * S, 2, L.smooth));
    const pocketGeoL = makeRecessedPanel(0.065 * S, 0.84 * S, 0.36 * S, 0.045 * S, 0.040 * S, 0.010 * S, { upAxis: '+x' });
    const pocketGeoR = makeRecessedPanel(0.065 * S, 0.84 * S, 0.36 * S, 0.045 * S, 0.040 * S, 0.010 * S, { upAxis: '-x' });
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0, 0.24 * S]], 0.16 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 });
    const guideGeo = makeLatheProfile([
        [0, 0], [L.rGuidePost * 1.45, 0], [L.rGuidePost * 1.45, 0.06 * S],
        [L.rGuidePost, 0.06 * S], [L.rGuidePost, 1.24 * S],
        [L.rGuidePost * 1.45, 1.24 * S], [L.rGuidePost * 1.45, 1.30 * S], [0, 1.30 * S]
    ], 14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`press_column_${tag}`, colGeo, matBody));
        col.position.set(sx * L.colX, L.bedTopY + L.colH * 0.5 - 0.04 * S, 0);
        animGroup.add(col);

        const pocket = makeMesh(`press_column_pocket_${tag}`, sx > 0 ? pocketGeoL : pocketGeoR, matIron);
        pocket.position.set(sx * (L.colX + L.colW * 0.5 + 0.016 * S), L.bedTopY + L.colH * 0.48, 0);
        animGroup.add(pocket);

        const gusset = makeMesh(`press_column_gusset_${tag}`, gussetGeo, matIron);
        gusset.position.set(sx * (L.colX + L.colW * 0.42), L.bedTopY - 0.02 * S, 0);
        if (sx < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);

        const guidePost = makeMesh(`press_guide_post_${tag}`, guideGeo, matChrome);
        guidePost.position.set(sx * L.postX, L.bedTopY - 0.02 * S, 0);
        animGroup.add(guidePost);
    }
    colGeo.dispose();
    pocketGeoL.dispose();
    pocketGeoR.dispose();
    gussetGeo.dispose();
    guideGeo.dispose();

    const crownHead = markNamedPart(makeMesh(
        'press_upper_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.038 * S, 2, L.smooth)),
        matBody
    ));
    crownHead.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
    animGroup.add(crownHead);

    const lugGeo = makeBeveledExtrude([
        [-0.07 * S, 0], [0.07 * S, 0], [0.055 * S, 0.11 * S], [-0.055 * S, 0.11 * S]
    ], 0.045 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`press_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
        lug.position.set(sx * 0.56 * S, L.crownTopY - 0.015 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Crown front nameplate decal
    const matNameplate = makeCanvasDecal('mat_press_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 22, 0);
            ctx2d.lineTo(i * 48 - 10, 32);
            ctx2d.lineTo(i * 48 - 32, 32);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, h - 32);
            ctx2d.lineTo(i * 48 + 22, h - 32);
            ctx2d.lineTo(i * 48 - 10, h);
            ctx2d.lineTo(i * 48 - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 36, w - 20, h - 72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO-PRESS 250T', w * 0.5, h * 0.5 + 2, w - 48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('press_crown_nameplate', crownHead, matNameplate, [0.96 * S, 0.24 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 3. Main Top Hydraulic Cylinder & Flange Bolts ----
    const mainCylGeo = makeLatheProfile([
        [0, 0], [L.rMainCyl * 1.24, 0], [L.rMainCyl * 1.24, 0.065 * S],
        [L.rMainCyl, 0.065 * S], [L.rMainCyl, L.cylH - 0.075 * S],
        [L.rMainCyl * 1.22, L.cylH - 0.075 * S], [L.rMainCyl * 1.22, L.cylH - 0.018 * S],
        [L.rMainCyl * 0.82, L.cylH], [0, L.cylH]
    ], 20);
    const mainCyl = markNamedPart(makeMesh('press_main_cylinder', mainCylGeo, matIron));
    mainCyl.position.set(0, L.crownTopY - 0.02 * S, 0);
    animGroup.add(mainCyl);
    mainCylGeo.dispose();

    const cylBoltGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rRing = L.rMainCyl * 1.09;
        const cBolt = makeMesh(`press_cyl_bolt_${i + 1}`, cylBoltGeo, matBrass);
        cBolt.position.set(Math.cos(ang) * rRing, L.crownTopY + L.cylH - 0.026 * S, Math.sin(ang) * rRing);
        animGroup.add(cBolt);
    }
    cylBoltGeo.dispose();

    // ---- 4. Articulated Prismatic Hydraulic Ram Assembly ----
    const ramPivot = markNamedPart(mountPivotAtLocal('ram_slide_pivot', animGroup, [0, L.ramTopY, 0], {
        role: 'prismatic_ram',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-L.maxStroke, 0] },
        defaultOpenRatio: ramStrokeRatio
    }));
    const ramOffset = makeOffsetGroup(ramPivot, 'ram_offset', { rot: [0, 0, 0], pos: [0, -L.maxStroke * ramStrokeRatio, 0] });

    const pistonRodH = L.maxStroke + 0.56 * S;
    const pistonRodGeo = makeLatheProfile([
        [0, 0], [L.rPistonRod, 0], [L.rPistonRod, pistonRodH], [0, pistonRodH]
    ], 16);
    const pistonRod = markNamedPart(makeMesh('press_piston_rod', pistonRodGeo, matChrome));
    pistonRod.position.set(0, 0.02 * S, 0);
    ramOffset.add(pistonRod);
    pistonRodGeo.dispose();

    const ramPlaten = markNamedPart(makeMesh(
        'press_ram_platen',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ramW, L.ramH, L.ramD, 0.024 * S, 2, L.smooth)),
        matBody
    ));
    ramPlaten.position.set(0, -L.ramH * 0.5, 0);
    ramOffset.add(ramPlaten);

    const bushingGeo = makeLatheProfile([
        [0, 0], [L.rGuidePost * 1.58, 0], [L.rGuidePost * 1.58, L.ramH + 0.05 * S], [0, L.ramH + 0.05 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const bush = makeMesh(`press_ram_bushing_${sx > 0 ? 'l' : 'r'}`, bushingGeo, matBrass);
        bush.position.set(sx * L.postX, -L.ramH - 0.025 * S, 0);
        ramOffset.add(bush);
    }
    bushingGeo.dispose();

    const upperDie = markNamedPart(makeMesh(
        'press_upper_stamping_die',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dieW, L.dieH, L.dieD, 0.016 * S, 2, 2.5)),
        matIron
    ));
    upperDie.position.set(0, -L.ramH - L.dieH * 0.5 + 0.014 * S, 0);
    ramOffset.add(upperDie);

    const matRamHazard = makeCanvasDecal('mat_press_ram_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 16, h);
            ctx2d.lineTo(i * 44 - 38, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('press_ram_chevron', ramPlaten, matRamHazard, [0.76 * S, 0.10 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: ramOffset
    });

    // ---- 5. Hero Asymmetry Left (+X): Control Console Pedestal & Status Beacon ----
    const consolePost = makeMesh(
        'press_console_pedestal',
        makeRoundedBox(0.14 * S, 0.96 * S, 0.14 * S, 0.018 * S, 2, 2.5),
        matIron
    );
    consolePost.position.set(0.96 * S, L.baseH + 0.46 * S, 0.30 * S);
    animGroup.add(consolePost);

    const consoleArm = makeStrutBetween(
        'press_console_bracket',
        [0.72 * S, L.baseH + 0.46 * S, 0.24 * S],
        [0.96 * S, L.baseH + 0.46 * S, 0.30 * S],
        0.042 * S,
        matIron,
        { embed: 0.03 * S, parent: animGroup }
    );
    void consoleArm;

    const consoleHead = markNamedPart(makeMesh(
        'press_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.42 * S, 0.24 * S, 0.024 * S, 2, L.smooth)),
        matIron
    ));
    consoleHead.position.set(0.96 * S, L.baseH + 1.06 * S, 0.32 * S);
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_press_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PSI: 4250', 22, 54, w - 44);
        ctx2d.fillStyle = '#8FE3B0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('RAM: READY', 22, 96, w - 44);
        ctx2d.fillStyle = '#253244';
        ctx2d.fillRect(22, 126, w - 44, 34);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 130, (w - 52) * 0.72, 26);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('TEMP 48C  AUTO', 22, 198, w - 44);
    }, {
        width: 256, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('press_console_screen', consoleHead, matScreen, [0.24 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const btnGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.026 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 12);
    btnGeo.rotateX(Math.PI * 0.5);
    const btnStart = makeMesh('press_btn_start', btnGeo, matStartGreen);
    btnStart.position.set(0.90 * S, L.baseH + 0.93 * S, 0.435 * S);
    const btnStop = makeMesh('press_btn_estop', btnGeo, matStopRed);
    btnStop.position.set(1.02 * S, L.baseH + 0.93 * S, 0.435 * S);
    animGroup.add(btnStart, btnStop);
    btnGeo.dispose();

    const beaconStem = makeMesh(
        'press_beacon_stem',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.04 * S], [0.026 * S, 0.04 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]], 12),
        matIron
    );
    beaconStem.position.set(0.96 * S, L.baseH + 1.25 * S, 0.32 * S);
    const beaconCore = makeMesh('press_beacon_core', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0.96 * S, L.baseH + 1.41 * S, 0.32 * S);
    const beaconDome = makeMesh('press_beacon_dome', new THREE.SphereGeometry(0.064 * S, 12, 10), matGlass, false);
    beaconDome.position.set(0.96 * S, L.baseH + 1.41 * S, 0.32 * S);
    animGroup.add(beaconStem, beaconCore, beaconDome);

    // ---- 6. Hero Asymmetry Right (-X): Pump Gearbox, Spinning Flywheel & Pressure Gauge ----
    const pumpBox = markNamedPart(makeMesh(
        'press_side_pump_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.46 * S, 0.026 * S, 2, L.smooth)),
        matIron
    ));
    pumpBox.position.set(-0.84 * S, L.bedTopY + 0.42 * S, -0.04 * S);
    animGroup.add(pumpBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-1.02 * S, L.bedTopY + 0.42 * S, -0.04 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rFlywheel, L.rFlywheel * 0.81, 0.46),
        0.095 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('press_flywheel_gear', cogGeo, matGearX)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.095 * S, -0.075 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    gearHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('press_flywheel_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Circular analog pressure gauge mounted cleanly above pump housing
    const gaugeCaseGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.068 * S],
        [L.rGauge * 0.96, 0.076 * S], [0, 0.076 * S]
    ], 18);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('press_pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(-0.84 * S, L.bedTopY + 0.78 * S, 0.08 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const gaugeStem = makeStrutBetween(
        'press_gauge_stem',
        [-0.84 * S, L.bedTopY + 0.62 * S, 0.08 * S],
        [-0.84 * S, L.bedTopY + 0.78 * S, 0.08 * S],
        0.022 * S,
        matBrass,
        { embed: 0.02 * S, parent: animGroup }
    );
    void gaugeStem;

    const matGaugeDial = makeCanvasDecal('mat_press_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, -0.55, 0.45);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#252B33';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });
    const gaugeDia = L.rGauge * 1.80;
    mountSurfaceDecal('press_gauge_dial', gaugeCase, matGaugeDial, [gaugeDia, gaugeDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 7. Rear Hydraulic Power Unit (HPU), Cooling Fan Rotor & Curved Hoses ----
    const hpuTank = markNamedPart(makeMesh(
        'press_rear_hpu_tank',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.68 * S, 0.46 * S, 0.032 * S, 2, L.smooth)),
        matIron
    ));
    hpuTank.position.set(0, L.baseH + 0.36 * S, -0.60 * S);
    animGroup.add(hpuTank);

    const finGeo = makeRoundedBox(0.42 * S, 0.028 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`press_hpu_fin_${f + 1}`, finGeo, matBody);
        fin.position.set(0.28 * S, L.baseH + 0.18 * S + f * 0.095 * S, -0.84 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const fanShroud = makeMesh(
        'press_fan_shroud',
        makeLatheProfile([
            [L.rFan * 0.94, 0], [L.rFan * 1.14, 0], [L.rFan * 1.14, 0.09 * S], [L.rFan * 0.94, 0.09 * S]
        ], 18),
        matBody
    );
    fanShroud.rotation.x = -Math.PI * 0.5;
    fanShroud.position.set(-0.26 * S, L.baseH + 0.38 * S, -0.81 * S);
    animGroup.add(fanShroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.26 * S, L.baseH + 0.38 * S, -0.86 * S], {
        role: 'cooling_fan',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.035 * S], [0.055 * S, -0.035 * S], [0.055 * S, 0.035 * S], [0, 0.035 * S]], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('press_fan_hub', fanHubGeo, matBrass));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.055 * S, L.rFan * 0.82, 0.016 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`press_fan_blade_${b + 1}`, bladeGeo, matFanZ);
        blade.position.set(Math.sin(ang) * (L.rFan * 0.44), Math.cos(ang) * (L.rFan * 0.44), 0);
        blade.rotation.set(0, 0.34, -ang);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Twin curved high-pressure hydraulic hoses from rear HPU to top main cylinder
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hosePts = [
            [sx * 0.34 * S, L.baseH + 0.66 * S, -0.58 * S],
            [sx * 0.44 * S, L.bedTopY + 0.62 * S, -0.62 * S],
            [sx * 0.42 * S, L.crownBotY + 0.16 * S, -0.52 * S],
            [sx * 0.24 * S, L.crownTopY + 0.24 * S, -0.26 * S],
            [sx * (L.rMainCyl * 0.85), L.crownTopY + 0.22 * S, -0.06 * S]
        ];
        const hose = makeMesh(
            `press_hydraulic_hose_${tag}`,
            makeTaperedTube(hosePts, L.rPipe, 18, 10),
            matRubber
        );
        animGroup.add(hose);
    }

    // Rear standardized flanged hydraulic intake/return ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.04 * S], [0.085 * S, 0.04 * S], [0.085 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`press_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * 0.54 * S, L.baseH + 0.36 * S, -0.60 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // ---- 8. Optional Structure Knob: Safety Cage Guards & Relief Handwheel ----
    if (hasSafetyCage) {
        const railGeo = makeRoundedBox(0.036 * S, 0.92 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        const crossGeo = makeRoundedBox(0.034 * S, 0.036 * S, 0.52 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const postF = makeMesh(`press_cage_post_f_${tag}`, railGeo, matBody);
            postF.position.set(sx * 0.54 * S, L.bedTopY + 0.48 * S, 0.46 * S);
            const postB = makeMesh(`press_cage_post_b_${tag}`, railGeo, matBody);
            postB.position.set(sx * 0.54 * S, L.bedTopY + 0.48 * S, -0.02 * S);
            const barTop = makeMesh(`press_cage_bar_top_${tag}`, crossGeo, matIron);
            barTop.position.set(sx * 0.54 * S, L.bedTopY + 0.90 * S, 0.22 * S);
            const barMid = makeMesh(`press_cage_bar_mid_${tag}`, crossGeo, matIron);
            barMid.position.set(sx * 0.54 * S, L.bedTopY + 0.54 * S, 0.22 * S);
            const barBot = makeMesh(`press_cage_bar_bot_${tag}`, crossGeo, matIron);
            barBot.position.set(sx * 0.54 * S, L.bedTopY + 0.18 * S, 0.22 * S);
            animGroup.add(postF, postB, barTop, barMid, barBot);
        }
        railGeo.dispose();
        crossGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.84 * S, L.bedTopY + 0.42 * S, 0.24 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
        valvePivot.add(makeMesh('press_valve_rim', valveRimGeo, matStopRed));
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('press_valve_spoke_1', spokeGeo, matFanZ);
        const sp2 = makeMesh('press_valve_spoke_2', spokeGeo, matFanZ);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.68 * S, L.baseH + 0.36 * S, -0.60 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.68 * S, L.baseH + 0.36 * S, -0.60 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tabletop_center', animGroup, [0, L.anvilTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, lowerBed, hpuTank], { name: 'col_press_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownHead, mainCyl], { name: 'col_press_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ramPlaten, upperDie], { name: 'col_press_ram', type: 'box', parentNode: ramOffset, layer: 'mechanism' });
    addAutoCollider([consolePost, consoleHead], { name: 'col_press_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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