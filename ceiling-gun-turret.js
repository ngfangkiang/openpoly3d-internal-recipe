// Asset: ceiling_gun_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: top-center (ceiling)

export const meta = {
    id: 'ceiling_gun_turret',
    name: 'Ceiling Gun Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_defense', 'ceiling_mount'],
    sceneTags: ['turret', 'ceiling', 'gun', 'security', 'defense', 'scifi', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin', 'quad'] },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Twin Sentry', values: { colorway: 'orbital_white', accentColor: '', barrelCount: 'twin', hasSensorPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Cannon', values: { colorway: 'tactical_slate', accentColor: '', barrelCount: 'single', hasSensorPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad Autocannon', values: { colorway: 'hazard_amber', accentColor: '', barrelCount: 'quad', hasSensorPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Lockdown', values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', barrelCount: 'twin', hasSensorPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Quad Defense', values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelCount: 'quad', hasSensorPod: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_security_camera', 'sci_fi_blast_door', 'corridor_power_conduit', 'floor_defense_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['single', 'twin', 'quad'], 'twin');
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasSensorPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', barrel: '#7C8794', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        tactical_slate: { armor: '#4E5866', frame: '#2B313A', barrel: '#9BA6B2', brass: '#C89B48', base: '#1E222A', glow: '#FF3B6B' },
        hazard_amber: { armor: '#D98A2B', frame: '#343A42', barrel: '#8C96A2', brass: '#E2B857', base: '#23272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rFlange: 0.48 * S,
        flangeH: 0.08 * S,
        rShroud: 0.36 * S,
        shroudH: 0.16 * S,
        rSlew: 0.28 * S,
        slewY: -0.25 * S,
        trunnionRelY: -0.36 * S,
        yokeHalfW: 0.27 * S,
        yokeArmW: 0.085 * S,
        receiverW: 0.38 * S,
        receiverH: 0.28 * S,
        receiverD: 0.56 * S,
        recoilOriginZ: 0.25 * S,
        recoilStroke: 0.085 * S,
        barrelLen: (barrelCount === 'single' ? 0.64 : barrelCount === 'quad' ? 0.56 : 0.60) * S,
        rBarrel: (barrelCount === 'single' ? 0.046 : barrelCount === 'quad' ? 0.028 : 0.034) * S,
        barrelSepX: (barrelCount === 'quad' ? 0.072 : 0.082) * S,
        barrelSepY: 0.056 * S,
        pistonX: 0.165 * S,
        rOptic: 0.072 * S,
        rDial: 0.076 * S,
        rDrum: 0.095 * S,
        muzzleLocalZ: (barrelCount === 'single' ? 0.72 : barrelCount === 'quad' ? 0.64 : 0.68) * S
    });

    const matBase = makeMat('mat_turret_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.05, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_turret_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matBarrel = makeMat('mat_turret_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_turret_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_barrel) matByName.mat_turret_barrel.color.set(p.barrel);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Ceiling Mount Assembly (animGroup, y = 0 at ceiling plane) ----
    const flangeProfile = [
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, -L.flangeH * 0.45],
        [L.rFlange * 0.92, -L.flangeH],
        [0, -L.flangeH]
    ];
    const ceilingFlange = markNamedPart(makeMesh('turret_ceiling_flange', bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, 16)), matFrame));
    animGroup.add(ceilingFlange);

    const gasketGeo = makeLatheProfile([
        [0, -0.002 * S],
        [L.rFlange * 1.03, -0.002 * S],
        [L.rFlange * 1.03, -0.022 * S],
        [0, -0.022 * S]
    ], 16);
    animGroup.add(makeMesh('turret_ceiling_gasket', gasketGeo, matRubber));
    gasketGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, -0.028 * S],
        [0.022 * S, -0.038 * S],
        [0, -0.038 * S]
    ], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * L.rFlange * 0.80, -L.flangeH + 0.012 * S, Math.sin(ang) * L.rFlange * 0.80);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const shroudProfile = [
        [0, -L.flangeH + 0.015 * S],
        [L.rShroud * 1.04, -L.flangeH + 0.015 * S],
        [L.rShroud, -L.flangeH - L.shroudH * 0.72],
        [L.rSlew * 1.08, -L.flangeH - L.shroudH],
        [0, -L.flangeH - L.shroudH]
    ];
    const ceilingShroud = markNamedPart(makeMesh('turret_ceiling_shroud', bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 16)), matArmor));
    animGroup.add(ceilingShroud);

    const ventGeo = makeRecessedPanel(0.045 * S, 0.085 * S, 0.16 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' });
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`turret_shroud_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sgn * (L.rShroud * 0.96), -L.flangeH - L.shroudH * 0.45, 0);
        if (sgn < 0) vent.rotation.y = Math.PI;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const slewProfile = [
        [0, L.slewY + 0.045 * S],
        [L.rSlew * 1.06, L.slewY + 0.045 * S],
        [L.rSlew * 1.06, L.slewY + 0.01 * S],
        [L.rSlew * 0.96, L.slewY - 0.015 * S],
        [0, L.slewY - 0.015 * S]
    ];
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', makeLatheProfile(slewProfile, 18), matBrass));
    animGroup.add(slewRing);

    // Static ceiling conduit junction box strictly above slewY (zero 360-deg sweep interference)
    const conduitBox = markNamedPart(makeMesh('turret_conduit_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, 2.5)), matFrame));
    conduitBox.position.set(0, -0.055 * S, -L.rFlange * 0.78);
    animGroup.add(conduitBox);

    const portNeckGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.05 * S], [0.056 * S, 0.05 * S], [0.056 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    portNeckGeo.rotateX(-Math.PI * 0.5);
    const portNeck = makeMesh('turret_power_port_flange', portNeckGeo, matBrass);
    portNeck.position.set(0, -0.055 * S, -L.rFlange * 0.88);
    animGroup.add(portNeck);
    portNeckGeo.dispose();

    // ---- 2. Yaw Turntable & Hanging U-Yoke (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawDrumGeo = makeLatheProfile([
        [0, 0.018 * S],
        [L.rSlew * 0.94, 0.018 * S],
        [L.rSlew * 0.98, -0.05 * S],
        [L.rSlew * 0.86, -0.11 * S],
        [0, -0.11 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('turret_yaw_drum', bakeConvexEdgeHighlight(yawDrumGeo), matFrame)));
    yawDrumGeo.dispose();

    const yokeBridge = markNamedPart(makeMesh('turret_yoke_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.15, 0.095 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matArmor));
    yokeBridge.position.set(0, -0.105 * S, -0.02 * S);
    turretYawPivot.add(yokeBridge);

    const armH = Math.abs(L.trunnionRelY) - 0.04 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, armH, 0.19 * S, 0.020 * S, 2, 2.45));
    const capGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S], [0.068 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`turret_yoke_arm_${tag}`, armGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, -0.085 * S - armH * 0.5, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.44), L.trunnionRelY, 0);
        turretYawPivot.add(cap);
    }
    armGeo.dispose();
    capGeo.dispose();

    const counterweight = markNamedPart(makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.17 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matFrame));
    counterweight.position.set(0, -0.17 * S, -0.22 * S);
    turretYawPivot.add(counterweight);

    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        for (let x = -h; x < w + h; x += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 22, h);
            ctx2d.lineTo(x + 22 + 34, h - 42);
            ctx2d.lineTo(x + 34, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SEC-09', w * 0.5, h * 0.46, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.14, h * 0.56, w * 0.72, 10);
    }, { width: 256, height: 128, roughness: 0.42, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('turret_id_stencil', counterweight, matStencil, [0.24 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const drumGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rDrum, -0.075 * S], [L.rDrum, 0.075 * S], [0, 0.075 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', bakeConvexEdgeHighlight(drumGeo), matArmor));
    ammoDrum.position.set(0, -0.255 * S, -0.22 * S);
    turretYawPivot.add(ammoDrum);
    drumGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-0.08 * S, -0.12 * S, -0.14 * S],
        [-0.14 * S, -0.24 * S, -0.17 * S],
        [-0.12 * S, -0.34 * S, -0.10 * S]
    ], [0.016 * S, 0.018 * S, 0.016 * S], 10, 8);
    turretYawPivot.add(makeMesh('turret_feed_cable_r', cableGeo, matRubber));
    cableGeo.dispose();

    // ---- 3. Elevating Gun Receiver & Sensor Suite (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionRelY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-10, 65] }
    }));

    const receiverBody = markNamedPart(makeMesh('turret_receiver_body', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.032 * S, 2, 2.45)), matArmor));
    receiverBody.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(receiverBody);

    const receiverCowl = markNamedPart(makeMesh('turret_receiver_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.84, L.receiverH * 0.78, 0.16 * S, 0.024 * S, 2, 2.45)), matFrame));
    receiverCowl.position.set(0, -0.01 * S, 0.27 * S);
    barrelPitchPivot.add(receiverCowl);

    const receiverBackCap = makeMesh('turret_receiver_breech', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.78, L.receiverH * 0.72, 0.12 * S, 0.020 * S, 2, 2.5)), matFrame);
    receiverBackCap.position.set(0, 0.01 * S, -0.26 * S);
    barrelPitchPivot.add(receiverBackCap);

    const finGeo = makeRoundedBox(L.receiverW * 0.64, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_heatsink_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.receiverH * 0.5 + 0.010 * S, -0.10 * S + f * 0.085 * S);
        barrelPitchPivot.add(fin);
    }
    finGeo.dispose();

    // Central optical targeting eye + energy_core pivot
    const opticHousingGeo = makeLatheProfile([
        [0, 0], [L.rOptic * 1.18, 0], [L.rOptic * 1.18, 0.065 * S], [L.rOptic * 0.96, 0.085 * S], [0, 0.085 * S]
    ], 16);
    opticHousingGeo.rotateX(Math.PI * 0.5);
    const opticHousing = markNamedPart(makeMesh('turret_optic_housing', opticHousingGeo, matFrame));
    opticHousing.position.set(0, L.receiverH * 0.34, 0.27 * S);
    barrelPitchPivot.add(opticHousing);
    opticHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, L.receiverH * 0.34, 0.345 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const opticCoreGeo = new THREE.SphereGeometry(L.rOptic * 0.56, 12, 10);
    opticCoreGeo.scale(1, 1, 0.45);
    corePivot.add(markNamedPart(makeMesh('turret_optic_core', opticCoreGeo, matGlow, false)));
    opticCoreGeo.dispose();

    const opticLensGeo = new THREE.SphereGeometry(L.rOptic * 0.88, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_optic_lens', opticLensGeo, matLens, false);
    opticLens.position.set(0, L.receiverH * 0.34, 0.348 * S);
    barrelPitchPivot.add(opticLens);
    opticLensGeo.dispose();

    // Circular ammo/pressure dial gauge on right receiver cheek (-X)
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.026 * S], [L.rDial * 0.88, 0.032 * S], [0, 0.032 * S]
    ], 16);
    dialBezelGeo.rotateZ(Math.PI * 0.5);
    const dialBezel = markNamedPart(makeMesh('turret_dial_bezel', dialBezelGeo, matBrass));
    dialBezel.position.set(-L.receiverW * 0.5 + 0.004 * S, 0.015 * S, 0.04 * S);
    barrelPitchPivot.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('turret_ammo_gauge', dialBezel, matDial, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
    });

    // Twin coupled telescoping hydraulic pitch actuators (yaw yoke -> pitch receiver)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `turret_pitch_piston_${tag}`,
            turretYawPivot,
            [sgn * L.pistonX, -0.10 * S, -0.16 * S],
            barrelPitchPivot,
            [sgn * L.pistonX, 0.075 * S, -0.19 * S],
            [0.022 * S, 0.013 * S],
            { cylinder: matFrame, rod: matBarrel },
            { embed: 0.015 * S, maxStrokeRatio: 1.45 }
        );
    }

    // Asymmetric hero focal accent: left-cheek laser targeter pod + right-rear telemetry antenna
    if (hasSensorPod) {
        const podBracket = makeMesh('turret_sensor_bracket', makeRoundedBox(0.065 * S, 0.055 * S, 0.14 * S, 0.010 * S, 1, 2.5), matFrame);
        podBracket.position.set(L.receiverW * 0.5 + 0.018 * S, 0.02 * S, 0.06 * S);
        barrelPitchPivot.add(podBracket);

        const podBody = markNamedPart(makeMesh('turret_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.24 * S, 0.020 * S, 2, 2.45)), matArmor));
        podBody.position.set(L.receiverW * 0.5 + 0.082 * S, 0.02 * S, 0.09 * S);
        barrelPitchPivot.add(podBody);

        const laserLensGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.025 * S], [0, 0.025 * S]], 12);
        laserLensGeo.rotateX(Math.PI * 0.5);
        const laserEmitter = makeMesh('turret_laser_emitter', laserLensGeo, matGlow, false);
        laserEmitter.position.set(L.receiverW * 0.5 + 0.082 * S, 0.045 * S, 0.205 * S);
        barrelPitchPivot.add(laserEmitter);
        laserLensGeo.dispose();

        const thermalLens = makeMesh('turret_thermal_lens', new THREE.SphereGeometry(0.024 * S, 10, 8), matLens, false);
        thermalLens.position.set(L.receiverW * 0.5 + 0.082 * S, -0.010 * S, 0.208 * S);
        barrelPitchPivot.add(thermalLens);

        const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 10), matBrass);
        antBase.position.set(-L.receiverW * 0.34, L.receiverH * 0.48, -0.18 * S);
        barrelPitchPivot.add(antBase);

        const antMast = makeMesh('turret_antenna_mast', makeTaperedTube([
            [-L.receiverW * 0.34, L.receiverH * 0.50, -0.18 * S],
            [-L.receiverW * 0.37, L.receiverH * 0.50 + 0.12 * S, -0.22 * S],
            [-L.receiverW * 0.39, L.receiverH * 0.50 + 0.22 * S, -0.26 * S]
        ], [0.009 * S, 0.006 * S, 0.004 * S], 8, 6), matFrame);
        barrelPitchPivot.add(antMast);
    }

    // ---- 4. Recoiling Barrel Assembly (recoil_pivot, prismatic_slide -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilOriginZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const recoilBlock = markNamedPart(makeMesh('turret_recoil_block', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.68, L.receiverH * 0.56, 0.12 * S, 0.018 * S, 2, 2.5)), matFrame));
    recoilBlock.position.set(0, -0.015 * S, 0.02 * S);
    recoilPivot.add(recoilBlock);

    const barrelOffsets = barrelCount === 'single'
        ? [[0, -0.02 * S]]
        : barrelCount === 'quad'
            ? [[-L.barrelSepX, L.barrelSepY - 0.02 * S], [L.barrelSepX, L.barrelSepY - 0.02 * S], [-L.barrelSepX, -L.barrelSepY - 0.02 * S], [L.barrelSepX, -L.barrelSepY - 0.02 * S]]
            : [[-L.barrelSepX, -0.02 * S], [L.barrelSepX, -0.02 * S]];

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.24, 0],
        [L.rBarrel * 1.24, L.barrelLen * 0.26],
        [L.rBarrel * 1.02, L.barrelLen * 0.30],
        [L.rBarrel * 0.92, L.barrelLen * 0.90],
        [L.rBarrel * 1.12, L.barrelLen * 0.94],
        [L.rBarrel * 1.12, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const jacketGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.48, L.barrelLen * 0.36],
        [L.rBarrel * 1.32, L.barrelLen * 0.42],
        [0, L.barrelLen * 0.42]
    ], 12);
    jacketGeo.rotateX(Math.PI * 0.5);

    const brakeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.32, 0],
        [L.rBarrel * 1.38, 0.045 * S],
        [L.rBarrel * 1.26, 0.085 * S],
        [0, 0.085 * S]
    ], 12);
    brakeGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < barrelOffsets.length; i++) {
        const [bx, by] = barrelOffsets[i];
        const idx = i + 1;

        const bMesh = markNamedPart(makeMesh(`turret_barrel_${idx}`, barrelGeo, matBarrel));
        bMesh.position.set(bx, by, 0.04 * S);
        recoilPivot.add(bMesh);

        const jMesh = makeMesh(`turret_barrel_jacket_${idx}`, jacketGeo, matFrame);
        jMesh.position.set(bx, by, 0.03 * S);
        recoilPivot.add(jMesh);

        const mMesh = makeMesh(`turret_muzzle_brake_${idx}`, brakeGeo, matBrass);
        mMesh.position.set(bx, by, 0.035 * S + L.barrelLen);
        recoilPivot.add(mMesh);
    }
    barrelGeo.dispose();
    jacketGeo.dispose();
    brakeGeo.dispose();

    const rodGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, L.barrelLen * 0.48], [0, L.barrelLen * 0.48]
    ], 10);
    rodGeo.rotateX(Math.PI * 0.5);
    const recoilRod = makeMesh('turret_recoil_damper', rodGeo, matBrass);
    recoilRod.position.set(0, -L.receiverH * 0.34, 0.02 * S);
    recoilPivot.add(recoilRod);
    rodGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, -0.02 * S, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, -0.055 * S, -L.rFlange * 0.96], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('optic_rail', barrelPitchPivot, [0, L.receiverH * 0.52, 0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([ceilingFlange, ceilingShroud, conduitBox], { name: 'col_turret_ceiling_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([yokeBridge, counterweight, ammoDrum], { name: 'col_turret_yaw_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([receiverBody, receiverCowl, recoilBlock], { name: 'col_turret_gun_assembly', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}