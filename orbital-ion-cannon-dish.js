// Asset: orbital_ion_cannon_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'orbital_ion_cannon_dish',
    name: 'Orbital Ion Cannon Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports', 'energy_emitter'],
    sceneTags: ['orbital', 'ion_cannon', 'radar_dish', 'space', 'turret', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'orbital_white',
            options: ['orbital_white', 'tactical_slate', 'vanguard_gold']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasShieldPetals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Array',
            values: { colorway: 'orbital_white', accentColor: '', dishDiameter: 1.55, ribCount: 6, hasShieldPetals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Dish',
            values: { colorway: 'tactical_slate', accentColor: '', dishDiameter: 1.25, ribCount: 4, hasShieldPetals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vanguard Cannon',
            values: { colorway: 'vanguard_gold', accentColor: '', dishDiameter: 1.85, ribCount: 8, hasShieldPetals: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge State',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishDiameter: 1.65, ribCount: 6, hasShieldPetals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Array Slate',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', dishDiameter: 1.45, ribCount: 8, hasShieldPetals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'orbital_power_capacitor_bank',
        'deep_space_comms_relay',
        'planetary_shield_generator',
        'lunar_cryo_pipe_manifold'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'vanguard_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.25, 1.85, 1.55);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasShieldPetals = options.hasShieldPetals !== undefined ? Boolean(options.hasShieldPetals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, ribCount, hasShieldPetals, nightMode, scale: S });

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
        orbital_white: {
            armor: '#DCE4EC',
            frame: '#3A414A',
            machined: '#B8C4D0',
            trim: '#2F6FD6',
            base: '#2B303A',
            glow: '#00E5FF'
        },
        tactical_slate: {
            armor: '#525964',
            frame: '#2A3038',
            machined: '#C5CFD8',
            trim: '#D4A24C',
            base: '#20242C',
            glow: '#FF9E2C'
        },
        vanguard_gold: {
            armor: '#E8DFD0',
            frame: '#343A46',
            machined: '#D4A24C',
            trim: '#C93B4B',
            base: '#262A34',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishRaw = dishDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rBase: 1.02 * S,
        baseH: 0.22 * S,
        rPedestal: 0.62 * S,
        pedestalH: 0.72 * S,
        turretY: 0.94 * S,
        rTurntable: 0.68 * S,
        turntableH: 0.20 * S,
        yokeHalfW: 0.50 * S,
        trunnionLocalY: Math.max(0.76 * S, rDishRaw * 0.78 + 0.22 * S),
        rDish: rDishRaw,
        dishDepth: 0.36 * S,
        rHub: 0.28 * S,
        emitterLen: 0.68 * S,
        rCore: 0.11 * S,
        rRing: 0.22 * S,
        recoilStroke: 0.16 * S,
        previewPitchRad: THREE.MathUtils.degToRad(24),
        portX: 0.74 * S,
        portY: 0.52 * S,
        ribCount,
        hasShieldPetals
    });

    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_ion_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ion_trim', 'cloth_accent', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.22,
        hdrMetalness: 0.42
    });
    const matMachined = makeMat('mat_ion_machined', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotaryY = makeMat('mat_ion_rotary_y', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRotaryZ = makeMat('mat_ion_rotary_z', 'metal_hardware', {
        color: pal.machined,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matLens = makeMat('mat_ion_lens', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_ion_core_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matConsole = makeCanvasDecal('mat_ion_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = 'rgba(0,229,255,0.35)';
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.54, h * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.54, h * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.54);
        ctx2d.lineTo(w * 0.40, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ORBITAL LOCK', w * 0.52, h * 0.34, w * 0.42);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ION 98.4%', w * 0.52, h * 0.62, w * 0.42);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#3A414A';
            ctx2d.fillRect(w * 0.52 + b * 34, h * 0.72, 24, 24);
        }
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_ion_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_ion_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 18, 48);
            ctx2d.lineTo(i * 44 - 40, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ION-09', w * 0.5, h * 0.62, w * 0.84);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HIGH FLUX ZONE', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 256, height: 256, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_armor) matByName.mat_ion_armor.color.set(p.armor);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_trim) matByName.mat_ion_trim.color.set(p.trim);
        if (matByName.mat_ion_machined) matByName.mat_ion_machined.color.set(p.machined);
        if (matByName.mat_ion_rotary_y) matByName.mat_ion_rotary_y.color.set(p.machined);
        if (matByName.mat_ion_rotary_z) matByName.mat_ion_rotary_z.color.set(p.machined);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_core_glow) {
            matByName.mat_ion_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ion_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_ion_core_glow, g, 1.65);
        }
    });

    // ---- 1. Static Foundation Base & Pedestal (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const baseOctGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.032 * S, { axis: 'y', bevelSegments: 2 }));
    const baseOct = markNamedPart(makeMesh('ion_base_plinth', baseOctGeo, matBase));
    baseOct.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseOct);
    baseOctGeo.dispose();

    const pedSeg = lodSeg(20, 12);
    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.12, 0.08 * S],
        [L.rPedestal, 0.16 * S],
        [L.rPedestal * 0.94, L.pedestalH - 0.10 * S],
        [L.rPedestal * 1.04, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.04, L.pedestalH],
        [0, L.pedestalH]
    ], pedSeg));
    const pedestal = markNamedPart(makeMesh('ion_pedestal_riser', pedestalGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.44 * S, 0.025 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.34 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const leg = makeMesh(`ion_outrigger_leg_${i + 1}`, legGeo, matArmor);
        leg.position.set(dx * 0.72 * S, L.baseH + 0.12 * S, dz * 0.72 * S);
        leg.rotation.y = ang;
        animGroup.add(leg);

        const pad = makeMesh(`ion_outrigger_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(dx * 0.92 * S, L.baseH * 0.5 + 0.02 * S, dz * 0.92 * S);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`ion_anchor_bolt_${i + 1}`, boltGeo, matMachined);
        bolt.position.set(dx * 0.94 * S, L.baseH * 0.5 + 0.055 * S, dz * 0.94 * S);
        animGroup.add(bolt);
    }
    legGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const consoleBayGeo = makeRecessedPanel(0.46 * S, 0.30 * S, 0.14 * S, 0.035 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' });
    const consoleBay = markNamedPart(makeMesh('ion_console_bay', consoleBayGeo, matArmor));
    consoleBay.position.set(0, L.baseH + 0.36 * S, L.rPedestal * 0.96);
    animGroup.add(consoleBay);
    consoleBayGeo.dispose();
    mountSurfaceDecal('ion_console_screen', consoleBay, matConsole, [0.36 * S, 0.20 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.04 * S,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.38 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ion_rear_radiator_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.11 * S, -L.rPedestal * 0.96);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.18 * S],
        [0.08 * S, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`ion_power_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.portX - 0.18 * S), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Asymmetric auxiliary capacitor unit on base deck (strictly below turretY for zero sweep clip)
    const capBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.30 * S, 0.024 * S, 2, 2.5));
    const capBox = markNamedPart(makeMesh('ion_aux_capacitor_box', capBoxGeo, matTrim));
    capBox.position.set(0.68 * S, L.baseH + 0.17 * S, 0.44 * S);
    animGroup.add(capBox);
    capBoxGeo.dispose();

    const dialHousingGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 14);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('ion_aux_dial_housing', dialHousingGeo, matMachined);
    dialHousing.position.set(0.68 * S, L.baseH + 0.22 * S, 0.59 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();
    mountSurfaceDecal('ion_aux_flux_dial', dialHousing, matDial, [0.155 * S, 0.155 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const auxBeacon = makeMesh('ion_aux_status_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
    auxBeacon.position.set(0.68 * S, L.baseH + 0.37 * S, 0.44 * S);
    animGroup.add(auxBeacon);

    // ---- 2. Rotating Azimuth Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rTurntable * 1.04, L.rTurntable * 0.94, 0.48),
        0.08 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('ion_slew_gear_ring', slewGearGeo, matRotaryY));
    slewGear.position.set(0, 0.04 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const turntableGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S],
        [L.rTurntable, 0.06 * S],
        [L.rTurntable, L.turntableH - 0.03 * S],
        [L.rTurntable * 0.92, L.turntableH],
        [0, L.turntableH]
    ], lodSeg(20, 14)));
    const turntable = markNamedPart(makeMesh('ion_turntable_deck', turntableGeo, matArmor));
    turretYaw.add(turntable);
    turntableGeo.dispose();

    // Rear counterweight capacitor bank (back_34 detail)
    const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.34 * S, 0.34 * S, 0.03 * S, 2, 2.5));
    const counterBox = markNamedPart(makeMesh('ion_rear_counterweight', counterGeo, matFrame));
    counterBox.position.set(0, L.turntableH + 0.16 * S, -0.46 * S);
    turretYaw.add(counterBox);
    counterGeo.dispose();
    mountSurfaceDecal('ion_rear_hazard_stencil', counterBox, matStencil, [0.34 * S, 0.24 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    const cellGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.30 * S],
        [0.085 * S, 0.34 * S],
        [0, 0.34 * S]
    ], lodSeg(14, 10));
    const cellGlowGeo = makeLatheProfile([
        [0, 0],
        [0.108 * S, 0],
        [0.108 * S, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const cell = makeMesh(`ion_energy_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matMachined);
        cell.position.set(sgn * 0.24 * S, L.turntableH + 0.31 * S, -0.48 * S);
        turretYaw.add(cell);

        const cellBand = makeMesh(`ion_cell_glow_band_${sgn > 0 ? 'l' : 'r'}`, cellGlowGeo, matGlow, false);
        cellBand.position.set(sgn * 0.24 * S, L.turntableH + 0.45 * S, -0.48 * S);
        turretYaw.add(cellBand);
    }
    cellGeo.dispose();
    cellGlowGeo.dispose();

    // Twin U-shaped trunnion yoke arms
    const yokeArmH = L.trunnionLocalY - L.turntableH + 0.12 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, yokeArmH, 0.30 * S, 0.026 * S, 2, 2.5));
    const bearingGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.15 * S, -0.10 * S],
        [0.15 * S, 0.07 * S],
        [0.11 * S, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`ion_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, L.turntableH + yokeArmH * 0.5 - 0.02 * S, 0);
        turretYaw.add(arm);

        const bearing = makeMesh(`ion_trunnion_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matMachined);
        bearing.rotation.z = -sgn * Math.PI * 0.5;
        bearing.position.set(sgn * (L.yokeHalfW + 0.03 * S), L.trunnionLocalY, 0);
        turretYaw.add(bearing);
    }
    yokeArmGeo.dispose();
    bearingGeo.dispose();

    // Asymmetric target-acquisition sensor pod on left (+X) yoke cheek
    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.5));
    const sensorPod = markNamedPart(makeMesh('ion_target_sensor_pod', sensorPodGeo, matTrim));
    sensorPod.position.set(L.yokeHalfW + 0.14 * S, L.trunnionLocalY - 0.18 * S, 0.06 * S);
    turretYaw.add(sensorPod);
    sensorPodGeo.dispose();

    const sensorBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 12);
    sensorBezelGeo.rotateX(Math.PI * 0.5);
    const sensorBezel = makeMesh('ion_sensor_optic_bezel', sensorBezelGeo, matMachined);
    sensorBezel.position.set(L.yokeHalfW + 0.14 * S, L.trunnionLocalY - 0.16 * S, 0.19 * S);
    turretYaw.add(sensorBezel);
    sensorBezelGeo.dispose();

    const sensorLens = makeMesh('ion_sensor_optic_lens', new THREE.SphereGeometry(0.054 * S, 12, 8), matLens, false);
    sensorLens.position.set(L.yokeHalfW + 0.14 * S, L.trunnionLocalY - 0.16 * S, 0.22 * S);
    turretYaw.add(sensorLens);

    // ---- 3. Elevating Parabolic Ion Dish (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const dishPitchOffset = makeOffsetGroup(barrelPitch, 'dish_pitch_offset', { rot: [-L.previewPitchRad, 0, 0] });

    // Cross-trunnion axle + rear dish hub
    const axleGeo = makeLatheProfile([[0, -L.yokeHalfW], [0.09 * S, -L.yokeHalfW], [0.09 * S, L.yokeHalfW], [0, L.yokeHalfW]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishPitchOffset.add(makeMesh('ion_trunnion_axle', axleGeo, matMachined));
    axleGeo.dispose();

    const rearHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.26 * S],
        [L.rHub * 0.84, -0.26 * S],
        [L.rHub, -0.18 * S],
        [L.rHub * 1.06, 0.06 * S],
        [L.rHub * 0.92, 0.12 * S],
        [0, 0.12 * S]
    ], lodSeg(18, 12)));
    rearHubGeo.rotateX(Math.PI * 0.5);
    const rearHub = markNamedPart(makeMesh('ion_dish_rear_hub', rearHubGeo, matFrame));
    dishPitchOffset.add(rearHub);
    rearHubGeo.dispose();

    // Sculpted parabolic dish bowl opening toward +Z (lathe +Y rotated +PI/2 on X -> +Z)
    const dishPts = [[0, -0.02 * S]];
    const dishSteps = 6;
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const rad = u * L.rDish;
        const yBack = -0.02 * S + (u * u) * L.dishDepth;
        dishPts.push([rad, yBack]);
    }
    dishPts.push([L.rDish + 0.022 * S, L.dishDepth + 0.045 * S]);
    dishPts.push([L.rDish - 0.032 * S, L.dishDepth + 0.055 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const u = i / dishSteps;
        const rad = u * (L.rDish - 0.032 * S);
        const yFront = 0.065 * S + (u * u) * (L.dishDepth - 0.02 * S);
        dishPts.push([rad, yFront]);
    }
    dishPts.push([0, 0.065 * S]);

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPts, lodSeg(26, 16)));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('ion_parabolic_dish', dishGeo, matArmor));
    dishMesh.position.set(0, 0, 0.08 * S);
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    // Inner glowing energy collector ring nestled inside the dish
    const collectorRingGeo = new THREE.TorusGeometry(L.rDish * 0.58, 0.022 * S, 8, lodSeg(24, 16));
    const collectorRing = makeMesh('ion_dish_collector_ring', collectorRingGeo, matGlow, false);
    collectorRing.position.set(0, 0, 0.08 * S + 0.065 * S + (0.58 * 0.58) * (L.dishDepth - 0.02 * S) + 0.012 * S);
    dishPitchOffset.add(collectorRing);
    collectorRingGeo.dispose();

    // Radial rear reinforcement ribs + front waveguide vanes (driven by ribCount)
    const rearRibGeo = makeRoundedBox(0.055 * S, L.rDish * 0.72, 0.095 * S, 0.012 * S, 1, 2.5);
    const vaneGeo = makeRoundedBox(0.030 * S, L.rDish * 0.62, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rMid = L.rDish * 0.52;
        const zBackMid = 0.08 * S + (0.52 * 0.52) * L.dishDepth - 0.02 * S;

        const rib = makeMesh(`ion_rear_rib_${i + 1}`, rearRibGeo, matFrame);
        rib.position.set(cosA * rMid, sinA * rMid, zBackMid);
        rib.rotation.z = ang - Math.PI * 0.5;
        rib.rotation.x = 0.34;
        dishPitchOffset.add(rib);

        const vane = makeMesh(`ion_waveguide_vane_${i + 1}`, vaneGeo, matMachined);
        vane.position.set(cosA * rMid, sinA * rMid, zBackMid + 0.095 * S);
        vane.rotation.z = ang - Math.PI * 0.5;
        vane.rotation.x = 0.32;
        dishPitchOffset.add(vane);
    }
    rearRibGeo.dispose();
    vaneGeo.dispose();

    // Optional outer armored emitter petals (structure boolean knob: hasShieldPetals)
    if (L.hasShieldPetals) {
        const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.24 * S, 0.022 * S, 2, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const petal = makeMesh(`ion_shield_petal_${i + 1}`, petalGeo, matTrim);
            const rPetal = L.rDish + 0.04 * S;
            petal.position.set(Math.cos(ang) * rPetal, Math.sin(ang) * rPetal, 0.08 * S + L.dishDepth + 0.07 * S);
            petal.rotation.z = ang - Math.PI * 0.5;
            petal.rotation.x = -0.24;
            dishPitchOffset.add(petal);
        }
        petalGeo.dispose();
    }

    // Stationary focusing collar + 3 tripod feed struts mounted to dishPitchOffset (zero detachment during recoil!)
    const focusCollarZ = 0.08 * S + L.dishDepth + 0.24 * S;
    const collarGeo = new THREE.TorusGeometry(0.14 * S, 0.028 * S, 8, lodSeg(18, 12));
    const focusCollar = markNamedPart(makeMesh('ion_focus_collar', collarGeo, matFrame));
    focusCollar.position.set(0, 0, focusCollarZ);
    dishPitchOffset.add(focusCollar);
    collarGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const pRim = [
            Math.cos(ang) * (L.rDish * 0.86),
            Math.sin(ang) * (L.rDish * 0.86),
            0.08 * S + L.dishDepth * 0.84
        ];
        const pCollar = [
            Math.cos(ang) * 0.135 * S,
            Math.sin(ang) * 0.135 * S,
            focusCollarZ
        ];
        makeStrutBetween(`ion_tripod_strut_${i + 1}`, pRim, pCollar, [0.026 * S, 0.020 * S], matMachined, {
            embed: 0.02 * S,
            radialSeg: 8,
            parent: dishPitchOffset
        });
    }

    // Twin coupled hydraulic elevation pistons bridging turntable -> dishPitchOffset (look_at_pair)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `ion_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * 0.26 * S, L.turntableH + 0.04 * S, 0.36 * S],
            dishPitchOffset,
            [sgn * 0.26 * S, -0.22 * S, 0.14 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matMachined },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    // ---- 4. Recoiling Ion Accelerator Spire & Energy Core (recoil_pivot -> core_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', dishPitchOffset, [0, 0, 0.14 * S], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.12 * S],
        [0.095 * S, 0.18 * S],
        [0.095 * S, L.emitterLen * 0.62],
        [0.115 * S, L.emitterLen * 0.68],
        [0.075 * S, L.emitterLen * 0.92],
        [0.060 * S, L.emitterLen],
        [0, L.emitterLen]
    ], lodSeg(16, 12)));
    spireGeo.rotateX(Math.PI * 0.5);
    const spireMesh = markNamedPart(makeMesh('ion_emitter_spire', spireGeo, matMachined));
    recoilPivot.add(spireMesh);
    spireGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.112 * S, 0.018 * S, 8, 16);
    for (let c = 0; c < 2; c++) {
        const coil = makeMesh(`ion_accelerator_coil_${c + 1}`, coilGeo, matTrim);
        coil.position.set(0, 0, 0.22 * S + c * 0.15 * S);
        recoilPivot.add(coil);
    }
    coilGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [0, 0, L.emitterLen + 0.04 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const crystalGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rCore, 0],
        [L.rCore * 0.72, 0.10 * S],
        [0, 0.16 * S]
    ], 8);
    crystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('ion_plasma_core', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', recoilPivot, [0, 0, L.emitterLen * 0.78], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const magRingGeo = new THREE.TorusGeometry(L.rRing, 0.020 * S, 8, lodSeg(20, 14));
    ringInnerPivot.add(markNamedPart(makeMesh('ion_containment_ring', magRingGeo, matRotaryZ)));
    magRingGeo.dispose();

    const nodeGeo = makeRoundedBox(0.046 * S, 0.046 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (let n = 0; n < 4; n++) {
        const ang = (n / 4) * Math.PI * 2;
        const node = makeMesh(`ion_containment_node_${n + 1}`, nodeGeo, matGlow, false);
        node.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
        ringInnerPivot.add(node);
    }
    nodeGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.emitterLen + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseOct, pedestal], { name: 'col_ion_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_ion_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_ion_dish', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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