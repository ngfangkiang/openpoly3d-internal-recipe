// Asset: mortar_tube | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mortar_tube',
    name: 'Tactical Mortar Tube',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_emplacement', 'vfx_muzzle'],
    sceneTags: ['mortar', 'artillery', 'military', 'tactical', 'turret', 'emplacement', 'bipod'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasOpticalSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Olive Mortar', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 1.0, hasBlastShield: true, hasOpticalSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Patrol Mortar', values: { colorway: 'desert_tan', accentColor: '', barrelLength: 0.85, hasBlastShield: false, hasOpticalSight: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Mortar', values: { colorway: 'arctic_slate', accentColor: '', barrelLength: 1.25, hasBlastShield: true, hasOpticalSight: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Fire Control', values: { colorway: 'olive_drab', accentColor: '#00E5FF', barrelLength: 1.05, hasBlastShield: true, hasOpticalSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Tube', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', barrelLength: 1.15, hasBlastShield: false, hasOpticalSight: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mortar_ammo_crate', 'sandbag_emplacement', 'field_radar_dish', 'tactical_rangefinder_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.85, 1.25, 1.0);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasOpticalSight = options.hasOpticalSight !== undefined ? Boolean(options.hasOpticalSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasBlastShield, hasOpticalSight, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { primary: '#4B5A42', gunmetal: '#323842', brass: '#D4A24C', rubber: '#262A32', shield: '#596A4E', glow: '#FF9E2C' },
        desert_tan: { primary: '#B39669', gunmetal: '#3D3934', brass: '#D9A74A', rubber: '#2E2A25', shield: '#C2A578', glow: '#FF9E2C' },
        arctic_slate: { primary: '#788996', gunmetal: '#2D3540', brass: '#B8C4D0', rubber: '#232830', shield: '#8B9CA8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = 0.92;
    const L = strictLayout({
        S,
        barrelLength,
        elevRad,
        rBase: 0.42 * S,
        baseH: 0.12 * S,
        slewY: 0.16 * S,
        breechY: 0.055 * S,
        breechZ: -0.14 * S,
        rBreech: 0.088 * S,
        rTube: 0.072 * S,
        rBore: 0.052 * S,
        rMuzzle: 0.094 * S,
        tubeLen: 1.18 * S * barrelLength,
        clampZ: 0.54 * S,
        recoilStroke: 0.12 * S,
        yokeY: 0.36 * S,
        yokeZ: 0.28 * S,
        footX: 0.44 * S,
        footZ: 0.44 * S,
        rWheel: 0.085 * S,
        hasBlastShield,
        hasOpticalSight
    });

    const matPrimary = makeMat('mat_mortar_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.66, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShield = makeMat('mat_mortar_shield', 'secondary_trim', {
        color: pal.shield, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matGunmetal = makeMat('mat_mortar_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTurntable = makeMat('mat_mortar_turntable', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWheel = makeMat('mat_mortar_wheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_mortar_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mortar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_mortar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mortar_primary) matByName.mat_mortar_primary.color.set(p.primary);
        if (matByName.mat_mortar_shield) matByName.mat_mortar_shield.color.set(p.shield);
        if (matByName.mat_mortar_gunmetal) matByName.mat_mortar_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_mortar_turntable) matByName.mat_mortar_turntable.color.set(p.gunmetal);
        if (matByName.mat_mortar_brass) matByName.mat_mortar_brass.color.set(p.brass);
        if (matByName.mat_mortar_wheel) matByName.mat_mortar_wheel.color.set(p.brass);
        if (matByName.mat_mortar_rubber) matByName.mat_mortar_rubber.color.set(p.rubber);
        if (matByName.mat_mortar_beacon) {
            matByName.mat_mortar_beacon.color.set(g);
            setDayEmissive(matByName.mat_mortar_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mortar_beacon, g, 1.55);
        }
    });

    // 1. Grounded Heavy Baseplate (animGroup)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.036 * S],
        [L.rBase * 0.90, L.baseH * 0.72],
        [L.rBase * 0.78, L.baseH],
        [0, L.baseH]
    ], 24));
    const baseplate = markNamedPart(makeMesh('mortar_baseplate', baseGeo, matPrimary));
    animGroup.add(baseplate);
    baseGeo.dispose();

    const baseRimGeo = makeLatheProfile([
        [L.rBase * 0.88, 0.004 * S],
        [L.rBase * 1.04, 0.004 * S],
        [L.rBase * 1.04, 0.030 * S],
        [L.rBase * 0.94, 0.044 * S],
        [L.rBase * 0.88, 0.044 * S]
    ], 24);
    const baseRim = makeMesh('mortar_baseplate_rim', baseRimGeo, matRubber);
    animGroup.add(baseRim);
    baseRimGeo.dispose();

    const ribGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.26 * S, 0.012 * S, 1, 2.5);
    const lugBoltGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`mortar_base_rib_${i + 1}`, ribGeo, matGunmetal);
        rib.position.set(Math.sin(ang) * L.rBase * 0.66, 0.064 * S, Math.cos(ang) * L.rBase * 0.66);
        rib.rotation.y = ang;
        animGroup.add(rib);

        const bolt = makeMesh(`mortar_base_bolt_${i + 1}`, lugBoltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * L.rBase * 0.86, 0.052 * S, Math.cos(ang) * L.rBase * 0.86);
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    ribGeo.dispose();
    lugBoltGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_mortar_compass', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 3;
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            const r0 = k % 3 === 0 ? r * 0.72 : r * 0.80;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('000', cx, cy - r * 0.58, 72);
        ctx2d.fillText('180', cx, cy + r * 0.58, 72);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('mortar_azimuth_ring_decal', baseplate, matCompassDecal, [L.rBase * 1.40, L.rBase * 1.40], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Turret Yaw Assembly (turret_yaw_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.048 * S],
        [L.rBase * 0.54, -0.048 * S],
        [L.rBase * 0.58, -0.014 * S],
        [L.rBase * 0.54, 0.022 * S],
        [0, 0.022 * S]
    ], 22);
    turretYaw.add(markNamedPart(makeMesh('mortar_slew_ring', slewRingGeo, matTurntable)));
    slewRingGeo.dispose();

    const socketCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S],
        [0.135 * S, -0.015 * S],
        [0.142 * S, 0.036 * S],
        [0.118 * S, 0.072 * S],
        [0.088 * S, 0.072 * S],
        [0.088 * S, 0.020 * S],
        [0, 0.020 * S]
    ], 18));
    const socketCup = markNamedPart(makeMesh('mortar_breech_socket', socketCupGeo, matGunmetal));
    socketCup.position.set(0, 0, L.breechZ);
    turretYaw.add(socketCup);
    socketCupGeo.dispose();

    const socketCollarGeo = makeLatheProfile([
        [0.112 * S, 0], [0.146 * S, 0], [0.146 * S, 0.024 * S], [0.112 * S, 0.024 * S]
    ], 18);
    const socketCollar = makeMesh('mortar_breech_collar', socketCollarGeo, matBrass);
    socketCollar.position.set(0, 0.042 * S, L.breechZ);
    turretYaw.add(socketCollar);
    socketCollarGeo.dispose();

    // Bipod Gearbox & Frame (mounted on turretYaw)
    const gearbox = markNamedPart(makeMesh('mortar_bipod_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.5)), matPrimary));
    gearbox.position.set(0, L.yokeY, L.yokeZ);
    turretYaw.add(gearbox);

    const matRangePlate = makeCanvasDecal('mat_mortar_range_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M-81 ELEV', w * 0.5, h * 0.34, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('45° - 85°', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('mortar_rear_range_plate', gearbox, matRangePlate, [0.17 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const legCollarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.16 * S, 0.014 * S, 2, 2.5));
    const footSoleGeo = makeRoundedBox(0.15 * S, 0.024 * S, 0.17 * S, 0.008 * S, 1, 2.6);
    const footY = -L.slewY + 0.036 * S;
    const midY = (L.yokeY + footY) * 0.48;
    const midZ = (L.yokeZ + L.footZ) * 0.50;

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const pTop = [sgn * 0.10 * S, L.yokeY - 0.03 * S, L.yokeZ];
        const pMid = [sgn * L.footX * 0.58, midY, midZ];
        const pFoot = [sgn * L.footX, footY, L.footZ];

        makeStrutBetween(`mortar_bipod_upper_${side}`, pTop, pMid, [0.034 * S, 0.030 * S], matPrimary, { embed: 0.02 * S, radialSeg: 10, parent: turretYaw });
        makeStrutBetween(`mortar_bipod_lower_${side}`, pMid, pFoot, [0.026 * S, 0.024 * S], matGunmetal, { embed: 0.02 * S, radialSeg: 10, parent: turretYaw });

        const collar = makeMesh(`mortar_bipod_collar_${side}`, legCollarGeo, matBrass);
        collar.position.set(pMid[0], pMid[1], pMid[2]);
        collar.rotation.z = sgn * 0.48;
        turretYaw.add(collar);

        const pad = makeMesh(`mortar_bipod_foot_${side}`, footPadGeo, matGunmetal);
        pad.position.set(pFoot[0], footY, pFoot[2]);
        turretYaw.add(pad);

        const sole = makeMesh(`mortar_bipod_sole_${side}`, footSoleGeo, matRubber);
        sole.position.set(pFoot[0], -L.slewY + 0.012 * S, pFoot[2]);
        turretYaw.add(sole);
    }
    legCollarGeo.dispose();
    footPadGeo.dispose();
    footSoleGeo.dispose();

    // Bipod Cross-Spreader Bridge
    makeStrutBetween('mortar_bipod_spreader', [-L.footX * 0.58, midY, midZ], [L.footX * 0.58, midY, midZ], 0.026 * S, matGunmetal, {
        embed: 0.02 * S, radialSeg: 10, parent: turretYaw
    });
    const spreaderHub = makeMesh('mortar_spreader_hub', makeRoundedBox(0.11 * S, 0.075 * S, 0.095 * S, 0.016 * S, 1, 2.5), matPrimary);
    spreaderHub.position.set(0, midY, midZ);
    turretYaw.add(spreaderHub);

    // Traverse Handwheel (rotor_pivot on right side of gearbox)
    const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [-0.155 * S, L.yokeY, L.yokeZ], {
        role: 'traverse_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.016 * S, 8, 16);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    wheelPivot.add(makeMesh('mortar_wheel_rim', wheelRimGeo, matWheel));
    wheelRimGeo.dispose();
    const wheelSpokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.9, 0.018 * S, 0.005 * S, 1, 2.5);
    const spA = makeMesh('mortar_wheel_spoke_1', wheelSpokeGeo, matGunmetal);
    const spB = makeMesh('mortar_wheel_spoke_2', wheelSpokeGeo, matGunmetal);
    spB.rotation.x = Math.PI * 0.5;
    wheelPivot.add(spA, spB);
    wheelSpokeGeo.dispose();
    const crankKnob = makeMesh('mortar_wheel_knob', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.055 * S], [0, 0.062 * S]], 10), matRubber);
    crankKnob.rotation.z = Math.PI * 0.5;
    crankKnob.position.set(-0.01 * S, L.rWheel * 0.85, 0);
    wheelPivot.add(crankKnob);

    // 3. Barrel Pitch & Recoil Assembly (barrel_pitch_pivot -> barrel_pitch_offset -> recoil_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.breechY, L.breechZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const barrelOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    // Stationary Cradle Clamp & Twin Buffer Cylinders (tube slides through on recoil)
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube * 1.04, -0.075 * S],
        [L.rTube * 1.48, -0.075 * S],
        [L.rTube * 1.54, -0.045 * S],
        [L.rTube * 1.54, 0.045 * S],
        [L.rTube * 1.48, 0.075 * S],
        [L.rTube * 1.04, 0.075 * S]
    ], 18));
    clampGeo.rotateX(Math.PI * 0.5);
    const clampCollar = markNamedPart(makeMesh('mortar_cradle_clamp', clampGeo, matPrimary));
    clampCollar.position.set(0, 0, L.clampZ);
    barrelOffset.add(clampCollar);
    clampGeo.dispose();

    const bufGeo = makeLatheProfile([
        [0, -0.14 * S], [0.032 * S, -0.14 * S], [0.032 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    bufGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const buf = makeMesh(`mortar_recoil_buffer_${sgn > 0 ? 'l' : 'r'}`, bufGeo, matBrass);
        buf.position.set(sgn * (L.rTube * 1.56), -0.015 * S, L.clampZ);
        barrelOffset.add(buf);
    }
    bufGeo.dispose();

    // Telescoping Hydraulic Elevation Actuator (bipod spreader -> barrel clamp underside)
    buildTelescopingPiston(
        'mortar_elev_piston',
        turretYaw, [0, midY + 0.02 * S, midZ],
        barrelOffset, [0, -L.rTube * 1.38, L.clampZ],
        [0.032 * S, 0.020 * S],
        { cylinder: matGunmetal, rod: matBrass },
        { embed: 0.018 * S, maxStrokeRatio: 1.85 }
    );

    // Recoil Prismatic Slide (recoil_pivot slides along local -Z down the bore axis)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Watertight Breech Ball & End Cap
    const breechGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.115 * S],
        [0.056 * S, -0.105 * S],
        [L.rBreech, -0.055 * S],
        [L.rBreech * 0.96, 0.025 * S],
        [L.rTube * 1.24, 0.068 * S],
        [L.rTube * 1.24, 0.145 * S],
        [0, 0.145 * S]
    ], 20));
    breechGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('mortar_breech_block', breechGeo, matGunmetal)));
    breechGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14);
    const lanyard = makeMesh('mortar_breech_lanyard_ring', lanyardGeo, matBrass);
    lanyard.position.set(0, -L.rTube * 1.25, 0.095 * S);
    recoilPivot.add(lanyard);
    lanyardGeo.dispose();

    // Main Watertight Mortar Tube with Deep Recessed Bore
    const boreBotZ = Math.max(0.24 * S, L.tubeLen - 0.34 * S);
    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.12 * S],
        [L.rTube * 1.18, 0.12 * S],
        [L.rTube * 1.14, 0.44 * S],
        [L.rTube, 0.48 * S],
        [L.rTube * 0.98, L.tubeLen - 0.08 * S],
        [L.rMuzzle, L.tubeLen - 0.06 * S],
        [L.rMuzzle, L.tubeLen - 0.012 * S],
        [L.rMuzzle * 0.88, L.tubeLen],
        [L.rBore, L.tubeLen],
        [L.rBore, boreBotZ],
        [0, boreBotZ]
    ], 24));
    tubeGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('mortar_main_tube', tubeGeo, matGunmetal)));
    tubeGeo.dispose();

    // Barrel Cooling Fins (6 ribs around lower breech section)
    const finGeo = makeLatheProfile([
        [L.rTube * 1.12, -0.012 * S],
        [L.rTube * 1.42, -0.008 * S],
        [L.rTube * 1.42, 0.008 * S],
        [L.rTube * 1.12, 0.012 * S]
    ], 20);
    finGeo.rotateX(Math.PI * 0.5);
    for (let f = 0; f < 6; f++) {
        const fin = makeMesh(`mortar_cooling_fin_${f + 1}`, finGeo, matPrimary);
        fin.position.set(0, 0, 0.175 * S + f * 0.044 * S);
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    // Muzzle Alignment Ring & Brass Collar
    const muzzleRingGeo = makeLatheProfile([
        [L.rTube * 0.96, 0],
        [L.rMuzzle * 1.04, 0],
        [L.rMuzzle * 1.04, 0.036 * S],
        [L.rTube * 0.96, 0.036 * S]
    ], 20);
    muzzleRingGeo.rotateX(Math.PI * 0.5);
    const muzzleRing = markNamedPart(makeMesh('mortar_muzzle_band', muzzleRingGeo, matBrass));
    muzzleRing.position.set(0, 0, L.tubeLen - 0.115 * S);
    recoilPivot.add(muzzleRing);
    muzzleRingGeo.dispose();

    // 4. Optional Structure: Curved Armored Blast Shield (hasBlastShield)
    if (L.hasBlastShield) {
        const shieldCenter = makeMesh('mortar_shield_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.034 * S, 0.010 * S, 2, 2.5)), matShield);
        shieldCenter.position.set(0, L.yokeY + 0.06 * S, L.yokeZ + 0.135 * S);
        shieldCenter.rotation.x = -0.22;
        turretYaw.add(shieldCenter);

        const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.34 * S, 0.030 * S, 0.65, 0.15, { segX: 8, segY: 6 }));
        const rivetGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`mortar_blast_shield_${side}`, wingGeo, matShield));
            wing.position.set(sgn * 0.21 * S, L.yokeY + 0.08 * S, L.yokeZ + 0.11 * S);
            wing.rotation.set(-0.22, sgn * 0.32, 0);
            turretYaw.add(wing);

            for (const ry of [-0.09, 0.09]) {
                const rv = makeMesh(`mortar_shield_rivet_${side}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                rv.position.set(sgn * 0.24 * S, L.yokeY + 0.08 * S + ry * S, L.yokeZ + 0.125 * S);
                turretYaw.add(rv);
            }
        }
        wingGeo.dispose();
        rivetGeo.dispose();

        const matShieldStencil = makeCanvasDecal('mat_mortar_shield_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.fillRect(16, h * 0.14, w - 32, 18);
            ctx2d.fillRect(16, h * 0.78, w - 32, 18);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('04', w * 0.5, h * 0.50, w - 48);
        }, { width: 256, height: 192 });
        mountSurfaceDecal('mortar_shield_stencil', shieldCenter, matShieldStencil, [0.19 * S, 0.14 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: turretYaw
        });
    }

    // 5. Optional Structure: Asymmetric Panoramic Optical Sight (hasOpticalSight)
    if (L.hasOpticalSight) {
        const sightArm = makeStrutBetween('mortar_sight_arm', [0.11 * S, L.yokeY + 0.03 * S, L.yokeZ], [0.22 * S, L.yokeY + 0.16 * S, L.yokeZ - 0.02 * S], 0.022 * S, matGunmetal, {
            embed: 0.015 * S, radialSeg: 8, parent: turretYaw
        });
        void sightArm;

        const sightDrumGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.068 * S], [0, 0.068 * S]], 14);
        const sightDrum = markNamedPart(makeMesh('mortar_sight_drum', sightDrumGeo, matBrass));
        sightDrum.position.set(0.22 * S, L.yokeY + 0.14 * S, L.yokeZ - 0.02 * S);
        turretYaw.add(sightDrum);
        sightDrumGeo.dispose();

        const opticTubeGeo = makeLatheProfile([
            [0, -0.075 * S], [0.036 * S, -0.075 * S], [0.044 * S, 0.045 * S],
            [0.052 * S, 0.065 * S], [0.052 * S, 0.095 * S], [0.038 * S, 0.095 * S],
            [0.038 * S, 0.065 * S], [0, 0.065 * S]
        ], 14);
        opticTubeGeo.rotateX(Math.PI * 0.5);
        const opticTube = markNamedPart(makeMesh('mortar_optical_sight', opticTubeGeo, matGunmetal));
        opticTube.position.set(0.22 * S, L.yokeY + 0.22 * S, L.yokeZ - 0.01 * S);
        turretYaw.add(opticTube);
        opticTubeGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
        const lens = makeMesh('mortar_sight_lens', lensGeo, matGlass, false);
        lens.scale.set(1, 1, 0.42);
        lens.position.set(0.22 * S, L.yokeY + 0.22 * S, L.yokeZ + 0.062 * S);
        turretYaw.add(lens);
        lensGeo.dispose();

        const beaconGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const beacon = makeMesh('mortar_sight_beacon', beaconGeo, matGlow, false);
        beacon.position.set(0.22 * S, L.yokeY + 0.275 * S, L.yokeZ - 0.01 * S);
        turretYaw.add(beacon);
        beaconGeo.dispose();
    } else {
        const indicator = makeMesh('mortar_status_led', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        indicator.position.set(0.08 * S, L.yokeY + 0.092 * S, L.yokeZ - 0.04 * S);
        turretYaw.add(indicator);
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.tubeLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', turretYaw, [0.22 * S, L.yokeY + 0.22 * S, L.yokeZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(baseplate, { name: 'col_mortar_baseplate', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearbox, { name: 'col_mortar_bipod', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_mortar_barrel', type: 'capsule', parentNode: barrelOffset, axis: 'z', layer: 'mechanism' });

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