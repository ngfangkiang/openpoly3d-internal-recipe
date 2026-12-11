// Asset: vertical_combat_foregrip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Modular tactical vertical combat foregrip with CNC Picatinny QD clamp,
// recessed pressure switch, optional side laser illuminator pod, and deployable stabilizer bipod.

export const meta = {
    id: 'vertical_combat_foregrip',
    name: 'Vertical Combat Foregrip',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rail_attachment', 'energy_core'],
    sceneTags: ['weapon', 'foregrip', 'tactical', 'military', 'scifi', 'attachment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_matte', options: ['tactical_matte', 'fde_desert', 'od_ranger', 'cyber_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.17, max: 0.30, step: 0.03 },
        railClampLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        attachmentConfig: { type: 'select', group: 'structure', default: 'full_tactical', options: ['stubby_clean', 'laser_pod', 'bipod_grip', 'full_tactical'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Combat Grip', values: { finish: 'tactical_matte', accentColor: '', gripLength: 0.24, railClampLength: 0.22, attachmentConfig: 'full_tactical', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stubby CQB Foregrip', values: { finish: 'fde_desert', accentColor: '', gripLength: 0.17, railClampLength: 0.16, attachmentConfig: 'stubby_clean', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Bipod Foregrip', values: { finish: 'od_ranger', accentColor: '', gripLength: 0.30, railClampLength: 0.28, attachmentConfig: 'bipod_grip', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Laser Grip', values: { finish: 'cyber_titanium', accentColor: '#00E5FF', gripLength: 0.24, railClampLength: 0.22, attachmentConfig: 'laser_pod', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Barricade Grip', values: { finish: 'fde_desert', accentColor: '#FF9E2C', gripLength: 0.20, railClampLength: 0.25, attachmentConfig: 'laser_pod', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'holo_reflex_optic', 'modular_suppressor_can', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_matte', 'fde_desert', 'od_ranger', 'cyber_titanium'], 'tactical_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripLength = clamp(options.gripLength, 0.17, 0.30, 0.24);
    const railClampLength = clamp(options.railClampLength, 0.16, 0.28, 0.22);
    const attachmentConfig = pick(options.attachmentConfig, ['stubby_clean', 'laser_pod', 'bipod_grip', 'full_tactical'], 'full_tactical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, gripLength, railClampLength, attachmentConfig, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        tactical_matte: { body: '#3B424C', grip: '#252930', metal: '#586270', hardware: '#2D323B', brass: '#D4A24C', glow: '#00E5FF' },
        fde_desert: { body: '#A88E68', grip: '#4A3F32', metal: '#6E604C', hardware: '#36332E', brass: '#D4A24C', glow: '#FF9E2C' },
        od_ranger: { body: '#4D5E47', grip: '#2B3129', metal: '#5A6658', hardware: '#2E3330', brass: '#C99B48', glow: '#56E372' },
        cyber_titanium: { body: '#7C8896', grip: '#282E38', metal: '#B8C4D0', hardware: '#3A414A', brass: '#D8AB54', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_matte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLaserPod = attachmentConfig === 'laser_pod' || attachmentConfig === 'full_tactical';
    const hasBipod = attachmentConfig === 'bipod_grip' || attachmentConfig === 'full_tactical';

    const L = strictLayout({
        S,
        gripLen: gripLength * S,
        gripBotY: -gripLength * 0.52 * S,
        gripTopY: gripLength * 0.48 * S,
        rGrip: 0.036 * S,
        rNeck: 0.031 * S,
        rPommel: 0.043 * S,
        railLen: railClampLength * S,
        railW: 0.094 * S,
        railH: 0.068 * S,
        railCenterY: gripLength * 0.48 * S + 0.052 * S,
        pommelY: -gripLength * 0.52 * S - 0.022 * S,
        rBolt: 0.011 * S,
        rPod: 0.024 * S,
        rLens: 0.014 * S,
        rDial: 0.009 * S,
        hasLaserPod,
        hasBipod
    });

    const matBody = makeMat('mat_fg_body', 'primary_surface', {
        color: pal.body, roughness: 0.50, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_fg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_fg_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHardware = makeMat('mat_fg_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_fg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLens = makeMat('mat_fg_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_fg_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_matte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fg_body) matByName.mat_fg_body.color.set(p.body);
        if (matByName.mat_fg_grip) matByName.mat_fg_grip.color.set(p.grip);
        if (matByName.mat_fg_metal) matByName.mat_fg_metal.color.set(p.metal);
        if (matByName.mat_fg_hardware) matByName.mat_fg_hardware.color.set(p.hardware);
        if (matByName.mat_fg_brass) matByName.mat_fg_brass.color.set(p.brass);
        if (matByName.mat_fg_core) {
            matByName.mat_fg_core.color.set(g);
            setDayEmissive(matByName.mat_fg_core, g, 0.38);
            setNightEmissive(matByName.mat_fg_core, g, 1.50);
        }
    });

    // 1. Primary sculpted ergonomic vertical grip shaft (watertight lathe)
    const shaftY0 = L.gripBotY - 0.012 * S;
    const shaftY1 = L.gripTopY + 0.018 * S;
    const shaftH = shaftY1 - shaftY0;
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rGrip * 0.92, shaftY0],
        [L.rGrip * 1.04, shaftY0 + shaftH * 0.12],
        [L.rGrip * 0.98, shaftY0 + shaftH * 0.32],
        [L.rGrip * 1.08, shaftY0 + shaftH * 0.54],
        [L.rGrip * 0.94, shaftY0 + shaftH * 0.78],
        [L.rNeck * 1.05, shaftY0 + shaftH * 0.92],
        [L.rNeck * 0.98, shaftY1],
        [0, shaftY1]
    ], 18, [0.92, 1.0, 1.12]);
    const shaftMesh = markNamedPart(makeMesh('grip_core_shaft', shaftGeo, matBody));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Knurled overmold rubber grip sleeve
    const sleeveY0 = L.gripBotY + 0.018 * S;
    const sleeveY1 = L.gripTopY - 0.020 * S;
    const sleeveH = sleeveY1 - sleeveY0;
    const sleeveGeo = makeLatheProfile([
        [0, sleeveY0],
        [L.rGrip * 0.96, sleeveY0],
        [L.rGrip * 1.14, sleeveY0 + sleeveH * 0.12],
        [L.rGrip * 1.10, sleeveY0 + sleeveH * 0.36],
        [L.rGrip * 1.18, sleeveY0 + sleeveH * 0.56],
        [L.rGrip * 1.12, sleeveY0 + sleeveH * 0.86],
        [L.rGrip * 0.96, sleeveY1],
        [0, sleeveY1]
    ], 18, [0.94, 1.0, 1.10]);
    const sleeveMesh = markNamedPart(makeMesh('grip_knurled_sleeve', sleeveGeo, matGrip));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // Sculpted front finger-groove ribs (+Z)
    for (let i = 0; i < 3; i++) {
        const t = (i + 0.5) / 3;
        const ry = sleeveY0 + sleeveH * (0.14 + t * 0.44);
        const ridgeGeo = makeRoundedBox(L.rGrip * 1.38, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4);
        const ridge = makeMesh(`grip_finger_ridge_${i}`, ridgeGeo, matBody);
        ridge.position.set(0, ry, L.rGrip * 1.08);
        animGroup.add(ridge);
        ridgeGeo.dispose();
    }

    // Rear contoured palm-swell backstrap (-Z) for rich back_34 silhouette
    const backstrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 1.08, sleeveH * 0.86, 0.026 * S, 0.008 * S, 2, 2.5, 0.88), 0.10);
    const backstrap = markNamedPart(makeMesh('grip_backstrap_spine', backstrapGeo, matBody));
    backstrap.position.set(0, (sleeveY0 + sleeveY1) * 0.5, -L.rGrip * 1.04);
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    // Recessed front pressure-switch bay (+Z upper grip)
    const switchY = sleeveY1 - 0.036 * S;
    const switchBayGeo = makeRecessedPanel(0.034 * S, 0.068 * S, 0.018 * S, 0.005 * S, 0.007 * S, 0.0025 * S, { face: '+z' });
    const switchBay = markNamedPart(makeMesh('grip_pressure_bay', switchBayGeo, matHardware));
    switchBay.position.set(0, switchY, L.rGrip * 1.08);
    animGroup.add(switchBay);
    switchBayGeo.dispose();

    const padGeo = makeRoundedBox(0.020 * S, 0.050 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    const switchPad = makeMesh('grip_pressure_pad', padGeo, matGrip);
    switchPad.position.set(0, switchY, L.rGrip * 1.15);
    animGroup.add(switchPad);
    padGeo.dispose();

    // 2. Upper neck transition collar + side lightening recesses
    const neckY = L.gripTopY + 0.016 * S;
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.82, 0.044 * S, L.railLen * 0.54, 0.010 * S, 2, 2.5, 1.12), 0.12);
    const neckCollar = markNamedPart(makeMesh('grip_neck_collar', neckGeo, matHardware));
    neckCollar.position.set(0, neckY, 0);
    animGroup.add(neckCollar);
    neckGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, 0.022 * S, L.railLen * 0.30, 0.004 * S, 0.005 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`grip_neck_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * (L.railW * 0.38), neckY, 0);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // 3. CNC Picatinny rail clamp housing, twin dovetail jaws & recoil cross-lugs
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railLen, 0.012 * S, 2, 2.55), 0.14);
    const clampMesh = markNamedPart(makeMesh('rail_clamp_body', clampGeo, matMetal));
    clampMesh.position.set(0, L.railCenterY, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const jawTopY = L.railCenterY + L.railH * 0.50;
    for (const sx of [-1, 1]) {
        const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.27, 0.030 * S, L.railLen * 0.94, 0.006 * S, 2, 2.5), 0.12);
        const jaw = makeMesh(`rail_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matBody);
        jaw.position.set(sx * (L.railW * 0.33), jawTopY + 0.006 * S, 0);
        animGroup.add(jaw);
        jawGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const lz = (i - 1) * (L.railLen * 0.28);
        const lugGeo = makeRoundedBox(L.railW * 0.44, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.5);
        const lug = makeMesh(`rail_cross_lug_${i}`, lugGeo, matHardware);
        lug.position.set(0, jawTopY + 0.002 * S, lz);
        animGroup.add(lug);
        lugGeo.dispose();
    }

    // Forward serrated barricade stop / handstop spur (+Z)
    const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0.026 * S],
        [0.042 * S, 0.022 * S],
        [0.056 * S, 0.004 * S],
        [0.044 * S, -0.006 * S],
        [0.052 * S, -0.020 * S],
        [0.036 * S, -0.038 * S],
        [0.008 * S, -0.046 * S],
        [-0.016 * S, -0.022 * S]
    ], L.railW * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const stopMesh = markNamedPart(makeMesh('barricade_stop_front', stopGeo, matHardware));
    stopMesh.position.set(0, L.railCenterY - 0.008 * S, L.railLen * 0.50);
    animGroup.add(stopMesh);
    stopGeo.dispose();

    // Rear swept thumb-rest / palm hood (-Z)
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.024 * S],
        [-0.034 * S, 0.020 * S],
        [-0.046 * S, 0.002 * S],
        [-0.032 * S, -0.024 * S],
        [0.014 * S, -0.028 * S]
    ], L.railW * 0.74, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const hoodMesh = markNamedPart(makeMesh('palm_hood_rear', hoodGeo, matBody));
    hoodMesh.position.set(0, L.railCenterY - 0.006 * S, -L.railLen * 0.50);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Twin oversized CNC hex cross-bolts on +X rail cheek
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.78, 0], [L.rBolt * 0.78, 0.008 * S],
        [L.rBolt * 1.15, 0.009 * S], [L.rBolt * 1.15, 0.018 * S],
        [L.rBolt * 0.85, 0.022 * S], [0, 0.022 * S]
    ], 6);
    for (let i = 0; i < 2; i++) {
        const bz = (i === 0 ? -1 : 1) * (L.railLen * 0.35);
        const bolt = makeMesh(`clamp_bolt_${i}`, boltGeo, matHardware);
        bolt.position.set(L.railW * 0.44, L.railCenterY, bz);
        bolt.rotation.z = -Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Asymmetric Quick-Detach (QD) throw lever on -X rail cheek
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [-L.railW * 0.48, L.railCenterY, L.railLen * 0.22], {
        role: 'qd_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const qdOffset = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, -0.14, 0] });
    const qdArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, L.railLen * 0.62, 0.006 * S, 2, 2.4), 0.12);
    const qdArm = makeMesh('qd_lever_arm', qdArmGeo, matHardware);
    qdArm.position.set(-0.008 * S, 0, -L.railLen * 0.26);
    qdOffset.add(qdArm);
    qdArmGeo.dispose();

    const qdLatchGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    const qdLatch = makeMesh('qd_lever_latch', qdLatchGeo, matBrass);
    qdLatch.position.set(-0.014 * S, 0, -L.railLen * 0.46);
    qdOffset.add(qdLatch);
    qdLatchGeo.dispose();

    // 512px tactical spec stencil decal on unobstructed center of +X rail cheek
    const decalMat = makeCanvasDecal('mat_fg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(28, 33, 40, 0.90)';
        ctx2d.fillRect(16, 24, w - 32, h - 48);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 32, w - 48, h - 64);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VFG-04', w * 0.5, h * 0.39, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('MIL-STD-1913', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.25 });
    mountSurfaceDecal('rail_stencil_decal', clampMesh, decalMat, [L.railLen * 0.46, L.railH * 0.56], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Watertight bottom battery-storage pommel cap + lanyard lug
    const pommelGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rPommel * 0.72, -0.022 * S],
        [L.rPommel * 0.96, -0.012 * S],
        [L.rPommel * 1.04, 0.004 * S],
        [L.rPommel * 0.94, 0.020 * S],
        [L.rGrip * 0.94, 0.026 * S],
        [0, 0.026 * S]
    ], 18, [0.95, 1.0, 1.08]);
    const pommelMesh = markNamedPart(makeMesh('pommel_storage_cap', pommelGeo, matMetal));
    pommelMesh.position.set(0, L.pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const lugRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const lanyardLug = makeMesh('pommel_lanyard_lug', lugRingGeo, matHardware);
    lanyardLug.position.set(0, L.pommelY - 0.004 * S, -L.rPommel * 0.96);
    lanyardLug.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardLug);
    lugRingGeo.dispose();

    // 5. Energy core status diode under mandatory core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.railCenterY + 0.004 * S, L.railLen * 0.50 + 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    corePivot.add(makeMesh('status_core_diode', diodeGeo, matCore, false));
    diodeGeo.dispose();

    // 6. Optional Side Tactical Laser / Illuminator Pod (+X)
    let muzzlePos = [0, L.railCenterY, L.railLen * 0.50 + 0.060 * S];
    if (L.hasLaserPod) {
        const podX = L.railW * 0.76;
        const podY = neckY + 0.006 * S;
        const podZ = 0.018 * S;
        const podLen = 0.132 * S;

        const bracketGeo = makeRoundedBox(L.railW * 0.44, 0.028 * S, 0.056 * S, 0.006 * S, 2, 2.5);
        const bracket = makeMesh('laser_pod_bracket', bracketGeo, matHardware);
        bracket.position.set(L.railW * 0.48, podY, podZ - 0.010 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 2.1, L.rPod * 1.95, podLen, 0.009 * S, 2, 2.55), 0.12);
        const podMesh = markNamedPart(makeMesh('laser_pod_housing', podGeo, matBody));
        podMesh.position.set(podX, podY, podZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.88, 0], [L.rPod * 0.88, 0.016 * S],
            [L.rPod * 0.72, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const bezel = makeMesh('laser_emitter_bezel', bezelGeo, matMetal);
        bezel.position.set(podX, podY, podZ + podLen * 0.46);
        bezel.rotation.x = Math.PI * 0.5;
        animGroup.add(bezel);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLens, 12, 8);
        const lens = makeMesh('laser_emitter_lens', lensGeo, matLens, false);
        lens.position.set(podX, podY, podZ + podLen * 0.50 + 0.010 * S);
        lens.scale.set(1, 1, 0.38);
        animGroup.add(lens);
        lensGeo.dispose();

        const laserDotGeo = new THREE.SphereGeometry(L.rLens * 0.48, 8, 6);
        const laserDot = makeMesh('laser_diode_core', laserDotGeo, matCore, false);
        laserDot.position.set(podX, podY, podZ + podLen * 0.50 + 0.004 * S);
        animGroup.add(laserDot);
        laserDotGeo.dispose();

        const dialGeo = makeLatheProfile([
            [0, 0], [L.rDial, 0], [L.rDial * 1.08, 0.006 * S],
            [L.rDial * 0.92, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const dialTop = makeMesh('laser_windage_dial_top', dialGeo, matBrass);
        dialTop.position.set(podX, podY + L.rPod * 0.92, podZ + 0.014 * S);
        animGroup.add(dialTop);

        const dialSide = makeMesh('laser_windage_dial_side', dialGeo, matBrass);
        dialSide.position.set(podX + L.rPod * 0.96, podY, podZ + 0.014 * S);
        dialSide.rotation.z = -Math.PI * 0.5;
        animGroup.add(dialSide);
        dialGeo.dispose();

        const tailGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.76, 0], [L.rPod * 0.82, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const tailCap = makeMesh('laser_tail_cap', tailGeo, matHardware);
        tailCap.position.set(podX, podY, podZ - podLen * 0.46);
        tailCap.rotation.x = -Math.PI * 0.5;
        animGroup.add(tailCap);
        tailGeo.dispose();

        muzzlePos = [podX, podY, podZ + podLen * 0.50 + 0.024 * S];
    }

    // 7. Optional Deployable Twin Stabilizer Bipod Legs
    if (L.hasBipod) {
        const bipodY = L.gripBotY + 0.026 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.52, 0.032 * S, L.rGrip * 2.36, 0.008 * S, 2, 2.5), 0.12);
        const bipodCollar = markNamedPart(makeMesh('bipod_collar_ring', ringGeo, matMetal));
        bipodCollar.position.set(0, bipodY, 0);
        animGroup.add(bipodCollar);
        ringGeo.dispose();

        const legLen = 0.145 * S;
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const legPivot = markNamedPart(mountPivotAtLocal(`bipod_${side}_pivot`, animGroup, [sgn * L.rGrip * 1.16, bipodY, 0.006 * S], {
                role: 'bipod_leg', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [0, 42] : [-42, 0] }
            }));
            const legOffset = makeOffsetGroup(legPivot, `bipod_${side}_offset`, { rot: [0.08, 0, sgn * 0.40] });

            const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, legLen, 0.028 * S, 0.006 * S, 2, 2.4, 0.82), 0.10);
            const legMesh = makeMesh(`bipod_leg_${side}`, legGeo, matHardware);
            legMesh.position.set(0, -legLen * 0.46, 0);
            legOffset.add(legMesh);
            legGeo.dispose();

            const footGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.5);
            const footMesh = makeMesh(`bipod_foot_${side}`, footGeo, matGrip);
            footMesh.position.set(0, -legLen * 0.94, 0.004 * S);
            legOffset.add(footMesh);
            footGeo.dispose();
        }
    }

    // Standard Hardware Interface Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('underbarrel_slot', animGroup, [0, jawTopY + 0.016 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged'] });
    addSocket('muzzle_fx', animGroup, muzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_foregrip_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}