// Asset: shoulder_missile_pod | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical shoulder-mounted micro-missile pod with dorsal harness, 2-axis gimbal pylon, recessed salvo cells & hinged armored blast door.

export const meta = {
    id: 'shoulder_missile_pod',
    name: 'Tactical Shoulder Missile Pod',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'hinged_hatch', 'ranged_ordnance'],
    sceneTags: ['missile_pod', 'shoulder_weapon', 'scifi', 'mecha', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'vanguard_white', 'stealth_onyx'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        cellLayout: { type: 'select', group: 'structure', default: 'salvo_6', options: ['salvo_4', 'salvo_6', 'salvo_9'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 6-Cell Ready', values: { colorway: 'tactical_olive', pauldronsTier: 2, cellLayout: 'salvo_6', strapMode: 'tucked', openAmount: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth 4-Cell Sealed', values: { colorway: 'stealth_onyx', pauldronsTier: 1, cellLayout: 'salvo_4', strapMode: 'tucked', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard 9-Cell Full', values: { colorway: 'vanguard_white', pauldronsTier: 3, cellLayout: 'salvo_9', strapMode: 'worn', openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lock-On', values: { colorway: 'stealth_onyx', pauldronsTier: 2, cellLayout: 'salvo_6', strapMode: 'worn', openAmount: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard 9-Cell Half', values: { colorway: 'vanguard_white', pauldronsTier: 1, cellLayout: 'salvo_9', strapMode: 'tucked', openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_shoulder_cannon', 'tactical_jetpack', 'guided_micro_missile', 'cyber_trooper_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'vanguard_white', 'stealth_onyx'], 'tactical_olive');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const cellLayout = pick(options.cellLayout, ['salvo_4', 'salvo_6', 'salvo_9'], 'salvo_6');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cellLayout, strapMode, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_olive: { armor: '#4B5D44', trim: '#3A414A', metal: '#B8C4D0', warhead: '#C93B4B', accent: '#FF9E2C', strap: '#5A3A22' },
        vanguard_white: { armor: '#EEF5FB', trim: '#2F6FD6', metal: '#D4A24C', warhead: '#C93B4B', accent: '#00E5FF', strap: '#3A414A' },
        stealth_onyx: { armor: '#3A414A', trim: '#525964', metal: '#B8C4D0', warhead: '#FF9E2C', accent: '#FF3B6B', strap: '#2E333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const cols = cellLayout === 'salvo_4' ? 2 : 3;
    const rows = cellLayout === 'salvo_9' ? 3 : 2;
    const cellPitch = 0.076 * S;
    const podW = cols * cellPitch + 0.092 * S;
    const podH = rows * cellPitch + 0.088 * S;
    const podD = 0.29 * S;
    const backClearZ = Math.max(0.052 * S, (clr.backClearZ || 0.048) * S);
    const shoulderX = (clr.scapulaHalfW || 0.14) * S + 0.03 * S + (pauldronsTier - 1) * 0.022 * S;
    const podBaseY = (clr.pauldronClearY || 0.11) * S + 0.075 * S + (pauldronsTier - 1) * 0.025 * S;

    const L = strictLayout({
        S, cols, rows, cellPitch, podW, podH, podD,
        rTube: 0.030 * S,
        rWarhead: 0.024 * S,
        rLens: 0.022 * S,
        rPin: 0.014 * S,
        rRivet: 0.008 * S,
        backClearZ,
        spineW: 0.22 * S,
        spineH: 0.28 * S,
        spineD: 0.085 * S,
        podX: shoulderX,
        podBaseY,
        podCenterZ: 0.095 * S,
        trunnionRiseY: podH * 0.5 + 0.034 * S,
        lidThick: 0.022 * S,
        lidHingeZ: -0.020 * S
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.12, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWarhead = makeMat('mat_pod_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.40, metalness: 0.10
    });
    const matStrap = makeMat('mat_pod_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matLens = makeMat('mat_pod_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D2228';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.save();
        ctx.beginPath();
        ctx.rect(28, h - 76, w - 56, 44);
        ctx.clip();
        ctx.fillStyle = '#FF9E2C';
        for (let x = -h; x < w + h; x += 44) {
            ctx.beginPath();
            ctx.moveTo(x, h - 76);
            ctx.lineTo(x + 22, h - 76);
            ctx.lineTo(x - 10, h - 32);
            ctx.lineTo(x - 32, h - 32);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`MK-${cols * rows} SALVO`, w * 0.5, h * 0.42, w - 76);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08, transparent: true });

    const matSideDecal = makeCanvasDecal('mat_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(32, 34, 28, h - 68);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER BLAST', 78, h * 0.38, w - 108);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('UNIT 04 // LOCK', 78, h * 0.68, w - 108);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_strap) matByName.mat_pod_strap.color.set(p.strap);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(p.accent);
            setDayEmissive(matByName.mat_pod_glow, p.accent, 0.28);
            setNightEmissive(matByName.mat_pod_glow, p.accent, 1.45);
        }
    });

    // 1. Static Back-Mount Harness Plate & Optional Worn Straps (animGroup)
    const mountPlate = markNamedPart(makeMesh('harness_mount_plate', makeRoundedBox(0.20 * S, 0.24 * S, 0.032 * S, 0.010 * S, 2, 2.4), matTrim));
    mountPlate.position.set(0, 0, 0.016 * S);
    animGroup.add(mountPlate);

    for (const [idx, sx] of [-1, 1].entries()) {
        for (const [jdx, sy] of [-1, 1].entries()) {
            const lug = makeMesh(`mount_clamp_lug_${idx}_${jdx}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.3), matMetal);
            lug.position.set(sx * 0.085 * S, sy * 0.095 * S, 0.022 * S);
            animGroup.add(lug);
        }
    }

    if (strapMode === 'worn') {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const side = sgn < 0 ? 'l' : 'r';
            const startPt = [sgn * 0.088 * S, 0.095 * S, 0.018 * S];
            const endPt = [sgn * 0.092 * S, -0.105 * S, 0.018 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.010 * S, clearance: 0.012 * S
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap)));
            const buckle = makeMesh(`harness_buckle_${side}_${idx}`, makeRoundedBox(0.046 * S, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.3), matMetal);
            buckle.position.set(sgn * 0.088 * S, 0.095 * S, 0.024 * S);
            animGroup.add(buckle);
        }
    }

    // 2. Pack Sway Pivot (Central Power Spine + Asymmetric Counter-Pack + Shoulder Pylon)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, 0.01 * S, L.backClearZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const spineBody = markNamedPart(makeMesh('spine_chassis', makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.020 * S, 2, 2.45), matArmor));
    spineBody.position.set(0, 0, L.spineD * 0.5);
    packSwayPivot.add(spineBody);

    const spineCenterRib = makeMesh('spine_center_rib', makeRoundedBox(0.068 * S, L.spineH * 0.86, L.spineD + 0.016 * S, 0.012 * S, 2, 2.3), matTrim);
    spineCenterRib.position.set(0, 0, L.spineD * 0.5 + 0.004 * S);
    packSwayPivot.add(spineCenterRib);

    for (const [idx, sy] of [-0.075 * S, 0.075 * S].entries()) {
        makeStrutBetween(`mount_shock_bridge_${idx}`, [0, sy, -L.backClearZ + 0.018 * S], [0, sy, 0.025 * S], [0.018 * S, 0.016 * S], matMetal, { embed: 0.015 * S, parent: packSwayPivot });
    }

    // Asymmetric -X Comms & Capacitor Counter-Module
    const counterPack = markNamedPart(makeMesh('comms_capacitor_pack', makeRoundedBox(0.082 * S, 0.165 * S, 0.074 * S, 0.016 * S, 2, 2.4), matTrim));
    counterPack.position.set(-L.spineW * 0.5 - 0.032 * S, -0.02 * S, L.spineD * 0.52);
    packSwayPivot.add(counterPack);

    const chargeStrip = makeMesh('capacitor_charge_led', makeRoundedBox(0.016 * S, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.2), matGlow, false);
    chargeStrip.position.set(-L.spineW * 0.5 - 0.032 * S, -0.01 * S, L.spineD * 0.52 + 0.037 * S);
    packSwayPivot.add(chargeStrip);

    const whipAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [-L.spineW * 0.5 - 0.035 * S, 0.055 * S, L.spineD * 0.5],
        [-L.spineW * 0.5 - 0.055 * S, 0.22 * S, L.spineD * 0.46],
        [-L.spineW * 0.5 - 0.072 * S, 0.36 * S, L.spineD * 0.42]
    ], [0.008 * S, 0.004 * S, 0.0025 * S], 10, 6), matMetal);
    packSwayPivot.add(whipAntenna);

    // Armored Shoulder Pylon Arm (+X) connecting spine_chassis to pod_yaw_pivot
    const pylonShoulderAnchor = [L.spineW * 0.42, 0.065 * S, L.spineD * 0.52];
    const pylonTurretAnchor = [L.podX, L.podBaseY - 0.015 * S, L.podCenterZ];
    makeStrutBetween('pylon_main_boom', pylonShoulderAnchor, pylonTurretAnchor, [0.032 * S, 0.026 * S], matTrim, { embed: 0.022 * S, parent: packSwayPivot });
    makeStrutBetween('pylon_brace_strut', [L.spineW * 0.44, -0.045 * S, L.spineD * 0.54], [L.podX - 0.015 * S, L.podBaseY - 0.022 * S, L.podCenterZ], [0.016 * S, 0.014 * S], matMetal, { embed: 0.018 * S, parent: packSwayPivot });

    const powerConduit = makeMesh('pylon_power_conduit', makeTaperedTube([
        [L.spineW * 0.36, 0.02 * S, L.spineD * 0.78],
        [(L.spineW * 0.45 + L.podX) * 0.5, L.podBaseY * 0.45, L.podCenterZ + 0.035 * S],
        [L.podX, L.podBaseY - 0.01 * S, L.podCenterZ + 0.01 * S]
    ], [0.013 * S, 0.012 * S, 0.011 * S], 12, 8), matStrap);
    packSwayPivot.add(powerConduit);

    const turretRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.060 * S, 0.012 * S], [0.052 * S, 0.032 * S], [0.044 * S, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const turretPedestal = makeMesh('pylon_turret_ring', turretRingGeo, matMetal);
    turretPedestal.position.set(L.podX, L.podBaseY - 0.036 * S, L.podCenterZ);
    packSwayPivot.add(turretPedestal);

    // 3. Gimbal Yaw Pivot & Twin U-Shaped Trunnion Cradle
    const podYawPivot = markNamedPart(mountPivotAtLocal('pod_yaw_pivot', packSwayPivot, [L.podX, L.podBaseY, L.podCenterZ], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));

    const cradleBase = makeMesh('gimbal_cradle_base', makeRoundedBox(L.podW + 0.056 * S, 0.028 * S, 0.11 * S, 0.008 * S, 2, 2.3), matTrim);
    cradleBase.position.set(0, 0.012 * S, 0);
    podYawPivot.add(cradleBase);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const cheek = makeMesh(`gimbal_trunnion_cheek_${idx}`, makeRoundedBox(0.024 * S, L.trunnionRiseY + 0.012 * S, 0.072 * S, 0.008 * S, 2, 2.3), matTrim);
        cheek.position.set(sgn * (L.podW * 0.5 + 0.020 * S), L.trunnionRiseY * 0.5 + 0.010 * S, 0);
        podYawPivot.add(cheek);

        const trunnionCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 12);
        const trunnionCap = makeMesh(`gimbal_trunnion_cap_${idx}`, trunnionCapGeo, matMetal);
        trunnionCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        trunnionCap.position.set(sgn * (L.podW * 0.5 + 0.028 * S), L.trunnionRiseY, 0);
        podYawPivot.add(trunnionCap);
    }

    // 4. Missile Pod Pitch Pivot (Main Recessed Launcher Housing + Warheads + Rear Exhaust + Targeter)
    const podPitchPivot = markNamedPart(mountPivotAtLocal('pod_pitch_pivot', podYawPivot, [0, L.trunnionRiseY, 0], {
        role: 'weapon_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 18] }
    }));

    const podHousing = markNamedPart(makeMesh(
        'pod_housing_main',
        makeRecessedPanel(L.podW, L.podH, L.podD, 0.028 * S, 0.044 * S, 0.012 * S, { upAxis: '+z' }),
        matArmor
    ));
    podPitchPivot.add(podHousing);

    // Top & Bottom Armored Rib Shrouds (stepped by >= 0.008*S to prevent Z-fighting)
    const topShroud = makeMesh('pod_top_shroud', makeRoundedBox(L.podW - 0.028 * S, 0.022 * S, L.podD - 0.055 * S, 0.008 * S, 2, 2.3), matTrim);
    topShroud.position.set(0, L.podH * 0.5 + 0.006 * S, -0.015 * S);
    podPitchPivot.add(topShroud);

    const botKeel = makeMesh('pod_bottom_keel', makeRoundedBox(L.podW - 0.036 * S, 0.020 * S, L.podD - 0.048 * S, 0.008 * S, 2, 2.3), matTrim);
    botKeel.position.set(0, -L.podH * 0.5 - 0.005 * S, 0);
    podPitchPivot.add(botKeel);

    for (const [idx, sx] of [-1, 1].entries()) {
        for (const [jdx, sz] of [-1, 1].entries()) {
            const rivet = makeMesh(`pod_armor_rivet_${idx}_${jdx}`, makeRoundedBox(L.rRivet * 1.8, L.rRivet * 1.8, L.rRivet * 1.8, 0.003 * S, 1, 2.0), matMetal);
            rivet.position.set(sx * (L.podW * 0.5 + 0.002 * S), L.podH * 0.34, sz * (L.podD * 0.36));
            podPitchPivot.add(rivet);
        }
    }

    // Rear Exhaust Blast Louver Bay (-Z face for back_34 richness)
    const rearExhaust = markNamedPart(makeMesh(
        'pod_rear_exhaust_bay',
        makeRecessedPanel(L.podW * 0.82, L.podH * 0.78, 0.036 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearExhaust.position.set(0, 0, -L.podD * 0.5 - 0.006 * S);
    podPitchPivot.add(rearExhaust);

    const exhaustCore = makeMesh('pod_exhaust_heat_core', makeRoundedBox(L.podW * 0.58, L.podH * 0.44, 0.010 * S, 0.003 * S, 1, 2.0), matGlow, false);
    exhaustCore.position.set(0, 0, -L.podD * 0.5 - 0.004 * S);
    podPitchPivot.add(exhaustCore);

    for (let lv = 0; lv < 3; lv++) {
        const ly = ((lv - 1) / 1.5) * (L.podH * 0.34);
        const louver = makeMesh(`pod_exhaust_louver_${lv}`, makeRoundedBox(L.podW * 0.68, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.0), matMetal);
        louver.position.set(0, ly, -L.podD * 0.5 - 0.018 * S);
        louver.rotation.x = 0.28;
        podPitchPivot.add(louver);
    }

    // Recessed Launch Tubes & Sculpted Warhead Nose Cones
    const tubeGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rTube, -0.020 * S], [L.rTube, 0.028 * S],
        [L.rTube * 0.78, 0.028 * S], [L.rTube * 0.78, 0.002 * S], [0, 0.002 * S]
    ], 14);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rWarhead, 0], [L.rWarhead, 0.018 * S],
        [L.rWarhead * 0.86, 0.036 * S], [L.rWarhead * 0.46, 0.056 * S], [0, 0.064 * S]
    ], 14);

    for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
            const cx = (c - (L.cols - 1) * 0.5) * L.cellPitch;
            const cy = (r - (L.rows - 1) * 0.5) * L.cellPitch;
            const cellIdx = r * L.cols + c + 1;

            const tube = makeMesh(`launch_tube_${cellIdx}`, tubeGeo, matTrim);
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(cx, cy, L.podD * 0.5 - 0.042 * S);
            podPitchPivot.add(tube);

            const warhead = makeMesh(`missile_warhead_${cellIdx}`, warheadGeo, matWarhead);
            warhead.rotation.x = Math.PI * 0.5;
            warhead.position.set(cx, cy, L.podD * 0.5 - 0.040 * S);
            podPitchPivot.add(warhead);

            const seekerTip = makeMesh(`missile_seeker_tip_${cellIdx}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.0), matMetal);
            seekerTip.position.set(cx, cy, L.podD * 0.5 + 0.020 * S);
            podPitchPivot.add(seekerTip);
        }
    }

    // Asymmetric Outboard Laser Target-Designator Pod (+X side of podPitchPivot)
    const targeterBox = markNamedPart(makeMesh('laser_targeter_housing', makeRoundedBox(0.064 * S, 0.072 * S, 0.145 * S, 0.014 * S, 2, 2.4), matTrim));
    targeterBox.position.set(L.podW * 0.5 + 0.044 * S, L.podH * 0.20, 0.015 * S);
    podPitchPivot.add(targeterBox);

    makeStrutBetween('targeter_mount_clamp', [L.podW * 0.44, L.podH * 0.20, 0.015 * S], [L.podW * 0.5 + 0.040 * S, L.podH * 0.20, 0.015 * S], [0.018 * S, 0.016 * S], matMetal, { embed: 0.012 * S, parent: podPitchPivot });

    const lensBezelGeo = makeLatheProfile([
        [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.022 * S], [L.rLens * 0.92, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const lensBezel = makeMesh('targeter_lens_bezel', lensBezelGeo, matMetal);
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(L.podW * 0.5 + 0.044 * S, L.podH * 0.20, 0.082 * S);
    podPitchPivot.add(lensBezel);

    const lensGlow = makeMesh('targeter_emitter_core', makeLatheProfile([[0, 0], [L.rLens * 0.65, 0], [L.rLens * 0.55, 0.010 * S], [0, 0.010 * S]], 12), matGlow, false);
    lensGlow.rotation.x = Math.PI * 0.5;
    lensGlow.position.set(L.podW * 0.5 + 0.044 * S, L.podH * 0.20, 0.098 * S);
    podPitchPivot.add(lensGlow);

    const lensGlass = makeMesh('targeter_optic_glass', makeLatheProfile([[0, 0], [L.rLens * 0.90, 0], [L.rLens * 0.72, 0.012 * S], [0, 0.016 * S]], 14), matLens, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(L.podW * 0.5 + 0.044 * S, L.podH * 0.20, 0.102 * S);
    podPitchPivot.add(lensGlass);

    const statusLed = makeMesh('targeter_status_led', makeRoundedBox(0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.0), matGlow, false);
    statusLed.position.set(L.podW * 0.5 + 0.044 * S, L.podH * 0.20 + 0.036 * S, 0.055 * S);
    podPitchPivot.add(statusLed);

    mountSurfaceDecal('decal_pod_side', podHousing, matSideDecal, [L.podD * 0.62, L.podH * 0.42], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: podPitchPivot
    });

    // 5. Hinged Armored Blast Door (lid_pivot at upper-rear rim Z <= baseCenter.z, zero open-state clipping)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', podPitchPivot, [0, L.podH * 0.5 + 0.018 * S, L.lidHingeZ], {
        role: 'hatch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));

    const hingeBarGeo = makeLatheProfile([[0, -L.podW * 0.52], [L.rPin, -L.podW * 0.52], [L.rPin, L.podW * 0.52], [0, L.podW * 0.52]], 12);
    const hingeBar = makeMesh('lid_hinge_axle', hingeBarGeo, matMetal);
    hingeBar.rotation.z = Math.PI * 0.5;
    lidPivot.add(hingeBar);

    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.52), 0, 0] });

    const doorFrontZ = L.podD * 0.5 - L.lidHingeZ + 0.034 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const arm = makeMesh(`lid_hinge_arm_${idx}`, makeRoundedBox(0.018 * S, 0.022 * S, doorFrontZ + 0.012 * S, 0.005 * S, 2, 2.2), matMetal);
        arm.position.set(sgn * (L.podW * 0.46), 0, doorFrontZ * 0.5);
        lidOffset.add(arm);
    }

    const blastDoor = markNamedPart(makeMesh('blast_door_shield', makeRoundedBox(L.podW + 0.016 * S, L.podH + 0.012 * S, L.lidThick, 0.010 * S, 2, 2.4), matArmor));
    blastDoor.position.set(0, -L.podH * 0.5 - 0.014 * S, doorFrontZ);
    lidOffset.add(blastDoor);

    const doorTrimBar = makeMesh('blast_door_handle_bar', makeRoundedBox(L.podW * 0.62, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.2), matMetal);
    doorTrimBar.position.set(0, -L.podH + 0.014 * S, doorFrontZ + L.lidThick * 0.5 + 0.006 * S);
    lidOffset.add(doorTrimBar);

    mountSurfaceDecal('decal_blast_hatch', blastDoor, matHatchDecal, [L.podW * 0.76, L.podH * 0.52], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOffset
    });

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('muzzle_fx', podPitchPivot, [0, 0, L.podD * 0.5 + 0.035 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', podPitchPivot, [0, 0, -L.podD * 0.5 - 0.025 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', lidOffset, [0, 0.016 * S, doorFrontZ * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_spine_harness', type: 'box', parentNode: packSwayPivot,
        center: [-0.02 * S, 0, L.spineD * 0.5], halfExtents: [L.spineW * 0.72, L.spineH * 0.52, L.spineD * 0.6], layer: 'equipment'
    });
    addCollider({
        name: 'col_missile_pod', type: 'box', parentNode: podPitchPivot,
        center: [0.02 * S, 0, 0], halfExtents: [L.podW * 0.58, L.podH * 0.56, L.podD * 0.56], layer: 'equipment'
    });
    addCollider({
        name: 'col_blast_lid', type: 'box', parentNode: lidOffset,
        center: [0, -L.podH * 0.5, doorFrontZ], halfExtents: [L.podW * 0.52, L.podH * 0.52, L.lidThick * 0.65], layer: 'equipment'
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