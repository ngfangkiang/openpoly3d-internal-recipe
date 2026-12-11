// Asset: mech_shoulder_guard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted hard-surface mecha pauldron with hinged micro-missile hatch, articulated skirt & vernier thruster.
// Zeroed rest pose, host-envelope clearance, 5-tier PBR ladder, 512px tactical stencil decal.

export const meta = {
    id: 'mech_shoulder_guard',
    name: 'Mech Shoulder Guard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shoulder', 'hinged_missile_pod', 'articulated_armor_skirt', 'vectoring_vernier'],
    sceneTags: ['mech', 'pauldron', 'shoulder_guard', 'scifi', 'armor', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'crimson_ace'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        hasAntennaFin: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vanguard Standard', values: { colorway: 'vanguard_white', pauldronsTier: 2, scale: 1.0, hasMissilePod: true, hasAntennaFin: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Recon Light', values: { colorway: 'tactical_olive', pauldronsTier: 1, scale: 0.85, hasMissilePod: false, hasAntennaFin: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Crimson Salvo', values: { colorway: 'crimson_ace', pauldronsTier: 3, scale: 1.2, hasMissilePod: true, hasAntennaFin: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Combat Open', values: { colorway: 'vanguard_white', pauldronsTier: 2, scale: 1.05, hasMissilePod: true, hasAntennaFin: false, openAmount: 1.0, nightMode: true } },
        alt_silhouette: { label: 'Heavy Comms Guard', values: { colorway: 'tactical_olive', pauldronsTier: 3, scale: 0.95, hasMissilePod: false, hasAntennaFin: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['mech_chest_reactor', 'tactical_jump_pack', 'mecha_arm_shield', 'cyber_visor_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'crimson_ace'], 'vanguard_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const hasAntennaFin = options.hasAntennaFin !== undefined ? Boolean(options.hasAntennaFin) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, hasMissilePod, hasAntennaFin, openAmount, nightMode });

    const PALETTES = {
        vanguard_white: { primary: '#E8EEF5', trim: '#3A414A', accent: '#2F6FD6', steel: '#B8C4D0', core: '#00E5FF', stripe: '#FF9E2C', unitCode: 'RX-07' },
        tactical_olive: { primary: '#4D5E46', trim: '#2E333B', accent: '#D4A24C', steel: '#8E99A6', core: '#FF9E2C', stripe: '#E89B2D', unitCode: 'GM-42' },
        crimson_ace: { primary: '#B82F3E', trim: '#2C2F36', accent: '#E6B85C', steel: '#C2CCD6', core: '#FF3B6B', stripe: '#FFF6E5', unitCode: 'CA-01' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });
    const tierMul = 0.88 + (pauldronsTier - 1) * 0.14;

    const L = strictLayout({
        S,
        tierMul,
        clearX: Math.max(0.032 * S, (clr.strapClearance || 0.032) * S),
        bodyW: 0.30 * S * tierMul,
        bodyH: 0.26 * S * tierMul,
        bodyD: 0.38 * S * tierMul,
        crownH: 0.085 * S * tierMul,
        frameThick: 0.038 * S,
        outerPlateX: 0.16 * S * tierMul,
        outerPlateW: 0.056 * S,
        outerPlateH: 0.22 * S * tierMul,
        outerPlateD: 0.33 * S * tierMul,
        podW: 0.17 * S * tierMul,
        podH: 0.075 * S * tierMul,
        podD: 0.21 * S * tierMul,
        podCenterX: 0.13 * S * tierMul,
        podTopY: 0.205 * S * tierMul,
        podRearZ: -0.105 * S * tierMul,
        skirtPivotX: 0.175 * S * tierMul,
        skirtPivotY: -0.105 * S * tierMul,
        skirtH: 0.155 * S * tierMul,
        skirtD: 0.30 * S * tierMul,
        vernierX: 0.14 * S * tierMul,
        vernierY: 0.02 * S * tierMul,
        vernierZ: -0.185 * S * tierMul,
        rBell: 0.036 * S * tierMul,
        rBolt: 0.011 * S,
        rCore: 0.028 * S,
        rMissile: 0.019 * S * tierMul
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', aoMode: 'cool', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.14,
        microTexture: true, microKind: 'carbon_weave', aoMode: 'cool'
    });
    const matAccent = makeMat('mat_armor_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.46, metalness: 0.18, aoMode: 'warm'
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_gasket', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_optic_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.65, depthWrite: false
    });
    const matCore = makeMat('mat_emissive_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matWarhead = makeMat('mat_missile_warhead', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.44, metalness: 0.12
    });

    const matStencilDecal = makeCanvasDecal('mat_mech_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.12);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x0 = w * (0.10 + i * 0.14);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.74);
            ctx.lineTo(x0 + w * 0.08, h * 0.74);
            ctx.lineTo(x0 + w * 0.04, h * 0.86);
            ctx.lineTo(x0 - w * 0.04, h * 0.86);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(h * 0.26)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.48, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_armor_accent) matByName.mat_armor_accent.color.set(p.accent);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_emissive_core) {
            matByName.mat_emissive_core.color.set(p.core);
            setDayEmissive(matByName.mat_emissive_core, p.core, 0.25);
            setNightEmissive(matByName.mat_emissive_core, p.core, 1.5);
        }
    });

    // 1. Fixed Inner Shoulder Mounting Yoke & Shock Collar (at attach-point [0, 0, 0])
    const yokeRing = markNamedPart(makeMesh('mount_yoke_collar', makeRoundedBox(0.065 * S, 0.14 * S, 0.16 * S, 0.016 * S, 2, 2.4), matTrim));
    yokeRing.position.set(0.012 * S, 0, 0);
    const gasket = makeMesh('mount_rubber_gasket', makeRoundedBox(0.036 * S, 0.156 * S, 0.176 * S, 0.012 * S, 2, 2.3), matRubber);
    gasket.position.set(-0.008 * S, 0, 0);
    const trunnionPin = makeMesh('mount_trunnion_pin', makeLatheProfile([
        [0, -0.095 * S], [0.022 * S, -0.095 * S], [0.026 * S, -0.08 * S],
        [0.026 * S, 0.08 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 14), matSteel);
    trunnionPin.rotation.x = Math.PI * 0.5;
    trunnionPin.position.set(0.044 * S, 0.01 * S, 0);
    animGroup.add(yokeRing, gasket, trunnionPin);

    // 2. Main Articulated Pauldron Pivot (Z-Roll Shoulder Lift)
    const pauldronPivot = markNamedPart(mountPivotAtLocal('pauldron_main_pivot', animGroup, [0.044 * S, 0.01 * S, 0], {
        role: 'pauldron_lift', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 42] }
    }));

    const yokeBridge = makeStrutBetween('yoke_hinge_bridge', [-0.015 * S, 0, 0], [0.09 * S, 0.035 * S, 0], [0.024 * S, 0.028 * S], matSteel, { embed: 0.016 * S, parent: pauldronPivot });
    void yokeBridge;

    // Inner composite structural core frame
    const innerFrame = markNamedPart(makeMesh('pauldron_inner_frame', makeRoundedBox(
        L.bodyW * 0.86, L.bodyH * 0.84, L.bodyD * 0.90, 0.024 * S, 2, 2.3
    ), matTrim));
    innerFrame.position.set(L.bodyW * 0.42, 0.03 * S, 0);
    pauldronPivot.add(innerFrame);

    // Sculpted Primary Upper Pauldron Shell (angular beveled mecha silhouette via makeBeveledExtrude)
    const shellPts = [
        [-L.bodyW * 0.10, -L.bodyH * 0.16],
        [L.bodyW * 0.08, L.bodyH * 0.46],
        [L.bodyW * 0.58, L.bodyH * 0.54],
        [L.bodyW * 0.94, L.bodyH * 0.24],
        [L.bodyW * 0.98, -L.bodyH * 0.34],
        [L.bodyW * 0.72, -L.bodyH * 0.40],
        [L.bodyW * 0.58, 0.08 * S],
        [L.bodyW * 0.14, 0.10 * S]
    ];
    const mainShell = markNamedPart(makeMesh('pauldron_crown_shell', makeBeveledExtrude(
        shellPts, L.bodyD, 0.018 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 3, smoothBevel: true }
    ), matArmor));
    mainShell.position.set(0.01 * S, 0.04 * S, 0);
    pauldronPivot.add(mainShell);

    // Upper stepped accent ridge (clear of Z-fighting by >= 0.012 * S)
    const crestRidge = makeMesh('pauldron_crest_ridge', makeRoundedBox(
        L.bodyW * 0.62, L.crownH * 0.56, L.bodyD * 0.82, 0.014 * S, 2, 2.4, 0.88
    ), matAccent);
    crestRidge.position.set(L.bodyW * 0.42, L.bodyH * 0.56 + 0.028 * S, 0);
    pauldronPivot.add(crestRidge);

    // Front (+Z) & Rear (-Z) Sloped Glacis Armor Plates with Recessed Intake Louvers
    for (const [idx, zSign] of [1, -1].entries()) {
        const tag = zSign > 0 ? 'front' : 'rear';
        const glacis = makeMesh(`pauldron_glacis_${tag}`, makeRoundedBox(
            L.bodyW * 0.70, L.bodyH * 0.62, 0.042 * S, 0.012 * S, 2, 2.35
        ), matArmor);
        glacis.position.set(L.bodyW * 0.50, 0.03 * S, zSign * (L.bodyD * 0.50 + 0.008 * S));
        pauldronPivot.add(glacis);

        const ventBay = makeMesh(`pauldron_vent_${tag}`, makeRecessedPanel(
            L.bodyW * 0.44, L.bodyH * 0.30, 0.032 * S, 0.016 * S, 0.018 * S, 0.006 * S,
            { upAxis: zSign > 0 ? '+z' : '-z' }
        ), matTrim);
        ventBay.position.set(L.bodyW * 0.52, 0.035 * S, zSign * (L.bodyD * 0.50 + 0.024 * S));
        pauldronPivot.add(ventBay);

        for (let b = -1; b <= 1; b++) {
            const louver = makeMesh(`pauldron_louver_${tag}_${b + 2}`, makeRoundedBox(
                L.bodyW * 0.36, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.2
            ), matSteel);
            louver.position.set(L.bodyW * 0.52, 0.035 * S + b * 0.026 * S, zSign * (L.bodyD * 0.50 + 0.028 * S));
            louver.rotation.x = zSign * 0.32;
            pauldronPivot.add(louver);
        }
        void idx;
    }

    // Outer Hero Shield Plate (+X) with Recessed Bay, Grab Bar, Bolts & 512px Stencil Decal
    const outerPlate = markNamedPart(makeMesh('pauldron_outer_plate', makeRoundedBox(
        L.outerPlateW, L.outerPlateH, L.outerPlateD, 0.015 * S, 2, 2.4
    ), matArmor));
    outerPlate.position.set(L.bodyW * 0.94, 0.01 * S, 0);
    pauldronPivot.add(outerPlate);

    const outerRecess = makeMesh('pauldron_outer_recess', makeRecessedPanel(
        0.026 * S, L.outerPlateH * 0.52, L.outerPlateD * 0.58, 0.016 * S, 0.014 * S, 0.005 * S,
        { upAxis: '+x' }
    ), matTrim);
    outerRecess.position.set(L.bodyW * 0.94 + L.outerPlateW * 0.44, 0.01 * S, 0);
    pauldronPivot.add(outerRecess);

    const stencilPlate = makeMesh('pauldron_stencil_mount', makeRoundedBox(
        0.018 * S, L.outerPlateH * 0.40, L.outerPlateD * 0.48, 0.004 * S, 1, 2.2
    ), matArmor);
    stencilPlate.position.set(L.bodyW * 0.94 + L.outerPlateW * 0.52, 0.01 * S, 0);
    pauldronPivot.add(stencilPlate);

    mountSurfaceDecal('decal_unit_stencil', stencilPlate, matStencilDecal,
        [L.outerPlateD * 0.42, L.outerPlateH * 0.32],
        { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pauldronPivot }
    );

    // Chunky 1.5x Corner Hex Bolts on Outer Plate
    for (const [bIdx, [by, bz]] of [
        [L.outerPlateH * 0.38, L.outerPlateD * 0.38],
        [L.outerPlateH * 0.38, -L.outerPlateD * 0.38],
        [-L.outerPlateH * 0.38, L.outerPlateD * 0.38],
        [-L.outerPlateH * 0.38, -L.outerPlateD * 0.38]
    ].entries()) {
        const bolt = makeMesh(`pauldron_bolt_${bIdx + 1}`, makeLatheProfile([
            [0, -0.012 * S], [L.rBolt, -0.012 * S], [L.rBolt, 0.010 * S],
            [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
        ], 6), matSteel);
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.position.set(L.bodyW * 0.94 + L.outerPlateW * 0.48, 0.01 * S + by, bz);
        pauldronPivot.add(bolt);
    }

    // Heavy Maintenance Grab-Handle Bar along upper outer ridge
    const grabBar = makeMesh('pauldron_grab_bar', makeTaperedTube([
        [L.bodyW * 0.88, L.outerPlateH * 0.52, -0.095 * S],
        [L.bodyW * 0.98, L.outerPlateH * 0.58, -0.085 * S],
        [L.bodyW * 0.98, L.outerPlateH * 0.58, 0.085 * S],
        [L.bodyW * 0.88, L.outerPlateH * 0.52, 0.095 * S]
    ], 0.012 * S, 16, 8), matSteel);
    pauldronPivot.add(grabBar);

    // 3. Embedded Front Tactical Sensor / Energy Core (`core_pivot`)
    const sensorHousing = makeMesh('sensor_housing', makeRoundedBox(
        0.075 * S, 0.072 * S, 0.056 * S, 0.014 * S, 2, 2.4
    ), matTrim);
    sensorHousing.position.set(L.bodyW * 0.82, L.bodyH * 0.36, L.bodyD * 0.46);
    pauldronPivot.add(sensorHousing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pauldronPivot,
        [L.bodyW * 0.82, L.bodyH * 0.36, L.bodyD * 0.46 + 0.022 * S],
        { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 } }
    ));
    const coreGem = makeMesh('sensor_core_lens', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.45);
    corePivot.add(coreGem);

    const opticGlass = makeMesh('sensor_optic_glass', makeRoundedBox(
        L.rCore * 2.15, L.rCore * 2.05, 0.014 * S, 0.006 * S, 2, 2.4
    ), matOptic, false);
    opticGlass.position.set(L.bodyW * 0.82, L.bodyH * 0.36, L.bodyD * 0.46 + 0.032 * S);
    pauldronPivot.add(opticGlass);

    // 4. Hinged Upper Pod / Vent Hatch (`lid_pivot` — Mandatory `hinge_mechanism` contract)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', pauldronPivot,
        [L.podCenterX, L.podTopY + (hasMissilePod ? L.podH : 0.018 * S), L.podRearZ],
        { role: 'pod_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: 0 }
    ));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

    if (hasMissilePod) {
        const podBox = markNamedPart(makeMesh('missile_pod_housing', makeRecessedPanel(
            L.podW, L.podH, L.podD, 0.018 * S, L.podH * 0.62, 0.008 * S, { upAxis: '+y' }
        ), matTrim));
        podBox.position.set(L.podCenterX, L.podTopY + L.podH * 0.46, 0);
        pauldronPivot.add(podBox);

        for (const [mIdx, [mx, mz]] of [
            [-0.038 * S * L.tierMul, -0.044 * S * L.tierMul],
            [0.038 * S * L.tierMul, -0.044 * S * L.tierMul],
            [-0.038 * S * L.tierMul, 0.044 * S * L.tierMul],
            [0.038 * S * L.tierMul, 0.044 * S * L.tierMul]
        ].entries()) {
            const missile = makeMesh(`missile_warhead_${mIdx + 1}`, makeLatheProfile([
                [0, 0], [L.rMissile, 0], [L.rMissile, 0.032 * S],
                [L.rMissile * 0.72, 0.052 * S], [0, 0.064 * S]
            ], 12), matWarhead);
            missile.position.set(L.podCenterX + mx, L.podTopY + 0.022 * S, mz);
            pauldronPivot.add(missile);
        }

        const podLid = markNamedPart(makeMesh('missile_lid_plate', makeRoundedBox(
            L.podW * 1.04, 0.026 * S, L.podD * 1.04, 0.008 * S, 2, 2.4
        ), matArmor));
        podLid.position.set(0, 0.012 * S, L.podD * 0.50);
        const lidStripe = makeMesh('missile_lid_stripe', makeRoundedBox(
            L.podW * 0.76, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.2
        ), matAccent);
        lidStripe.position.set(0, 0.026 * S, L.podD * 0.74);
        lidOpenOffset.add(podLid, lidStripe);
    } else {
        const ventHatch = markNamedPart(makeMesh('top_vent_hatch', makeRoundedBox(
            L.podW * 0.88, 0.022 * S, L.podD * 0.80, 0.008 * S, 2, 2.3
        ), matTrim));
        ventHatch.position.set(0, 0.008 * S, L.podD * 0.40);
        lidOpenOffset.add(ventHatch);
    }

    for (const hSide of [-1, 1]) {
        const hingeKnuckle = makeMesh(`lid_hinge_knuckle_${hSide > 0 ? 'r' : 'l'}`, makeRoundedBox(
            0.024 * S, 0.026 * S, 0.028 * S, 0.006 * S, 2, 2.3
        ), matSteel);
        hingeKnuckle.position.set(hSide * L.podW * 0.34, 0, 0);
        lidOpenOffset.add(hingeKnuckle);
    }

    // 5. Lower Articulated Armor Skirt (`skirt_flap_pivot`)
    const skirtPivot = markNamedPart(mountPivotAtLocal('skirt_flap_pivot', pauldronPivot,
        [L.skirtPivotX, L.skirtPivotY, 0],
        { role: 'armor_skirt', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-5, 45] } }
    ));
    const skirtOffset = makeOffsetGroup(skirtPivot, 'skirt_open_offset', { rot: [0, 0, openAmount * 0.45] });

    const skirtPlate = markNamedPart(makeMesh('skirt_armor_plate', makeRoundedBox(
        0.046 * S, L.skirtH, L.skirtD, 0.012 * S, 2, 2.4, 0.92
    ), matArmor));
    skirtPlate.position.set(0.018 * S, -L.skirtH * 0.46, 0);
    const skirtTrim = makeMesh('skirt_bottom_trim', makeRoundedBox(
        0.056 * S, 0.032 * S, L.skirtD * 0.88, 0.008 * S, 2, 2.3
    ), matAccent);
    skirtTrim.position.set(0.020 * S, -L.skirtH * 0.84, 0);
    const skirtGlow = makeMesh('skirt_status_bar', makeRoundedBox(
        0.016 * S, 0.014 * S, L.skirtD * 0.44, 0.004 * S, 1, 2.2
    ), matCore, false);
    skirtGlow.position.set(0.046 * S, -L.skirtH * 0.62, 0);
    skirtOffset.add(skirtPlate, skirtTrim, skirtGlow);

    for (const sZ of [-0.095 * S, 0.095 * S]) {
        const sHinge = makeMesh(`skirt_hinge_${sZ > 0 ? 'f' : 'r'}`, makeRoundedBox(
            0.034 * S, 0.034 * S, 0.032 * S, 0.008 * S, 2, 2.3
        ), matSteel);
        sHinge.position.set(0.008 * S, 0, sZ);
        skirtOffset.add(sHinge);
    }

    // 6. Rear Vectoring Vernier Thruster Bell & Flap (`vernier_flap_pivot` — Back-3/4 Polish)
    const vernierPivot = markNamedPart(mountPivotAtLocal('vernier_flap_pivot', pauldronPivot,
        [L.vernierX, L.vernierY, L.vernierZ],
        { role: 'thruster_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 15] } }
    ));
    const vernierOffset = makeOffsetGroup(vernierPivot, 'vernier_offset', { rot: [-openAmount * 0.48, 0, 0] });

    const vernierShroud = makeMesh('vernier_shroud_flap', makeRoundedBox(
        0.13 * S * L.tierMul, 0.095 * S * L.tierMul, 0.055 * S, 0.012 * S, 2, 2.4
    ), matTrim);
    vernierShroud.position.set(0, 0.01 * S, -0.022 * S);
    vernierOffset.add(vernierShroud);

    for (const [vIdx, vx] of [-0.036 * S * L.tierMul, 0.036 * S * L.tierMul].entries()) {
        const bell = makeMesh(`vernier_bell_${vIdx + 1}`, makeLatheProfile([
            [0, 0], [L.rBell * 0.65, 0], [L.rBell * 0.72, -0.024 * S],
            [L.rBell, -0.068 * S], [L.rBell * 0.84, -0.068 * S], [0, -0.048 * S]
        ], 14), matSteel);
        bell.rotation.x = Math.PI * 0.5;
        bell.position.set(vx, 0.005 * S, -0.018 * S);
        const throatGlow = makeMesh(`vernier_throat_glow_${vIdx + 1}`, makeLatheProfile([
            [0, 0], [L.rBell * 0.56, 0], [L.rBell * 0.44, -0.016 * S], [0, -0.016 * S]
        ], 10), matCore, false);
        throatGlow.rotation.x = Math.PI * 0.5;
        throatGlow.position.set(vx, 0.005 * S, -0.056 * S);
        vernierOffset.add(bell, throatGlow);
    }

    // 7. Asymmetric Tactical Comms Blade Antenna (Structure Knob)
    if (hasAntennaFin) {
        const antBase = makeMesh('antenna_transceiver_base', makeRoundedBox(
            0.052 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.3
        ), matTrim);
        antBase.position.set(0.055 * S, L.bodyH * 0.50, -L.bodyD * 0.34);
        const bladePts = [
            [0, 0], [0.042 * S, 0], [0.018 * S, 0.22 * S * L.tierMul], [-0.012 * S, 0.24 * S * L.tierMul], [-0.024 * S, 0.06 * S]
        ];
        const antBlade = markNamedPart(makeMesh('antenna_comms_blade', makeBeveledExtrude(
            bladePts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, smoothBevel: true }
        ), matAccent));
        antBlade.position.set(0.055 * S, L.bodyH * 0.52, -L.bodyD * 0.34);
        antBlade.rotation.x = -0.18;
        const antTip = makeMesh('antenna_beacon_tip', makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matCore, false);
        antTip.position.set(0.055 * S, L.bodyH * 0.52 + 0.23 * S * L.tierMul, -L.bodyD * 0.34 - 0.042 * S * L.tierMul);
        pauldronPivot.add(antBase, antBlade, antTip);
    }

    // 8. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', lidOpenOffset, [0, 0.032 * S, L.podD * 0.50], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx', vernierOffset, [0, 0.005 * S, -0.092 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_pauldron_main', type: 'box', parentNode: pauldronPivot,
        center: [L.bodyW * 0.52, 0.04 * S, 0],
        halfExtents: [L.bodyW * 0.54, L.bodyH * 0.62, L.bodyD * 0.54],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pauldron_skirt', type: 'box', parentNode: skirtPivot,
        center: [0.02 * S, -L.skirtH * 0.46, 0],
        halfExtents: [0.04 * S, L.skirtH * 0.52, L.skirtD * 0.50],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mount_yoke', type: 'box', parentNode: animGroup,
        center: [0.01 * S, 0, 0],
        halfExtents: [0.045 * S, 0.08 * S, 0.09 * S],
        layer: 'equipment'
    });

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