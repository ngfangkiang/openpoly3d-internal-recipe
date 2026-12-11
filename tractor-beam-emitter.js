// Asset: tractor_beam_emitter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360-deg yaw turret, coupled hydraulic pitch pistons, counter-rotating magnetic rings, modular emitter prongs

export const meta = {
    id: 'tractor_beam_emitter',
    name: 'Tractor Beam Emitter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_emitter', 'pipe_ports'],
    sceneTags: ['tractor_beam', 'emitter', 'sci_fi', 'space', 'turret', 'machinery', 'gravity', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_industrial', 'deep_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prongCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 4, step: 1 },
        hasFieldShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Tri-Prong',
            values: { colorway: 'orbital_white', accentColor: '', prongCount: 3, hasFieldShields: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Emitter',
            values: { colorway: 'hazard_industrial', accentColor: '', prongCount: 3, hasFieldShields: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Quad-Prong Array',
            values: { colorway: 'deep_void', accentColor: '', prongCount: 4, hasFieldShields: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Beam Lock',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', prongCount: 4, hasFieldShields: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Industrial Quad',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', prongCount: 4, hasFieldShields: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_cargo_pod', 'space_docking_clamp', 'plasma_power_conduit', 'gravity_stabilizer_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_industrial', 'deep_void'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prongCount = clampInt(options.prongCount, 3, 4, 3);
    const hasFieldShields = options.hasFieldShields !== undefined ? Boolean(options.hasFieldShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, prongCount, hasFieldShields, nightMode, scale: S });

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
        orbital_white: {
            hull: '#D8E0E8',
            frame: '#3A414A',
            steel: '#B8C4D0',
            coil: '#D4A24C',
            pad: '#2A2F38',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        hazard_industrial: {
            hull: '#D99B26',
            frame: '#343A42',
            steel: '#AEBAC6',
            coil: '#C96A2B',
            pad: '#252930',
            glass: '#9EE0F5',
            glow: '#FF9E2C'
        },
        deep_void: {
            hull: '#3B4861',
            frame: '#262C36',
            steel: '#9FB0C4',
            coil: '#5E88D4',
            pad: '#1E222B',
            glass: '#7AC8F5',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        prongCount,
        hasFieldShields,
        rBase: 0.86 * S,
        baseH: 0.22 * S,
        pedestalH: 0.44 * S,
        rPedestal: 0.56 * S,
        slewY: 0.66 * S,
        trunnionRelY: 0.56 * S,
        yokeX: 0.44 * S,
        rBarrel: 0.29 * S,
        barrelLen: 0.72 * S,
        rDish: 0.46 * S,
        dishZ: 0.46 * S,
        rRingOuter: 0.40 * S,
        ringOuterZ: 0.60 * S,
        rRingInner: 0.28 * S,
        ringInnerZ: 0.69 * S,
        rCore: 0.145 * S,
        coreZ: 0.56 * S,
        muzzleZ: 1.02 * S,
        portX: 0.72 * S,
        portY: 0.38 * S
    });

    const matHull = makeMat('mat_tbe_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_tbe_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_tbe_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matSpinRing = makeMat('mat_tbe_spin_ring', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matSpinCoil = makeMat('mat_tbe_spin_coil', 'metal_hardware', {
        color: pal.coil,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matPad = makeMat('mat_tbe_pad', 'stone_mineral', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tbe_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matCore = makeMat('mat_tbe_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_tbe_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D99B26';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(18 + i * 44, h - 18);
            ctx2d.lineTo(38 + i * 44, h - 18);
            ctx2d.lineTo(52 + i * 44, h - 42);
            ctx2d.lineTo(32 + i * 44, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TBE-09 GRAV', 26, 68, w - 52);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('FLUX LOCK READY', 26, 108, w - 52);
    }, {
        width: 256,
        height: 192,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_tbe_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tbe_hull) matByName.mat_tbe_hull.color.set(p.hull);
        if (matByName.mat_tbe_frame) matByName.mat_tbe_frame.color.set(p.frame);
        if (matByName.mat_tbe_steel) matByName.mat_tbe_steel.color.set(p.steel);
        if (matByName.mat_tbe_spin_ring) matByName.mat_tbe_spin_ring.color.set(p.steel);
        if (matByName.mat_tbe_spin_coil) matByName.mat_tbe_spin_coil.color.set(p.coil);
        if (matByName.mat_tbe_pad) matByName.mat_tbe_pad.color.set(p.pad);
        if (matByName.mat_tbe_glass) matByName.mat_tbe_glass.color.set(p.glass);
        if (matByName.mat_tbe_core) {
            matByName.mat_tbe_core.color.set(g);
            setDayEmissive(matByName.mat_tbe_core, g, 0.40);
            setNightEmissive(matByName.mat_tbe_core, g, 1.65);
        }
        if (matByName.mat_tbe_stencil) {
            setDayEmissive(matByName.mat_tbe_stencil, g, 0.22);
            setNightEmissive(matByName.mat_tbe_stencil, g, 1.15);
        }
        if (matByName.mat_tbe_gauge) {
            setDayEmissive(matByName.mat_tbe_gauge, g, 0.25);
            setNightEmissive(matByName.mat_tbe_gauge, g, 1.25);
        }
    });

    // ---- 1. Static Anchored Base & Pedestal (animGroup) ----
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.09 * S],
        [L.rBase * 0.91, L.baseH],
        [0, L.baseH]
    ], 16));
    const basePlinth = markNamedPart(makeMesh('tbe_base_plinth', basePlinthGeo, matFrame));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rPedestal * 1.08, L.baseH - 0.02 * S],
        [L.rPedestal * 0.96, L.baseH + 0.14 * S],
        [L.rPedestal * 0.92, L.slewY - 0.08 * S],
        [L.rPedestal * 1.02, L.slewY - 0.05 * S],
        [L.rPedestal * 1.02, L.slewY],
        [0, L.slewY]
    ], 18));
    const pedestal = markNamedPart(makeMesh('tbe_pedestal_column', pedestalGeo, matHull));
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    // 4 Radial Outrigger Anchor Feet with Rubberized Deck Pads
    const footArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.44 * S, 0.025 * S, 2, 2.45));
    const footPadGeo = makeRoundedBox(0.35 * S, 0.06 * S, 0.26 * S, 0.015 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const fx = Math.sin(ang);
        const fz = Math.cos(ang);
        const arm = makeMesh(`tbe_outrigger_${i + 1}`, footArmGeo, matFrame);
        arm.position.set(fx * 0.84 * S, 0.12 * S, fz * 0.84 * S);
        arm.rotation.y = ang;
        animGroup.add(arm);

        const pad = makeMesh(`tbe_foot_pad_${i + 1}`, footPadGeo, matPad);
        pad.position.set(fx * 0.96 * S, 0.03 * S, fz * 0.96 * S);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`tbe_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(fx * 0.95 * S, 0.19 * S, fz * 0.95 * S);
        animGroup.add(bolt);
    }
    footArmGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    // Side Flanged Power/Coolant Ports (Below slewY sweep plane)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.18 * S],
        [0.135 * S, 0.18 * S],
        [0.135 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`tbe_conduit_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.50 * S, L.portY, 0);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Asymmetric Base Focal Accent: Low-Profile Power Junction Box on -X Rear Pedestal (strictly below slewY)
    const juncBox = makeMesh('tbe_base_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.28 * S, 0.025 * S, 2, 2.5)), matFrame);
    juncBox.position.set(-0.56 * S, L.baseH + 0.14 * S, -0.44 * S);
    juncBox.rotation.y = Math.PI * 0.22;
    animGroup.add(juncBox);
    makeStrutBetween('tbe_junction_conduit', [-0.46 * S, L.baseH + 0.16 * S, -0.34 * S], [-0.28 * S, L.baseH + 0.18 * S, -0.22 * S], 0.042 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // ---- 2. 360-Deg Yaw Turret & Trunnion Yoke (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [0.62 * S, -0.02 * S],
        [0.62 * S, 0.09 * S],
        [0.56 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 18));
    const turretDeck = markNamedPart(makeMesh('tbe_turret_deck', deckGeo, matFrame));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    // Twin U-Shaped Trunnion Yoke Cheeks
    const cheekPts = [
        [-0.32 * S, 0.06 * S],
        [0.24 * S, 0.06 * S],
        [0.18 * S, L.trunnionRelY + 0.12 * S],
        [-0.14 * S, L.trunnionRelY + 0.12 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const hubCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.08 * S, 0.065 * S], [0, 0.065 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`tbe_yoke_cheek_${tag}`, cheekGeo, matHull));
        cheek.position.set(sgn * L.yokeX, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`tbe_trunnion_cap_${tag}`, hubCapGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeX + 0.05 * S), L.trunnionRelY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    hubCapGeo.dispose();

    // Rear Counterweight Generator Block + Cooling Fins + Stencil Decal (Back 3/4 Detail)
    const rearBlock = markNamedPart(makeMesh('tbe_rear_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matHull));
    rearBlock.position.set(0, 0.34 * S, -0.34 * S);
    turretYawPivot.add(rearBlock);

    mountSurfaceDecal('tbe_rear_stencil', rearBlock, matStencil, [0.46 * S, 0.30 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    const finGeo = makeRoundedBox(0.64 * S, 0.032 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`tbe_rear_top_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.56 * S, -0.22 * S - f * 0.11 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const canisterGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.085 * S, 0.04 * S], [0.085 * S, 0.30 * S], [0.06 * S, 0.34 * S], [0, 0.34 * S]], 12);
    for (const sgn of [-1, 1]) {
        const can = makeMesh(`tbe_coolant_cell_${sgn > 0 ? 'l' : 'r'}`, canisterGeo, matSteel);
        can.position.set(sgn * 0.42 * S, 0.14 * S, -0.38 * S);
        turretYawPivot.add(can);
    }
    canisterGeo.dispose();

    // Asymmetric Turret Status Beacon on Rear-Left Counterweight
    const beaconStem = makeMesh('tbe_beacon_stem', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.04 * S, 0.10 * S], [0, 0.10 * S]], 10), matFrame);
    beaconStem.position.set(0.30 * S, 0.54 * S, -0.44 * S);
    const beaconDome = makeMesh('tbe_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matCore, false);
    beaconDome.position.set(0.30 * S, 0.65 * S, -0.44 * S);
    turretYawPivot.add(beaconStem, beaconDome);

    // ---- 3. Pitching Tractor Beam Emitter Assembly (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionRelY, 0], {
        role: 'turret_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 15] }
    }));
    const emitterPitchOffset = makeOffsetGroup(barrelPitchPivot, 'emitter_pitch_offset', { rot: [-0.14, 0, 0] });

    // Main Armored Emitter Barrel Housing
    const barrelBody = markNamedPart(makeMesh('tbe_emitter_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.46 * S, L.barrelLen, 0.05 * S, 2, 2.5)), matHull));
    barrelBody.position.set(0, 0, 0.04 * S);
    emitterPitchOffset.add(barrelBody);

    // Side Recessed Cooling Louver Bays (+X / -X)
    for (const sgn of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.08 * S, 0.24 * S, 0.36 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const vent = makeMesh(`tbe_side_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sgn * 0.295 * S, 0, 0.02 * S);
        emitterPitchOffset.add(vent);
        ventGeo.dispose();
    }

    // Rear Barrel Power Cap
    const rearCapGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]], 14);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = makeMesh('tbe_barrel_rear_cap', rearCapGeo, matFrame);
    rearCap.position.set(0, 0, -L.barrelLen * 0.5 + 0.05 * S);
    emitterPitchOffset.add(rearCap);
    rearCapGeo.dispose();

    // Coupled Hydraulic Pitch Pistons (look_at_pair bridging turretYawPivot -> emitterPitchOffset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `tbe_pitch_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sgn * 0.26 * S, 0.14 * S, 0.44 * S],
            emitterPitchOffset,
            [sgn * 0.22 * S, -0.21 * S, 0.28 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.025 * S, maxStrokeRatio: 0.55 }
        );
    }

    // Parabolic Emitter Dish & Collar
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.34 * S, 0.06 * S],
        [L.rDish, 0.20 * S],
        [L.rDish, 0.25 * S],
        [L.rDish * 0.88, 0.25 * S],
        [0.24 * S, 0.08 * S],
        [0, 0.07 * S]
    ], 22));
    dishGeo.rotateX(Math.PI * 0.5);
    const emitterDish = markNamedPart(makeMesh('tbe_emitter_dish', dishGeo, matFrame));
    emitterDish.position.set(0, 0, L.dishZ - 0.10 * S);
    emitterPitchOffset.add(emitterDish);
    dishGeo.dispose();

    // Outer Spinning Magnetic Ring (ring_outer_pivot, Z-axis continuous spin, radial_z AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', emitterPitchOffset, [0, 0, L.ringOuterZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.036 * S, 10, 24);
    ringOuterPivot.add(markNamedPart(makeMesh('tbe_outer_flux_ring', outerRingGeo, matSpinRing)));
    outerRingGeo.dispose();

    const outerLugGeo = makeRoundedBox(0.06 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const lug = makeMesh(`tbe_outer_ring_lug_${k + 1}`, outerLugGeo, matSpinRing);
        lug.position.set(Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, 0);
        lug.rotation.z = a + Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    outerLugGeo.dispose();

    // Inner Counter-Rotating Focusing Ring (ring_inner_pivot, Z-axis spin, radial_z AO)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', emitterPitchOffset, [0, 0, L.ringInnerZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.028 * S, 10, 20);
    ringInnerPivot.add(markNamedPart(makeMesh('tbe_inner_coil_ring', innerRingGeo, matSpinCoil)));
    innerRingGeo.dispose();

    const innerNodeGeo = makeRoundedBox(0.045 * S, 0.065 * S, 0.065 * S, 0.010 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const node = makeMesh(`tbe_inner_coil_node_${k + 1}`, innerNodeGeo, matSpinCoil);
        node.position.set(Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0);
        node.rotation.z = a + Math.PI * 0.5;
        ringInnerPivot.add(node);
    }
    innerNodeGeo.dispose();

    // Energy Core & Refractive Lens Dome (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', emitterPitchOffset, [0, 0, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('tbe_plasma_core', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(L.rCore * 1.48, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58);
    lensDomeGeo.rotateX(Math.PI * 0.5);
    const lensDome = markNamedPart(makeMesh('tbe_focus_lens', lensDomeGeo, matGlass, false));
    lensDome.position.set(0, 0, L.coreZ + 0.01 * S);
    emitterPitchOffset.add(lensDome);
    lensDomeGeo.dispose();

    // Radial Focusing Emitter Prongs (prongCount: 3 or 4)
    const prongPts = [
        [0, 0],
        [0.14 * S, 0.02 * S],
        [0.24 * S, 0.22 * S],
        [0.13 * S, 0.50 * S],
        [0.05 * S, 0.52 * S],
        [0.09 * S, 0.24 * S],
        [-0.02 * S, 0.08 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.075 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }));
    const tipGeo = new THREE.SphereGeometry(0.036 * S, 8, 8);
    for (let i = 0; i < L.prongCount; i++) {
        const a = (i / L.prongCount) * Math.PI * 2 + (L.prongCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25);
        const holder = new THREE.Group();
        holder.name = `tbe_prong_mount_${i + 1}`;
        holder.position.set(0, 0, L.dishZ + 0.08 * S);
        holder.rotation.z = a;

        const prong = makeMesh(`tbe_focus_prong_${i + 1}`, prongGeo, matHull);
        prong.position.set(L.rDish * 0.86, 0, 0);
        prong.rotation.y = -Math.PI * 0.5;
        prong.rotation.x = Math.PI * 0.5;
        holder.add(prong);

        const tip = makeMesh(`tbe_prong_tip_${i + 1}`, tipGeo, matCore, false);
        tip.position.set(L.rDish * 0.86 - 0.10 * S, 0, 0.49 * S);
        holder.add(tip);

        emitterPitchOffset.add(holder);
    }
    prongGeo.dispose();
    tipGeo.dispose();

    // ---- 4. Optional Field Containment Shields & Targeting Sensor Pod (hasFieldShields) ----
    if (L.hasFieldShields) {
        const baffleGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.36 * S, 0.032 * S, 0.65, 0.25, { segX: 8, segY: 6 }));
        for (const sgn of [-1, 1]) {
            const baffle = makeMesh(`tbe_field_baffle_${sgn > 0 ? 'l' : 'r'}`, baffleGeo, matHull);
            baffle.position.set(sgn * 0.54 * S, 0, L.dishZ + 0.16 * S);
            baffle.rotation.y = sgn * Math.PI * 0.46;
            emitterPitchOffset.add(baffle);

            makeStrutBetween(
                `tbe_baffle_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.26 * S, 0, L.dishZ - 0.04 * S],
                [sgn * 0.52 * S, 0, L.dishZ + 0.14 * S],
                0.028 * S,
                matSteel,
                { parent: emitterPitchOffset, embed: 0.02 * S }
            );
        }
        baffleGeo.dispose();

        // Top Optical Target-Lock Sensor Pod
        const sensorBox = makeMesh('tbe_target_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.30 * S, 0.025 * S, 2, 2.5)), matFrame);
        sensorBox.position.set(0, 0.29 * S, 0.08 * S);
        emitterPitchOffset.add(sensorBox);

        const sensorLens = makeMesh('tbe_target_sensor_lens', new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.04 * S, 12), matCore, false);
        sensorLens.rotation.x = Math.PI * 0.5;
        sensorLens.position.set(0, 0.29 * S, 0.23 * S);
        emitterPitchOffset.add(sensorLens);

        // Side Circular Telemetry Gauge Pod on Left (+X) Yoke Cheek (Asymmetric Detail)
        const gaugePodGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.07 * S], [0.105 * S, 0.085 * S], [0, 0.085 * S]], 16);
        gaugePodGeo.rotateZ(-Math.PI * 0.5);
        const gaugePod = makeMesh('tbe_telemetry_gauge_pod', gaugePodGeo, matFrame);
        gaugePod.position.set(L.yokeX + 0.05 * S, 0.24 * S, -0.06 * S);
        turretYawPivot.add(gaugePod);
        gaugePodGeo.dispose();

        mountSurfaceDecal('tbe_telemetry_gauge_dial', gaugePod, matGauge, [0.175 * S, 0.175 * S], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: turretYawPivot
        });
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', emitterPitchOffset, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_emitter_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, rearBlock], { name: 'col_emitter_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([barrelBody, emitterDish], { name: 'col_emitter_barrel', type: 'box', parentNode: emitterPitchOffset, layer: 'mechanism' });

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