// Asset: mech_shoulder_pod | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Articulated back-mounted mech shoulder missile pod with prismatic elevation rail & hinged blast hatch.
// Rig: hinge_mechanism (attach-point, locked, pack_sway_pivot -> pouch_slide_pivot -> flap_lid_pivot).

export const meta = {
    id: 'mech_shoulder_pod',
    name: 'Mech Shoulder Pod',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_hatch', 'weapon_pod'],
    sceneTags: ['mech', 'shoulder_pod', 'missile_pod', 'scifi', 'wearable', 'back_mount', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'aegis_white', 'crimson_ace'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        podConfig: { type: 'select', group: 'structure', default: 'six_pack', options: ['quad_missile', 'six_pack', 'twin_heavy'] },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 6-Pack Ready', values: { colorway: 'tactical_olive', pauldronsTier: 2, strapMode: 'tucked', podConfig: 'six_pack', openAmount: 0.4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Quad Scout', values: { colorway: 'aegis_white', pauldronsTier: 1, strapMode: 'tucked', podConfig: 'quad_missile', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ace Full Harness', values: { colorway: 'crimson_ace', pauldronsTier: 3, strapMode: 'worn', podConfig: 'six_pack', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lock-On Active', values: { colorway: 'tactical_olive', pauldronsTier: 2, strapMode: 'worn', podConfig: 'quad_missile', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Heavy Salvo', values: { colorway: 'aegis_white', pauldronsTier: 2, strapMode: 'tucked', podConfig: 'twin_heavy', openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_tactical_helmet', 'mech_jetpack_thrusters', 'shoulder_railgun_turret', 'mech_arm_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'aegis_white', 'crimson_ace'], 'tactical_olive');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const podConfig = pick(options.podConfig, ['quad_missile', 'six_pack', 'twin_heavy'], 'six_pack');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, podConfig, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_olive: { armor: '#4F5D48', trim: '#2E343C', metal: '#9AA6B4', warhead: '#D4A24C', strap: '#3E3932', glow: '#FF9E2C', decal: '#E8E2D0' },
        aegis_white: { armor: '#DCE4EC', trim: '#2A3342', metal: '#B8C4D0', warhead: '#2F6FD6', strap: '#3A414A', glow: '#00E5FF', decal: '#1E242E' },
        crimson_ace: { armor: '#B8333E', trim: '#262930', metal: '#C4CCD4', warhead: '#F2C14E', strap: '#2E2A28', glow: '#FF3B6B', decal: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const isSix = podConfig === 'six_pack';
    const isTwin = podConfig === 'twin_heavy';

    const L = strictLayout({
        S,
        mountZ: Math.max(0.042 * S, (clr.backClearZ || 0.045) * S),
        swayY: 0.04 * S,
        spineW: 0.24 * S,
        spineH: 0.34 * S,
        spineD: 0.12 * S,
        podX: Math.max(0.24 * S, ((clr.scapulaHalfW || 0.18) + 0.09) * S),
        podBaseY: Math.max(0.23 * S, ((clr.pauldronClearY || 0.14) + 0.10) * S),
        podZ: 0.08 * S,
        podW: (isSix ? 0.34 : isTwin ? 0.30 : 0.27) * S,
        podH: (isTwin ? 0.20 : 0.25) * S,
        podD: (isTwin ? 0.36 : 0.31) * S,
        bayDepth: 0.070 * S,
        bayRecess: 0.048 * S,
        slideMaxY: 0.14 * S,
        rCell: 0.036 * S,
        rOptic: 0.032 * S,
        rNozzle: 0.034 * S,
        rCore: 0.040 * S
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWarhead = makeMat('mat_pod_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.36, metalness: 0.24
    });
    const matStrap = makeMat('mat_pod_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_strap) matByName.mat_pod_strap.color.set(p.strap);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_pod_glow, p.glow, 0.32);
            setNightEmissive(matByName.mat_pod_glow, p.glow, 1.55);
        }
    });

    const mountPlate = markNamedPart(makeMesh('pod_mount_backplate', makeRoundedBox(0.22 * S, 0.28 * S, 0.036 * S, 0.010 * S, 2, 2.5), matTrim));
    mountPlate.position.set(0, 0, 0.018 * S);
    animGroup.add(mountPlate);

    const clampGeo = makeRoundedBox(0.042 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cl = makeMesh(`pod_mount_clamp_${sgn > 0 ? 'r' : 'l'}`, clampGeo, matMetal);
        cl.position.set(sgn * 0.088 * S, 0.085 * S, 0.024 * S);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.012 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const b = makeMesh(`pod_mount_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            b.position.set(sx * 0.082 * S, sy * 0.11 * S, 0.030 * S);
            animGroup.add(b);
        }
    }
    boltGeo.dispose();

    if (strapMode === 'worn') {
        const buckleGeo = makeRoundedBox(0.048 * S, 0.038 * S, 0.018 * S, 0.006 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * 0.090 * S, 0.10 * S, 0.016 * S],
                [sgn * 0.090 * S, -0.11 * S, 0.016 * S],
                { mode: 'over_shoulder', strapWidth: 0.040 * S, strapThick: 0.012 * S, clearance: clr.strapClearance || 0.016 }
            );
            animGroup.add(markNamedPart(makeMesh(`pod_harness_strap_${tag}`, strapGeo, matStrap)));
            const buckle = makeMesh(`pod_strap_buckle_${tag}`, buckleGeo, matMetal);
            buckle.position.set(sgn * 0.090 * S, -0.105 * S, 0.022 * S);
            animGroup.add(buckle);
        }
        buckleGeo.dispose();
    }

    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ], {
        role: 'backpack_sway', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 12], z: [-5, 5] }
    }));

    const spineChassis = markNamedPart(makeMesh('pod_spine_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.022 * S, 2, 2.5)), matArmor));
    spineChassis.position.set(0, -0.02 * S, L.spineD * 0.5);
    packSwayPivot.add(spineChassis);

    const spineVentBay = makeMesh('pod_spine_vent_bay', makeRecessedPanel(0.17 * S, 0.12 * S, 0.044 * S, 0.016 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    spineVentBay.position.set(0, -0.10 * S, L.spineD + 0.014 * S);
    packSwayPivot.add(spineVentBay);

    const finGeo = makeRoundedBox(0.13 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`pod_spine_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.132 * S + i * 0.032 * S, L.spineD + 0.020 * S);
        packSwayPivot.add(fin);
    }
    finGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, 0.06 * S, L.spineD + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = makeLatheProfile([[0, -0.012 * S], [L.rCore * 1.28, -0.012 * S], [L.rCore * 1.28, 0.014 * S], [L.rCore * 0.92, 0.018 * S], [0, 0.018 * S]], 12);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('pod_core_bezel', coreBezelGeo, matMetal));
    coreBezelGeo.dispose();
    const coreLensGeo = makeLatheProfile([[0, 0], [L.rCore * 0.84, 0], [L.rCore * 0.72, 0.022 * S], [0, 0.026 * S]], 12);
    coreLensGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('pod_core_emitter', coreLensGeo, matGlow, false));
    coreLensGeo.dispose();

    const cellGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rCell * 0.85, -0.10 * S], [L.rCell, -0.08 * S],
        [L.rCell, 0.08 * S], [L.rCell * 0.85, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const cellMesh = markNamedPart(makeMesh('pod_battery_cell_l', cellGeo, matTrim));
    cellMesh.position.set(-L.spineW * 0.5 - 0.028 * S, -0.03 * S, L.spineD * 0.55);
    packSwayPivot.add(cellMesh);
    cellGeo.dispose();

    const bandGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.008 * S, 1, 2.5);
    for (const sy of [-0.055, 0.055]) {
        const band = makeMesh(`pod_cell_band_${sy > 0 ? 't' : 'b'}`, bandGeo, matMetal);
        band.position.set(-L.spineW * 0.5 - 0.020 * S, -0.03 * S + sy * S, L.spineD * 0.55);
        packSwayPivot.add(band);
    }
    bandGeo.dispose();

    const mastBase = makeMesh('pod_comms_base', makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.012 * S, 1, 2.5), matTrim);
    mastBase.position.set(-L.spineW * 0.36, L.spineH * 0.5 - 0.005 * S, L.spineD * 0.5);
    const mastRod = markNamedPart(makeMesh('pod_comms_whip', makeTaperedTube([[0, 0, 0], [-0.025 * S, 0.24 * S, -0.02 * S]], [0.011 * S, 0.004 * S], 8, 8), matMetal));
    mastRod.position.set(-L.spineW * 0.36, L.spineH * 0.5 + 0.015 * S, L.spineD * 0.5);
    const mastTip = makeMesh('pod_comms_beacon', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    mastTip.position.set(-L.spineW * 0.36 - 0.025 * S, L.spineH * 0.5 + 0.255 * S, L.spineD * 0.5 - 0.02 * S);
    packSwayPivot.add(mastBase, mastRod, mastTip);

    const yokeAnchorA = [L.spineW * 0.38, L.spineH * 0.28, L.spineD * 0.52];
    const yokeElbow = [L.podX - L.podW * 0.32, L.podBaseY - 0.08 * S, L.podZ];
    const yokeTop = [L.podX - L.podW * 0.32, L.podBaseY + 0.06 * S, L.podZ];
    packSwayPivot.add(makeStrutBetween('pod_yoke_strut_lower', yokeAnchorA, yokeElbow, [0.030 * S, 0.026 * S], matMetal, { embed: 0.022 * S }));
    packSwayPivot.add(makeStrutBetween('pod_yoke_strut_upper', yokeElbow, yokeTop, [0.026 * S, 0.024 * S], matMetal, { embed: 0.020 * S }));

    const elbowKnuckle = makeMesh('pod_yoke_knuckle', makeRoundedBox(0.072 * S, 0.072 * S, 0.072 * S, 0.018 * S, 2, 2.5), matTrim);
    elbowKnuckle.position.set(yokeElbow[0], yokeElbow[1], yokeElbow[2]);
    packSwayPivot.add(elbowKnuckle);

    const cableMesh = makeMesh('pod_power_conduit', makeTaperedTube([
        [L.spineW * 0.36, 0.02 * S, L.spineD * 0.72],
        [L.spineW * 0.55, 0.09 * S, L.spineD * 0.85],
        [L.podX - L.podW * 0.22, L.podBaseY - 0.06 * S, L.podZ + 0.04 * S]
    ], [0.015 * S, 0.014 * S, 0.014 * S], 12, 8), matTrim);
    packSwayPivot.add(cableMesh);

    const railTrack = markNamedPart(makeMesh('pod_elevation_rail', makeRoundedBox(0.056 * S, 0.20 * S, 0.068 * S, 0.010 * S, 2, 2.5), matMetal));
    railTrack.position.set(L.podX - L.podW * 0.32, L.podBaseY + 0.01 * S, L.podZ);
    packSwayPivot.add(railTrack);

    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [L.podX, L.podBaseY, L.podZ], {
        role: 'pod_elevation', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideMaxY] }, defaultOpenRatio: openAmount
    }));
    const podSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pod_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * 0.10 * S, 0] });

    const podHousing = markNamedPart(makeMesh('pod_launcher_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.026 * S, 2, 2.55)), matArmor));
    podSlideOffset.add(podHousing);

    const podFrontBay = markNamedPart(makeMesh('pod_missile_bay', makeRecessedPanel(L.podW * 0.90, L.podH * 0.86, L.bayDepth, 0.020 * S, L.bayRecess, 0.008 * S, { upAxis: '+z' }), matTrim));
    podFrontBay.position.set(0, 0, L.podD * 0.5 + 0.022 * S);
    podSlideOffset.add(podFrontBay);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.podH * 0.72, L.podD * 0.76, 0.008 * S, 2, 2.5));
    const cheekL = makeMesh('pod_armor_cheek_l', cheekGeo, matTrim);
    cheekL.position.set(-L.podW * 0.5 - 0.008 * S, 0, -0.01 * S);
    const cheekR = makeMesh('pod_armor_cheek_r', cheekGeo, matArmor);
    cheekR.position.set(L.podW * 0.5 + 0.008 * S, 0, -0.01 * S);
    podSlideOffset.add(cheekL, cheekR);
    cheekGeo.dispose();

    const topRail = makeMesh('pod_top_tactical_rail', makeRoundedBox(L.podW * 0.68, 0.026 * S, L.podD * 0.74, 0.008 * S, 1, 2.5), matTrim);
    topRail.position.set(0, L.podH * 0.5 + 0.009 * S, -0.01 * S);
    const carryHandle = makeMesh('pod_top_grab_handle', makeTaperedTube([
        [-0.065 * S, L.podH * 0.5 + 0.016 * S, -0.04 * S],
        [-0.055 * S, L.podH * 0.5 + 0.054 * S, -0.04 * S],
        [0.055 * S, L.podH * 0.5 + 0.054 * S, -0.04 * S],
        [0.065 * S, L.podH * 0.5 + 0.016 * S, -0.04 * S]
    ], 0.009 * S, 12, 8), matMetal);
    podSlideOffset.add(topRail, carryHandle);

    const rearShroud = makeMesh('pod_rear_exhaust_shroud', makeRoundedBox(L.podW * 0.80, L.podH * 0.72, 0.042 * S, 0.012 * S, 2, 2.5), matTrim);
    rearShroud.position.set(0, 0, -L.podD * 0.5 - 0.012 * S);
    podSlideOffset.add(rearShroud);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.78, 0], [L.rNozzle, 0.038 * S],
        [L.rNozzle * 0.82, 0.044 * S], [L.rNozzle * 0.65, 0.014 * S], [0, 0.014 * S]
    ], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const nz = makeMesh(`pod_rear_nozzle_${sgn > 0 ? 'r' : 'l'}`, nozzleGeo, matMetal);
        nz.position.set(sgn * L.podW * 0.22, 0, -L.podD * 0.5 - 0.020 * S);
        podSlideOffset.add(nz);
    }
    nozzleGeo.dispose();

    const opticHousing = markNamedPart(makeMesh('pod_targeter_housing', makeRoundedBox(0.088 * S, 0.088 * S, 0.14 * S, 0.016 * S, 2, 2.5), matTrim));
    opticHousing.position.set(L.podW * 0.5 + 0.048 * S, L.podH * 0.20, 0.03 * S);
    const opticBezelGeo = makeLatheProfile([[0, 0], [L.rOptic * 1.15, 0], [L.rOptic * 1.15, 0.022 * S], [L.rOptic * 0.88, 0.022 * S], [0, 0.016 * S]], 12);
    opticBezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = makeMesh('pod_targeter_bezel', opticBezelGeo, matMetal);
    opticBezel.position.set(L.podW * 0.5 + 0.048 * S, L.podH * 0.20, 0.092 * S);
    opticBezelGeo.dispose();
    const opticLens = makeMesh('pod_targeter_lens', new THREE.SphereGeometry(L.rOptic * 0.82, 12, 8), matGlass, false);
    opticLens.scale.set(1, 1, 0.45);
    opticLens.position.set(L.podW * 0.5 + 0.048 * S, L.podH * 0.20, 0.106 * S);
    const opticDiode = makeMesh('pod_targeter_diode', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    opticDiode.position.set(L.podW * 0.5 + 0.072 * S, L.podH * 0.20 + 0.026 * S, 0.102 * S);
    podSlideOffset.add(opticHousing, opticBezel, opticLens, opticDiode);

    const cols = isSix ? 3 : 2;
    const rows = isTwin ? 1 : 2;
    const rMissile = (isTwin ? 0.044 : isSix ? 0.030 : 0.034) * S;
    const pitchX = (isSix ? 0.086 : isTwin ? 0.118 : 0.092) * S;
    const pitchY = 0.082 * S;
    const bayFloorZ = L.podD * 0.5 + 0.009 * S;

    const tubeCollarGeo = makeLatheProfile([
        [0, 0], [rMissile * 1.14, 0], [rMissile * 1.14, 0.028 * S],
        [rMissile * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 12);
    tubeCollarGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [rMissile * 0.86, 0], [rMissile * 0.84, 0.026 * S],
        [rMissile * 0.52, 0.056 * S], [rMissile * 0.18, 0.070 * S], [0, 0.074 * S]
    ], 12);
    warheadGeo.rotateX(Math.PI * 0.5);

    let mIdx = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            mIdx++;
            const mx = (c - (cols - 1) * 0.5) * pitchX;
            const my = (r - (rows - 1) * 0.5) * pitchY;
            const collar = makeMesh(`pod_tube_collar_${mIdx}`, tubeCollarGeo, matMetal);
            collar.position.set(mx, my, bayFloorZ - 0.004 * S);
            const warhead = makeMesh(`pod_warhead_${mIdx}`, warheadGeo, matWarhead);
            warhead.position.set(mx, my, bayFloorZ + 0.008 * S);
            podSlideOffset.add(collar, warhead);
        }
    }
    tubeCollarGeo.dispose();
    warheadGeo.dispose();

    const matSideStencil = makeCanvasDecal('mat_pod_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.glow;
        ctx2d.fillRect(16, 20, w - 32, 22);
        ctx2d.fillStyle = pal.decal;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-07', w * 0.5, h * 0.52, w - 36);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ORDNANCE POD', w * 0.5, h * 0.82, w - 36);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('pod_stencil_decal_r', cheekR, matSideStencil, [L.podD * 0.56, L.podH * 0.52], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: podSlideOffset
    });

    const podFrontFaceZ = L.podD * 0.5 + 0.022 * S + L.bayDepth * 0.5;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', podSlideOffset, [0, L.podH * 0.45, podFrontFaceZ + 0.008 * S], {
        role: 'pod_blast_hatch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', { rot: [-openAmount * 1.65, 0, 0], pos: [0, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`pod_lid_hinge_${sgn > 0 ? 'r' : 'l'}`, hingeGeo, matMetal);
        kn.position.set(sgn * L.podW * 0.30, 0, 0);
        flapLidPivot.add(kn);
    }
    hingeGeo.dispose();

    const lidH = L.podH * 0.90;
    const blastLid = markNamedPart(makeMesh('pod_blast_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.92, lidH, 0.028 * S, 0.009 * S, 2, 2.5)), matArmor));
    blastLid.position.set(0, -lidH * 0.5, 0.016 * S);
    lidOffset.add(blastLid);

    const lidRibGeo = makeRoundedBox(L.podW * 0.78, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    for (const sy of [-0.18, -0.82]) {
        const rib = makeMesh(`pod_lid_rib_${sy > -0.5 ? 'top' : 'bot'}`, lidRibGeo, matTrim);
        rib.position.set(0, lidH * sy, 0.030 * S);
        lidOffset.add(rib);
    }
    lidRibGeo.dispose();

    const lidLed = makeMesh('pod_lid_status_led', makeRoundedBox(0.068 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlow, false);
    lidLed.position.set(L.podW * 0.24, -lidH * 0.82, 0.038 * S);
    lidOffset.add(lidLed);

    const matLidHazard = makeCanvasDecal('mat_pod_lid_hazard', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(16, 18, w - 32, 46);
        ctx2d.fillStyle = pal.glow;
        for (let x = -40; x < w; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 18); ctx2d.lineTo(x + 18, 18);
            ctx2d.lineTo(x + 42, 64); ctx2d.lineTo(x + 24, 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.decal;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.56, w - 36);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LIVE SALVO', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('pod_lid_hazard_decal', blastLid, matLidHazard, [L.podW * 0.72, lidH * 0.54], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: lidOffset
    });

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('muzzle_fx', podSlideOffset, [0, 0, podFrontFaceZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', podSlideOffset, [0, 0, -L.podD * 0.5 - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(spineChassis, { name: 'col_pod_spine', type: 'box', parentNode: packSwayPivot, layer: 'equipment' });
    addAutoCollider(podHousing, { name: 'col_pod_launcher', type: 'box', parentNode: podSlideOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}