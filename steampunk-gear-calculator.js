// Asset: steampunk_gear_calculator | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Meshing dual brass gear train, sloped 11-key mechanical deck, recessed numeral register, optional side handwheel & top carry-drum bridge.

export const meta = {
    id: 'steampunk_gear_calculator',
    name: 'Steampunk Gear Calculator',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mechanical_calculator'],
    sceneTags: ['gear', 'calculator', 'steampunk', 'brass', 'clockwork', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_engine', options: ['brass_engine', 'obsidian_iron', 'copper_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasHandWheel: { type: 'boolean', group: 'structure', default: true },
        hasTopRegister: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Analytical Engine', values: { colorway: 'brass_engine', accentColor: '', teethCount: 14, hasHandWheel: true, hasTopRegister: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 10-Tooth Desk Calc', values: { colorway: 'obsidian_iron', accentColor: '', teethCount: 10, hasHandWheel: false, hasTopRegister: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 18-Tooth Register', values: { colorway: 'copper_atelier', accentColor: '', teethCount: 18, hasHandWheel: true, hasTopRegister: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Illuminated Register', values: { colorway: 'brass_engine', accentColor: '#00E5FF', teethCount: 14, hasHandWheel: true, hasTopRegister: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Atelier Carry-Bridge Unit', values: { colorway: 'copper_atelier', accentColor: '#FF9E2C', teethCount: 12, hasHandWheel: false, hasTopRegister: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['steampunk_brass_telegraph', 'steampunk_pressure_boiler', 'steampunk_analytical_loom', 'steampunk_clockwork_orrery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_engine', 'obsidian_iron', 'copper_atelier'], 'brass_engine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasHandWheel = options.hasHandWheel !== undefined ? Boolean(options.hasHandWheel) : true;
    const hasTopRegister = options.hasTopRegister !== undefined ? Boolean(options.hasTopRegister) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasHandWheel, hasTopRegister, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brass_engine: { housing: '#3A414A', brass: '#D4A24C', copper: '#B86B43', base: '#252932', keycap: '#FFF6E5', wood: '#6E4726', glow: '#FF9E2C' },
        obsidian_iron: { housing: '#2B3038', brass: '#B8C4D0', copper: '#8E6A4E', base: '#1E2228', keycap: '#E9EEF4', wood: '#5A3A22', glow: '#00E5FF' },
        copper_atelier: { housing: '#3F3532', brass: '#DC9A52', copper: '#C96E42', base: '#282321', keycap: '#FDF2DC', wood: '#7A4B2A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_engine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gearMod = 0.036 * S;
    const pinionTeeth = Math.max(8, teethCount - 4);
    const rPitchMain = teethCount * gearMod * 0.5;
    const rPitchPinion = pinionTeeth * gearMod * 0.5;
    const gearSpan = rPitchMain + rPitchPinion;
    const rGearMain = rPitchMain + 0.85 * gearMod;
    const rInnerMain = rPitchMain - 0.95 * gearMod;
    const rGearPinion = rPitchPinion + 0.85 * gearMod;
    const rInnerPinion = rPitchPinion - 0.95 * gearMod;
    const baseH = 0.14 * S;
    const lowerTopY = baseH + 0.225 * S;
    const towerTopY = lowerTopY + 0.405 * S;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.24 * S,
        baseH,
        baseD: 1.02 * S,
        lowerW: 1.08 * S,
        lowerH: 0.24 * S,
        lowerD: 0.88 * S,
        lowerTopY,
        towerW: 0.98 * S,
        towerH: 0.42 * S,
        towerD: 0.44 * S,
        towerZ: -0.18 * S,
        towerTopY,
        gearMod,
        pinionTeeth,
        rPitchMain,
        rPitchPinion,
        rGearMain,
        rInnerMain,
        rGearPinion,
        rInnerPinion,
        gearSpan,
        mainGearX: -gearSpan * 0.46,
        pinionGearX: -gearSpan * 0.46 + gearSpan,
        gearAxisY: towerTopY + rGearMain + 0.055 * S,
        gearAxisZ: -0.12 * S,
        rGauge: 0.115 * S,
        rHandWheel: 0.185 * S
    });

    const matBase = makeMat('mat_calc_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matWood = makeMat('mat_calc_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matKeycap = makeMat('mat_calc_keycap', 'primary_surface', { color: pal.keycap, roughness: 0.44, metalness: 0.04 });
    const matHousing = makeMat('mat_calc_housing', 'metal_hardware', { color: pal.housing, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_calc_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGearZ = makeMat('mat_calc_gear_z', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGearX = makeMat('mat_calc_gear_x', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matCopper = makeMat('mat_calc_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_calc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matReadout = makeCanvasDecal('mat_calc_readout_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 1; i < 6; i++) {
            const x = Math.round((w / 6) * i);
            ctx2d.strokeStyle = 'rgba(212,162,76,0.32)';
            ctx2d.lineWidth = 3;
            ctx2d.beginPath(); ctx2d.moveTo(x, 14); ctx2d.lineTo(x, h - 14); ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 62px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('0428.75', w * 0.5, h * 0.54, w - 36);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSideGauge = makeCanvasDecal('mat_calc_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EFE6D5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 10; t++) {
            const a = -Math.PI * 0.8 + (t / 9) * Math.PI * 1.6;
            ctx2d.strokeStyle = t > 7 ? glowHex : '#D4A24C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matSerialPlate = makeCanvasDecal('mat_calc_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2D399';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-GC01', w * 0.5, h * 0.38, w - 32);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('RATIO 14:10', w * 0.5, h * 0.70, w - 32);
    }, { width: 256, height: 128, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_engine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_calc_base) matByName.mat_calc_base.color.set(p.base);
        if (matByName.mat_calc_wood) matByName.mat_calc_wood.color.set(p.wood);
        if (matByName.mat_calc_keycap) matByName.mat_calc_keycap.color.set(p.keycap);
        if (matByName.mat_calc_housing) matByName.mat_calc_housing.color.set(p.housing);
        if (matByName.mat_calc_brass) matByName.mat_calc_brass.color.set(p.brass);
        if (matByName.mat_calc_gear_z) matByName.mat_calc_gear_z.color.set(p.brass);
        if (matByName.mat_calc_gear_x) matByName.mat_calc_gear_x.color.set(p.brass);
        if (matByName.mat_calc_copper) matByName.mat_calc_copper.color.set(p.copper);
        if (matByName.mat_calc_glow) {
            matByName.mat_calc_glow.color.set(g);
            setDayEmissive(matByName.mat_calc_glow, g, 0.30);
            setNightEmissive(matByName.mat_calc_glow, g, 1.55);
        }
        if (matByName.mat_calc_readout_decal) {
            setDayEmissive(matByName.mat_calc_readout_decal, g, 0.28);
            setNightEmissive(matByName.mat_calc_readout_decal, g, 1.35);
        }
        if (matByName.mat_calc_gauge_decal) {
            setDayEmissive(matByName.mat_calc_gauge_decal, g, 0.20);
            setNightEmissive(matByName.mat_calc_gauge_decal, g, 1.10);
        }
    });

    // Primary Base Plinth & Feet
    const basePlinth = markNamedPart(makeMesh('calc_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const footGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.035 * S], [0, 0.035 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bolt = makeMesh(`calc_base_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.012 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
            const foot = makeMesh(`calc_corner_foot_${tag}`, footGeo, matCopper);
            foot.position.set(sx * (L.baseW * 0.40), -0.005 * S, sz * (L.baseD * 0.38));
            animGroup.add(foot);
        }
    }
    boltGeo.dispose();
    footGeo.dispose();

    // Main Lower Chassis & Upper Gear Tower
    const lowerChassis = markNamedPart(makeMesh('calc_lower_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.036 * S, 2, L.smooth)), matHousing));
    lowerChassis.position.set(0, L.baseH + L.lowerH * 0.5 - 0.015 * S, 0);
    animGroup.add(lowerChassis);

    const upperTower = markNamedPart(makeMesh('calc_upper_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.038 * S, 2, L.smooth)), matHousing));
    upperTower.position.set(0, L.lowerTopY + L.towerH * 0.5 - 0.015 * S, L.towerZ);
    animGroup.add(upperTower);

    const trimBand = makeMesh('calc_brass_waist_trim', makeRoundedBox(L.lowerW + 0.024 * S, 0.032 * S, L.lowerD + 0.024 * S, 0.009 * S, 1, 2.5), matBrass);
    trimBand.position.set(0, L.baseH + 0.045 * S, 0);
    animGroup.add(trimBand);

    // Recessed Front Numeral Register Bay & Display
    const readoutBezel = markNamedPart(makeMesh('calc_readout_bezel', bakeConvexEdgeHighlight(makeRecessedPanel(0.76 * S, 0.21 * S, 0.095 * S, 0.034 * S, 0.044 * S, 0.012 * S, { upAxis: '+z' })), matBrass));
    readoutBezel.position.set(0, L.lowerTopY + 0.235 * S, 0.075 * S);
    animGroup.add(readoutBezel);

    const readoutPlate = makeMesh('calc_readout_plate', makeRoundedBox(0.66 * S, 0.125 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBase);
    readoutPlate.position.set(0, L.lowerTopY + 0.235 * S, 0.086 * S);
    animGroup.add(readoutPlate);
    mountSurfaceDecal('calc_readout_decal', readoutPlate, matReadout, [0.64 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Sloped Keypad Deck & 11 Mechanical Keys (10 Standard + 1 Wide Accent CALC Key)
    const keypadGroup = makeGroup('calc_keypad_group');
    keypadGroup.position.set(0, L.lowerTopY + 0.025 * S, 0.215 * S);
    keypadGroup.rotation.x = 0.22;
    animGroup.add(keypadGroup);

    const keypadDeck = markNamedPart(makeMesh('calc_keypad_deck', makeRoundedBox(0.92 * S, 0.085 * S, 0.36 * S, 0.022 * S, 2, L.smooth), matWood));
    keypadGroup.add(keypadDeck);

    const keyCollarGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.026 * S], [0, 0.026 * S]], 12);
    const keyCapGeo = makeRoundedBox(0.095 * S, 0.036 * S, 0.076 * S, 0.012 * S, 1, 2.5);
    const keyRows = [-0.102 * S, 0, 0.102 * S];
    const keyCols = [-0.30 * S, -0.10 * S, 0.10 * S, 0.30 * S];
    for (let r = 0; r < keyRows.length; r++) {
        for (let c = 0; c < keyCols.length; c++) {
            if (r === 2 && c >= 2) continue;
            const stem = makeMesh(`calc_key_collar_${r}_${c}`, keyCollarGeo, matBrass);
            stem.position.set(keyCols[c], 0.038 * S, keyRows[r]);
            const cap = makeMesh(`calc_key_cap_${r}_${c}`, keyCapGeo, matKeycap);
            cap.position.set(keyCols[c], 0.074 * S, keyRows[r]);
            keypadGroup.add(stem, cap);
        }
    }
    keyCollarGeo.dispose();
    keyCapGeo.dispose();

    const calcBarBase = makeMesh('calc_enter_collar', makeRoundedBox(0.32 * S, 0.030 * S, 0.088 * S, 0.008 * S, 1, 2.5), matBrass);
    calcBarBase.position.set(0.20 * S, 0.044 * S, keyRows[2]);
    const calcBarKey = markNamedPart(makeMesh('calc_enter_key', makeRoundedBox(0.295 * S, 0.038 * S, 0.074 * S, 0.012 * S, 1, 2.5), matGlow, false));
    calcBarKey.position.set(0.20 * S, 0.074 * S, keyRows[2]);
    keypadGroup.add(calcBarBase, calcBarKey);

    // Bearing Pillow-Block Brackets & Axle Shafts for Meshing Gear Train
    const bracketGeo = makeRoundedBox(0.085 * S, L.gearAxisY - L.towerTopY + 0.095 * S, 0.12 * S, 0.016 * S, 2, 2.5);
    const axleGeo = makeLatheProfile([[0, -0.16 * S], [0.052 * S, -0.16 * S], [0.052 * S, 0.10 * S], [0, 0.10 * S]], 12);
    axleGeo.rotateX(Math.PI * 0.5);
    for (const [tag, gx] of [['main', L.mainGearX], ['pinion', L.pinionGearX]]) {
        const bracket = makeMesh(`calc_gear_bracket_${tag}`, bracketGeo, matHousing);
        bracket.position.set(gx, (L.towerTopY + L.gearAxisY) * 0.5 + 0.015 * S, L.gearAxisZ - 0.115 * S);
        animGroup.add(bracket);
        const axle = makeMesh(`calc_gear_axle_${tag}`, axleGeo, matCopper);
        axle.position.set(gx, L.gearAxisY, L.gearAxisZ - 0.02 * S);
        animGroup.add(axle);
    }
    bracketGeo.dispose();
    axleGeo.dispose();

    // Primary Hero Brass Gear (Z-axis rotary_mechanism)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.mainGearX, L.gearAxisY, L.gearAxisZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGearMain, L.rInnerMain, 0.45), 0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('calc_main_gear', mainCogGeo, matGearZ)));
    mainCogGeo.dispose();

    const mainHubGeo = makeLatheProfile([[0, -0.072 * S], [L.rInnerMain * 0.44, -0.072 * S], [L.rInnerMain * 0.44, 0.072 * S], [0, 0.072 * S]], 14);
    mainHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('calc_main_gear_hub', mainHubGeo, matHousing));
    mainHubGeo.dispose();

    const mainCapGeo = makeLatheProfile([[0, 0], [L.rInnerMain * 0.22, 0], [L.rInnerMain * 0.18, 0.04 * S], [0, 0.045 * S]], 12);
    mainCapGeo.rotateX(Math.PI * 0.5);
    const mainCap = makeMesh('calc_main_gear_cap', mainCapGeo, matGearZ);
    mainCap.position.set(0, 0, 0.052 * S);
    gearPivot.add(mainCap);
    mainCapGeo.dispose();

    // Counter-Rotating Meshing Pinion Gear (Exact Gear Ratio & Phase Offset)
    const pinionRpm = -Math.round(16 * (teethCount / L.pinionTeeth));
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pinionGearX, L.gearAxisY, L.gearAxisZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: pinionRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionOffset = makeOffsetGroup(rotorPivot, 'pinion_mesh_offset', [0, 0, Math.PI / L.pinionTeeth]);
    const pinionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.pinionTeeth, L.rGearPinion, L.rInnerPinion, 0.45), 0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    pinionOffset.add(markNamedPart(makeMesh('calc_pinion_gear', pinionCogGeo, matGearZ)));
    pinionCogGeo.dispose();

    const pinionHubGeo = makeLatheProfile([[0, -0.070 * S], [L.rInnerPinion * 0.46, -0.070 * S], [L.rInnerPinion * 0.46, 0.070 * S], [0, 0.070 * S]], 12);
    pinionHubGeo.rotateX(Math.PI * 0.5);
    pinionOffset.add(makeMesh('calc_pinion_gear_hub', pinionHubGeo, matCopper));
    pinionHubGeo.dispose();

    // Hero Side (+X) Circular Brass Carry-Pressure Gauge
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [0, 0.055 * S]], 16);
    const gaugeBody = markNamedPart(makeMesh('calc_side_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.towerW * 0.5 - 0.01 * S, L.lowerTopY + 0.21 * S, L.towerZ + 0.04 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();
    mountSurfaceDecal('calc_side_gauge_decal', gaugeBody, matSideGauge, [L.rGauge * 1.66, L.rGauge * 1.66], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Asymmetric (-X) Copper Steam-Vent Conduit & Reset Lever
    const pipePts = [
        [-L.towerW * 0.5 + 0.02 * S, L.lowerTopY + 0.28 * S, L.towerZ - 0.04 * S],
        [-L.towerW * 0.5 - 0.10 * S, L.lowerTopY + 0.26 * S, L.towerZ - 0.04 * S],
        [-L.towerW * 0.5 - 0.11 * S, L.lowerTopY + 0.06 * S, L.towerZ + 0.04 * S],
        [-L.lowerW * 0.5 + 0.03 * S, L.baseH + 0.14 * S, L.towerZ + 0.04 * S]
    ];
    const conduit = markNamedPart(makeMesh('calc_copper_conduit', makeTaperedTube(pipePts, 0.032 * S, 14, 10), matCopper));
    animGroup.add(conduit);

    const leverStemGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.18 * S], [0, 0.18 * S]], 10);
    const leverStem = makeMesh('calc_reset_lever_stem', leverStemGeo, matBrass);
    leverStem.position.set(-L.lowerW * 0.5 - 0.01 * S, L.lowerTopY - 0.07 * S, 0.18 * S);
    leverStem.rotation.z = 0.42;
    animGroup.add(leverStem);
    leverStemGeo.dispose();

    const leverKnob = makeMesh('calc_reset_lever_knob', new THREE.SphereGeometry(0.042 * S, 10, 8), matWood);
    leverKnob.position.set(-L.lowerW * 0.5 - 0.08 * S, L.lowerTopY + 0.095 * S, 0.18 * S);
    animGroup.add(leverKnob);

    // Back-3/4 Polish: Cooling Fins, Rear Serial Plate & Flanged Pipe Ports
    const finGeo = makeRoundedBox(0.74 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`calc_rear_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0, L.lowerTopY + 0.08 * S + f * 0.092 * S, L.towerZ - L.towerD * 0.5 - 0.012 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const serialPlate = makeMesh('calc_serial_plate', makeRoundedBox(0.32 * S, 0.15 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    serialPlate.position.set(0, L.baseH + 0.115 * S, -L.lowerD * 0.5 - 0.004 * S);
    animGroup.add(serialPlate);
    mountSurfaceDecal('calc_serial_plate_decal', serialPlate, matSerialPlate, [0.29 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const flangeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.068 * S, 0.032 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]], 12);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`calc_rear_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        port.position.set(sgn * 0.34 * S, L.baseH + 0.115 * S, -L.lowerD * 0.5 + 0.01 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Optional Structure 1: Balanced Brass Side Handwheel (+X)
    if (hasHandWheel) {
        const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.lowerW * 0.5 + 0.11 * S, L.baseH + 0.12 * S, 0.04 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const shaftGeo = makeLatheProfile([[0, -0.14 * S], [0.038 * S, -0.14 * S], [0.038 * S, 0.04 * S], [0, 0.04 * S]], 10);
        shaftGeo.rotateZ(-Math.PI * 0.5);
        handwheelPivot.add(makeMesh('calc_handwheel_shaft', shaftGeo, matHousing));
        shaftGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rHandWheel, 0.022 * S, 8, 18);
        rimGeo.rotateY(Math.PI * 0.5);
        handwheelPivot.add(markNamedPart(makeMesh('calc_handwheel_rim', rimGeo, matGearX)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rHandWheel * 1.92, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('calc_handwheel_spoke_1', spokeGeo, matGearX);
        const sp2 = makeMesh('calc_handwheel_spoke_2', spokeGeo, matGearX);
        sp2.rotation.x = Math.PI * 0.5;
        handwheelPivot.add(sp1, sp2);
        spokeGeo.dispose();

        const gripGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.034 * S, 0.065 * S], [0.024 * S, 0.11 * S], [0, 0.115 * S]], 10);
        gripGeo.rotateZ(-Math.PI * 0.5);
        const grip = makeMesh('calc_handwheel_grip', gripGeo, matWood);
        grip.position.set(0.012 * S, L.rHandWheel * 0.88, 0);
        handwheelPivot.add(grip);
        gripGeo.dispose();
    }

    // Optional Structure 2: Rear Top Carry-Drum Register Bridge & Status Beacon
    if (hasTopRegister) {
        const regZ = -0.345 * S;
        const postGeo = makeRoundedBox(0.056 * S, 0.16 * S, 0.056 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`calc_register_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matHousing);
            post.position.set(sgn * 0.34 * S, L.towerTopY + 0.065 * S, regZ);
            animGroup.add(post);
        }
        postGeo.dispose();

        const rodGeo = makeLatheProfile([[0, -0.36 * S], [0.022 * S, -0.36 * S], [0.022 * S, 0.36 * S], [0, 0.36 * S]], 10);
        rodGeo.rotateZ(-Math.PI * 0.5);
        const rod = makeMesh('calc_register_rod', rodGeo, matBrass);
        rod.position.set(0, L.towerTopY + 0.125 * S, regZ);
        animGroup.add(rod);
        rodGeo.dispose();

        const drumGeo = makeLatheProfile([[0, -0.052 * S], [0.064 * S, -0.052 * S], [0.068 * S, 0], [0.064 * S, 0.052 * S], [0, 0.052 * S]], 14);
        drumGeo.rotateZ(-Math.PI * 0.5);
        for (let d = 0; d < 4; d++) {
            const drum = makeMesh(`calc_carry_drum_${d + 1}`, drumGeo, d % 2 === 0 ? matBrass : matCopper);
            drum.position.set((-0.21 + d * 0.14) * S, L.towerTopY + 0.125 * S, regZ);
            animGroup.add(drum);
        }
        drumGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 10);
        const beaconBase = makeMesh('calc_beacon_base', beaconBaseGeo, matHousing);
        beaconBase.position.set(-0.34 * S, L.towerTopY + 0.135 * S, regZ);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconLamp = markNamedPart(makeMesh('calc_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false));
        beaconLamp.position.set(-0.34 * S, L.towerTopY + 0.215 * S, regZ);
        animGroup.add(beaconLamp);
    }

    addSocket('port_a', animGroup, [-0.34 * S, L.baseH + 0.115 * S, -L.lowerD * 0.5 - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.34 * S, L.baseH + 0.115 * S, -L.lowerD * 0.5 - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, lowerChassis, upperTower], { name: 'col_calc_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearPivot, rotorPivot], { name: 'col_calc_gears', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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