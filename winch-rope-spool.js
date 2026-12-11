// Asset: winch_rope_spool | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'winch_rope_spool',
    name: 'Winch Rope Spool',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'winch_pull'],
    sceneTags: ['winch', 'rope', 'spool', 'drum', 'factory', 'machinery', 'industrial', 'hoist'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'marine_navy', 'cast_iron_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ropeCoils: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasMotorAndGuide: { type: 'boolean', group: 'structure', default: true },
        hasHandCrank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Motorized Winch',
            values: { colorway: 'hazard_yellow', accentColor: '', ropeCoils: 10, hasMotorAndGuide: true, hasHandCrank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Manual Deck Spool',
            values: { colorway: 'cast_iron_brass', accentColor: '', ropeCoils: 6, hasMotorAndGuide: false, hasHandCrank: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Marine Capstan Winch',
            values: { colorway: 'marine_navy', accentColor: '', ropeCoils: 14, hasMotorAndGuide: true, hasHandCrank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Winch',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', ropeCoils: 12, hasMotorAndGuide: true, hasHandCrank: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Motorized Fairlead Unit',
            values: { colorway: 'marine_navy', accentColor: '#FF9E2C', ropeCoils: 8, hasMotorAndGuide: true, hasHandCrank: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['overhead_gantry_hoist', 'hydraulic_cable_reel', 'industrial_pulley_block', 'dockside_mooring_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'marine_navy', 'cast_iron_brass'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ropeCoils = clampInt(options.ropeCoils, 6, 14, 10);
    const hasMotorAndGuide = options.hasMotorAndGuide !== undefined ? Boolean(options.hasMotorAndGuide) : true;
    const hasHandCrank = options.hasHandCrank !== undefined ? Boolean(options.hasHandCrank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ropeCoils, hasMotorAndGuide, hasHandCrank, nightMode, scale: S });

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
        hazard_yellow: { frame: '#D89624', iron: '#363D47', metal: '#B8C4D0', rope: '#C8A56E', base: '#252932', glow: '#FF9E2C' },
        marine_navy: { frame: '#2B537E', iron: '#313945', metal: '#CDD7E2', rope: '#D5B886', base: '#232830', glow: '#00E5FF' },
        cast_iron_brass: { frame: '#474F5B', iron: '#2D333C', metal: '#D4A24C', rope: '#BA945E', base: '#21252C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumSpan = (0.44 + (ropeCoils - 6) * 0.022) * S;
    const cheekHalfX = drumSpan * 0.5 + 0.095 * S;
    const baseW = (cheekHalfX * 2 + (hasMotorAndGuide ? 0.52 * S : 0.30 * S));
    const baseD = (hasMotorAndGuide ? 1.02 : 0.82) * S;
    const baseH = 0.11 * S;
    const axleY = baseH + 0.36 * S;
    const drumZ = hasMotorAndGuide ? -0.06 * S : 0.0;
    const rFlange = 0.285 * S;
    const rBarrel = 0.132 * S;
    const rRatchet = 0.215 * S;
    const rPinion = 0.095 * S;
    const rStrand = 0.024 * S;
    const rMotor = 0.155 * S;
    const rGauge = 0.088 * S;
    const rRoller = 0.032 * S;
    const pinionX = cheekHalfX + 0.068 * S;
    const pinionY = axleY - 0.115 * S;
    const pinionZ = drumZ - 0.265 * S;
    const fairleadZ = baseD * 0.5 - 0.11 * S;

    const L = strictLayout({
        S, ropeCoils, hasMotorAndGuide, hasHandCrank,
        drumSpan, cheekHalfX, baseW, baseD, baseH,
        axleY, drumZ, rFlange, rBarrel, rRatchet, rPinion, rStrand, rMotor, rGauge, rRoller,
        pinionX, pinionY, pinionZ, fairleadZ,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matBase = makeMat('mat_winch_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_winch_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.66, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_winch_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRotaryMetal = makeMat('mat_winch_rotary_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matStaticMetal = makeMat('mat_winch_static_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_winch_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x'
    });
    const matRopeLead = makeMat('mat_winch_rope_lead', 'cloth_accent', {
        color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGrip = makeMat('mat_winch_grip', 'secondary_trim', {
        color: '#20242B', roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_winch_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_winch_frame) matByName.mat_winch_frame.color.set(p.frame);
        if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
        if (matByName.mat_winch_rotary_metal) matByName.mat_winch_rotary_metal.color.set(p.metal);
        if (matByName.mat_winch_static_metal) matByName.mat_winch_static_metal.color.set(p.metal);
        if (matByName.mat_winch_rope) matByName.mat_winch_rope.color.set(p.rope);
        if (matByName.mat_winch_rope_lead) matByName.mat_winch_rope_lead.color.set(p.rope);
        if (matByName.mat_winch_beacon) {
            matByName.mat_winch_beacon.color.set(g);
            setDayEmissive(matByName.mat_winch_beacon, g, 0.28);
            setNightEmissive(matByName.mat_winch_beacon, g, 1.55);
        }
    });

    // 1. Heavy Mounting Base Skid & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh(
        'winch_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, L.smoothness)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.036 * S, 0.095 * S, 0.010 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`winch_skid_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matIron);
        rail.position.set(0, L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.11 * S));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const padGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.020 * S, 0.030 * S], [0, 0.030 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.baseW * 0.5 - 0.095 * S);
            const bz = sz * (L.baseD * 0.5 - 0.095 * S);
            const pad = makeMesh(`winch_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matIron);
            pad.position.set(bx, L.baseH + 0.012 * S, bz);
            const bolt = makeMesh(`winch_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matStaticMetal);
            bolt.position.set(bx, L.baseH + 0.022 * S, bz);
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Twin Sculpted A-Frame Side Cheek Plates, Pillow Blocks & Crossbars
    const cheekPts = [
        [-0.31 * S, 0],
        [0.27 * S, 0],
        [0.21 * S, 0.42 * S],
        [0.10 * S, 0.54 * S],
        [-0.14 * S, 0.54 * S],
        [-0.27 * S, 0.36 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.068 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const pillowGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.092 * S, 0.044 * S],
        [0.092 * S, 0.064 * S], [0.062 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    pillowGeo.rotateZ(-Math.PI * 0.5);

    const cheekMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`winch_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.cheekHalfX, L.baseH - 0.012 * S, L.drumZ);
        animGroup.add(cheek);
        cheekMeshes[tag] = cheek;

        const pillow = makeMesh(`winch_pillow_block_${tag}`, pillowGeo, matIron);
        pillow.position.set(sgn * (L.cheekHalfX + 0.028 * S), L.axleY, L.drumZ);
        if (sgn < 0) pillow.rotation.y = Math.PI;
        animGroup.add(pillow);

        makeStrutBetween(
            `winch_rear_gusset_${tag}`,
            [sgn * L.cheekHalfX, L.baseH + 0.02 * S, L.drumZ - 0.30 * S],
            [sgn * L.cheekHalfX, L.axleY + 0.14 * S, L.drumZ - 0.16 * S],
            [0.032 * S, 0.026 * S],
            matIron,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }
    cheekGeo.dispose();
    pillowGeo.dispose();

    const tieBarGeo = makeLatheProfile([[0, -L.cheekHalfX], [0.032 * S, -L.cheekHalfX], [0.032 * S, L.cheekHalfX], [0, L.cheekHalfX]], 10);
    tieBarGeo.rotateZ(-Math.PI * 0.5);
    const topTieBar = markNamedPart(makeMesh('winch_top_tiebar', tieBarGeo, matIron));
    topTieBar.position.set(0, L.axleY + 0.16 * S, L.drumZ - 0.25 * S);
    const lowTieBar = makeMesh('winch_lower_tiebar', tieBarGeo, matIron);
    lowTieBar.position.set(0, L.baseH + 0.12 * S, L.drumZ - 0.27 * S);
    animGroup.add(topTieBar, lowTieBar);
    tieBarGeo.dispose();

    // Rear Ratchet Brake Pawl Assembly (Back-3/4 & Top-Down Detail)
    const pawlBase = makeMesh('winch_pawl_bracket', makeRoundedBox(0.085 * S, 0.075 * S, 0.11 * S, 0.012 * S, 1, 2.5), matIron);
    pawlBase.position.set(L.cheekHalfX - 0.062 * S, L.axleY + 0.215 * S, L.drumZ - 0.175 * S);
    const pawlLever = makeMesh('winch_ratchet_pawl', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.040 * S, 0.155 * S, 0.008 * S, 1, 2.5)), matStaticMetal);
    pawlLever.position.set(L.cheekHalfX - 0.062 * S, L.axleY + 0.215 * S, L.drumZ - 0.095 * S);
    pawlLever.rotation.x = 0.22;
    animGroup.add(pawlBase, pawlLever);

    // Hazard Load-Rating Stencil Decal on Left Cheek
    const matStencil = makeCanvasDecal('mat_winch_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -4; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 36, 0);
            ctx2d.lineTo(i * 36 + 18, 0);
            ctx2d.lineTo(i * 36 - 8, 34);
            ctx2d.lineTo(i * 36 - 26, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX 4.5T', w * 0.5, h * 0.58, w * 0.88);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('WINCH-W10', w * 0.5, h * 0.84, w * 0.88);
    }, { width: 256, height: 128, transparent: false, roughness: 0.48 });
    mountSurfaceDecal('winch_load_stencil', cheekMeshes.l, matStencil, [0.24 * S, 0.12 * S], {
        face: '+x', offsetUV: [0, -0.09 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Main Rotary Spool Drum (rotor_pivot centered at axle [0, axleY, drumZ])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.drumZ], {
        role: 'spool_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftHalfX = L.cheekHalfX + 0.075 * S;
    const shaftGeo = makeLatheProfile([
        [0, -shaftHalfX], [0.044 * S, -shaftHalfX], [0.044 * S, shaftHalfX], [0, shaftHalfX]
    ], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('winch_main_shaft', shaftGeo, matRotaryMetal)));
    shaftGeo.dispose();

    const drumHalfInner = L.drumSpan * 0.5 - 0.025 * S;
    const barrelGeo = makeLatheProfile([
        [0, -drumHalfInner], [L.rBarrel, -drumHalfInner], [L.rBarrel, drumHalfInner], [0, drumHalfInner]
    ], 18);
    barrelGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('winch_drum_barrel', barrelGeo, matIron));
    barrelGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rFlange - 0.018 * S, -0.024 * S], [L.rFlange, -0.012 * S],
        [L.rFlange, 0.012 * S], [L.rFlange - 0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 22);
    flangeGeo.rotateZ(-Math.PI * 0.5);
    const ribGeo = makeRoundedBox(0.016 * S, 0.032 * S, L.rFlange * 1.56, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.drumSpan * 0.5 - 0.008 * S);
        const flange = markNamedPart(makeMesh(`winch_spool_flange_${tag}`, flangeGeo, matRotaryMetal));
        flange.position.set(fx, 0, 0);
        rotorPivot.add(flange);

        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`winch_flange_rib_${tag}_${r + 1}`, ribGeo, matIron);
            rib.position.set(fx + sgn * 0.022 * S, 0, 0);
            rib.rotation.x = (r * Math.PI) / 3;
            rotorPivot.add(rib);
        }
    }
    flangeGeo.dispose();
    ribGeo.dispose();

    // Multi-Layer Wound Rope Coils (radial_x AO safe under continuous rotation)
    const innerSpan = (drumHalfInner - 0.016 * S) * 2;
    const rCoilLayer1 = L.rBarrel + L.rStrand * 0.85;
    const coilGeo1 = new THREE.TorusGeometry(rCoilLayer1, L.rStrand, 7, 18);
    coilGeo1.rotateY(Math.PI * 0.5);
    for (let i = 0; i < L.ropeCoils; i++) {
        const t = L.ropeCoils > 1 ? i / (L.ropeCoils - 1) : 0.5;
        const cx = -innerSpan * 0.5 + t * innerSpan;
        const coil = makeMesh(`winch_rope_coil_inner_${i + 1}`, coilGeo1, matRope);
        coil.position.set(cx, 0, 0);
        rotorPivot.add(coil);
    }
    coilGeo1.dispose();

    const outerCoils = Math.max(3, Math.floor(L.ropeCoils * 0.65));
    const rCoilLayer2 = rCoilLayer1 + L.rStrand * 1.52;
    const coilGeo2 = new THREE.TorusGeometry(rCoilLayer2, L.rStrand * 0.94, 7, 18);
    coilGeo2.rotateY(Math.PI * 0.5);
    for (let j = 0; j < outerCoils; j++) {
        const t = outerCoils > 1 ? j / (outerCoils - 1) : 0.5;
        const cx = -innerSpan * 0.36 + t * (innerSpan * 0.72);
        const coil2 = makeMesh(`winch_rope_coil_outer_${j + 1}`, coilGeo2, matRope);
        coil2.position.set(cx, 0, 0);
        rotorPivot.add(coil2);
    }
    coilGeo2.dispose();

    // Drum Ratchet Wheel (inside rotorPivot, +X side)
    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rRatchet, L.rRatchet * 0.82, 0.44),
        0.044 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchetWheel = markNamedPart(makeMesh('winch_drum_ratchet_gear', ratchetGeo, matRotaryMetal));
    ratchetWheel.position.set(L.cheekHalfX - 0.062 * S, 0, 0);
    rotorPivot.add(ratchetWheel);
    ratchetGeo.dispose();

    // 4. Secondary Drive Pinion Gear & Gearbox Housing (gear_pivot counter-rotating on X)
    const pinionHousing = makeMesh(
        'winch_pinion_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.21 * S, 0.21 * S, 0.018 * S, 1, 2.5)),
        matIron
    );
    pinionHousing.position.set(L.cheekHalfX + 0.036 * S, L.pinionY, L.pinionZ);
    animGroup.add(pinionHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pinionX, L.pinionY, L.pinionZ], {
        role: 'drive_pinion', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rPinion, L.rPinion * 0.76, 0.46),
        0.052 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('winch_drive_pinion_gear', pinionGeo, matRotaryMetal)));
    pinionGeo.dispose();

    const pinionHubGeo = makeLatheProfile([[0, -0.042 * S], [0.046 * S, -0.042 * S], [0.046 * S, 0.042 * S], [0, 0.042 * S]], 10);
    pinionHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('winch_pinion_hub', pinionHubGeo, matIron));
    pinionHubGeo.dispose();

    // 5. Rear Hydraulic / Power Intake Pipe Ports & Status Beacon
    const portFlangeGeo = makeLatheProfile([
        [0.038 * S, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S],
        [0.052 * S, 0.022 * S], [0.052 * S, 0.085 * S], [0.038 * S, 0.085 * S]
    ], 12);
    portFlangeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pTag = sgn > 0 ? 'l' : 'r';
        const pMesh = makeMesh(`winch_pipe_port_${pTag}`, portFlangeGeo, matIron);
        pMesh.position.set(sgn * (L.cheekHalfX - 0.04 * S), L.baseH + 0.12 * S, L.drumZ - 0.30 * S);
        animGroup.add(pMesh);
    }
    portFlangeGeo.dispose();

    const beaconX = hasMotorAndGuide ? -(L.cheekHalfX + 0.16 * S) : (L.cheekHalfX - 0.02 * S);
    const beaconY = hasMotorAndGuide ? (L.axleY + L.rMotor + 0.13 * S) : (L.axleY + 0.255 * S);
    const beaconZ = L.drumZ - 0.06 * S;
    const beaconBase = makeMesh(
        'winch_beacon_base',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.026 * S], [0.036 * S, 0.040 * S], [0, 0.040 * S]], 10),
        matIron
    );
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    const beaconDome = makeMesh('winch_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconDome.position.set(beaconX, beaconY + 0.048 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);

    // 6. Optional Counterweighted Hand Crank Assembly (hasHandCrank)
    if (L.hasHandCrank) {
        const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.cheekHalfX + 0.095 * S, L.axleY, L.drumZ], {
            role: 'hand_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const crankBossGeo = makeLatheProfile([[0, -0.028 * S], [0.056 * S, -0.028 * S], [0.056 * S, 0.028 * S], [0, 0.028 * S]], 12);
        crankBossGeo.rotateZ(-Math.PI * 0.5);
        crankPivot.add(makeMesh('winch_crank_boss', crankBossGeo, matIron));
        crankBossGeo.dispose();

        const crankArm = markNamedPart(makeMesh(
            'winch_crank_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.31 * S, 0.054 * S, 0.009 * S, 1, 2.5)),
            matStaticMetal
        ));
        crankArm.position.set(0.024 * S, 0.03 * S, 0);
        crankPivot.add(crankArm);

        const counterWeight = makeMesh(
            'winch_crank_counterweight',
            bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.095 * S, 0.095 * S, 0.014 * S, 1, 2.5)),
            matIron
        );
        counterWeight.position.set(0.024 * S, -0.115 * S, 0);
        crankPivot.add(counterWeight);

        const gripGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.02 * S], [0.026 * S, 0.135 * S], [0.022 * S, 0.150 * S], [0, 0.150 * S]
        ], 10);
        gripGeo.rotateZ(-Math.PI * 0.5);
        const gripMesh = makeMesh('winch_crank_grip', gripGeo, matGrip);
        gripMesh.position.set(0.032 * S, 0.155 * S, 0);
        crankPivot.add(gripMesh);
        gripGeo.dispose();
    }

    // 7. Optional Side Electric Drive Motor, Tension Gauge & Roller Fairlead + Tow Hook (hasMotorAndGuide)
    if (L.hasMotorAndGuide) {
        const motorX = -(L.cheekHalfX + 0.175 * S);
        const motorGeo = makeLatheProfile([
            [0, -0.165 * S], [L.rMotor * 0.78, -0.165 * S], [L.rMotor, -0.135 * S],
            [L.rMotor, 0.135 * S], [L.rMotor * 0.85, 0.155 * S], [0, 0.155 * S]
        ], 18);
        motorGeo.rotateZ(-Math.PI * 0.5);
        const motorBody = markNamedPart(makeMesh('winch_drive_motor', motorGeo, matFrame));
        motorBody.position.set(motorX, L.axleY, L.drumZ);
        animGroup.add(motorBody);
        motorGeo.dispose();

        const finGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5);
        for (let f = 0; f < 6; f++) {
            const ang = (f * Math.PI) / 3 + 0.25;
            const fin = makeMesh(`winch_motor_fin_${f + 1}`, finGeo, matIron);
            fin.position.set(motorX, L.axleY + Math.sin(ang) * (L.rMotor + 0.008 * S), L.drumZ + Math.cos(ang) * (L.rMotor + 0.008 * S));
            fin.rotation.x = -ang;
            animGroup.add(fin);
        }
        finGeo.dispose();

        const motorStand = makeMesh('winch_motor_stand', makeRoundedBox(0.22 * S, L.axleY - L.rMotor - L.baseH + 0.04 * S, 0.20 * S, 0.014 * S, 1, 2.5), matIron);
        motorStand.position.set(motorX, L.baseH + (L.axleY - L.rMotor - L.baseH) * 0.5, L.drumZ);
        animGroup.add(motorStand);

        const ctrlBox = markNamedPart(makeMesh(
            'winch_control_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.15 * S, 0.20 * S, 0.018 * S, 2, 2.5)),
            matIron
        ));
        ctrlBox.position.set(motorX + 0.015 * S, L.axleY + L.rMotor + 0.062 * S, L.drumZ - 0.02 * S);
        animGroup.add(ctrlBox);

        const conduitGeo = makeTaperedTube([
            [motorX + 0.04 * S, L.axleY + L.rMotor + 0.04 * S, L.drumZ - 0.11 * S],
            [motorX + 0.04 * S, L.axleY + 0.08 * S, L.drumZ - 0.26 * S],
            [-(L.cheekHalfX - 0.02 * S), L.baseH + 0.16 * S, L.drumZ - 0.28 * S]
        ], 0.020 * S, 10, 8);
        animGroup.add(makeMesh('winch_power_conduit', conduitGeo, matGrip));
        conduitGeo.dispose();

        // Circular Tension Gauge on Control Box Front (+Z)
        const gaugeBezelGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
        ], 18);
        gaugeBezelGeo.rotateX(Math.PI * 0.5);
        const gaugeBezel = markNamedPart(makeMesh('winch_tension_gauge_bezel', gaugeBezelGeo, matStaticMetal));
        gaugeBezel.position.set(motorX + 0.015 * S, L.axleY + L.rMotor + 0.062 * S, L.drumZ + 0.075 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const matGauge = makeCanvasDecal('mat_winch_tension_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.78, Math.PI * 1.65);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.65, Math.PI * 2.22);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 11;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('kN', w * 0.5, h * 0.78, w * 0.55);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        const gaugeFaceDiam = L.rGauge * 1.66;
        mountSurfaceDecal('winch_tension_gauge_face', gaugeBezel, matGauge, [gaugeFaceDiam, gaugeFaceDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Front 4-Way Roller Fairlead Frame
        const fairleadY = L.baseH + 0.165 * S;
        const fairleadBracket = markNamedPart(makeMesh(
            'winch_fairlead_bracket',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.056 * S, 0.14 * S, 0.012 * S, 1, 2.5)),
            matFrame
        ));
        fairleadBracket.position.set(0, L.baseH + 0.036 * S, L.fairleadZ);
        animGroup.add(fairleadBracket);

        const fairleadTop = makeMesh(
            'winch_fairlead_top_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.044 * S, 0.11 * S, 0.010 * S, 1, 2.5)),
            matFrame
        );
        fairleadTop.position.set(0, fairleadY + 0.115 * S, L.fairleadZ);
        animGroup.add(fairleadTop);

        const vPostGeo = makeRoundedBox(0.048 * S, 0.23 * S, 0.105 * S, 0.010 * S, 1, 2.5);
        const vRollerGeo = makeLatheProfile([[0, -0.092 * S], [L.rRoller, -0.092 * S], [L.rRoller, 0.092 * S], [0, 0.092 * S]], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`winch_fairlead_post_${tag}`, vPostGeo, matIron);
            post.position.set(sgn * 0.162 * S, fairleadY, L.fairleadZ);
            const vRoller = makeMesh(`winch_fairlead_roller_v_${tag}`, vRollerGeo, matStaticMetal);
            vRoller.position.set(sgn * 0.088 * S, fairleadY, L.fairleadZ + 0.014 * S);
            animGroup.add(post, vRoller);
        }
        vPostGeo.dispose();
        vRollerGeo.dispose();

        const hRollerGeo = makeLatheProfile([[0, -0.125 * S], [L.rRoller * 0.92, -0.125 * S], [L.rRoller * 0.92, 0.125 * S], [0, 0.125 * S]], 12);
        hRollerGeo.rotateZ(-Math.PI * 0.5);
        for (const sy of [-1, 1]) {
            const hRoller = makeMesh(`winch_fairlead_roller_h_${sy > 0 ? 'top' : 'bot'}`, hRollerGeo, matStaticMetal);
            hRoller.position.set(0, fairleadY + sy * 0.068 * S, L.fairleadZ - 0.018 * S);
            animGroup.add(hRoller);
        }
        hRollerGeo.dispose();

        // Paid-out Rope Lead + Forged Tow Hook
        const leadRopeGeo = makeTaperedTube([
            [0, L.axleY - rCoilLayer2 + 0.02 * S, L.drumZ + 0.04 * S],
            [0, fairleadY + 0.01 * S, L.fairleadZ - 0.06 * S],
            [0, fairleadY, L.fairleadZ + 0.115 * S]
        ], L.rStrand * 0.95, 10, 8);
        animGroup.add(markNamedPart(makeMesh('winch_rope_lead', leadRopeGeo, matRopeLead)));
        leadRopeGeo.dispose();

        const hookThimble = makeMesh(
            'winch_hook_clevis',
            bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.072 * S, 0.014 * S, 1, 2.5)),
            matIron
        );
        hookThimble.position.set(0, fairleadY, L.fairleadZ + 0.125 * S);
        animGroup.add(hookThimble);

        const hookCurveGeo = makeTaperedTube([
            [0, fairleadY, L.fairleadZ + 0.145 * S],
            [0, fairleadY - 0.025 * S, L.fairleadZ + 0.215 * S],
            [0, fairleadY - 0.095 * S, L.fairleadZ + 0.210 * S],
            [0, fairleadY - 0.112 * S, L.fairleadZ + 0.145 * S],
            [0, fairleadY - 0.068 * S, L.fairleadZ + 0.118 * S]
        ], [0.022 * S, 0.024 * S, 0.025 * S, 0.020 * S, 0.014 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('winch_forged_hook', hookCurveGeo, matStaticMetal)));
        hookCurveGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.cheekHalfX - 0.04 * S), L.baseH + 0.12 * S, L.drumZ - 0.39 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cheekHalfX - 0.04 * S, L.baseH + 0.12 * S, L.drumZ - 0.39 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket(
        'custom_hook_anchor',
        animGroup,
        [0, L.baseH + 0.165 * S, L.hasMotorAndGuide ? (L.fairleadZ + 0.21 * S) : (L.drumZ + L.rFlange + 0.06 * S)],
        [0, 0, 0],
        { accepts: ['prop_small', 'pickup'] }
    );

    addAutoCollider(animGroup, { name: 'col_winch_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_winch_drum', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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