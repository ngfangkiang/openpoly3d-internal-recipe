// Asset: tactical_angled_foregrip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi tactical hardware
export const meta = {
    id: 'tactical_angled_foregrip',
    name: 'Tactical Angled Foregrip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'rail_mount'],
    sceneTags: ['foregrip', 'tactical', 'attachment', 'rail', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'fde_tan', 'od_green', 'arctic_grey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.04 },
        gripAngleDeg: { type: 'number', group: 'proportion', default: 32, min: 24, max: 42, step: 4 },
        hasHandStop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Matte Black', values: { colorway: 'matte_black', accentColor: '', gripLength: 0.44, gripAngleDeg: 32, hasHandStop: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Stubby Grip', values: { colorway: 'od_green', accentColor: '', gripLength: 0.36, gripAngleDeg: 24, hasHandStop: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Recon Long', values: { colorway: 'fde_tan', accentColor: '', gripLength: 0.54, gripAngleDeg: 40, hasHandStop: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Tritium', values: { colorway: 'matte_black', accentColor: '#00E5FF', gripLength: 0.46, gripAngleDeg: 34, hasHandStop: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Minimalist', values: { colorway: 'arctic_grey', accentColor: '#FF9E2C', gripLength: 0.40, gripAngleDeg: 42, hasHandStop: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_holographic_optic', 'tactical_rail_flashlight', 'tactical_suppressor_can', 'tactical_ammo_magazine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferPropVfxRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_black', 'fde_tan', 'od_green', 'arctic_grey'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripLength = clamp(options.gripLength, 0.36, 0.54, 0.44);
    const gripAngleDeg = clamp(options.gripAngleDeg, 24, 42, 32);
    const hasHandStop = options.hasHandStop !== undefined ? Boolean(options.hasHandStop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gripLength, gripAngleDeg, hasHandStop, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        matte_black: { body: '#3B424C', grip: '#252A30', metal: '#586270', hardware: '#B8C4D0', glow: '#00E5FF' },
        fde_tan: { body: '#A88E6B', grip: '#4A3E32', metal: '#3E444D', hardware: '#D4A24C', glow: '#FF9E2C' },
        od_green: { body: '#4D5E4A', grip: '#283026', metal: '#414952', hardware: '#B8C4D0', glow: '#56A846' },
        arctic_grey: { body: '#B4BEC8', grip: '#3A414A', metal: '#525B66', hardware: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = gripLength * S;
    const halfLen = len * 0.5;
    const angRad = (gripAngleDeg * Math.PI) / 180;
    const rampDrop = Math.min(0.112 * S, Math.tan(angRad) * (len * 0.56));
    const frontChinY = 0.022 * S;
    const rearHeelY = frontChinY + rampDrop;
    const rampZ0 = -halfLen * 0.56;
    const rampZ1 = halfLen * 0.62;
    const rampDz = rampZ1 - rampZ0;
    const rampDy = frontChinY - rearHeelY;
    const rampLen = Math.hypot(rampDz, rampDy);

    const L = strictLayout({
        S,
        len,
        halfLen,
        bodyW: 0.118 * S,
        railDeckY: 0.198 * S,
        railH: 0.052 * S,
        frontChinY,
        rearHeelY,
        rampZ0,
        rampZ1,
        rampDz,
        rampDy,
        rampLen,
        rampPitchX: -Math.atan2(rampDy, rampDz),
        rampNormY: -rampDz / rampLen,
        rampNormZ: rampDy / rampLen,
        rBolt: 0.013 * S,
        rCup: 0.021 * S
    });

    const matBody = makeMat('mat_fg_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.06, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_fg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_fg_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHardware = makeMat('mat_fg_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_fg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fg_body) matByName.mat_fg_body.color.set(p.body);
        if (matByName.mat_fg_grip) matByName.mat_fg_grip.color.set(p.grip);
        if (matByName.mat_fg_metal) matByName.mat_fg_metal.color.set(p.metal);
        if (matByName.mat_fg_hardware) matByName.mat_fg_hardware.color.set(p.hardware);
        if (matByName.mat_fg_glow) {
            matByName.mat_fg_glow.color.set(g);
            setDayEmissive(matByName.mat_fg_glow, g, 0.30);
            setNightEmissive(matByName.mat_fg_glow, g, 1.45);
        }
    });

    // Primary angled chassis body (2D [u=Z, v=Y] extruded along X)
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfLen, L.railDeckY],
        [L.halfLen, L.railDeckY],
        [L.halfLen + 0.012 * S, L.railDeckY - 0.032 * S],
        [L.halfLen * 0.88, L.frontChinY + 0.018 * S],
        [L.rampZ1, L.frontChinY],
        [L.rampZ0, L.rearHeelY],
        [-L.halfLen * 0.88, L.rearHeelY + 0.012 * S],
        [-L.halfLen - 0.008 * S, L.railDeckY - 0.028 * S]
    ], L.bodyW, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const chassisMesh = markNamedPart(makeMesh('foregrip_chassis', chassisGeo, matBody));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // Top Picatinny / 1913 rail saddle bed, twin dovetail jaws & recoil lugs
    const railBedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.024 * S, L.len * 0.94, 0.005 * S, 2, 2.5));
    const railBed = markNamedPart(makeMesh('foregrip_rail_bed', railBedGeo, matMetal));
    railBed.position.set(0, L.railDeckY + 0.008 * S, 0);
    animGroup.add(railBed);
    railBedGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.24, L.railH, L.len * 0.92, 0.006 * S, 2, 2.5));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const jaw = markNamedPart(makeMesh(`foregrip_rail_jaw_${tag}`, jawGeo, matMetal));
        jaw.position.set(sgn * (L.bodyW * 0.36), L.railDeckY + L.railH * 0.44, 0);
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    for (const [i, zFrac] of [-0.30, 0.0, 0.30].entries()) {
        const lug = makeMesh(`foregrip_recoil_lug_${i + 1}`, lugGeo, matHardware);
        lug.position.set(0, L.railDeckY + 0.024 * S, zFrac * L.len);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Right-side (-X) steel clamp bar + twin cross-bolts & lock nuts
    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.railH * 0.72, L.len * 0.78, 0.005 * S, 2, 2.5));
    const clampBar = markNamedPart(makeMesh('foregrip_clamp_bar', clampBarGeo, matMetal));
    clampBar.position.set(-(L.bodyW * 0.50 + 0.006 * S), L.railDeckY + L.railH * 0.42, 0);
    animGroup.add(clampBar);
    clampBarGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt * 0.65, 0], [L.rBolt * 0.65, 0.012 * S],
        [L.rBolt, 0.014 * S], [L.rBolt, 0.026 * S], [L.rBolt * 0.68, 0.030 * S], [0, 0.030 * S]
    ], 6));
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt * 0.85, 0], [L.rBolt * 0.85, 0.016 * S], [L.rBolt * 0.58, 0.020 * S], [0, 0.020 * S]
    ], 6));
    for (const [i, zFrac] of [-0.24, 0.24].entries()) {
        const bolt = makeMesh(`foregrip_cross_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(-(L.bodyW * 0.49), L.railDeckY + L.railH * 0.42, zFrac * L.len);
        animGroup.add(bolt);

        const nut = makeMesh(`foregrip_lock_nut_${i + 1}`, nutGeo, matHardware);
        nut.rotation.z = -Math.PI * 0.5;
        nut.position.set(L.bodyW * 0.47, L.railDeckY + L.railH * 0.42, zFrac * L.len);
        animGroup.add(nut);
    }
    boltGeo.dispose();
    nutGeo.dispose();

    // Left-side (+X) articulated Quick-Detach (QD) throw lever pivot
    const leverPivot = markNamedPart(mountPivotAtLocal('clamp_lever_pivot', animGroup, [
        L.bodyW * 0.50 + 0.006 * S, L.railDeckY + L.railH * 0.42, 0.025 * S
    ], {
        role: 'lever_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    }));
    const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 10));
    const leverHub = makeMesh('foregrip_qd_lever_hub', leverHubGeo, matMetal);
    leverHub.rotation.z = -Math.PI * 0.5;
    leverPivot.add(leverHub);
    leverHubGeo.dispose();

    const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.092 * S, 0.004 * S, 2, 2.4));
    const leverArm = makeMesh('foregrip_qd_lever_arm', leverArmGeo, matMetal);
    leverArm.position.set(0.011 * S, 0, -0.044 * S);
    leverPivot.add(leverArm);
    leverArmGeo.dispose();

    const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const leverTab = makeMesh('foregrip_qd_lever_tab', leverTabGeo, matHardware);
    leverTab.position.set(0.014 * S, 0, -0.088 * S);
    leverPivot.add(leverTab);
    leverTabGeo.dispose();

    // Angled rubberized palm overmold, tactile grip ribs & finger-index nub
    const rampMidZ = (L.rampZ0 + L.rampZ1) * 0.5;
    const rampMidY = (L.rearHeelY + L.frontChinY) * 0.5;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.022 * S, L.rampLen * 0.88, 0.006 * S, 2, 2.5));
    const padMesh = markNamedPart(makeMesh('foregrip_palm_overmold', padGeo, matGrip));
    padMesh.position.set(0, rampMidY + L.rampNormY * 0.005 * S, rampMidZ + L.rampNormZ * 0.005 * S);
    padMesh.rotation.x = L.rampPitchX;
    animGroup.add(padMesh);
    padGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    for (const [i, u] of [0.18, 0.38, 0.58, 0.78].entries()) {
        const rz = L.rampZ0 + L.rampDz * u;
        const ry = L.rearHeelY + L.rampDy * u;
        const rib = makeMesh(`foregrip_grip_rib_${i + 1}`, ribGeo, matGrip);
        rib.position.set(0, ry + L.rampNormY * 0.014 * S, rz + L.rampNormZ * 0.014 * S);
        rib.rotation.x = L.rampPitchX;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const nubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const fingerNub = markNamedPart(makeMesh('foregrip_finger_nub', nubGeo, matBody));
    const uNub = 0.48;
    fingerNub.position.set(
        0,
        L.rearHeelY + L.rampDy * uNub + L.rampNormY * 0.016 * S,
        L.rampZ0 + L.rampDz * uNub + L.rampNormZ * 0.016 * S
    );
    fingerNub.rotation.x = L.rampPitchX;
    animGroup.add(fingerNub);
    nubGeo.dispose();

    // Side tactical bolster plates (+X decal cheek, -X recessed weight-relief pocket)
    const bolsterW = 0.016 * S;
    const bolsterH = 0.050 * S;
    const bolsterL = L.len * 0.44;
    const bolsterY = L.railDeckY - 0.044 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(bolsterW, bolsterH, bolsterL, 0.005 * S, 2, 2.5));

    const bolsterLMesh = markNamedPart(makeMesh('foregrip_bolster_l', bolsterGeo, matBody));
    bolsterLMesh.position.set(L.bodyW * 0.50 + 0.004 * S, bolsterY, -0.015 * S);
    animGroup.add(bolsterLMesh);

    const bolsterRMesh = markNamedPart(makeMesh('foregrip_bolster_r', bolsterGeo, matBody));
    bolsterRMesh.position.set(-(L.bodyW * 0.50 + 0.004 * S), bolsterY, -0.015 * S);
    animGroup.add(bolsterRMesh);
    bolsterGeo.dispose();

    const reliefGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.014 * S, bolsterH * 0.72, bolsterL * 0.78, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '-x' }
    ));
    const reliefMesh = makeMesh('foregrip_relief_pocket_r', reliefGeo, matGrip);
    reliefMesh.position.set(-(L.bodyW * 0.50 + 0.011 * S), bolsterY, -0.015 * S);
    animGroup.add(reliefMesh);
    reliefGeo.dispose();

    // Tactical serial / spec stencil decal on +X bolster
    const specDecalMat = makeCanvasDecal('mat_fg_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.grip;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AFG-04 // 1913', w * 0.5, h * 0.42, w - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h * 0.68, w - 56, 10);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });
    mountSurfaceDecal('foregrip_spec_decal', bolsterLMesh, specDecalMat, [bolsterL * 0.76, bolsterH * 0.68], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Localized rail-lock tritium status indicator (<= 2% emissive accent)
    const statusPivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        L.bodyW * 0.50 + 0.006 * S, L.railDeckY - 0.022 * S, L.halfLen * 0.48
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    statusPivot.add(makeMesh('foregrip_status_bezel', bezelGeo, matMetal));
    bezelGeo.dispose();

    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.008 * S, 0.013 * S, 0.024 * S, 0.003 * S, 1, 2.2)));
    const lensMesh = makeMesh('foregrip_status_lens', lensGeo, matGlow, false);
    lensMesh.position.set(0.004 * S, 0, 0);
    statusPivot.add(lensMesh);
    lensGeo.dispose();

    // Rear (-Z) heel end-cap & twin hardware rivets for back_34 detail
    const rearCapH = Math.max(0.038 * S, (L.railDeckY - L.rearHeelY) * 0.62);
    const rearCapY = L.rearHeelY + rearCapH * 0.58;
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.74, rearCapH, 0.020 * S, 0.005 * S, 2, 2.4));
    const rearCap = markNamedPart(makeMesh('foregrip_rear_cap', rearCapGeo, matMetal));
    rearCap.position.set(0, rearCapY, -(L.halfLen + 0.004 * S));
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const riv = makeMesh(`foregrip_rear_rivet_${tag}`, rivetGeo, matHardware);
        riv.position.set(sgn * (L.bodyW * 0.24), rearCapY, -(L.halfLen + 0.014 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Structure toggle: front curved barricade hand-stop, asymmetric thumb shelf & QD sling cup
    if (hasHandStop) {
        const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.halfLen * 0.64, L.frontChinY + 0.044 * S],
            [L.halfLen * 0.96, L.frontChinY + 0.056 * S],
            [L.halfLen * 1.12, L.frontChinY + 0.012 * S],
            [L.halfLen * 1.04, L.frontChinY - 0.018 * S],
            [L.halfLen * 0.72, L.frontChinY - 0.004 * S]
        ], L.bodyW * 0.78, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const stopMesh = markNamedPart(makeMesh('foregrip_hand_stop', stopGeo, matBody));
        animGroup.add(stopMesh);
        stopGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4));
        for (const [i, dy] of [-0.008, 0.010, 0.028].entries()) {
            const tooth = makeMesh(`foregrip_barricade_tooth_${i + 1}`, toothGeo, matMetal);
            tooth.position.set(0, L.frontChinY + dy * S, L.halfLen * 1.07);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        // Asymmetric left-side (+X) ergonomic thumb-rest shelf
        const thumbShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.088 * S, 0.005 * S, 2, 2.5));
        const thumbShelf = markNamedPart(makeMesh('foregrip_thumb_shelf_l', thumbShelfGeo, matGrip));
        thumbShelf.position.set(L.bodyW * 0.50 + 0.014 * S, L.railDeckY - 0.052 * S, L.halfLen * 0.44);
        thumbShelf.rotation.z = -0.18;
        animGroup.add(thumbShelf);
        thumbShelfGeo.dispose();

        // Asymmetric right-side (-X) rear QD sling swivel socket cup
        const qdCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCup, 0], [L.rCup, 0.018 * S], [L.rCup * 0.72, 0.022 * S],
            [L.rCup * 0.60, 0.010 * S], [0, 0.010 * S]
        ], 12));
        const qdCup = markNamedPart(makeMesh('foregrip_qd_sling_cup_r', qdCupGeo, matHardware));
        qdCup.rotation.z = Math.PI * 0.5;
        qdCup.position.set(-(L.bodyW * 0.48), L.railDeckY - 0.044 * S, -L.halfLen * 0.58);
        animGroup.add(qdCup);
        qdCupGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.railDeckY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('rail_mount', animGroup, [0, L.railDeckY + L.railH * 0.65, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_foregrip_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}