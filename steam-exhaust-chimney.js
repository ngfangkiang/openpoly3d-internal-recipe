// Asset: steam_exhaust_chimney | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Tapered cast-iron steam exhaust chimney with Y-axis crown turbine, manifold hatch, ladder, and optional side condenser.

export const meta = {
    id: 'steam_exhaust_chimney',
    name: 'Steam Exhaust Chimney',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'exhaust_vent'],
    sceneTags: ['chimney', 'steam', 'exhaust', 'factory', 'industrial', 'machinery', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron', options: ['cast_iron', 'copper_brass', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSideCondenser: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Cast-Iron Stack',
            values: { colorway: 'cast_iron', accentColor: '', stackHeight: 2.8, bladeCount: 6, hasSideCondenser: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Vent',
            values: { colorway: 'hazard_yellow', accentColor: '', stackHeight: 2.2, bladeCount: 4, hasSideCondenser: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Brass Refinery Stack',
            values: { colorway: 'copper_brass', accentColor: '', stackHeight: 3.4, bladeCount: 8, hasSideCondenser: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Furnace',
            values: { colorway: 'cast_iron', accentColor: '#00E5FF', stackHeight: 3.0, bladeCount: 6, hasSideCondenser: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Copper Flue',
            values: { colorway: 'copper_brass', accentColor: '#FF9E2C', stackHeight: 2.6, bladeCount: 8, hasSideCondenser: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steam_pressure_boiler', 'flanged_steam_manifold', 'industrial_vent_turbine', 'factory_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron', 'copper_brass', 'hazard_yellow'], 'cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 2.2, 3.4, 2.8);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSideCondenser = options.hasSideCondenser !== undefined ? Boolean(options.hasSideCondenser) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, bladeCount, hasSideCondenser, nightMode, scale: S });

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
        cast_iron: {
            iron: '#3E454F',
            trim: '#2A3038',
            brass: '#D4A24C',
            rotor: '#B8C4D0',
            valve: '#C93B4B',
            concrete: '#6E7580',
            glow: '#FF9E2C'
        },
        copper_brass: {
            iron: '#8C4E32',
            trim: '#3D2B24',
            brass: '#E0B25A',
            rotor: '#D8C7A8',
            valve: '#2F6FD6',
            concrete: '#76706A',
            glow: '#FF9E2C'
        },
        hazard_yellow: {
            iron: '#C9962E',
            trim: '#2E333B',
            brass: '#B8C4D0',
            rotor: '#DCE4EC',
            valve: '#C93B4B',
            concrete: '#666D77',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stackH = Math.max(1.15, stackHeight - 1.04) * S;
    const baseH = 0.22 * S;
    const manifoldH = 0.80 * S;
    const stackBotY = baseH + manifoldH - 0.03 * S;
    const crownTopY = stackBotY + stackH + 0.18 * S;
    const rotorY = crownTopY + 0.075 * S;
    const cowlY = rotorY + 0.24 * S;

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.32 * S,
        manifoldH,
        rManifold: 0.44 * S,
        portY: baseH + 0.40 * S,
        stackBotY,
        stackH,
        stackTopY: stackBotY + stackH,
        rStackBot: 0.34 * S,
        rStackTop: 0.23 * S,
        rCrown: 0.33 * S,
        crownTopY,
        rotorY,
        rRotor: 0.24 * S,
        cowlY,
        rCowl: 0.38 * S,
        cowlTopY: cowlY + 0.15 * S,
        condX: 0.56 * S,
        condBaseY: baseH + 0.08 * S,
        condH: 0.94 * S,
        rCond: 0.165 * S,
        rGauge: 0.085 * S,
        bladeCount,
        hasSideCondenser: hasSideCondenser ? 1 : 0,
        decalRes: roleProfile.decalRes || 256
    });

    const evalStackR = (y) => {
        const t = clamp((y - L.stackBotY) / Math.max(0.01, L.stackH), 0, 1, 0);
        return L.rStackBot + (L.rStackTop - L.rStackBot) * t;
    };

    const matConcrete = makeMat('mat_chimney_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_chimney_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_chimney_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_chimney_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_chimney_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_chimney_valve', 'cloth_accent', {
        color: pal.valve,
        roughness: 0.30,
        metalness: 0.28,
        hdrMetalness: 0.48,
        aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_chimney_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chimney_concrete) matByName.mat_chimney_concrete.color.set(p.concrete);
        if (matByName.mat_chimney_iron) matByName.mat_chimney_iron.color.set(p.iron);
        if (matByName.mat_chimney_trim) matByName.mat_chimney_trim.color.set(p.trim);
        if (matByName.mat_chimney_brass) matByName.mat_chimney_brass.color.set(p.brass);
        if (matByName.mat_chimney_rotor) matByName.mat_chimney_rotor.color.set(p.rotor);
        if (matByName.mat_chimney_valve) matByName.mat_chimney_valve.color.set(p.valve);
        if (matByName.mat_chimney_glow) {
            matByName.mat_chimney_glow.color.set(g);
            setDayEmissive(matByName.mat_chimney_glow, g, 0.35);
            setNightEmissive(matByName.mat_chimney_glow, g, 1.55);
        }
    });

    // 1. Concrete Plinth, Anchor Gussets & Bolts
    const basePlinth = markNamedPart(makeMesh(
        'chimney_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const gussetGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.4);
    const baseBoltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`chimney_base_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matTrim);
            gusset.position.set(sx * (L.baseW * 0.42), L.baseH + 0.05 * S, sz * (L.baseD * 0.39));
            animGroup.add(gusset);

            const bolt = makeMesh(`chimney_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.115 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    baseBoltGeo.dispose();

    // 2. Lower Furnace Manifold Pedestal
    const manifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rManifold + 0.06 * S, 0],
        [L.rManifold + 0.06 * S, 0.07 * S],
        [L.rManifold + 0.01 * S, 0.10 * S],
        [L.rManifold, L.manifoldH - 0.08 * S],
        [L.rManifold + 0.04 * S, L.manifoldH - 0.05 * S],
        [L.rManifold + 0.04 * S, L.manifoldH],
        [0, L.manifoldH]
    ], 16));
    const manifold = markNamedPart(makeMesh('chimney_manifold_chamber', manifoldGeo, matIron));
    manifold.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    // Front Recessed Furnace Inspection Hatch (+Z)
    const hatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.38 * S, 0.40 * S, 0.12 * S, 0.048 * S, 0.052 * S, 0.012 * S, { upAxis: '+z' }
    ));
    const furnaceHatch = markNamedPart(makeMesh('chimney_furnace_hatch', hatchGeo, matTrim));
    furnaceHatch.position.set(0, L.baseH + 0.30 * S, L.rManifold - 0.015 * S);
    animGroup.add(furnaceHatch);
    hatchGeo.dispose();

    const emberPlate = makeMesh('chimney_furnace_ember_core', makeRoundedBox(0.26 * S, 0.28 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
    emberPlate.position.set(0, L.baseH + 0.30 * S, L.rManifold - 0.002 * S);
    animGroup.add(emberPlate);

    const grateBarGeo = makeRoundedBox(0.27 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`chimney_furnace_grate_${i + 1}`, grateBarGeo, matTrim);
        bar.position.set(0, L.baseH + (0.21 + i * 0.09) * S, L.rManifold + 0.024 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // Front Industrial Stencil Nameplate & Decal
    const nameplate = markNamedPart(makeMesh(
        'chimney_nameplate_housing',
        makeRoundedBox(0.36 * S, 0.14 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matTrim
    ));
    nameplate.position.set(0, L.baseH + 0.64 * S, L.rManifold + 0.005 * S);
    animGroup.add(nameplate);

    const matStencil = makeCanvasDecal('mat_chimney_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20252D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.fillStyle = '#181C22';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0); ctx2d.lineTo(sx + 6, 26); ctx2d.lineTo(sx - 14, 26);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 26); ctx2d.lineTo(sx + 20, h - 26); ctx2d.lineTo(sx + 6, h); ctx2d.lineTo(sx - 14, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VENT-04', w * 0.5, h * 0.44, w * 0.86);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HIGH PRESSURE STEAM', w * 0.5, h * 0.72, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('chimney_nameplate_decal', nameplate, matStencil, [0.33 * S, 0.115 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Rear Manifold Cooling Fins (back_34 detail)
    const finGeo = makeRoundedBox(0.036 * S, 0.52 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`chimney_rear_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
        fin.position.set(sx * 0.25 * S, L.baseH + 0.40 * S, -L.rManifold + 0.03 * S);
        fin.rotation.y = sx * 0.48;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 3. Standard Flanged Pipe Intake Ports (port_a at -X, port_b at -Z)
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.16 * S],
        [0.165 * S, 0.16 * S],
        [0.165 * S, 0.20 * S],
        [0.09 * S, 0.20 * S],
        [0.09 * S, 0.15 * S],
        [0, 0.15 * S]
    ], 14));

    const portA = markNamedPart(makeMesh('chimney_pipe_port_a', flangeGeo, matTrim));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-(L.rManifold - 0.03 * S), L.portY, 0);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('chimney_pipe_port_b', flangeGeo, matTrim));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0, L.portY, -(L.rManifold - 0.03 * S));
    animGroup.add(portB);
    flangeGeo.dispose();

    // 4. Tapered Flue Stack, Flared Crown & Riveted Expansion Collars
    const flueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStackBot, 0],
        [L.rStackTop, L.stackH],
        [L.rCrown, L.stackH + 0.16 * S],
        [L.rCrown * 0.90, L.stackH + 0.18 * S],
        [L.rStackTop * 0.80, L.stackH + 0.13 * S],
        [L.rStackTop * 0.80, L.stackH - 0.04 * S],
        [0, L.stackH - 0.04 * S]
    ], 18));
    const flueStack = markNamedPart(makeMesh('chimney_flue_stack', flueGeo, matIron));
    flueStack.position.set(0, L.stackBotY, 0);
    animGroup.add(flueStack);
    flueGeo.dispose();

    const collarFracs = [0.22, 0.56, 0.86];
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 6);
    collarFracs.forEach((frac, idx) => {
        const cy = L.stackBotY + L.stackH * frac;
        const cr = evalStackR(cy);
        const collarGeo = makeLatheProfile([
            [0, -0.04 * S],
            [cr + 0.036 * S, -0.04 * S],
            [cr + 0.042 * S, -0.022 * S],
            [cr + 0.042 * S, 0.022 * S],
            [cr + 0.036 * S, 0.04 * S],
            [0, 0.04 * S]
        ], 16);
        const collar = markNamedPart(makeMesh(`chimney_expansion_collar_${idx + 1}`, collarGeo, matTrim));
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const rivet = makeMesh(`chimney_collar_${idx + 1}_bolt_${b + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * (cr + 0.038 * S), cy, Math.sin(ang) * (cr + 0.038 * S));
            rivet.rotation.z = -Math.PI * 0.5;
            rivet.rotation.y = -ang;
            animGroup.add(rivet);
        }
    });
    rivetGeo.dispose();

    // 5. Rotary Exhaust Turbine Ventilator (Y-axis continuous spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.072 * S, -0.08 * S],
        [0.072 * S, 0.05 * S],
        [0.045 * S, 0.085 * S],
        [0, 0.085 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('chimney_rotor_hub', hubGeo, matBrass)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor - 0.03 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeWrap = new THREE.Group();
        bladeWrap.rotation.y = ang;
        const blade = makeMesh(`chimney_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.52, 0, 0);
        blade.rotation.x = 0.42;
        bladeWrap.add(blade);
        rotorPivot.add(bladeWrap);
    }
    bladeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor, 0.016 * S, 8, 20);
    shroudGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('chimney_rotor_shroud', shroudGeo, matRotor)));
    shroudGeo.dispose();

    // 6. Rain-Deflector Cowl & 4 Outer Support Struts (strictly outside rotor sweep)
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.cos(ang) * (L.rCrown * 0.87), L.crownTopY - 0.02 * S, Math.sin(ang) * (L.rCrown * 0.87)];
        const pB = [Math.cos(ang) * (L.rCowl * 0.74), L.cowlY + 0.02 * S, Math.sin(ang) * (L.rCowl * 0.74)];
        makeStrutBetween(`chimney_cowl_strut_${i + 1}`, pA, pB, 0.018 * S, matTrim, { embed: 0.02 * S, parent: animGroup });
    }

    const cowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.04 * S],
        [L.rCowl * 0.82, 0.03 * S],
        [L.rCowl, 0],
        [L.rCowl, 0.026 * S],
        [L.rCowl * 0.68, 0.105 * S],
        [0.07 * S, 0.145 * S],
        [0, 0.15 * S]
    ], 18));
    const cowlHood = markNamedPart(makeMesh('chimney_rain_cowl', cowlGeo, matTrim));
    cowlHood.position.set(0, L.cowlY, 0);
    animGroup.add(cowlHood);
    cowlGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.038 * S, 0.04 * S], [0.018 * S, 0.09 * S], [0, 0.11 * S]
    ], 10);
    const finial = makeMesh('chimney_cowl_finial', finialGeo, matBrass);
    finial.position.set(0, L.cowlTopY - 0.015 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    // 7. Upper Aviation / Pressure Warning Beacon (cantilevered outside cowl sweep)
    const beaconY = L.stackBotY + L.stackH * 0.86;
    const beaconR = evalStackR(beaconY);
    const beaconX = beaconR + 0.13 * S;
    makeStrutBetween(
        'chimney_beacon_bracket',
        [beaconR - 0.02 * S, beaconY, 0],
        [beaconX, beaconY, 0],
        0.02 * S,
        matTrim,
        { embed: 0.015 * S, parent: animGroup }
    );
    const beaconBase = makeMesh(
        'chimney_beacon_base',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.036 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matTrim
    );
    beaconBase.position.set(beaconX, beaconY + 0.01 * S, 0);
    const beaconGlobe = markNamedPart(makeMesh('chimney_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false));
    beaconGlobe.position.set(beaconX, beaconY + 0.088 * S, 0);
    animGroup.add(beaconBase, beaconGlobe);

    // 8. External Maintenance Ladder (-X flank above port_a)
    const ladBotY = L.stackBotY + 0.06 * S;
    const ladTopY = L.stackTopY - 0.10 * S;
    const ladBotX = -(evalStackR(ladBotY) + 0.085 * S);
    const ladTopX = -(evalStackR(ladTopY) + 0.085 * S);
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `chimney_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
            [ladBotX, ladBotY, sz * 0.095 * S],
            [ladTopX, ladTopY, sz * 0.095 * S],
            0.014 * S,
            matTrim,
            { embed: 0.008 * S, parent: animGroup }
        );
    }
    const rungCount = clampInt(Math.round(L.stackH / (0.28 * S)), 4, 8, 6);
    const rungGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.20 * S, 0.005 * S, 1, 2.5);
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const ry = ladBotY + (ladTopY - ladBotY) * t;
        const rx = -(evalStackR(ry) + 0.085 * S);
        const rung = makeMesh(`chimney_ladder_rung_${r + 1}`, rungGeo, matBrass);
        rung.position.set(rx, ry, 0);
        animGroup.add(rung);

        if (r === 0 || r === rungCount - 1) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `chimney_ladder_standoff_${r}_${sz > 0 ? 'f' : 'b'}`,
                    [rx, ry, sz * 0.095 * S],
                    [-(evalStackR(ry) - 0.03 * S), ry, sz * 0.095 * S],
                    0.012 * S,
                    matTrim,
                    { embed: 0.01 * S, parent: animGroup }
                );
            }
        }
    }
    rungGeo.dispose();

    // 9. Optional Asymmetric Side Steam Condenser, Pressure Gauge & Valve Wheel (+X)
    const condenserNodes = [];
    if (hasSideCondenser) {
        const cradle = markNamedPart(makeMesh(
            'chimney_condenser_cradle',
            makeRoundedBox(0.32 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.4),
            matTrim
        ));
        cradle.position.set(L.condX, L.baseH + 0.055 * S, 0);
        animGroup.add(cradle);
        condenserNodes.push(cradle);

        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCond * 0.85, 0],
            [L.rCond, 0.05 * S],
            [L.rCond, L.condH - 0.08 * S],
            [L.rCond * 0.86, L.condH - 0.02 * S],
            [L.rCond * 0.45, L.condH + 0.02 * S],
            [0, L.condH + 0.03 * S]
        ], 16));
        const condenserTank = markNamedPart(makeMesh('chimney_condenser_tank', tankGeo, matIron));
        condenserTank.position.set(L.condX, L.condBaseY, 0);
        animGroup.add(condenserTank);
        condenserNodes.push(condenserTank);
        tankGeo.dispose();

        // Brass Pressure Relief Whistle Cap on Top of Condenser
        const whistleGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.045 * S, 0.06 * S], [0.062 * S, 0.08 * S], [0.042 * S, 0.15 * S], [0, 0.16 * S]
        ], 12);
        const whistle = makeMesh('chimney_relief_whistle', whistleGeo, matBrass);
        whistle.position.set(L.condX, L.condBaseY + L.condH + 0.01 * S, 0);
        animGroup.add(whistle);
        condenserNodes.push(whistle);
        whistleGeo.dispose();

        // Two Curved Brass Bypass Pipes Connecting Stack to Condenser
        const upperPipeY = L.condBaseY + L.condH * 0.82;
        const lowerPipeY = L.condBaseY + L.condH * 0.24;
        const upperPipeGeo = makeTaperedTube([
            [evalStackR(upperPipeY + 0.12 * S) - 0.04 * S, upperPipeY + 0.12 * S, 0],
            [L.condX * 0.72, upperPipeY + 0.10 * S, 0],
            [L.condX, upperPipeY, 0]
        ], 0.044 * S, 12, 10);
        const upperPipe = makeMesh('chimney_bypass_pipe_top', upperPipeGeo, matBrass);
        animGroup.add(upperPipe);
        condenserNodes.push(upperPipe);
        upperPipeGeo.dispose();

        const lowerPipeGeo = makeTaperedTube([
            [L.rManifold - 0.05 * S, lowerPipeY, 0],
            [L.condX * 0.78, lowerPipeY, 0],
            [L.condX, lowerPipeY, 0]
        ], 0.048 * S, 10, 10);
        const lowerPipe = makeMesh('chimney_bypass_pipe_bot', lowerPipeGeo, matBrass);
        animGroup.add(lowerPipe);
        condenserNodes.push(lowerPipe);
        lowerPipeGeo.dispose();

        // Circular Pressure Gauge Facing +Z
        const gaugeY = L.condBaseY + L.condH * 0.60;
        const gaugeGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.075 * S], [L.rGauge * 0.92, 0.08 * S], [0, 0.08 * S]
        ], 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('chimney_pressure_gauge_body', gaugeGeo, matBrass));
        gaugeBody.position.set(L.condX, gaugeY, L.rCond - 0.025 * S);
        animGroup.add(gaugeBody);
        condenserNodes.push(gaugeBody);
        gaugeGeo.dispose();

        const matGauge = makeCanvasDecal('mat_chimney_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2A3038';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.65); ctx2d.stroke();
            ctx2d.strokeStyle = '#181C24';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.32); ctx2d.stroke();
            ctx2d.fillStyle = '#2A3038';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.fillStyle = '#2A3038';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
        mountSurfaceDecal('chimney_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        // Front Rotary Steam Valve Wheel (gear_pivot on Z axis, radial_z AO)
        const valveY = L.condBaseY + L.condH * 0.25;
        makeStrutBetween(
            'chimney_valve_stem',
            [L.condX, valveY, L.rCond - 0.03 * S],
            [L.condX, valveY, L.rCond + 0.11 * S],
            0.022 * S,
            matBrass,
            { embed: 0.01 * S, parent: animGroup }
        );
        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.condX, valveY, L.rCond + 0.105 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('chimney_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();
        const spokeGeo = makeRoundedBox(0.20 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('chimney_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('chimney_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rManifold + 0.17 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.portY, -(L.rManifold + 0.17 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.cowlTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, manifold], { name: 'col_chimney_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([flueStack, cowlHood], { name: 'col_chimney_stack', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    if (hasSideCondenser && condenserNodes.length > 0) {
        addAutoCollider(condenserNodes, { name: 'col_chimney_condenser', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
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