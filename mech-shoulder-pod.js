// Asset: mech_shoulder_pod | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mech Shoulder Missile Pod (hinge_mechanism, attach-point back/shoulder hardpoint)
// Kinematics: pack_sway_pivot -> lid_pivot (armored hatch) + pouch_slide_pivot (6-cell missile cassette) + core_pivot + optional radar_pivot

export const meta = {
    id: 'mech_shoulder_pod',
    name: 'Mech Shoulder Missile Pod',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'hinged_missile_bay', 'sliding_ordnance_rack'],
    sceneTags: ['mech', 'shoulder_pod', 'missile_pod', 'scifi', 'wearable', 'back_mount', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'crimson_ace'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Ready', values: { colorway: 'vanguard_white', pauldronsTier: 2, strapMode: 'tucked', hasRadarDish: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Recon Pod', values: { colorway: 'tactical_olive', pauldronsTier: 1, strapMode: 'tucked', hasRadarDish: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ace Barrage', values: { colorway: 'crimson_ace', pauldronsTier: 3, strapMode: 'worn', hasRadarDish: true, openAmount: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Salvo Lock', values: { colorway: 'vanguard_white', pauldronsTier: 2, strapMode: 'worn', hasRadarDish: true, openAmount: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Olive Pack', values: { colorway: 'tactical_olive', pauldronsTier: 2, strapMode: 'tucked', hasRadarDish: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_trooper_helmet', 'mech_vernier_thruster_pack', 'tactical_wrist_blaster', 'homing_micro_missile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'crimson_ace'], 'vanguard_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, hasRadarDish, openAmount, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: { armor: '#DCE4EC', frame: '#3A414A', hardware: '#B8C4D0', strap: '#2A3038', warhead: '#C93B4B', glow: '#00E5FF', stripe: '#FF9E2C' },
        tactical_olive: { armor: '#4E5D46', frame: '#2E343B', hardware: '#9AA4B0', strap: '#24282E', warhead: '#D4A24C', glow: '#FF9E2C', stripe: '#E2C285' },
        crimson_ace: { armor: '#B8323F', frame: '#2B3038', hardware: '#D4A24C', strap: '#22262C', warhead: '#EEF5FB', glow: '#FF3B6B', stripe: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        backplateW: 0.26 * S,
        backplateH: 0.30 * S,
        backplateD: 0.042 * S,
        backZ: Math.max(0.046 * S, (clr.backClearZ || 0.046) * S),
        hubW: 0.25 * S,
        hubH: 0.27 * S,
        hubD: 0.13 * S,
        hubY: 0.02 * S,
        podX: (0.19 + (pauldronsTier - 1) * 0.028) * S,
        podY: (0.26 + (pauldronsTier - 1) * 0.022) * S,
        podZ: 0.105 * S,
        podW: 0.28 * S,
        podH: 0.23 * S,
        podD: 0.24 * S,
        lidThick: 0.028 * S,
        rMissile: 0.029 * S,
        rNozzle: 0.042 * S,
        rCore: 0.040 * S,
        rOptic: 0.036 * S,
        mastX: (0.155 + (pauldronsTier - 1) * 0.018) * S,
        mastTopY: (0.30 + (pauldronsTier - 1) * 0.018) * S
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_pod_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_pod_warhead', 'primary_surface', {
        color: pal.warhead, roughness: 0.28, metalness: 0.18, hdrMetalness: 0.42
    });
    const matLens = makeMat('mat_pod_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pod_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
        if (matByName.mat_pod_strap) matByName.mat_pod_strap.color.set(p.strap);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_core) {
            matByName.mat_pod_core.color.set(p.glow);
            setDayEmissive(matByName.mat_pod_core, p.glow, 0.32);
            setNightEmissive(matByName.mat_pod_core, p.glow, 1.55);
        }
    });

    // 1. Fixed Back-Mount Docking Plate & Optional Conformed Harness Straps (animGroup, flush at z = 0)
    const backplate = markNamedPart(makeMesh(
        'pod_mount_backplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backplateW, L.backplateH, L.backplateD, 0.014 * S, 2, 2.5)),
        matFrame
    ));
    backplate.position.set(0, L.hubY, L.backplateD * 0.5);
    animGroup.add(backplate);

    const claspGeo = makeRoundedBox(0.056 * S, 0.064 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(`pod_dock_clasp_${sx > 0 ? 'r' : 'l'}`, claspGeo, matHardware);
        clasp.position.set(sx * L.backplateW * 0.36, L.hubY + L.backplateH * 0.24, 0.011 * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const cushionGeo = makeRoundedBox(L.backplateW * 0.78, 0.055 * S, 0.018 * S, 0.008 * S, 1, 2.4);
    const cushionBot = makeMesh('pod_lumbar_damper', cushionGeo, matStrap);
    cushionBot.position.set(0, L.hubY - L.backplateH * 0.34, 0.009 * S);
    animGroup.add(cushionBot);
    cushionGeo.dispose();

    if (strapMode === 'worn') {
        const buckleGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.024 * S, 0.007 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'r' : 'l';
            const startPt = [sx * L.backplateW * 0.36, L.hubY + L.backplateH * 0.36, 0.018 * S];
            const endPt = [sx * L.backplateW * 0.36, L.hubY - L.backplateH * 0.34, 0.018 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(makeMesh(`pod_harness_strap_${sideTag}`, strapGeo, matStrap));
            const buckle = makeMesh(`pod_strap_buckle_${sideTag}`, buckleGeo, matHardware);
            buckle.position.set(startPt[0], startPt[1], startPt[2] + 0.012 * S);
            animGroup.add(buckle);
        }
        buckleGeo.dispose();
    }

    // 2. Articulated Pack Sway Pivot (Main Reactor Hub + Shoulder Pylon + Counterbalance)
    const packPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.hubY + 0.06 * S, L.backZ], {
        role: 'pack_sway', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 12], z: [-5, 5] }
    }));

    const hubShell = markNamedPart(makeMesh(
        'pod_reactor_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.022 * S, 2, 2.55)),
        matArmor
    ));
    hubShell.position.set(0, -0.04 * S, L.hubD * 0.45);
    packPivot.add(hubShell);

    const hubCollar = makeMesh(
        'pod_hub_collar',
        makeRoundedBox(L.hubW * 0.86, L.hubH * 0.78, 0.045 * S, 0.012 * S, 2, 2.5),
        matFrame
    );
    hubCollar.position.set(0, -0.04 * S, 0.012 * S);
    packPivot.add(hubCollar);

    // Reactor Cooling Louvers on Lower Hub (+Z)
    const louverGeo = makeRoundedBox(L.hubW * 0.62, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`pod_hub_louver_${i + 1}`, louverGeo, matFrame);
        lv.position.set(0, -0.105 * S - i * 0.026 * S, L.hubD * 0.88);
        lv.rotation.x = 0.24;
        packPivot.add(lv);
    }
    louverGeo.dispose();

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packPivot, [0, 0.005 * S, L.hubD * 0.94], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCore * 1.48, -0.014 * S], [L.rCore * 1.48, 0.012 * S],
        [L.rCore * 1.18, 0.022 * S], [0, 0.022 * S]
    ], 14);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('pod_core_bezel', coreBezelGeo, matHardware));
    coreBezelGeo.dispose();
    const coreGem = makeMesh('pod_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.024 * S);
    corePivot.add(coreGem);

    // Twin Lower Vernier Thrusters
    const nozzleGeo = makeLatheProfile([
        [0, 0.032 * S], [L.rNozzle * 0.72, 0.032 * S], [L.rNozzle * 0.64, 0.012 * S],
        [L.rNozzle, -0.048 * S], [L.rNozzle * 0.82, -0.056 * S], [0, -0.020 * S]
    ], 14);
    for (const [idx, sx] of [-1, 1].entries()) {
        const nz = makeMesh(`pod_vernier_nozzle_${idx + 1}`, nozzleGeo, matHardware);
        nz.position.set(sx * 0.072 * S, -0.178 * S, L.hubD * 0.44);
        nz.rotation.x = 0.20;
        packPivot.add(nz);
        const nzGlow = makeMesh(`pod_vernier_core_${idx + 1}`, new THREE.SphereGeometry(L.rNozzle * 0.44, 8, 6), matCore, false);
        nzGlow.position.set(sx * 0.072 * S, -0.206 * S, L.hubD * 0.44 - 0.008 * S);
        packPivot.add(nzGlow);
        addSocket(`thruster_fx_${idx + 1}`, packPivot, [sx * 0.072 * S, -0.232 * S, L.hubD * 0.44 - 0.012 * S], [Math.PI * 0.5 + 0.20, 0, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();

    // 3. Heavy Over-Shoulder Articulated Pylon Arm (+X Right Shoulder Side)
    const pylonBase = [0.095 * S, 0.055 * S, L.hubD * 0.48];
    const pylonElbow = [L.podX * 0.82, L.podY - 0.085 * S, L.podZ - 0.015 * S];
    const pylonMount = [L.podX, L.podY - L.podH * 0.36, L.podZ];

    makeStrutBetween('pod_pylon_lower_arm', pylonBase, pylonElbow, [0.034 * S, 0.030 * S], matFrame, { embed: 0.024 * S, radialSeg: 10, parent: packPivot });
    makeStrutBetween('pod_pylon_upper_arm', pylonElbow, pylonMount, [0.030 * S, 0.028 * S], matFrame, { embed: 0.024 * S, radialSeg: 10, parent: packPivot });
    makeStrutBetween('pod_pylon_hydraulic', [0.082 * S, 0.005 * S, L.hubD * 0.62], [L.podX * 0.92, L.podY - 0.115 * S, L.podZ + 0.015 * S], [0.014 * S, 0.011 * S], matHardware, { embed: 0.020 * S, radialSeg: 8, parent: packPivot });

    const elbowJoint = makeMesh('pod_pylon_knuckle', makeRoundedBox(0.078 * S, 0.072 * S, 0.084 * S, 0.016 * S, 2, 2.5), matHardware);
    elbowJoint.position.set(pylonElbow[0], pylonElbow[1], pylonElbow[2]);
    packPivot.add(elbowJoint);

    const cradlePlate = makeMesh('pod_pylon_cradle', makeRoundedBox(L.podW * 0.68, 0.042 * S, L.podD * 0.72, 0.012 * S, 2, 2.5), matFrame);
    cradlePlate.position.set(L.podX, L.podY - L.podH * 0.50, L.podZ);
    packPivot.add(cradlePlate);

    // 4. Main Armored Missile Pod Casing & Recessed Launch Bay
    const podBody = markNamedPart(makeMesh(
        'pod_launcher_casing',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.podH, L.podD, 0.026 * S, 0.095 * S, 0.018 * S, { face: '+z' })),
        matArmor
    ));
    podBody.position.set(L.podX, L.podY, L.podZ);
    packPivot.add(podBody);

    // Rear Exhaust Vent Bank (-Z face of Pod for Back-3/4 Polish)
    const rearVentFrame = makeMesh('pod_rear_exhaust_frame', makeRoundedBox(L.podW * 0.78, L.podH * 0.66, 0.026 * S, 0.008 * S, 2, 2.5), matFrame);
    rearVentFrame.position.set(L.podX, L.podY, L.podZ - L.podD * 0.5 - 0.008 * S);
    packPivot.add(rearVentFrame);

    const ventSlatGeo = makeRoundedBox(L.podW * 0.68, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`pod_rear_vent_slat_${v + 1}`, ventSlatGeo, matHardware);
        slat.position.set(L.podX, L.podY + (0.048 - v * 0.032) * S, L.podZ - L.podD * 0.5 - 0.018 * S);
        slat.rotation.x = -0.32;
        packPivot.add(slat);
    }
    ventSlatGeo.dispose();

    // Side Armor Cheek Plates & Grab Rail (Top-Down & Profile Polish)
    const cheekGeo = makeRoundedBox(0.024 * S, L.podH * 0.72, L.podD * 0.68, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pod_side_cheek_${sx > 0 ? 'outer' : 'inner'}`, cheekGeo, matFrame);
        cheek.position.set(L.podX + sx * (L.podW * 0.5 + 0.008 * S), L.podY, L.podZ - 0.01 * S);
        packPivot.add(cheek);
    }
    cheekGeo.dispose();

    const topRail = makeMesh('pod_top_rail', makeRoundedBox(L.podW * 0.64, 0.022 * S, 0.085 * S, 0.007 * S, 2, 2.5), matHardware);
    topRail.position.set(L.podX, L.podY + L.podH * 0.5 + 0.008 * S, L.podZ - 0.035 * S);
    packPivot.add(topRail);

    // Side-Mounted Optical Target Pod on Outer Cheek (+X)
    const opticHousing = markNamedPart(makeMesh('pod_target_optic_box', makeRoundedBox(0.072 * S, 0.086 * S, 0.115 * S, 0.014 * S, 2, 2.5), matFrame));
    opticHousing.position.set(L.podX + L.podW * 0.5 + 0.042 * S, L.podY + 0.032 * S, L.podZ + 0.022 * S);
    packPivot.add(opticHousing);

    const opticBezelGeo = makeLatheProfile([[0, 0], [L.rOptic * 1.15, 0], [L.rOptic * 1.15, 0.018 * S], [L.rOptic * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
    opticBezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = makeMesh('pod_target_optic_bezel', opticBezelGeo, matHardware);
    opticBezel.position.set(L.podX + L.podW * 0.5 + 0.042 * S, L.podY + 0.032 * S, L.podZ + 0.076 * S);
    packPivot.add(opticBezel);
    opticBezelGeo.dispose();

    const opticEye = makeMesh('pod_target_optic_core', new THREE.SphereGeometry(L.rOptic * 0.62, 10, 8), matCore, false);
    opticEye.position.set(L.podX + L.podW * 0.5 + 0.042 * S, L.podY + 0.032 * S, L.podZ + 0.084 * S);
    const opticLens = makeMesh('pod_target_optic_lens', new THREE.SphereGeometry(L.rOptic * 0.90, 12, 8), matLens, false);
    opticLens.scale.set(1, 1, 0.52);
    opticLens.position.set(L.podX + L.podW * 0.5 + 0.042 * S, L.podY + 0.032 * S, L.podZ + 0.092 * S);
    packPivot.add(opticEye, opticLens);

    // 5. Prismatic Sliding 6-Cell Missile Cassette (pouch_slide_pivot)
    const rackPivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packPivot, [L.podX, L.podY, L.podZ + L.podD * 0.14], {
        role: 'ordnance_rack_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, 0.105 * S] }, defaultOpenRatio: openAmount
    }));
    const rackOffset = makeOffsetGroup(rackPivot, 'rack_slide_offset', { pos: [0, 0, openAmount * 0.088 * S] });

    const cassettePlate = markNamedPart(makeMesh(
        'pod_missile_cassette',
        makeRoundedBox(L.podW - 0.062 * S, L.podH - 0.062 * S, 0.082 * S, 0.010 * S, 2, 2.5),
        matFrame
    ));
    rackOffset.add(cassettePlate);

    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rMissile, 0], [L.rMissile, 0.032 * S],
        [L.rMissile * 0.72, 0.062 * S], [L.rMissile * 0.24, 0.082 * S], [0, 0.086 * S]
    ], 12);
    warheadGeo.rotateX(Math.PI * 0.5);
    const collarRingGeo = new THREE.TorusGeometry(L.rMissile * 1.04, 0.005 * S, 6, 12);

    const cols = [-0.068 * S, 0, 0.068 * S];
    const rows = [0.040 * S, -0.040 * S];
    let cellIdx = 0;
    for (const ry of rows) {
        for (const cx of cols) {
            cellIdx++;
            const wh = makeMesh(`pod_missile_warhead_${cellIdx}`, warheadGeo, matWarhead);
            wh.position.set(cx, ry, 0.014 * S);
            const ring = makeMesh(`pod_missile_collar_${cellIdx}`, collarRingGeo, matHardware);
            ring.position.set(cx, ry, 0.042 * S);
            rackOffset.add(wh, ring);
        }
    }
    warheadGeo.dispose();
    collarRingGeo.dispose();

    addSocket('pod_muzzle', rackOffset, [0, 0, 0.102 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // 6. Hinged Armored Bay Door (lid_pivot -> lid_open_offset, -X flips upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packPivot, [L.podX, L.podY + L.podH * 0.48, L.podZ + L.podD * 0.50], {
        role: 'pod_bay_lid', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidDoor = markNamedPart(makeMesh(
        'pod_bay_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.96, L.podH * 0.96, L.lidThick, 0.012 * S, 2, 2.5)),
        matArmor
    ));
    lidDoor.position.set(0, -L.podH * 0.48, L.lidThick * 0.5 + 0.006 * S);
    lidOffset.add(lidDoor);

    const lidInnerLiner = makeMesh('pod_door_inner_liner', makeRoundedBox(L.podW * 0.80, L.podH * 0.78, 0.010 * S, 0.004 * S, 1, 2.5), matFrame);
    lidInnerLiner.position.set(0, -L.podH * 0.48, 0.004 * S);
    lidOffset.add(lidInnerLiner);

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 10);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const kn = makeMesh(`pod_lid_hinge_${sx > 0 ? 'r' : 'l'}`, hingeKnuckleGeo, matHardware);
        kn.position.set(sx * L.podW * 0.30, 0, 0.004 * S);
        lidOffset.add(kn);
    }
    hingeKnuckleGeo.dispose();

    // Tactical Hazard Stencil Decal on Outer Bay Door (+Z)
    const matStencil = makeCanvasDecal('mat_pod_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, h - 46);
            ctx2d.lineTo(i * 42 + 22, h - 46);
            ctx2d.lineTo(i * 42 + 4, h - 12);
            ctx2d.lineTo(i * 42 - 18, h - 12);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(24, 24, w - 48, 86);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 24, w - 48, 86);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 50px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-06 POD', w * 0.5, 68, w - 72);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05 });
    mountSurfaceDecal('pod_door_stencil', lidDoor, matStencil, [L.podW * 0.78, L.podH * 0.70], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: lidOffset
    });

    // 7. Asymmetric Left Counterbalance Power Cell, Conduit & Optional Radar Mast (-X Left Shoulder)
    const cellBox = markNamedPart(makeMesh('pod_counter_cell', makeRoundedBox(0.095 * S, 0.145 * S, 0.115 * S, 0.016 * S, 2, 2.5), matFrame));
    cellBox.position.set(-L.mastX, 0.045 * S, L.hubD * 0.46);
    packPivot.add(cellBox);

    const conduitGeo = makeTaperedTube([
        [-0.085 * S, -0.03 * S, L.hubD * 0.50],
        [-L.mastX * 0.85, -0.05 * S, L.hubD * 0.62],
        [-L.mastX, 0.015 * S, L.hubD * 0.52]
    ], [0.015 * S, 0.013 * S, 0.015 * S], 10, 8);
    packPivot.add(makeMesh('pod_power_conduit', conduitGeo, matStrap));

    if (hasRadarDish) {
        makeStrutBetween('pod_radar_mast', [-L.mastX, 0.105 * S, L.hubD * 0.46], [-L.mastX, L.mastTopY, L.hubD * 0.44], [0.018 * S, 0.013 * S], matHardware, { embed: 0.018 * S, radialSeg: 8, parent: packPivot });
        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', packPivot, [-L.mastX, L.mastTopY, L.hubD * 0.44], {
            role: 'sensor_turret', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-60, 60] }
        }));
        const dishGeo = makeLatheProfile([
            [0, -0.022 * S], [0.028 * S, -0.020 * S], [0.072 * S, 0.004 * S],
            [0.078 * S, 0.014 * S], [0.068 * S, 0.018 * S], [0.022 * S, 0.002 * S], [0, 0]
        ], 14);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('pod_radar_dish', dishGeo, matArmor));
        dishMesh.position.set(0, 0.018 * S, 0.020 * S);
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('pod_radar_feed', new THREE.SphereGeometry(0.016 * S, 8, 6), matCore, false);
        feedHorn.position.set(0, 0.018 * S, 0.044 * S);
        const whip = makeMesh('pod_comms_whip', makeTaperedTube([[0.022 * S, 0.02 * S, -0.01 * S], [0.036 * S, 0.16 * S, -0.02 * S]], [0.006 * S, 0.0025 * S], 6, 6), matHardware);
        radarPivot.add(feedHorn, whip);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', packPivot, [L.podX, L.podY + L.podH * 0.5 + 0.022 * S, L.podZ - 0.035 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_back_hub', type: 'box', parentNode: packPivot, center: [0, -0.04 * S, L.hubD * 0.45], halfExtents: [L.hubW * 0.52, L.hubH * 0.54, L.hubD * 0.55], layer: 'equipment' });
    addCollider({ name: 'col_missile_pod', type: 'box', parentNode: packPivot, center: [L.podX, L.podY, L.podZ], halfExtents: [L.podW * 0.55, L.podH * 0.54, L.podD * 0.54], layer: 'equipment' });
    addCollider({ name: 'col_pod_lid', type: 'box', parentNode: lidPivot, center: [0, -L.podH * 0.48, L.lidThick * 0.5], halfExtents: [L.podW * 0.48, L.podH * 0.48, L.lidThick * 0.6], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}