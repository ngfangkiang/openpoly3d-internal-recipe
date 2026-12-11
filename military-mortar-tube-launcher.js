// Asset: military_mortar_tube_launcher | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Crew-served field mortar emplacement with slewing turntable, articulated bipod, telescoping elevation actuator, and recoil barrel.

export const meta = {
    id: 'military_mortar_tube_launcher',
    name: 'Mortar Tube Launcher',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_emplacement', 'vfx_muzzle'],
    sceneTags: ['mortar', 'launcher', 'artillery', 'military', 'tactical', 'turret', 'emplacement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.40, step: 0.05 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Olive Emplacement',
            values: { colorway: 'olive_tactical', accentColor: '', barrelLength: 1.15, hasBlastShield: true, hasAmmoRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Arctic Scout Mortar',
            values: { colorway: 'arctic_slate', accentColor: '', barrelLength: 0.90, hasBlastShield: false, hasAmmoRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Desert Siege Mortar',
            values: { colorway: 'desert_sand', accentColor: '', barrelLength: 1.40, hasBlastShield: true, hasAmmoRack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Optics Active',
            values: { colorway: 'olive_tactical', accentColor: '#00E5FF', barrelLength: 1.20, hasBlastShield: true, hasAmmoRack: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Cradle Desert Battery',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 1.05, hasBlastShield: false, hasAmmoRack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['military_ammo_supply_crate', 'military_sandbag_bunker_wall', 'military_field_radar_dish', 'military_tactical_rangefinder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_slate'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.90, 1.40, 1.15);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasAmmoRack = options.hasAmmoRack !== undefined ? Boolean(options.hasAmmoRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasBlastShield, hasAmmoRack, nightMode, scale: S });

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
        olive_tactical: { primary: '#4B5A42', trim: '#363D45', steel: '#A8B4C0', brass: '#D4A24C', base: '#2B3036', glow: '#00E5FF' },
        desert_sand: { primary: '#C2A378', trim: '#4A433B', steel: '#B2BCC6', brass: '#D6A448', base: '#34302C', glow: '#FF9E2C' },
        arctic_slate: { primary: '#8C9BA8', trim: '#343D48', steel: '#C8D3DC', brass: '#CFA052', base: '#252B33', glow: '#38D9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = (54 * Math.PI) / 180;
    const barrelLen = barrelLength * S;
    const collarDist = Math.min(barrelLen * 0.50, 0.58 * S);
    const trunnionY = 0.14 * S;
    const trunnionZ = -0.24 * S;
    const collarY = trunnionY + collarDist * Math.sin(elevRad);
    const collarZ = trunnionZ + collarDist * Math.cos(elevRad);

    const L = strictLayout({
        S,
        rBase: 0.56 * S,
        baseH: 0.10 * S,
        rSlew: 0.24 * S,
        slewY: 0.17 * S,
        rDeck: 0.44 * S,
        deckH: 0.06 * S,
        trunnionY,
        trunnionZ,
        elevRad,
        barrelLen,
        rBarrel: 0.082 * S,
        rMuzzle: 0.108 * S,
        collarDist,
        collarY,
        collarZ,
        recoilStroke: 0.13 * S,
        rWheel: 0.115 * S,
        rackX: -0.82 * S,
        rackZ: -0.18 * S,
        hasBlastShield,
        hasAmmoRack
    });

    const matPrimary = makeMat('mat_mortar_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.25, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_mortar_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_mortar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGearWheel = makeMat('mat_mortar_gear_wheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matBasePad = makeMat('mat_mortar_basepad', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBore = makeMat('mat_mortar_bore', 'secondary_trim', {
        color: '#16191E', roughness: 0.90, metalness: 0.05
    });
    const matGlass = makeMat('mat_mortar_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_mortar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mortar_primary) matByName.mat_mortar_primary.color.set(p.primary);
        if (matByName.mat_mortar_iron) matByName.mat_mortar_iron.color.set(p.trim);
        if (matByName.mat_mortar_steel) matByName.mat_mortar_steel.color.set(p.steel);
        if (matByName.mat_mortar_brass) matByName.mat_mortar_brass.color.set(p.brass);
        if (matByName.mat_mortar_gear_wheel) matByName.mat_mortar_gear_wheel.color.set(p.brass);
        if (matByName.mat_mortar_basepad) matByName.mat_mortar_basepad.color.set(p.base);
        if (matByName.mat_mortar_glow) {
            matByName.mat_mortar_glow.color.set(g);
            setDayEmissive(matByName.mat_mortar_glow, g, 0.28);
            setNightEmissive(matByName.mat_mortar_glow, g, 1.55);
        }
    });

    // 1. Static Ground Baseplate & Slewing Collar (animGroup)
    const basePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.045 * S],
        [L.rBase - 0.04 * S, L.baseH],
        [L.rSlew + 0.05 * S, L.baseH],
        [L.rSlew + 0.03 * S, L.slewY],
        [0, L.slewY]
    ], 24));
    const basePlate = markNamedPart(makeMesh('mortar_baseplate', basePlateGeo, matBasePad));
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    const spadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.22 * S, 0.016 * S, 2, 2.4));
    const anchorBoltGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.042 * S, 0.009 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const sx = Math.cos(ang);
        const sz = Math.sin(ang);
        const spade = makeMesh(`mortar_base_spade_${i + 1}`, spadeGeo, matDarkIron);
        spade.position.set(sx * (L.rBase - 0.02 * S), 0.042 * S, sz * (L.rBase - 0.02 * S));
        spade.rotation.y = Math.atan2(sx, sz);
        animGroup.add(spade);

        const bolt = makeMesh(`mortar_base_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(sx * (L.rBase - 0.06 * S), 0.088 * S, sz * (L.rBase - 0.06 * S));
        animGroup.add(bolt);
    }
    spadeGeo.dispose();
    anchorBoltGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew + 0.06 * S, 0],
        [L.rSlew + 0.06 * S, 0.05 * S],
        [L.rSlew + 0.02 * S, 0.07 * S],
        [0, 0.07 * S]
    ], 20);
    const slewRing = makeMesh('mortar_slew_collar', slewRingGeo, matDarkIron);
    slewRing.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    // 2. Rotating Turntable & Bipod Cradle (turret_yaw_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S],
        [L.rDeck, -0.015 * S],
        [L.rDeck, L.deckH * 0.65],
        [L.rDeck - 0.025 * S, L.deckH],
        [0, L.deckH]
    ], 24));
    const deckMesh = markNamedPart(makeMesh('mortar_turntable_deck', deckGeo, matPrimary));
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    const ribGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.34 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const ang = (r * Math.PI) * 0.5;
        const rib = makeMesh(`mortar_deck_rib_${r + 1}`, ribGeo, matDarkIron);
        rib.position.set(Math.sin(ang) * 0.24 * S, L.deckH + 0.01 * S, Math.cos(ang) * 0.24 * S);
        rib.rotation.y = ang;
        turretYaw.add(rib);
    }
    ribGeo.dispose();

    // Rear Breech Trunnion Housing
    const breechCup = markNamedPart(makeMesh('mortar_breech_socket', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.16 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matDarkIron));
    breechCup.position.set(0, L.deckH + 0.065 * S, L.trunnionZ);
    turretYaw.add(breechCup);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.14 * S, 0.16 * S, 0.012 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`mortar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matPrimary);
        cheek.position.set(sgn * 0.125 * S, L.trunnionY, L.trunnionZ);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Front Bipod Legs & Elevation Saddle
    const footPadGeo = makeRoundedBox(0.12 * S, 0.045 * S, 0.13 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * 0.29 * S;
        const fz = 0.24 * S;
        const footPad = makeMesh(`mortar_bipod_foot_${sgn > 0 ? 'l' : 'r'}`, footPadGeo, matDarkIron);
        footPad.position.set(fx, L.deckH + 0.015 * S, fz);
        turretYaw.add(footPad);

        makeStrutBetween(
            `mortar_bipod_leg_${sgn > 0 ? 'l' : 'r'}`,
            [fx, L.deckH + 0.025 * S, fz],
            [sgn * 0.115 * S, L.collarY - 0.06 * S, L.collarZ],
            [0.032 * S, 0.026 * S],
            matDarkIron,
            { embed: 0.02 * S, radialSeg: 10, parent: turretYaw }
        );
    }
    footPadGeo.dispose();

    // Bipod Cross-Brace
    const midLegY = (L.deckH + 0.025 * S + L.collarY - 0.06 * S) * 0.5;
    const midLegZ = (0.24 * S + L.collarZ) * 0.5;
    makeStrutBetween(
        'mortar_bipod_crossbar',
        [-0.20 * S, midLegY, midLegZ],
        [0.20 * S, midLegY, midLegZ],
        [0.020 * S, 0.020 * S],
        matSteel,
        { embed: 0.015 * S, radialSeg: 8, parent: turretYaw }
    );

    // Elevation Gearbox & Shock-Absorber Yoke
    const gearbox = markNamedPart(makeMesh('mortar_elevation_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.16 * S, 0.022 * S, 2, 2.45)), matPrimary));
    gearbox.position.set(0, L.collarY - 0.075 * S, L.collarZ + 0.015 * S);
    turretYaw.add(gearbox);

    const bufferGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.034 * S, -0.09 * S],
        [0.038 * S, -0.06 * S],
        [0.038 * S, 0.06 * S],
        [0.026 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const buf = makeMesh(`mortar_recoil_buffer_${sgn > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
        buf.position.set(sgn * 0.115 * S, L.collarY - 0.015 * S, L.collarZ - 0.02 * S);
        buf.rotation.x = Math.PI * 0.5 - L.elevRad;
        turretYaw.add(buf);
    }
    bufferGeo.dispose();

    // Traverse / Elevation Geared Handwheel (gear_pivot with radial_x AO)
    const wheelPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.19 * S, L.collarY - 0.075 * S, L.collarZ + 0.015 * S], {
        role: 'elevation_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rWheel, L.rWheel * 0.78, 0.45), 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    wheelPivot.add(markNamedPart(makeMesh('mortar_elevation_gear', cogGeo, matGearWheel)));
    cogGeo.dispose();
    const wheelAxle = makeMesh('mortar_wheel_axle', makeRoundedBox(0.09 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.5), matDarkIron);
    wheelAxle.position.set(0.035 * S, 0, 0);
    const crankHandle = makeMesh('mortar_crank_handle', makeRoundedBox(0.068 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matDarkIron);
    crankHandle.position.set(-0.045 * S, L.rWheel * 0.68, 0);
    wheelPivot.add(wheelAxle, crankHandle);

    // Asymmetric Optical Mortar Sight Unit (+X Left Side of Gearbox)
    const sightArm = makeMesh('mortar_sight_bracket', makeRoundedBox(0.11 * S, 0.055 * S, 0.065 * S, 0.010 * S, 1, 2.5), matDarkIron);
    sightArm.position.set(0.17 * S, L.collarY - 0.045 * S, L.collarZ + 0.015 * S);
    turretYaw.add(sightArm);

    const sightBox = markNamedPart(makeMesh('mortar_optical_sight', bakeConvexEdgeHighlight(makeRecessedPanel(0.13 * S, 0.14 * S, 0.16 * S, 0.022 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' })), matDarkIron));
    sightBox.position.set(0.24 * S, L.collarY + 0.015 * S, L.collarZ + 0.025 * S);
    turretYaw.add(sightBox);

    const sightLens = makeMesh('mortar_sight_lens', makeRoundedBox(0.078 * S, 0.082 * S, 0.018 * S, 0.006 * S, 1, 2.4), matGlass, false);
    sightLens.position.set(0.24 * S, L.collarY + 0.015 * S, L.collarZ + 0.092 * S);
    turretYaw.add(sightLens);

    const sightLed = makeMesh('mortar_sight_led', makeRoundedBox(0.028 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
    sightLed.position.set(0.24 * S, L.collarY + 0.090 * S, L.collarZ + 0.045 * S);
    turretYaw.add(sightLed);

    // Circular Clinometer Dial Decal on +X face of Sight Unit
    const matClinometer = makeCanvasDecal('mat_mortar_clinometer', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            ctx2d.strokeStyle = t % 3 === 0 ? glowHex : '#9AA6B4';
            ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('54°', cx, cy + h * 0.26, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('mortar_clinometer_dial', sightBox, matClinometer, [0.105 * S, 0.105 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    const dialBezelGeo = new THREE.TorusGeometry(0.056 * S, 0.009 * S, 8, 16);
    dialBezelGeo.rotateY(Math.PI * 0.5);
    const dialBezel = makeMesh('mortar_clinometer_bezel', dialBezelGeo, matBrass);
    dialBezel.position.set(0.24 * S + 0.068 * S, L.collarY + 0.015 * S, L.collarZ + 0.025 * S);
    turretYaw.add(dialBezel);
    dialBezelGeo.dispose();

    // 3. Elevating Mortar Barrel Tube (barrel_pitch_pivot -> barrel_pitch_offset -> recoil_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 18] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Hero Mortar Tube Lathe Profile (watertight along +Y, then rotated to +Z)
    const tubePairs = [
        [0, -0.11 * S],
        [0.058 * S, -0.11 * S],
        [0.098 * S, -0.06 * S],
        [0.106 * S, 0.04 * S],
        [0.096 * S, 0.08 * S]
    ];
    const finStart = 0.12 * S;
    const finStep = 0.058 * S;
    for (let f = 0; f < 5; f++) {
        const fy = finStart + f * finStep;
        tubePairs.push([L.rBarrel + 0.006 * S, fy]);
        tubePairs.push([L.rBarrel + 0.024 * S, fy + 0.008 * S]);
        tubePairs.push([L.rBarrel + 0.024 * S, fy + 0.026 * S]);
        tubePairs.push([L.rBarrel + 0.006 * S, fy + 0.034 * S]);
    }
    tubePairs.push(
        [L.rBarrel, 0.44 * S],
        [L.rBarrel, L.barrelLen - 0.14 * S],
        [L.rMuzzle, L.barrelLen - 0.11 * S],
        [L.rMuzzle, L.barrelLen - 0.02 * S],
        [L.rMuzzle - 0.012 * S, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen - 0.08 * S],
        [0, L.barrelLen - 0.08 * S]
    );
    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(tubePairs, 20));
    tubeGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('mortar_launch_tube', tubeGeo, matSteel));
    recoilPivot.add(barrelMesh);
    tubeGeo.dispose();

    // Dark Bore Cavity Cap inside Muzzle
    const boreGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.70, 0],
        [L.rBarrel * 0.70, 0.07 * S],
        [0, 0.07 * S]
    ], 14);
    boreGeo.rotateX(Math.PI * 0.5);
    const boreMesh = makeMesh('mortar_muzzle_bore', boreGeo, matBore, false);
    boreMesh.position.set(0, 0, L.barrelLen - 0.078 * S);
    recoilPivot.add(boreMesh);
    boreGeo.dispose();

    // Breech Locking Cap & Brass Collar Band
    const breechKnobGeo = makeLatheProfile([
        [0, -0.155 * S],
        [0.036 * S, -0.155 * S],
        [0.044 * S, -0.105 * S],
        [0, -0.105 * S]
    ], 12);
    breechKnobGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('mortar_breech_knob', breechKnobGeo, matBrass));
    breechKnobGeo.dispose();

    const clampBandGeo = makeRoundedBox(0.215 * S, 0.205 * S, 0.11 * S, 0.026 * S, 2, 2.5);
    const clampBand = makeMesh('mortar_cradle_clamp', clampBandGeo, matDarkIron);
    clampBand.position.set(0, 0, L.collarDist);
    barrelPitchOffset.add(clampBand);
    clampBandGeo.dispose();

    // Twin Side Barrel Rails
    const railGeo = makeRoundedBox(0.024 * S, 0.032 * S, L.barrelLen * 0.42, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`mortar_barrel_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkIron);
        rail.position.set(sgn * (L.rBarrel + 0.010 * S), 0, L.barrelLen * 0.54);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    // Localized Bore-Temp Status Strip on Clamp Band
    const statusStrip = makeMesh('mortar_clamp_status_led', makeRoundedBox(0.075 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4), matGlow, false);
    statusStrip.position.set(0, L.rBarrel + 0.024 * S, L.collarDist);
    barrelPitchOffset.add(statusStrip);

    // Telescoping Hydraulic Elevation Piston (Turntable Front -> Barrel Cradle Clamp)
    buildTelescopingPiston(
        'mortar_elev_piston',
        turretYaw,
        [0, L.deckH + 0.02 * S, 0.34 * S],
        barrelPitchOffset,
        [0, -L.rBarrel - 0.018 * S, L.collarDist],
        [0.034 * S, 0.021 * S],
        { cylinder: matDarkIron, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.55 }
    );

    // Tactical Stencil Decal
    const matStencil = makeCanvasDecal('mat_mortar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.78)';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M-81', w * 0.5, h * 0.58, w - 96);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ARTILLERY UNIT 04', w * 0.5, h * 0.80, w - 96);
    }, { width: 512, height: 256, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: '#000000', nightEmissiveIntensity: 0 });

    // 4. Optional Armored Blast Shield (hasBlastShield)
    if (L.hasBlastShield) {
        const shieldZ = L.collarZ + 0.14 * S;
        const shieldBaseY = L.deckH + 0.08 * S;
        const shieldH = 0.56 * S;
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.14 * S, 0],
            [0.14 * S, 0],
            [0.11 * S, shieldH],
            [-0.14 * S, shieldH - 0.05 * S]
        ], 0.042 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }));

        const shieldBoltGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        let shieldWingL = null;
        for (const sgn of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`mortar_blast_shield_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matPrimary));
            wing.position.set(sgn * 0.26 * S, shieldBaseY, shieldZ);
            wing.rotation.y = -sgn * 0.22;
            turretYaw.add(wing);
            if (sgn > 0) shieldWingL = wing;

            makeStrutBetween(
                `mortar_shield_stay_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.26 * S, L.deckH + 0.02 * S, 0.24 * S],
                [sgn * 0.24 * S, shieldBaseY + 0.22 * S, shieldZ - 0.02 * S],
                [0.020 * S, 0.018 * S],
                matDarkIron,
                { embed: 0.018 * S, radialSeg: 8, parent: turretYaw }
            );

            for (const by of [0.10 * S, shieldH - 0.12 * S]) {
                const sb = makeMesh(`mortar_shield_bolt_${sgn > 0 ? 'l' : 'r'}_${by > 0.2 * S ? 't' : 'b'}`, shieldBoltGeo, matBrass);
                sb.position.set(sgn * 0.30 * S, shieldBaseY + by, shieldZ + 0.025 * S);
                turretYaw.add(sb);
            }
        }
        wingGeo.dispose();
        shieldBoltGeo.dispose();

        const apron = makeMesh('mortar_shield_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.046 * S, 0.010 * S, 2, 2.4)), matDarkIron);
        apron.position.set(0, shieldBaseY + 0.12 * S, shieldZ + 0.03 * S);
        turretYaw.add(apron);

        if (shieldWingL) {
            mountSurfaceDecal('mortar_shield_stencil', shieldWingL, matStencil, [0.22 * S, 0.11 * S], {
                face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: turretYaw
            });
        }
    } else {
        mountSurfaceDecal('mortar_gearbox_stencil', gearbox, matStencil, [0.20 * S, 0.10 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: turretYaw
        });
    }

    // 5. Optional Side Ammo Ready-Rack (hasAmmoRack, strictly outside 360-deg turret sweep cylinder)
    if (L.hasAmmoRack) {
        const outrigger = makeMesh('mortar_ammo_outrigger', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.048 * S, 0.38 * S, 0.012 * S, 2, 2.4)), matBasePad);
        outrigger.position.set(-0.62 * S, 0.024 * S, L.rackZ);
        animGroup.add(outrigger);

        const crate = markNamedPart(makeMesh('mortar_ammo_crate', bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.28 * S, 0.42 * S, 0.032 * S, 0.055 * S, 0.014 * S, { upAxis: '+y' })), matPrimary));
        crate.position.set(L.rackX, 0.042 * S + 0.14 * S, L.rackZ);
        animGroup.add(crate);

        const claspGeo = makeRoundedBox(0.024 * S, 0.075 * S, 0.048 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-0.11 * S, 0.11 * S]) {
            const clasp = makeMesh(`mortar_crate_clasp_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
            clasp.position.set(L.rackX - 0.165 * S, 0.24 * S, L.rackZ + sz);
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.026 * S, 0.06 * S],
            [0.018 * S, 0.11 * S],
            [0.044 * S, 0.19 * S],
            [0.046 * S, 0.28 * S],
            [0.028 * S, 0.36 * S],
            [0.014 * S, 0.40 * S],
            [0, 0.41 * S]
        ], 14));
        const fuzeGeo = makeLatheProfile([
            [0, 0.39 * S],
            [0.016 * S, 0.39 * S],
            [0.010 * S, 0.43 * S],
            [0, 0.435 * S]
        ], 10);
        for (let idx = 0; idx < 3; idx++) {
            const sz = L.rackZ + (idx - 1) * 0.115 * S;
            const shell = makeMesh(`mortar_ready_shell_${idx + 1}`, shellGeo, matDarkIron);
            shell.position.set(L.rackX, 0.22 * S, sz);
            const fuze = makeMesh(`mortar_shell_fuze_${idx + 1}`, fuzeGeo, matBrass);
            fuze.position.set(L.rackX, 0.22 * S, sz);
            animGroup.add(shell, fuze);
        }
        shellGeo.dispose();
        fuzeGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(basePlate, { name: 'col_mortar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_mortar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_mortar_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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