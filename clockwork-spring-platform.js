// Asset: clockwork_spring_platform | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Spring-loaded steampunk clockwork gear platform with helical coil, concentric Y-axis drive gear, and optional side escapement.
// Rig: rotary_mechanism (gear_pivot Y-spin, platform_deck_pivot Y-prismatic slide, optional rotor_pivot Z-spin).

export const meta = {
    id: 'clockwork_spring_platform',
    name: 'Spring-Loaded Clockwork Gear Platform',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'spring_platform', 'pipe_ports'],
    sceneTags: ['clockwork', 'gear', 'platform', 'spring', 'steampunk', 'machinery', 'bounce_pad'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'copper_verdigris', 'iron_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        springLift: { type: 'number', group: 'proportion', default: 0.25, min: 0, max: 1, step: 0.05 },
        hasSideEscapement: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brass Clockwork',
            values: { colorway: 'royal_brass', accentColor: '', teethCount: 12, springLift: 0.25, hasSideEscapement: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compressed Foundry Pad',
            values: { colorway: 'iron_foundry', accentColor: '', teethCount: 8, springLift: 0.0, hasSideEscapement: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Verdigris Lift',
            values: { colorway: 'copper_verdigris', accentColor: '', teethCount: 16, springLift: 0.85, hasSideEscapement: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Spring Deck',
            values: { colorway: 'royal_brass', accentColor: '#00E5FF', teethCount: 12, springLift: 0.55, hasSideEscapement: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Copper Turntable',
            values: { colorway: 'copper_verdigris', accentColor: '#FF9E2C', teethCount: 14, springLift: 0.15, hasSideEscapement: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'steampunk_pressure_boiler',
        'clockwork_pendulum_gate',
        'brass_steam_piston_lift',
        'steampunk_tesla_coil_tower'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'copper_verdigris', 'iron_foundry'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const springLift = clamp(options.springLift, 0, 1, 0.25);
    const hasSideEscapement = options.hasSideEscapement !== undefined ? Boolean(options.hasSideEscapement) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, springLift, hasSideEscapement, nightMode, scale: S });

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
        royal_brass: { housing: '#363C46', brass: '#D4A24C', steel: '#B8C4D0', wood: '#8B5A2B', base: '#252932', glow: '#FF9E2C' },
        copper_verdigris: { housing: '#2D4E4A', brass: '#C8784A', steel: '#C2CDD6', wood: '#724B2C', base: '#242A2E', glow: '#40E0D0' },
        iron_foundry: { housing: '#3E434C', brass: '#B68A44', steel: '#9AA6B2', wood: '#5A3A22', base: '#1E222A', glow: '#FF4E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxStroke = 0.34 * S;
    const deckLiftY = springLift * maxStroke;
    const baseH = 0.16 * S;
    const gearY = baseH + 0.14 * S;
    const deckRestY = baseH + 0.56 * S;
    const deckThick = 0.11 * S;

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.48 * S,
        gearY,
        rGear: 0.66 * S,
        gearThick: 0.095 * S,
        rDeck: 0.72 * S,
        deckThick,
        deckRestY,
        maxStroke,
        deckLiftY,
        rSpring: 0.27 * S,
        rCoil: 0.032 * S,
        springBotY: baseH + 0.05 * S,
        springTopY: deckRestY + deckLiftY - deckThick * 0.5 + 0.02 * S,
        rSleeve: 0.11 * S,
        rPlunger: 0.072 * S,
        rDamperOrbit: 0.44 * S,
        escapementX: -0.78 * S,
        escapementZ: -0.58 * S,
        rPinion: 0.22 * S,
        rGauge: 0.115 * S
    });

    const matBase = makeMat('mat_cw_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_cw_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_cw_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGearY = makeMat('mat_cw_gear_y', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_cw_gear_z', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_cw_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.20,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_cw_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matGlow = makeMat('mat_cw_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matDeckDial = makeCanvasDecal('mat_cw_deck_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx2d.fillStyle = '#2B241E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#6E5535';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? rOuter * 0.68 : rOuter * 0.78;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : pal.brass;
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * (rOuter * 0.89), cy + Math.sin(a) * (rOuter * 0.89));
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#E8D6B5';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII', cx, cy - rOuter * 0.50, 72);
        ctx2d.fillText('VI', cx, cy + rOuter * 0.50, 72);
        ctx2d.fillText('III', cx + rOuter * 0.50, cy, 72);
        ctx2d.fillText('IX', cx - rOuter * 0.50, cy, 72);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_cw_pressure_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F2E7D2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#2A2E36';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, -Math.PI * 0.15, Math.PI * 0.32);
        ctx2d.stroke();

        ctx2d.fillStyle = '#2A2E36';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAR', cx, cy + w * 0.20, 88);

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - w * 0.18);
        ctx2d.stroke();

        ctx2d.fillStyle = '#2A2E36';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const matSerialPlate = makeCanvasDecal('mat_cw_serial_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CW-SP04', w * 0.5, h * 0.36, w - 44);
        ctx2d.fillStyle = '#D8E0E8';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('SPRING DRIVE', w * 0.5, h * 0.68, w - 44);
    }, {
        width: 256,
        height: 128,
        roughness: 0.36,
        metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cw_base) matByName.mat_cw_base.color.set(p.base);
        if (matByName.mat_cw_housing) matByName.mat_cw_housing.color.set(p.housing);
        if (matByName.mat_cw_brass) matByName.mat_cw_brass.color.set(p.brass);
        if (matByName.mat_cw_gear_y) matByName.mat_cw_gear_y.color.set(p.brass);
        if (matByName.mat_cw_gear_z) matByName.mat_cw_gear_z.color.set(p.brass);
        if (matByName.mat_cw_steel) matByName.mat_cw_steel.color.set(p.steel);
        if (matByName.mat_cw_wood) matByName.mat_cw_wood.color.set(p.wood);
        if (matByName.mat_cw_glow) {
            matByName.mat_cw_glow.color.set(g);
            setDayEmissive(matByName.mat_cw_glow, g, 0.28);
            setNightEmissive(matByName.mat_cw_glow, g, 1.6);
        }
        if (matByName.mat_cw_deck_dial) {
            setDayEmissive(matByName.mat_cw_deck_dial, g, 0.12);
            setNightEmissive(matByName.mat_cw_deck_dial, g, 0.85);
        }
        if (matByName.mat_cw_pressure_gauge) {
            setDayEmissive(matByName.mat_cw_pressure_gauge, g, 0.18);
            setNightEmissive(matByName.mat_cw_pressure_gauge, g, 1.05);
        }
    });

    // 1. Base Plinth & Anchors
    const basePlinth = markNamedPart(makeMesh(
        'cw_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.015 * S, 1, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`cw_corner_foot_${tag}`, footPadGeo, matHousing);
            pad.position.set(sx * (L.baseW * 0.44), 0.03 * S, sz * (L.baseD * 0.44));
            animGroup.add(pad);

            const bolt = makeMesh(`cw_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.005 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.045 * S],
        [0.36 * S, 0.08 * S],
        [0.34 * S, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(18, 12));
    const pedestal = markNamedPart(makeMesh('cw_central_pedestal', pedestalGeo, matHousing));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    // Flanged Steam Ports (X-axis, left & right)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.115 * S, 0.04 * S],
        [0.085 * S, 0.04 * S],
        [0.085 * S, 0.13 * S],
        [0.105 * S, 0.13 * S],
        [0.105 * S, 0.16 * S],
        [0, 0.16 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`cw_steam_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.baseW * 0.5 - 0.02 * S), L.baseH * 0.56, 0.24 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Rear Back-3/4 Polish: Cooling Fins & Serial Plate on -Z face
    const finGeo = makeRoundedBox(0.68 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`cw_rear_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0.18 * S, 0.045 * S + i * 0.036 * S, -(L.baseD * 0.5 + 0.016 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const plateHost = makeMesh('cw_serial_plate_mount', makeRoundedBox(0.32 * S, 0.11 * S, 0.03 * S, 0.006 * S, 1, 2.5), matHousing);
    plateHost.position.set(0.18 * S, L.baseH * 0.52, -(L.baseD * 0.5 + 0.005 * S));
    animGroup.add(plateHost);
    mountSurfaceDecal('cw_serial_plate_decal', plateHost, matSerialPlate, [0.28 * S, 0.095 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 2. Primary Horizontal Clockwork Drive Gear (Y-Axis Concentric Spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.45),
        L.gearThick,
        0.014 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('cw_primary_drive_gear', mainCogGeo, matGearY)));
    mainCogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.062 * S],
        [0.24 * S, -0.062 * S],
        [0.24 * S, 0.062 * S],
        [0, 0.062 * S]
    ], lodSeg(16, 12));
    gearPivot.add(makeMesh('cw_primary_gear_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rGear * 1.48, 0.036 * S, 0.075 * S, 0.009 * S, 1, 2.5);
    for (let s = 0; s < 2; s++) {
        const spoke = makeMesh(`cw_gear_spoke_${s + 1}`, spokeGeo, matGearY);
        spoke.rotation.y = s * Math.PI * 0.5;
        spoke.position.set(0, 0.025 * S, 0);
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 3. Central Guide Sleeve, Perimeter Dampers & Dynamic Helical Coil Spring
    const sleeveH = 0.44 * S;
    const sleeveGeo = makeLatheProfile([
        [0, 0],
        [L.rSleeve * 1.24, 0],
        [L.rSleeve * 1.24, 0.05 * S],
        [L.rSleeve, 0.07 * S],
        [L.rSleeve, sleeveH],
        [0, sleeveH]
    ], lodSeg(14, 10));
    const centerSleeve = markNamedPart(makeMesh('cw_center_guide_sleeve', sleeveGeo, matHousing));
    centerSleeve.position.set(0, L.baseH + 0.04 * S, 0);
    animGroup.add(centerSleeve);
    sleeveGeo.dispose();

    const damperSleeveH = 0.36 * S;
    const damperSleeveGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.04 * S],
        [0.052 * S, 0.055 * S],
        [0.052 * S, damperSleeveH],
        [0, damperSleeveH]
    ], lodSeg(10, 8));
    for (let d = 0; d < 3; d++) {
        const ang = (d / 3) * Math.PI * 2 + Math.PI / 6;
        const dSleeve = makeMesh(`cw_damper_sleeve_${d + 1}`, damperSleeveGeo, matHousing);
        dSleeve.position.set(Math.cos(ang) * L.rDamperOrbit, L.baseH - 0.01 * S, Math.sin(ang) * L.rDamperOrbit);
        animGroup.add(dSleeve);
    }
    damperSleeveGeo.dispose();

    const springTurns = 4.5;
    const springSamples = 44;
    const springPts = [];
    for (let i = 0; i <= springSamples; i++) {
        const t = i / springSamples;
        const ang = t * springTurns * Math.PI * 2;
        const y = L.springBotY + t * (L.springTopY - L.springBotY);
        springPts.push([Math.cos(ang) * L.rSpring, y, Math.sin(ang) * L.rSpring]);
    }
    const springGeo = makeTaperedTube(springPts, L.rCoil, lodSeg(48, 28), lodSeg(8, 6), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cw_helical_coil_spring', springGeo, matSteel)));
    springGeo.dispose();

    // 4. Spring-Loaded Platform Deck (Prismatic Y-Slide + Preview Offset)
    const platformDeckPivot = markNamedPart(mountPivotAtLocal('platform_deck_pivot', animGroup, [0, L.deckRestY, 0], {
        role: 'spring_platform',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxStroke] },
        defaultOpenRatio: springLift
    }));
    const platformOffset = makeOffsetGroup(platformDeckPivot, 'platform_deck_offset', { rot: [0, 0, 0], pos: [0, L.deckLiftY, 0] });

    const deckCoreGeo = makeLatheProfile([
        [0, -L.deckThick * 0.5],
        [L.rDeck * 0.94, -L.deckThick * 0.5],
        [L.rDeck, -L.deckThick * 0.28],
        [L.rDeck, L.deckThick * 0.34],
        [L.rDeck * 0.95, L.deckThick * 0.5],
        [0, L.deckThick * 0.5]
    ], lodSeg(24, 16));
    const deckCore = markNamedPart(makeMesh('cw_platform_deck_body', deckCoreGeo, matHousing));
    platformOffset.add(deckCore);
    deckCoreGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rDeck * 0.85, 0.024 * S, 8, lodSeg(24, 16));
    bezelRingGeo.rotateX(Math.PI * 0.5);
    const bezelRing = makeMesh('cw_deck_brass_bezel', bezelRingGeo, matBrass);
    bezelRing.position.set(0, L.deckThick * 0.5 + 0.008 * S, 0);
    platformOffset.add(bezelRing);
    bezelRingGeo.dispose();

    const treadDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck * 0.77, 0],
        [L.rDeck * 0.77, 0.016 * S],
        [L.rDeck * 0.74, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(20, 14));
    const treadDisc = markNamedPart(makeMesh('cw_deck_tread_plate', treadDiscGeo, matWood));
    treadDisc.position.set(0, L.deckThick * 0.5 - 0.004 * S, 0);
    platformOffset.add(treadDisc);
    treadDiscGeo.dispose();

    const dialDiam = L.rDeck * 1.34;
    mountSurfaceDecal('cw_deck_clockwork_dial', treadDisc, matDeckDial, [dialDiam, dialDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: platformOffset
    });

    // Plunger & Stabilizer Rods (Sliding into Lower Sleeves)
    const plungerLen = 0.56 * S;
    const plungerGeo = makeLatheProfile([
        [0, -plungerLen],
        [L.rPlunger, -plungerLen],
        [L.rPlunger, 0.02 * S],
        [0, 0.02 * S]
    ], lodSeg(12, 8));
    platformOffset.add(makeMesh('cw_center_plunger_rod', plungerGeo, matSteel));
    plungerGeo.dispose();

    const damperRodLen = 0.54 * S;
    const damperRodGeo = makeLatheProfile([
        [0, -damperRodLen],
        [0.032 * S, -damperRodLen],
        [0.032 * S, 0.015 * S],
        [0, 0.015 * S]
    ], lodSeg(8, 6));
    for (let d = 0; d < 3; d++) {
        const ang = (d / 3) * Math.PI * 2 + Math.PI / 6;
        const dRod = makeMesh(`cw_damper_rod_${d + 1}`, damperRodGeo, matSteel);
        dRod.position.set(Math.cos(ang) * L.rDamperOrbit, -L.deckThick * 0.42, Math.sin(ang) * L.rDamperOrbit);
        platformOffset.add(dRod);
    }
    damperRodGeo.dispose();

    // Deck Perimeter Rivets & 4 Directional Bumper Lugs with Localized Emissive Pips
    const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let r = 0; r < 8; r++) {
        const ang = (r / 8) * Math.PI * 2 + Math.PI / 8;
        const rivet = makeMesh(`cw_deck_rivet_${r + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ang) * (L.rDeck * 0.91), L.deckThick * 0.5 + 0.006 * S, Math.sin(ang) * (L.rDeck * 0.91));
        platformOffset.add(rivet);
    }
    rivetGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.11 * S, 0.016 * S, 1, 2.5));
    const pipGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2;
        const lug = makeMesh(`cw_deck_bumper_${b + 1}`, lugGeo, matBrass);
        lug.position.set(Math.sin(ang) * (L.rDeck + 0.012 * S), 0, Math.cos(ang) * (L.rDeck + 0.012 * S));
        lug.rotation.y = ang;
        platformOffset.add(lug);

        const pip = makeMesh(`cw_deck_beacon_pip_${b + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.sin(ang) * (L.rDeck + 0.062 * S), 0.006 * S, Math.cos(ang) * (L.rDeck + 0.062 * S));
        platformOffset.add(pip);
    }
    lugGeo.dispose();
    pipGeo.dispose();

    // 5. Optional Hero Asymmetric Side Escapement, Vertical Pinion & Pressure Gauge
    if (hasSideEscapement) {
        const escBoxH = 0.56 * S;
        const escBox = markNamedPart(makeMesh(
            'cw_escapement_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, escBoxH, 0.36 * S, 0.03 * S, 2, 2.5)),
            matHousing
        ));
        escBox.position.set(L.escapementX, L.baseH + escBoxH * 0.5 - 0.02 * S, L.escapementZ);
        animGroup.add(escBox);

        const escBrace = makeMesh('cw_escapement_plinth_brace', makeRoundedBox(0.46 * S, L.baseH, 0.44 * S, 0.025 * S, 1, 2.5), matBase);
        escBrace.position.set(L.escapementX, L.baseH * 0.5, L.escapementZ);
        animGroup.add(escBrace);

        // Secondary Vertical Meshing Gear (Z-Axis Concentric Spin)
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.escapementX, L.baseH + 0.28 * S, L.escapementZ + 0.22 * S], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(10, L.rPinion, L.rPinion * 0.76, 0.46),
            0.065 * S,
            0.010 * S,
            { axis: 'z', bevelSegments: 1 }
        ));
        rotorPivot.add(markNamedPart(makeMesh('cw_escapement_pinion', pinionGeo, matGearZ)));
        pinionGeo.dispose();

        const pinHubGeo = makeLatheProfile([[0, -0.05 * S], [0.065 * S, -0.05 * S], [0.065 * S, 0.05 * S], [0, 0.05 * S]], 10);
        pinHubGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('cw_pinion_hub', pinHubGeo, matHousing));
        pinHubGeo.dispose();

        // Circular Pressure Gauge mounted above Pinion
        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.04 * S],
            [L.rGauge, -0.04 * S],
            [L.rGauge, 0.04 * S],
            [0, 0.04 * S]
        ], lodSeg(16, 12));
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('cw_pressure_gauge_body', gaugeBodyGeo, matBrass));
        gaugeBody.position.set(L.escapementX, L.baseH + escBoxH - 0.06 * S, L.escapementZ + 0.19 * S);
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('cw_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        // Asymmetric Steam Relief Chimney + Sight Glass Beacon + Top Valve Wheel
        const chimneyGeo = makeLatheProfile([
            [0, 0],
            [0.082 * S, 0],
            [0.082 * S, 0.05 * S],
            [0.058 * S, 0.08 * S],
            [0.058 * S, 0.24 * S],
            [0.078 * S, 0.27 * S],
            [0.078 * S, 0.30 * S],
            [0, 0.30 * S]
        ], lodSeg(12, 8));
        const chimney = makeMesh('cw_steam_relief_chimney', chimneyGeo, matBrass);
        chimney.position.set(L.escapementX - 0.06 * S, L.baseH + escBoxH - 0.03 * S, L.escapementZ - 0.04 * S);
        animGroup.add(chimney);
        chimneyGeo.dispose();

        const sightGlassGeo = makeLatheProfile([
            [0, 0],
            [0.064 * S, 0],
            [0.064 * S, 0.06 * S],
            [0, 0.06 * S]
        ], 12);
        const sightGlass = makeMesh('cw_pressure_sight_glass', sightGlassGeo, matGlow, false);
        sightGlass.position.set(L.escapementX - 0.06 * S, L.baseH + escBoxH + 0.11 * S, L.escapementZ - 0.04 * S);
        animGroup.add(sightGlass);
        sightGlassGeo.dispose();

        const valveRimGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 8, 14);
        valveRimGeo.rotateX(Math.PI * 0.5);
        const valveRim = makeMesh('cw_relief_valve_wheel', valveRimGeo, matSteel);
        valveRim.position.set(L.escapementX - 0.06 * S, L.baseH + escBoxH + 0.31 * S, L.escapementZ - 0.04 * S);
        animGroup.add(valveRim);
        valveRimGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.baseW * 0.5 + 0.14 * S), L.baseH * 0.56, 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.14 * S, L.baseH * 0.56, 0.24 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', platformOffset, [0, L.deckThick * 0.5 + 0.022 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(basePlinth, { name: 'col_clockwork_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(platformOffset, { name: 'col_clockwork_deck', type: 'box', parentNode: platformDeckPivot, layer: 'mechanism' });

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