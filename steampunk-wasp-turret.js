// Asset: steampunk_wasp_turret | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil -> rotor + gear + core + wings)
// Sculpted brass-and-iron clockwork wasp defense turret with striped abdomen counterweight, stinger barrels, pressure gauge, and steam ports.

export const meta = {
    id: 'steampunk_wasp_turret',
    name: 'Steampunk Wasp Turret',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['steampunk', 'wasp', 'turret', 'brass', 'clockwork', 'machinery', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'copper_hornet', 'iron_vespa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'proportion', default: 3, min: 1, max: 5, step: 2 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        hasBoilerStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brass Wasp',
            values: { colorway: 'royal_brass', accentColor: '', barrelCount: 3, hasWings: true, hasBoilerStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Needle Turret',
            values: { colorway: 'iron_vespa', accentColor: '', barrelCount: 1, hasWings: false, hasBoilerStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hornet Gatling',
            values: { colorway: 'copper_hornet', accentColor: '', barrelCount: 5, hasWings: true, hasBoilerStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Aether Overdrive',
            values: { colorway: 'royal_brass', accentColor: '#00E5FF', barrelCount: 3, hasWings: true, hasBoilerStack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wingless Siege Wasp',
            values: { colorway: 'copper_hornet', accentColor: '#FF9E2C', barrelCount: 5, hasWings: false, hasBoilerStack: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'steampunk_aether_coil',
        'steampunk_clockwork_spider',
        'steampunk_pressure_gate',
        'steampunk_brass_automaton'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'copper_hornet', 'iron_vespa'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 5, 3);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const hasBoilerStack = options.hasBoilerStack !== undefined ? Boolean(options.hasBoilerStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasWings, hasBoilerStack, nightMode, scale: S });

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
        royal_brass: {
            iron: '#343B44',
            armor: '#2D4250',
            brass: '#D4A24C',
            copper: '#B86A3C',
            stripe: '#E5A93C',
            base: '#282C34',
            wingTint: '#FFE299',
            glow: '#FF9E2C'
        },
        copper_hornet: {
            iron: '#3A3330',
            armor: '#6E3228',
            brass: '#D8844A',
            copper: '#9E4B2E',
            stripe: '#F2B63D',
            base: '#2A2626',
            wingTint: '#FFD180',
            glow: '#FF5E2B'
        },
        iron_vespa: {
            iron: '#2F3640',
            armor: '#3F4B58',
            brass: '#C4B178',
            copper: '#8C7A58',
            stripe: '#D8B448',
            base: '#23272F',
            wingTint: '#A6ECFF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseH: 0.16 * S,
        rBase: 0.64 * S,
        pedestalH: 0.56 * S,
        rPedestal: 0.34 * S,
        portY: 0.38 * S,
        portX: 0.44 * S,
        turretY: 0.72 * S,
        rSlew: 0.36 * S,
        deckH: 0.10 * S,
        trunnionH: 0.34 * S,
        trunnionHalfW: 0.25 * S,
        pitchY: 0.32 * S,
        thoraxW: 0.42 * S,
        thoraxH: 0.36 * S,
        thoraxD: 0.56 * S,
        rGear: 0.19 * S,
        rBarrel: barrelCount === 1 ? 0.058 * S : 0.032 * S,
        barrelLen: 0.68 * S,
        recoilStroke: 0.12 * S,
        rGauge: 0.10 * S,
        rEye: 0.064 * S,
        rCore: 0.095 * S,
        rBoiler: 0.105 * S
    });

    const matBase = makeMat('mat_wasp_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wasp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_wasp_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_wasp_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_wasp_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStripe = makeMat('mat_wasp_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.40
    });
    const matGearX = makeMat('mat_wasp_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotorZ = makeMat('mat_wasp_rotor_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_wasp_glass', 'glass_clear', {
        color: pal.wingTint, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_wasp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_wasp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6ECDA';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A2E22';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2C2620';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2C2620';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2E22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_wasp_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(36, 42 + i * 48, w - 72, 22);
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.57, w * 0.72);
    }, { width: 256, height: 256, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wasp_base) matByName.mat_wasp_base.color.set(p.base);
        if (matByName.mat_wasp_iron) matByName.mat_wasp_iron.color.set(p.iron);
        if (matByName.mat_wasp_armor) matByName.mat_wasp_armor.color.set(p.armor);
        if (matByName.mat_wasp_brass) matByName.mat_wasp_brass.color.set(p.brass);
        if (matByName.mat_wasp_copper) matByName.mat_wasp_copper.color.set(p.copper);
        if (matByName.mat_wasp_stripe) matByName.mat_wasp_stripe.color.set(p.stripe);
        if (matByName.mat_wasp_gear_x) matByName.mat_wasp_gear_x.color.set(p.brass);
        if (matByName.mat_wasp_rotor_z) matByName.mat_wasp_rotor_z.color.set(p.brass);
        if (matByName.mat_wasp_glass) matByName.mat_wasp_glass.color.set(p.wingTint);
        if (matByName.mat_wasp_glow) {
            matByName.mat_wasp_glow.color.set(g);
            setDayEmissive(matByName.mat_wasp_glow, g, 0.34);
            setNightEmissive(matByName.mat_wasp_glow, g, 1.65);
        }
        if (matByName.mat_wasp_gauge) {
            setDayEmissive(matByName.mat_wasp_gauge, g, 0.14);
            setNightEmissive(matByName.mat_wasp_gauge, g, 0.95);
        }
    });

    // ---- 1. Grounded Plinth, Outrigger Stabilizer Feet & Fluted Pedestal (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI * 2 / 8);
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('wasp_octagonal_plinth', baseGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.32 * S, 0.024 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const cx = Math.sin(ang) * (L.rBase * 0.88);
        const cz = Math.cos(ang) * (L.rBase * 0.88);
        const foot = makeMesh(`wasp_stabilizer_foot_${i + 1}`, footPadGeo, matIron);
        foot.position.set(cx, 0.055 * S, cz);
        foot.rotation.y = ang;
        animGroup.add(foot);

        const bolt = makeMesh(`wasp_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rBase * 0.96), 0.105 * S, Math.cos(ang) * (L.rBase * 0.96));
        animGroup.add(bolt);

        makeStrutBetween(
            `wasp_pedestal_brace_${i + 1}`,
            [Math.sin(ang) * (L.rPedestal * 0.78), L.baseH + 0.34 * S, Math.cos(ang) * (L.rPedestal * 0.78)],
            [cx, 0.09 * S, cz],
            [0.036 * S, 0.044 * S],
            matBrass,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedProfile = [
        [0, L.baseH - 0.02 * S],
        [L.rPedestal * 1.18, L.baseH - 0.02 * S],
        [L.rPedestal * 1.14, L.baseH + 0.08 * S],
        [L.rPedestal * 0.86, L.baseH + 0.16 * S],
        [L.rPedestal * 0.78, L.turretY - 0.12 * S],
        [L.rPedestal * 1.02, L.turretY - 0.04 * S],
        [L.rPedestal * 1.02, L.turretY + 0.01 * S],
        [0, L.turretY + 0.01 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16));
    const pedestal = markNamedPart(makeMesh('wasp_pedestal_column', pedGeo, matIron));
    animGroup.add(pedestal);
    pedGeo.dispose();

    // Static steam pipe intake ports strictly below turretY (zero TURRET_SWEEP_CLIP)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.13 * S],
        [0.135 * S, 0.13 * S], [0.135 * S, 0.175 * S],
        [0.072 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`wasp_steam_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.76), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Front pedestal brass pressure gauge bezel + circular dial decal
    const gaugeHousingGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge * 1.12, -0.04 * S], [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.055 * S], [0, 0.055 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('wasp_pedestal_gauge_bezel', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(0, L.portY + 0.02 * S, L.rPedestal * 0.84);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('wasp_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 2. Rotary Turret Base & Slew Ring (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('wasp_slew_gear_ring', slewCogGeo, matBrass));
    slewRing.position.set(0, 0.028 * S, 0);
    turretYaw.add(slewRing);
    slewCogGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.05 * S], [L.rSlew * 0.94, 0.05 * S], [L.rSlew * 0.90, 0.05 * S + L.deckH], [0, 0.05 * S + L.deckH]
    ], 16);
    const turretDeck = markNamedPart(makeMesh('wasp_turret_deck', deckGeo, matIron));
    turretYaw.add(turretDeck);
    deckGeo.dispose();

    // Twin U-shaped side trunnion cheeks carrying barrel_pitch_pivot cleanly above deck
    const cheekPts = [
        [-0.14 * S, 0], [0.16 * S, 0], [0.12 * S, L.trunnionH], [-0.10 * S, L.trunnionH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.052 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));
    const axleCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`wasp_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
        cheek.position.set(sgn * (L.trunnionHalfW + 0.024 * S), 0.05 * S + L.deckH - 0.015 * S, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`wasp_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, axleCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.048 * S), L.pitchY, 0);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    axleCapGeo.dispose();

    // Macro Hero Asymmetry (Right side -X): Exposed spinning clockwork drive gear (radial_x AO!)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-(L.trunnionHalfW + 0.11 * S), L.pitchY - 0.04 * S, -0.02 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('wasp_clockwork_flywheel', sideCogGeo, matGearX)));
    sideCogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.052 * S, -0.045 * S], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 12);
    gearHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('wasp_flywheel_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Macro Hero Asymmetry (Left side +X): Optional Pressurized Steam Boiler + Exhaust Chimney
    if (hasBoilerStack) {
        const boilerX = L.trunnionHalfW + 0.14 * S;
        const boilerZ = -0.10 * S;
        const boilerGeo = makeLatheProfile([
            [0, 0], [L.rBoiler * 0.85, 0], [L.rBoiler, 0.03 * S], [L.rBoiler, 0.25 * S],
            [L.rBoiler * 0.82, 0.30 * S], [0, 0.30 * S]
        ], 14);
        const boiler = markNamedPart(makeMesh('wasp_side_boiler', boilerGeo, matCopper));
        boiler.position.set(boilerX, 0.05 * S + L.deckH - 0.01 * S, boilerZ);
        turretYaw.add(boiler);
        boilerGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(L.rBoiler * 1.03, 0.012 * S, 8, 16);
        strapGeo.rotateX(Math.PI * 0.5);
        for (const sy of [0.08 * S, 0.21 * S]) {
            const band = makeMesh(`wasp_boiler_band_${sy > 0.15 * S ? 'top' : 'bot'}`, strapGeo, matBrass);
            band.position.set(boilerX, 0.05 * S + L.deckH + sy, boilerZ);
            turretYaw.add(band);
        }
        strapGeo.dispose();

        const stackGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.034 * S, 0.22 * S], [0.054 * S, 0.26 * S],
            [0.050 * S, 0.29 * S], [0.026 * S, 0.29 * S], [0, 0.26 * S]
        ], 12);
        const stack = markNamedPart(makeMesh('wasp_exhaust_chimney', stackGeo, matIron));
        stack.position.set(boilerX, 0.05 * S + L.deckH + 0.27 * S, boilerZ);
        turretYaw.add(stack);
        stackGeo.dispose();

        const steamPipeGeo = makeTaperedTube([
            [boilerX, 0.05 * S + L.deckH + 0.14 * S, boilerZ],
            [L.trunnionHalfW + 0.06 * S, 0.05 * S + L.deckH + 0.14 * S, boilerZ + 0.04 * S],
            [L.trunnionHalfW - 0.02 * S, L.pitchY - 0.02 * S, -0.02 * S]
        ], 0.022 * S, 10, 8);
        turretYaw.add(makeMesh('wasp_boiler_feed_pipe', steamPipeGeo, matBrass));
        steamPipeGeo.dispose();
    }

    // ---- 3. Wasp Thorax, Striped Abdomen, Sensor Eyes & Aether Core (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const thoraxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thoraxW, L.thoraxH, L.thoraxD, 0.065 * S, 2, 2.35, 0.88));
    const thorax = markNamedPart(makeMesh('wasp_thorax_carapace', thoraxGeo, matArmor));
    thorax.position.set(0, 0.04 * S, 0.04 * S);
    barrelPitch.add(thorax);
    thoraxGeo.dispose();

    // Dorsal brass carapace ridge plate + MK-IV crest decal
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thoraxW * 0.72, 0.065 * S, L.thoraxD * 0.76, 0.020 * S, 2, 2.5));
    const ridgePlate = markNamedPart(makeMesh('wasp_dorsal_ridge', ridgeGeo, matBrass));
    ridgePlate.position.set(0, 0.04 * S + L.thoraxH * 0.5 + 0.018 * S, 0.02 * S);
    barrelPitch.add(ridgePlate);
    ridgeGeo.dispose();

    mountSurfaceDecal('wasp_carapace_crest', ridgePlate, matCrest, [0.18 * S, 0.18 * S], {
        face: '+y', offsetUV: [0, -0.06 * S], surfaceOffset: 0.005 * S, parent: barrelPitch
    });

    // Front wasp compound sensor eyes (flanking the stinger receiver)
    const eyeBezelGeo = makeLatheProfile([[0, -0.03 * S], [L.rEye * 1.18, -0.03 * S], [L.rEye * 1.14, 0.03 * S], [L.rEye * 0.92, 0.045 * S], [0, 0.045 * S]], 14);
    eyeBezelGeo.rotateX(Math.PI * 0.5);
    const eyeLensGeo = new THREE.SphereGeometry(L.rEye * 0.88, 12, 10);
    for (const sgn of [-1, 1]) {
        const ex = sgn * (L.thoraxW * 0.34);
        const ey = 0.11 * S;
        const ez = L.thoraxD * 0.5 + 0.025 * S;
        const bezel = markNamedPart(makeMesh(`wasp_eye_bezel_${sgn > 0 ? 'l' : 'r'}`, eyeBezelGeo, matBrass));
        bezel.position.set(ex, ey, ez);
        bezel.rotation.y = sgn * 0.24;
        barrelPitch.add(bezel);

        const lens = makeMesh(`wasp_compound_eye_${sgn > 0 ? 'l' : 'r'}`, eyeLensGeo, matGlow, false);
        lens.position.set(ex + sgn * 0.006 * S, ey, ez + 0.024 * S);
        lens.scale.set(1.0, 0.85, 0.65);
        barrelPitch.add(lens);
    }
    eyeBezelGeo.dispose();
    eyeLensGeo.dispose();

    // Swept brass antennae feelers on brow
    for (const sgn of [-1, 1]) {
        const antGeo = makeTaperedTube([
            [sgn * 0.08 * S, 0.21 * S, 0.24 * S],
            [sgn * 0.15 * S, 0.31 * S, 0.36 * S],
            [sgn * 0.22 * S, 0.28 * S, 0.45 * S]
        ], [0.016 * S, 0.011 * S, 0.006 * S], 10, 8);
        barrelPitch.add(makeMesh(`wasp_antenna_${sgn > 0 ? 'l' : 'r'}`, antGeo, matBrass));
        antGeo.dispose();
    }

    // Dorsal Aether Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, 0.04 * S + L.thoraxH * 0.5 + 0.095 * S, -0.08 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCradleGeo = makeLatheProfile([[0, -0.05 * S], [L.rCore * 1.15, -0.05 * S], [L.rCore * 1.05, -0.01 * S], [0, -0.01 * S]], 12);
    corePivot.add(makeMesh('wasp_core_cradle', coreCradleGeo, matIron));
    coreCradleGeo.dispose();
    const coreOrbGeo = new THREE.SphereGeometry(L.rCore * 0.78, 12, 10);
    corePivot.add(markNamedPart(makeMesh('wasp_aether_core_orb', coreOrbGeo, matGlow, false)));
    coreOrbGeo.dispose();
    const coreDomeGeo = new THREE.SphereGeometry(L.rCore * 1.02, 14, 10);
    corePivot.add(makeMesh('wasp_aether_core_dome', coreDomeGeo, matGlass, false));
    coreDomeGeo.dispose();

    // Segmented Striped Wasp Abdomen Counterweight (Rear -Z for back_34 & top_down hero silhouette)
    const abPivotOffset = makeOffsetGroup(barrelPitch, 'wasp_abdomen_offset', { rot: [-0.22, 0, 0], pos: [0, 0.05 * S, -0.22 * S] });
    const abSegments = [
        { z: -0.06 * S, r: 0.165 * S, len: 0.12 * S, mat: matStripe },
        { z: -0.17 * S, r: 0.195 * S, len: 0.13 * S, mat: matIron },
        { z: -0.29 * S, r: 0.175 * S, len: 0.13 * S, mat: matStripe },
        { z: -0.40 * S, r: 0.135 * S, len: 0.12 * S, mat: matIron },
        { z: -0.50 * S, r: 0.088 * S, len: 0.11 * S, mat: matBrass }
    ];
    for (let i = 0; i < abSegments.length; i++) {
        const seg = abSegments[i];
        const sGeo = makeLatheProfile([
            [0, -seg.len * 0.52],
            [seg.r * 0.84, -seg.len * 0.48],
            [seg.r, 0],
            [seg.r * 0.88, seg.len * 0.48],
            [0, seg.len * 0.52]
        ], 14);
        sGeo.rotateX(Math.PI * 0.5);
        const sMesh = makeMesh(`wasp_abdomen_seg_${i + 1}`, sGeo, seg.mat);
        sMesh.position.set(0, -i * 0.018 * S, seg.z);
        abPivotOffset.add(sMesh);
        sGeo.dispose();
    }
    const tailTipGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.022 * S, 0.12 * S], [0, 0.16 * S]], 10);
    tailTipGeo.rotateX(-Math.PI * 0.5);
    const tailTip = markNamedPart(makeMesh('wasp_rear_tail_vent', tailTipGeo, matCopper));
    tailTip.position.set(0, -0.09 * S, -0.54 * S);
    abPivotOffset.add(tailTip);
    tailTipGeo.dispose();

    // ---- 4. Articulated Filigree Clockwork Wasp Wings (Structure Knob: hasWings) ----
    if (hasWings) {
        const wingBladePts = [
            [0, 0],
            [0.24 * S, 0.11 * S],
            [0.62 * S, 0.13 * S],
            [0.74 * S, 0.03 * S],
            [0.54 * S, -0.08 * S],
            [0.14 * S, -0.06 * S]
        ];
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, barrelPitch, [sgn * (L.thoraxW * 0.46), 0.18 * S, -0.06 * S], {
                role: 'wing_flap', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-18, 28] : [-28, 18] }
            }));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
                rot: [0.16, -sgn * 0.58, sgn * 0.34],
                pos: [0, 0, 0]
            });

            const mirroredPts = wingBladePts.map(([x, z]) => [sgn * x, z]);
            const paneGeo = makeBeveledExtrude(mirroredPts, 0.012 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 });
            const pane = markNamedPart(makeMesh(`wasp_wing_pane_${side}`, paneGeo, matGlass, false));
            wingOffset.add(pane);
            paneGeo.dispose();

            const sparTop = makeTaperedTube([
                [0, 0.006 * S, 0],
                [sgn * 0.24 * S, 0.006 * S, -0.11 * S],
                [sgn * 0.62 * S, 0.006 * S, -0.13 * S],
                [sgn * 0.74 * S, 0.006 * S, -0.03 * S]
            ], [0.022 * S, 0.017 * S, 0.013 * S, 0.008 * S], 12, 8);
            wingOffset.add(makeMesh(`wasp_wing_spar_${side}`, sparTop, matBrass));
            sparTop.dispose();

            makeStrutBetween(`wasp_wing_rib1_${side}`, [sgn * 0.22 * S, 0.005 * S, -0.10 * S], [sgn * 0.16 * S, 0.005 * S, 0.05 * S], 0.010 * S, matCopper, { parent: wingOffset, radialSeg: 6 });
            makeStrutBetween(`wasp_wing_rib2_${side}`, [sgn * 0.48 * S, 0.005 * S, -0.12 * S], [sgn * 0.44 * S, 0.005 * S, 0.07 * S], 0.009 * S, matCopper, { parent: wingOffset, radialSeg: 6 });
        }
    }

    // ---- 5. Recoiling Stinger Cannon & Rotary Barrel Cluster (recoil_pivot -> rotor_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.01 * S, L.thoraxD * 0.5 + 0.02 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const breechGeo = makeLatheProfile([
        [0, -0.06 * S], [0.135 * S, -0.06 * S], [0.135 * S, 0.08 * S], [0.105 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    breechGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('wasp_stinger_breech', breechGeo, matIron)));
    breechGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0.10 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: barrelCount > 1 ? 24 : 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringOffsets = [0.06 * S, L.barrelLen * 0.46, L.barrelLen * 0.84];
    const clampGeo = makeLatheProfile([
        [0, -0.022 * S], [0.095 * S, -0.022 * S], [0.095 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    clampGeo.rotateX(Math.PI * 0.5);
    for (let r = 0; r < ringOffsets.length; r++) {
        const ring = makeMesh(`wasp_barrel_clamp_${r + 1}`, clampGeo, matRotorZ);
        ring.position.set(0, 0, ringOffsets[r]);
        rotorPivot.add(ring);
    }
    clampGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rBarrel * 1.15, -0.02 * S], [L.rBarrel, L.barrelLen * 0.86],
        [L.rBarrel * 1.25, L.barrelLen * 0.90], [L.rBarrel * 1.25, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen], [0, L.barrelLen - 0.03 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    if (barrelCount === 1) {
        rotorPivot.add(markNamedPart(makeMesh('wasp_stinger_barrel_center', barrelGeo, matCopper)));
    } else {
        const clusterR = 0.054 * S;
        for (let b = 0; b < barrelCount; b++) {
            const ang = (b / barrelCount) * Math.PI * 2;
            const bMesh = makeMesh(`wasp_stinger_barrel_${b + 1}`, barrelGeo, b % 2 === 0 ? matCopper : matRotorZ);
            bMesh.position.set(Math.cos(ang) * clusterR, Math.sin(ang) * clusterR, 0);
            rotorPivot.add(bMesh);
        }
    }
    barrelGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.10 * S + L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.76 + 0.18 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.76 + 0.18 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_wasp_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([thorax, ridgePlate], { name: 'col_wasp_thorax', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_wasp_stinger', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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