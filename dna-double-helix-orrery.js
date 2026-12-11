// Asset: dna_double_helix_orrery | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Articulated DNA Double-Helix Orrery — 16C Precision Machinery (rotary_mechanism)
// Concentric clockwork double-helix rotor, meshing bevel gears, and gimbal armillary rings.

export const meta = {
    id: 'dna_double_helix_orrery',
    name: 'Articulated DNA Double-Helix Orrery',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['orrery', 'dna', 'helix', 'clockwork', 'steampunk', 'machinery', 'science', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'obsidian_lab', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basePairCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 4 },
        hasArmillaryRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Orrery', values: { colorway: 'royal_brass', accentColor: '', basePairCount: 10, teethCount: 16, hasArmillaryRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lab Helix', values: { colorway: 'obsidian_lab', accentColor: '', basePairCount: 6, teethCount: 12, hasArmillaryRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Verdigris Armillary', values: { colorway: 'verdigris_bronze', accentColor: '', basePairCount: 14, teethCount: 20, hasArmillaryRings: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Bioluminescent Drive', values: { colorway: 'royal_brass', accentColor: '#00E5FF', basePairCount: 12, teethCount: 16, hasArmillaryRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Frame Obsidian Rotor', values: { colorway: 'obsidian_lab', accentColor: '#FF9E2C', basePairCount: 10, teethCount: 20, hasArmillaryRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_astrolabe_pedestal', 'clockwork_gene_sequencer', 'brass_microscope_turret', 'alchemical_centrifuge_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'obsidian_lab', 'verdigris_bronze'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basePairCount = clampInt(options.basePairCount, 6, 14, 10);
    const teethCount = clampInt(options.teethCount, 12, 20, 16);
    const hasArmillaryRings = options.hasArmillaryRings !== undefined ? Boolean(options.hasArmillaryRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, basePairCount, teethCount, hasArmillaryRings, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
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
            plinth: '#2A2F38',
            iron: '#3A414A',
            brass: '#D4A24C',
            copper: '#B86E43',
            wood: '#6E4726',
            strandA: '#2F6FD6',
            strandB: '#C93B4B',
            glowA: '#00E5FF',
            glowB: '#FF9E2C'
        },
        obsidian_lab: {
            plinth: '#22262E',
            iron: '#343A46',
            brass: '#B8C4D0',
            copper: '#8C9AA8',
            wood: '#4B3A2C',
            strandA: '#3B8C5A',
            strandB: '#D4A24C',
            glowA: '#3FB950',
            glowB: '#00E5FF'
        },
        verdigris_bronze: {
            plinth: '#2C3432',
            iron: '#364644',
            brass: '#C49A52',
            copper: '#4F9A8A',
            wood: '#5A3A22',
            strandA: '#3B8C5A',
            strandB: '#C95B4B',
            glowA: '#FF9E2C',
            glowB: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowAHex = resolveHex(accentColor, pal.glowA);
    const glowBHex = pal.glowB;

    const L = strictLayout({
        S,
        basePairCount,
        teethCount,
        hasArmillaryRings,
        rPlinthBot: 0.62 * S,
        rPlinthTop: 0.50 * S,
        plinthH: 0.24 * S,
        gearDeckY: 0.30 * S,
        rMainGear: 0.38 * S,
        rPinionGear: 0.14 * S,
        helixBotY: 0.44 * S,
        helixTopY: 1.62 * S,
        helixH: 1.18 * S,
        helixMidY: 1.03 * S,
        rHelix: 0.23 * S,
        rBackbone: 0.026 * S,
        rRung: 0.013 * S,
        rNode: 0.035 * S,
        rSpindle: 0.032 * S,
        rRingInner: 0.44 * S,
        rRingOuter: 0.54 * S,
        rArchFrame: 0.66 * S,
        crownY: 1.72 * S,
        portY: 0.14 * S
    });

    const matPlinth = makeMat('mat_orrery_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_orrery_cast_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_orrery_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_orrery_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrassSpinY = makeMat('mat_orrery_brass_spin_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrassSpinZ = makeMat('mat_orrery_brass_spin_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCopperSpinX = makeMat('mat_orrery_copper_spin_x', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matCopperStatic = makeMat('mat_orrery_copper_static', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStrandA = makeMat('mat_orrery_strand_a', 'primary_surface', {
        color: pal.strandA, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.44, aoAxis: 'radial_y'
    });
    const matStrandB = makeMat('mat_orrery_strand_b', 'secondary_trim', {
        color: pal.strandB, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.44, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_orrery_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlowA = makeMat('mat_orrery_glow_a', 'emissive_core', {
        color: glowAHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowAHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowAHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowAHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowB = makeMat('mat_orrery_glow_b', 'emissive_core', {
        color: glowBHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowBHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowBHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowBHex, nightEmissiveIntensity: 1.35
    });

    const matDialDecal = makeCanvasDecal('mat_orrery_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = w * 0.31;
            const r1 = w * 0.39;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * r0, h * 0.5 + Math.sin(ang) * r0);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * r1, h * 0.5 + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowAHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowAHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowAHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_orrery_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241F1A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HELIX ORRERY MK-IV', w * 0.5, h * 0.38, w * 0.84);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('A-T  |  G-C  SYNC', w * 0.5, h * 0.70, w * 0.82);
    }, { width: 512, height: 160, transparent: false, roughness: 0.38, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const gA = rHex(applied.accentColor, p.glowA);
        if (matByName.mat_orrery_plinth) matByName.mat_orrery_plinth.color.set(p.plinth);
        if (matByName.mat_orrery_cast_iron) matByName.mat_orrery_cast_iron.color.set(p.iron);
        if (matByName.mat_orrery_wood) matByName.mat_orrery_wood.color.set(p.wood);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.brass);
        if (matByName.mat_orrery_brass_spin_y) matByName.mat_orrery_brass_spin_y.color.set(p.brass);
        if (matByName.mat_orrery_brass_spin_z) matByName.mat_orrery_brass_spin_z.color.set(p.brass);
        if (matByName.mat_orrery_copper_spin_x) matByName.mat_orrery_copper_spin_x.color.set(p.copper);
        if (matByName.mat_orrery_copper_static) matByName.mat_orrery_copper_static.color.set(p.copper);
        if (matByName.mat_orrery_strand_a) matByName.mat_orrery_strand_a.color.set(p.strandA);
        if (matByName.mat_orrery_strand_b) matByName.mat_orrery_strand_b.color.set(p.strandB);
        if (matByName.mat_orrery_glow_a) {
            matByName.mat_orrery_glow_a.color.set(gA);
            setDayEmissive(matByName.mat_orrery_glow_a, gA, 0.32);
            setNightEmissive(matByName.mat_orrery_glow_a, gA, 1.55);
        }
        if (matByName.mat_orrery_glow_b) {
            matByName.mat_orrery_glow_b.color.set(p.glowB);
            setDayEmissive(matByName.mat_orrery_glow_b, p.glowB, 0.28);
            setNightEmissive(matByName.mat_orrery_glow_b, p.glowB, 1.35);
        }
        if (matByName.mat_orrery_dial) {
            setDayEmissive(matByName.mat_orrery_dial, gA, 0.22);
            setNightEmissive(matByName.mat_orrery_dial, gA, 1.20);
        }
    });

    // ---- 1. Stepped Clockwork Plinth & Pedestal ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.06 * S],
        [L.rPlinthBot * 0.94, 0.09 * S],
        [L.rPlinthBot * 0.90, 0.16 * S],
        [L.rPlinthTop, 0.20 * S],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('orrery_plinth_base', bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, lodSeg(24, 16))), matPlinth));
    animGroup.add(plinthBase);

    const woodInlayGeo = makeLatheProfile([
        [0, 0.165 * S],
        [L.rPlinthBot * 0.925, 0.165 * S],
        [L.rPlinthBot * 0.925, 0.198 * S],
        [L.rPlinthTop * 1.02, 0.210 * S],
        [0, 0.210 * S]
    ], lodSeg(24, 16));
    animGroup.add(markNamedPart(makeMesh('orrery_wood_inlay', woodInlayGeo, matWood)));

    const deckCollarGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinthTop * 0.88, L.plinthH - 0.01 * S],
        [L.rPlinthTop * 0.88, L.plinthH + 0.035 * S],
        [L.rPlinthTop * 0.78, L.plinthH + 0.055 * S],
        [0, L.plinthH + 0.055 * S]
    ], lodSeg(20, 14));
    animGroup.add(markNamedPart(makeMesh('orrery_deck_collar', deckCollarGeo, matIron)));

    const footGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.20 * S, 0.018 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`orrery_claw_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(Math.cos(ang) * (L.rPlinthBot * 0.92), 0.04 * S, Math.sin(ang) * (L.rPlinthBot * 0.92));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.016 * S, 0.030 * S], [0, 0.030 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`orrery_plinth_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rPlinthTop * 0.92), L.plinthH - 0.004 * S, Math.sin(ang) * (L.rPlinthTop * 0.92));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Front Drive Housing, Plaque & Calibration Dial ----
    const driveHousing = markNamedPart(makeMesh('orrery_drive_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.24 * S, 0.024 * S, 2, 2.45)), matIron));
    driveHousing.position.set(0, 0.21 * S, L.rPlinthTop * 0.72);
    animGroup.add(driveHousing);

    const plaqueBase = makeMesh('orrery_front_plaque', makeRoundedBox(0.28 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.5), matBrass);
    plaqueBase.position.set(0, 0.11 * S, L.rPlinthBot * 0.89);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('orrery_plaque_text', plaqueBase, matPlaqueDecal, [0.25 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialPod = markNamedPart(makeMesh('orrery_front_dial_pod', makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.055 * S], [0.080 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(18, 12)), matBrass));
    dialPod.rotation.x = Math.PI * 0.5;
    dialPod.position.set(-0.24 * S, 0.22 * S, L.rPlinthTop * 0.82);
    animGroup.add(dialPod);
    mountSurfaceDecal('orrery_front_dial_face', dialPod, matDialDecal, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Asymmetric Rear Steam Regulator & Cooling Coils (back_34 detail) ----
    const rearCondenser = markNamedPart(makeMesh('orrery_rear_condenser', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.125 * S, 0.04 * S], [0.125 * S, 0.24 * S],
        [0.095 * S, 0.29 * S], [0.045 * S, 0.32 * S], [0, 0.32 * S]
    ], lodSeg(16, 12))), matCopperStatic));
    rearCondenser.position.set(0.22 * S, 0.08 * S, -L.rPlinthTop * 0.84);
    animGroup.add(rearCondenser);

    const rearMountStrap = makeMesh('orrery_rear_strap', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.010 * S, 1, 2.5), matIron);
    rearMountStrap.position.set(0.18 * S, 0.20 * S, -L.rPlinthTop * 0.72);
    animGroup.add(rearMountStrap);

    const coilPts = [
        [0.22 * S, 0.34 * S, -L.rPlinthTop * 0.84],
        [0.18 * S, 0.37 * S, -L.rPlinthTop * 0.62],
        [0.08 * S, 0.31 * S, -L.rPlinthTop * 0.52],
        [0.0, 0.26 * S, -L.rPlinthTop * 0.44]
    ];
    animGroup.add(makeMesh('orrery_steam_conduit', makeTaperedTube(coilPts, 0.018 * S, 14, 8), matBrass));

    const rearGauge = makeMesh('orrery_rear_dial_pod', makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.045 * S], [0.062 * S, 0.058 * S], [0, 0.058 * S]
    ], 14), matBrass);
    rearGauge.rotation.x = -Math.PI * 0.5;
    rearGauge.position.set(-0.22 * S, 0.21 * S, -L.rPlinthTop * 0.84);
    animGroup.add(rearGauge);
    mountSurfaceDecal('orrery_rear_dial_face', rearGauge, matDialDecal, [0.112 * S, 0.112 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Side Flanged Pipe Ports ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.078 * S, 0.032 * S],
        [0.078 * S, 0.14 * S], [0.105 * S, 0.14 * S], [0.105 * S, 0.168 * S], [0, 0.168 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`orrery_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPlinthBot * 0.84), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 5. Twin Arched Brass Meridian Cradle & Crown Bearing Hub ----
    for (const sgn of [-1, 1]) {
        const archPts = [];
        const samples = 16;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const ang = -Math.PI * 0.44 + u * (Math.PI * 0.94);
            const x = sgn * (Math.cos(ang) * L.rArchFrame);
            const y = L.helixMidY + Math.sin(ang) * (L.crownY - L.helixMidY + 0.05 * S);
            archPts.push([x, Math.max(L.plinthH - 0.02 * S, y), 0]);
        }
        archPts[0] = [sgn * (L.rPlinthTop * 0.82), L.plinthH - 0.02 * S, 0];
        archPts[archPts.length - 1] = [sgn * 0.06 * S, L.crownY, 0];
        const archGeo = makeTaperedTube(archPts, [0.042 * S, 0.034 * S, 0.032 * S, 0.036 * S], lodSeg(24, 16), 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`orrery_meridian_arch_${sgn > 0 ? 'l' : 'r'}`, archGeo, matBrass)));

        const footBracket = makeMesh(`orrery_arch_socket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.09 * S, 0.12 * S, 0.014 * S, 1, 2.5), matIron);
        footBracket.position.set(sgn * (L.rPlinthTop * 0.82), L.plinthH + 0.025 * S, 0);
        animGroup.add(footBracket);
    }

    const crownHub = markNamedPart(makeMesh('orrery_crown_hub', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.05 * S], [0.095 * S, -0.05 * S], [0.115 * S, 0], [0.10 * S, 0.06 * S],
        [0.068 * S, 0.10 * S], [0.032 * S, 0.17 * S], [0, 0.19 * S]
    ], lodSeg(18, 12))), matBrass));
    crownHub.position.set(0, L.crownY, 0);
    animGroup.add(crownHub);

    const crownBeacon = markNamedPart(makeMesh('orrery_crown_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlowA, false));
    crownBeacon.position.set(0, L.crownY + 0.215 * S, 0);
    animGroup.add(crownBeacon);

    // ---- 6. Front Bevel Pinion Gear (gear_pivot · Z-axis spin) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearDeckY, L.rPlinthTop * 0.98], {
        role: 'gear_drive', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rPinionGear, L.rPinionGear * 0.78, 0.46),
        0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('orrery_front_pinion_gear', pinionGeo, matBrassSpinZ)));
    pinionGeo.dispose();

    const pinionHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.048 * S, -0.08 * S], [0.048 * S, 0.045 * S], [0.032 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    pinionHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('orrery_pinion_hub', pinionHubGeo, matIron));
    pinionHubGeo.dispose();

    // ---- 7. Articulated DNA Double-Helix Rotor (rotor_pivot · Y-axis spin) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.helixMidY, 0], {
        role: 'helix_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const localDeckY = L.gearDeckY - L.helixMidY;
    const localHelixBotY = L.helixBotY - L.helixMidY;
    const localHelixTopY = L.helixTopY - L.helixMidY;
    const localCrownY = L.crownY - L.helixMidY;

    // Horizontal main clockwork crown gear driving the helix rotor
    const mainGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rMainGear, L.rMainGear * 0.83, 0.46),
        0.052 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const mainGearMesh = markNamedPart(makeMesh('orrery_main_drive_gear', mainGearGeo, matBrassSpinY));
    mainGearMesh.position.set(0, localDeckY, 0);
    rotorPivot.add(mainGearMesh);
    mainGearGeo.dispose();

    // Central drive spindle bridging base deck to crown hub
    const spindleGeo = makeLatheProfile([
        [0, localDeckY - 0.06 * S],
        [0.068 * S, localDeckY - 0.06 * S],
        [0.068 * S, localHelixBotY + 0.02 * S],
        [L.rSpindle, localHelixBotY + 0.05 * S],
        [L.rSpindle, localHelixTopY - 0.05 * S],
        [0.062 * S, localHelixTopY - 0.02 * S],
        [0.062 * S, localCrownY + 0.02 * S],
        [0, localCrownY + 0.02 * S]
    ], lodSeg(16, 12));
    rotorPivot.add(markNamedPart(makeMesh('orrery_helix_spindle', spindleGeo, matBrassSpinY)));

    // Glass core containment sleeve around central spindle
    const glassSleeveGeo = makeLatheProfile([
        [0, localHelixBotY + 0.06 * S],
        [0.064 * S, localHelixBotY + 0.06 * S],
        [0.064 * S, localHelixTopY - 0.06 * S],
        [0, localHelixTopY - 0.06 * S]
    ], 14);
    rotorPivot.add(makeMesh('orrery_spindle_glass_core', glassSleeveGeo, matGlass, false));

    // Double-Helix Sugar-Phosphate Backbones (1.5 turns, 145 deg B-DNA phase offset)
    const turns = 1.5;
    const phaseOffsetRad = (145 * Math.PI) / 180;
    const strandSamples = 36;
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i <= strandSamples; i++) {
        const u = i / strandSamples;
        const y = localHelixBotY + u * L.helixH;
        const theta = u * turns * Math.PI * 2;
        ptsA.push([Math.cos(theta) * L.rHelix, y, Math.sin(theta) * L.rHelix]);
        ptsB.push([Math.cos(theta + phaseOffsetRad) * L.rHelix, y, Math.sin(theta + phaseOffsetRad) * L.rHelix]);
    }
    const strandAGeo = makeTaperedTube(ptsA, L.rBackbone, lodSeg(36, 24), 8);
    const strandBGeo = makeTaperedTube(ptsB, L.rBackbone, lodSeg(36, 24), 8);
    rotorPivot.add(markNamedPart(makeMesh('orrery_helix_strand_a', strandAGeo, matStrandA)));
    rotorPivot.add(markNamedPart(makeMesh('orrery_helix_strand_b', strandBGeo, matStrandB)));

    // Bottom & Top Spider Brackets anchoring both strands to central spindle
    const endPairs = [
        { pA: ptsA[0], pB: ptsB[0], yHub: localHelixBotY, tag: 'bot' },
        { pA: ptsA[ptsA.length - 1], pB: ptsB[ptsB.length - 1], yHub: localHelixTopY, tag: 'top' }
    ];
    for (const ep of endPairs) {
        makeStrutBetween(`orrery_spider_${ep.tag}_a`, [0, ep.yHub, 0], ep.pA, [0.018 * S, 0.014 * S], matBrassSpinY, { embed: 0.014 * S, radialSeg: 8, parent: rotorPivot });
        makeStrutBetween(`orrery_spider_${ep.tag}_b`, [0, ep.yHub, 0], ep.pB, [0.018 * S, 0.014 * S], matBrassSpinY, { embed: 0.014 * S, radialSeg: 8, parent: rotorPivot });
    }

    // Nucleotide Base-Pair Rungs & Glowing Coupler Nodes
    const nodeGeo = new THREE.SphereGeometry(L.rNode, 10, 8);
    const couplerGeo = new THREE.SphereGeometry(L.rNode * 0.82, 10, 8);
    for (let i = 0; i < L.basePairCount; i++) {
        const u = (i + 0.5) / L.basePairCount;
        const y = localHelixBotY + u * L.helixH;
        const theta = u * turns * Math.PI * 2;
        const pA = [Math.cos(theta) * L.rHelix, y, Math.sin(theta) * L.rHelix];
        const pB = [Math.cos(theta + phaseOffsetRad) * L.rHelix, y, Math.sin(theta + phaseOffsetRad) * L.rHelix];
        const pMid = [(pA[0] + pB[0]) * 0.5, y, (pA[2] + pB[2]) * 0.5];
        const isAT = i % 2 === 0;
        const matRungA = isAT ? matStrandA : matStrandB;
        const matRungB = isAT ? matStrandB : matStrandA;
        const matCore = isAT ? matGlowA : matGlowB;

        makeStrutBetween(`orrery_rung_${i + 1}_a`, pA, pMid, [L.rRung, L.rRung * 0.85], matRungA, { embed: 0.012 * S, radialSeg: 6, parent: rotorPivot });
        makeStrutBetween(`orrery_rung_${i + 1}_b`, pB, pMid, [L.rRung, L.rRung * 0.85], matRungB, { embed: 0.012 * S, radialSeg: 6, parent: rotorPivot });

        const nodeA = makeMesh(`orrery_node_${i + 1}_a`, nodeGeo, matBrassSpinY);
        nodeA.position.set(pA[0], pA[1], pA[2]);
        const nodeB = makeMesh(`orrery_node_${i + 1}_b`, nodeGeo, matBrassSpinY);
        nodeB.position.set(pB[0], pB[1], pB[2]);
        const coupler = makeMesh(`orrery_basepair_core_${i + 1}`, couplerGeo, matCore, false);
        coupler.position.set(pMid[0], pMid[1], pMid[2]);
        rotorPivot.add(nodeA, nodeB, coupler);
    }
    nodeGeo.dispose();
    couplerGeo.dispose();

    // ---- 8. Concentric Articulated Armillary Gimbal Rings (hasArmillaryRings) ----
    if (L.hasArmillaryRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.helixMidY, 0], {
            role: 'armillary_outer', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.20, 0, 0.14] });

        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.022 * S, 8, lodSeg(32, 20));
        ringOuterOffset.add(markNamedPart(makeMesh('orrery_armillary_outer_ring', outerRingGeo, matBrassSpinY)));
        outerRingGeo.dispose();

        // Axial trunnion sleeves connecting outer ring vertically to crown & base collar
        const trunnionGeo = makeLatheProfile([[0, -0.045 * S], [0.022 * S, -0.045 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]], 8);
        for (const sy of [-1, 1]) {
            const trun = makeMesh(`orrery_outer_trunnion_${sy > 0 ? 'top' : 'bot'}`, trunnionGeo, matBrassSpinY);
            trun.position.set(0, sy * (L.rRingOuter + 0.02 * S), 0);
            ringOuterPivot.add(trun);
        }
        trunnionGeo.dispose();

        // Vernier degree markers on outer ring
        const markerGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        for (let m = 0; m < 4; m++) {
            const ang = m * Math.PI * 0.5;
            const mk = makeMesh(`orrery_vernier_marker_${m + 1}`, markerGeo, matIron);
            mk.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
            mk.rotation.z = ang;
            ringOuterOffset.add(mk);
        }
        markerGeo.dispose();

        // Inner Gimbal Ring nested inside ringOuterOffset via X-axis trunnions
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterOffset, [0, 0, 0], {
            role: 'armillary_inner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0, 0.42, -0.24] });

        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.018 * S, 8, lodSeg(28, 18));
        innerRingGeo.rotateX(Math.PI * 0.5);
        ringInnerOffset.add(markNamedPart(makeMesh('orrery_armillary_inner_ring', innerRingGeo, matCopperSpinX)));
        innerRingGeo.dispose();

        // Twin gimbal bridge pins connecting outer ring to inner ring along local +-X
        for (const sx of [-1, 1]) {
            makeStrutBetween(`orrery_gimbal_pin_${sx > 0 ? 'l' : 'r'}`, [sx * L.rRingInner, 0, 0], [sx * L.rRingOuter, 0, 0], 0.015 * S, matBrassSpinY, {
                embed: 0.012 * S, radialSeg: 8, parent: ringOuterOffset
            });
        }

        // Twin orbiting indicator spheres on inner gimbal ring
        const satGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const sat = makeMesh(`orrery_orbital_node_${sgn > 0 ? 'a' : 'b'}`, satGeo, sgn > 0 ? matGlowA : matGlowB, false);
            sat.position.set(0, 0, sgn * L.rRingInner);
            ringInnerOffset.add(sat);
        }
        satGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.rPlinthBot * 0.84 - 0.168 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinthBot * 0.84 + 0.168 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, driveHousing, rearCondenser], { name: 'col_orrery_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_orrery_helix', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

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