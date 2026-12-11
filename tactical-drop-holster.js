// Asset: tactical_drop_holster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: #5 wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Sculpted Kydex drop-leg tactical holster with SLS retention hood, QLS mount, wrap thigh straps, and MOLLE aux mag pouch.

export const meta = {
    id: 'tactical_drop_holster',
    name: 'Tactical Drop Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_thigh', 'quick_draw_holster', 'articulated_retention_hood'],
    sceneTags: ['holster', 'tactical', 'wearable', 'military', 'drop_leg', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'night_ops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasAuxMagPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Drop-Leg', values: { colorway: 'ranger_od', fitClearance: 1.0, strapMode: 'worn', openAmount: 0.0, hasAuxMagPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Rigged Shell', values: { colorway: 'ranger_od', fitClearance: 0.9, strapMode: 'tucked', openAmount: 0.0, hasAuxMagPouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Assault', values: { colorway: 'coyote_tan', fitClearance: 1.2, strapMode: 'worn', openAmount: 0.25, hasAuxMagPouch: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Quick-Draw', values: { colorway: 'night_ops', fitClearance: 1.05, strapMode: 'worn', openAmount: 1.0, hasAuxMagPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Speed-Rig', values: { colorway: 'coyote_tan', fitClearance: 1.1, strapMode: 'tucked', openAmount: 0.75, hasAuxMagPouch: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_sidearm_pistol', 'molle_chest_rig', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeOffsetGroup, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasAuxMagPouch = options.hasAuxMagPouch !== undefined ? Boolean(options.hasAuxMagPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, openAmount, hasAuxMagPouch, nightMode, scale: S });

    const PALETTES = {
        ranger_od: { kydex: '#4B5642', cordura: '#3A4333', pad: '#2B2F34', hardware: '#4C545E', liner: '#26292E', beacon: '#38F28A', accent: '#D4A24C', decalBg: '#3A4333', decalInk: '#E8E2C8' },
        coyote_tan: { kydex: '#A98A63', cordura: '#866A49', pad: '#3E362E', hardware: '#5A5248', liner: '#2B251F', beacon: '#FF9E2C', accent: '#D4A24C', decalBg: '#866A49', decalInk: '#FFF6E5' },
        night_ops: { kydex: '#2E343D', cordura: '#22272F', pad: '#1B1F26', hardware: '#8E9AA8', liner: '#16191F', beacon: '#00E5FF', accent: '#00E5FF', decalBg: '#22272F', decalInk: '#CFE8F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.010 * S, (clr.mountZ || 0.012) * S * 0.5),
        shroudW: 0.175 * S,
        shroudH: 0.215 * S,
        shroudD: 0.018 * S,
        padW: 0.155 * S,
        padH: 0.192 * S,
        padD: 0.014 * S,
        qlsZ: 0.024 * S,
        holsterW: 0.072 * S,
        holsterH: 0.196 * S,
        holsterD: 0.118 * S,
        holsterCenterX: -0.010 * S,
        holsterCenterY: -0.004 * S,
        holsterCenterZ: 0.086 * S,
        holsterMouthY: 0.092 * S,
        hoodPivotY: 0.088 * S,
        hoodPivotZ: 0.056 * S,
        hoodTopY: 0.052 * S,
        hoodTopZ: 0.032 * S,
        pouchX: 0.068 * S,
        pouchY: 0.008 * S,
        pouchZ: 0.038 * S,
        pouchW: 0.046 * S,
        pouchH: 0.122 * S,
        pouchD: 0.038 * S,
        pouchFlapY: 0.066 * S,
        pouchFlapZ: 0.024 * S,
        rThigh: 0.092 * S * fitClearance,
        rBolt: 0.0065 * S,
        rRing: 0.015 * S,
        strapUpperY: 0.054 * S,
        strapLowerY: -0.058 * S,
        hangerTopY: 0.228 * S
    });

    const matKydex = makeMat('mat_holster_kydex', 'primary_surface', {
        color: pal.kydex, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matCordura = makeMat('mat_holster_cordura', 'cloth_accent', {
        color: pal.cordura, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_holster_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_holster_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_holster_brass', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLiner = makeMat('mat_holster_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.90, metalness: 0.01, microKind: 'leather'
    });
    const matBeacon = makeMat('mat_holster_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.12,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_holster_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SLS-III', w * 0.5, 76, w - 44);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('9MM / TAC', w * 0.5, 114, w - 44);
        ctx.fillRect(36, 134, w - 72, 4);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 152);
        ctx.lineTo(w * 0.5 - 24, 192);
        ctx.lineTo(w * 0.5 + 24, 192);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOCK // DRAW', w * 0.5, 226, w - 44);
    }, {
        size: 256, roughness: 0.56, metalness: 0.04, transparent: true, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_holster_kydex) matByName.mat_holster_kydex.color.set(p.kydex);
        if (matByName.mat_holster_cordura) matByName.mat_holster_cordura.color.set(p.cordura);
        if (matByName.mat_holster_pad) matByName.mat_holster_pad.color.set(p.pad);
        if (matByName.mat_holster_hardware) matByName.mat_holster_hardware.color.set(p.hardware);
        if (matByName.mat_holster_brass) matByName.mat_holster_brass.color.set(p.accent);
        if (matByName.mat_holster_liner) matByName.mat_holster_liner.color.set(p.liner);
        if (matByName.mat_holster_beacon) {
            matByName.mat_holster_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_holster_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_holster_beacon, p.beacon, 1.35);
        }
    });

    const holsterSwayPivot = markNamedPart(mountPivotAtLocal('holster_sway_pivot', animGroup, [0, 0, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 10], z: [-6, 6] }
    }));

    const shroudPlate = markNamedPart(makeMesh(
        'thigh_shroud_plate',
        makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.012 * S, 2, 2.4, 0.92),
        matKydex
    ));
    shroudPlate.position.set(0, 0, 0.004 * S);
    holsterSwayPivot.add(shroudPlate);

    const evaPad = markNamedPart(makeMesh(
        'thigh_eva_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.008 * S, 2, 2.3),
        matPad
    ));
    evaPad.position.set(0, 0, -0.008 * S);
    holsterSwayPivot.add(evaPad);

    for (const [idx, ry] of [-0.058 * S, 0, 0.058 * S].entries()) {
        const padRib = makeMesh(`pad_comfort_rib_${idx + 1}`, makeRoundedBox(L.padW * 0.84, 0.024 * S, 0.008 * S, 0.004 * S, 2, 2.3), matCordura);
        padRib.position.set(0, ry, -0.014 * S);
        holsterSwayPivot.add(padRib);
    }

    for (const [idx, wy] of [-0.064 * S, 0.064 * S].entries()) {
        const molleBar = makeMesh(`shroud_molle_bar_${idx + 1}`, makeRoundedBox(L.shroudW * 0.92, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCordura);
        molleBar.position.set(0, wy, 0.012 * S);
        holsterSwayPivot.add(molleBar);
    }

    const qlsReceiver = markNamedPart(makeMesh(
        'qls_receiver_plate',
        makeRoundedBox(0.082 * S, 0.112 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matPad
    ));
    qlsReceiver.position.set(L.holsterCenterX, L.holsterCenterY, L.qlsZ);
    holsterSwayPivot.add(qlsReceiver);

    const qlsFork = markNamedPart(makeMesh(
        'qls_locking_fork',
        makeRoundedBox(0.066 * S, 0.094 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matHardware
    ));
    qlsFork.position.set(L.holsterCenterX, L.holsterCenterY, L.qlsZ + 0.011 * S);
    holsterSwayPivot.add(qlsFork);

    const boltGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBolt, -0.004 * S], [L.rBolt, 0.003 * S], [L.rBolt * 0.65, 0.005 * S], [0, 0.005 * S]
    ], 10);
    for (const [idx, bPos] of [
        [L.holsterCenterX - 0.024 * S, 0.038 * S, L.qlsZ + 0.006 * S],
        [L.holsterCenterX + 0.024 * S, 0.038 * S, L.qlsZ + 0.006 * S],
        [L.holsterCenterX, -0.042 * S, L.qlsZ + 0.006 * S]
    ].entries()) {
        const bolt = makeMesh(`qls_mount_bolt_${idx + 1}`, boltGeo, matHardware);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bPos[0], bPos[1], bPos[2]);
        holsterSwayPivot.add(bolt);
    }

    const holsterCantOffset = makeOffsetGroup(holsterSwayPivot, 'holster_cant_offset', {
        rot: [0, 0, -0.10],
        pos: [0, 0, 0]
    });

    const holsterShell = markNamedPart(makeMesh(
        'holster_kydex_shell',
        makeRoundedBox(L.holsterW, L.holsterH, L.holsterD, 0.016 * S, 3, 2.45, 1.14),
        matKydex
    ));
    holsterShell.position.set(L.holsterCenterX, L.holsterCenterY, L.holsterCenterZ);
    holsterCantOffset.add(holsterShell);

    const holsterMouthRecess = markNamedPart(makeMesh(
        'holster_cavity_recess',
        makeRecessedPanel(L.holsterW * 0.84, 0.032 * S, L.holsterD * 0.82, 0.009 * S, 0.024 * S, 0.004 * S, { upAxis: '+y' }),
        matLiner
    ));
    holsterMouthRecess.position.set(L.holsterCenterX, L.holsterMouthY - 0.008 * S, L.holsterCenterZ);
    holsterCantOffset.add(holsterMouthRecess);

    const lightChannel = makeMesh(
        'holster_light_channel',
        makeRoundedBox(0.034 * S, L.holsterH * 0.78, 0.036 * S, 0.010 * S, 2, 2.4, 1.06),
        matKydex
    );
    lightChannel.position.set(L.holsterCenterX, L.holsterCenterY - 0.010 * S, L.holsterCenterZ + L.holsterD * 0.44);
    holsterCantOffset.add(lightChannel);

    const triggerBump = makeMesh(
        'holster_trigger_guard_bump',
        makeRoundedBox(L.holsterW + 0.014 * S, 0.056 * S, 0.048 * S, 0.012 * S, 2, 2.5),
        matKydex
    );
    triggerBump.position.set(L.holsterCenterX, L.holsterCenterY + 0.018 * S, L.holsterCenterZ + 0.016 * S);
    holsterCantOffset.add(triggerBump);

    const muzzleCap = makeMesh(
        'holster_muzzle_cap',
        makeRoundedBox(L.holsterW * 0.80, 0.022 * S, L.holsterD * 0.76, 0.007 * S, 2, 2.3),
        matPad
    );
    muzzleCap.position.set(L.holsterCenterX, L.holsterCenterY - L.holsterH * 0.48, L.holsterCenterZ + 0.004 * S);
    holsterCantOffset.add(muzzleCap);

    for (const [idx, ty] of [-0.052 * S, -0.008 * S, 0.036 * S].entries()) {
        const spacer = makeMesh(`holster_tension_bushing_${idx + 1}`, makeRoundedBox(0.020 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.3), matPad);
        spacer.position.set(L.holsterCenterX, ty, L.holsterCenterZ + L.holsterD * 0.56);
        const screw = makeMesh(`holster_tension_screw_${idx + 1}`, boltGeo, matBrass);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(L.holsterCenterX, ty, L.holsterCenterZ + L.holsterD * 0.61);
        holsterCantOffset.add(spacer, screw);
    }

    for (const [idx, sx] of [-1, 1].entries()) {
        const trunnion = makeMesh(`sls_trunnion_${idx === 0 ? 'l' : 'r'}`, boltGeo, matHardware);
        trunnion.rotation.z = -sx * Math.PI * 0.5;
        trunnion.position.set(L.holsterCenterX + sx * (L.holsterW * 0.52), L.hoodPivotY, L.hoodPivotZ);
        holsterCantOffset.add(trunnion);
    }

    mountSurfaceDecal('holster_stencil_decal', holsterShell, matDecal, [0.052 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.012 * S]
    });

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', holsterCantOffset, [L.holsterCenterX, L.hoodPivotY, L.hoodPivotZ], {
        role: 'retention_hood', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const hoodOpenRad = -openAmount * (82 * Math.PI / 180);
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [hoodOpenRad, 0, 0], pos: [0, 0, 0] });

    const hoodArchPoints = [
        [-L.holsterW * 0.54, 0, 0],
        [-L.holsterW * 0.54, 0.044 * S, 0.022 * S],
        [0, 0.054 * S, 0.032 * S],
        [L.holsterW * 0.54, 0.044 * S, 0.022 * S],
        [L.holsterW * 0.54, 0, 0]
    ];
    const slsHoodArch = markNamedPart(makeMesh(
        'sls_retention_hood',
        makeTaperedTube(hoodArchPoints, [0.011 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.011 * S], 16, 8, {
            profile: 'strap', aspect: 1.65, normalHint: [0, 0, 1]
        }),
        matPad
    ));
    lidOpenOffset.add(slsHoodArch);

    const thumbPaddle = markNamedPart(makeMesh(
        'sls_thumb_paddle',
        makeRoundedBox(0.016 * S, 0.034 * S, 0.032 * S, 0.005 * S, 2, 2.3),
        matHardware
    ));
    thumbPaddle.position.set(-L.holsterW * 0.58, 0.020 * S, -0.004 * S);
    lidOpenOffset.add(thumbPaddle);

    const hoodLatchPip = makeMesh(
        'sls_latch_indicator',
        makeRoundedBox(0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matBeacon, false
    );
    hoodLatchPip.position.set(0, 0.056 * S, 0.038 * S);
    lidOpenOffset.add(hoodLatchPip);

    const beaconBody = markNamedPart(makeMesh(
        'tactical_beacon_clip',
        makeRoundedBox(0.026 * S, 0.074 * S, 0.022 * S, 0.007 * S, 2, 2.4),
        matPad
    ));
    beaconBody.position.set(-0.070 * S, -0.014 * S, 0.022 * S);
    const beaconEmitter = makeMesh(
        'tactical_beacon_tip',
        makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.3),
        matBeacon, false
    );
    beaconEmitter.position.set(-0.070 * S, 0.026 * S, 0.024 * S);
    holsterSwayPivot.add(beaconBody, beaconEmitter);

    const dRingPoints = [
        [-0.016 * S, 0, 0],
        [-0.018 * S, -0.024 * S, 0.004 * S],
        [0, -0.030 * S, 0.006 * S],
        [0.018 * S, -0.024 * S, 0.004 * S],
        [0.016 * S, 0, 0]
    ];
    const lanyardRing = makeMesh('lanyard_d_ring', makeTaperedTube(dRingPoints, 0.0045 * S, 12, 8), matHardware);
    lanyardRing.position.set(-0.052 * S, -L.shroudH * 0.48, 0.006 * S);
    holsterSwayPivot.add(lanyardRing);

    if (hasAuxMagPouch) {
        const magPouchBody = markNamedPart(makeMesh(
            'aux_mag_pouch_body',
            makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.009 * S, 2, 2.35),
            matCordura
        ));
        magPouchBody.position.set(L.pouchX, L.pouchY, L.pouchZ);
        holsterSwayPivot.add(magPouchBody);

        const magPouchRecess = makeMesh(
            'aux_mag_pouch_recess',
            makeRecessedPanel(L.pouchW * 0.80, 0.018 * S, L.pouchD * 0.78, 0.006 * S, 0.014 * S, 0.003 * S, { upAxis: '+y' }),
            matLiner
        );
        magPouchRecess.position.set(L.pouchX, L.pouchY + L.pouchH * 0.46, L.pouchZ);
        holsterSwayPivot.add(magPouchRecess);

        const magBaseplate = makeMesh(
            'aux_mag_baseplate',
            makeRoundedBox(L.pouchW * 0.68, 0.022 * S, L.pouchD * 0.66, 0.004 * S, 2, 2.2),
            matBrass
        );
        magBaseplate.position.set(L.pouchX, L.pouchY + L.pouchH * 0.52, L.pouchZ);
        holsterSwayPivot.add(magBaseplate);

        for (const [idx, py] of [-0.024 * S, 0.024 * S].entries()) {
            const pStrap = makeMesh(`aux_mag_webbing_${idx + 1}`, makeRoundedBox(L.pouchW + 0.008 * S, 0.018 * S, L.pouchD + 0.008 * S, 0.004 * S, 2, 2.2), matPad);
            pStrap.position.set(L.pouchX, L.pouchY + py, L.pouchZ);
            holsterSwayPivot.add(pStrap);
        }

        const magFlapPivot = markNamedPart(mountPivotAtLocal('mag_flap_pivot', holsterSwayPivot, [L.pouchX, L.pouchFlapY, L.pouchFlapZ], {
            role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount * 0.65
        }));
        const magFlapOffset = makeOffsetGroup(magFlapPivot, 'mag_flap_open_offset', {
            rot: [-openAmount * 0.65 * (75 * Math.PI / 180), 0, 0], pos: [0, 0, 0]
        });
        const magFlapCover = makeMesh(
            'aux_mag_flap_cover',
            makeRoundedBox(L.pouchW * 0.92, 0.012 * S, L.pouchD * 1.08, 0.004 * S, 2, 2.3),
            matCordura
        );
        magFlapCover.position.set(0, 0.012 * S, L.pouchD * 0.42);
        const magPullTab = makeMesh(
            'aux_mag_pull_tab',
            makeRoundedBox(0.020 * S, 0.032 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matPad
        );
        magPullTab.position.set(0, -0.004 * S, L.pouchD * 0.94);
        magFlapOffset.add(magFlapCover, magPullTab);
    }

    if (strapMode === 'worn') {
        const hangerStrap = markNamedPart(makeMesh(
            'belt_drop_hanger_strap',
            makeRoundedBox(0.048 * S, 0.140 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matCordura
        ));
        hangerStrap.position.set(0, L.shroudH * 0.5 + 0.056 * S, 0.002 * S);
        const swivelBuckle = markNamedPart(makeMesh(
            'belt_swivel_buckle',
            makeRoundedBox(0.060 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.3),
            matPad
        ));
        swivelBuckle.position.set(0, L.shroudH * 0.5 + 0.034 * S, 0.005 * S);
        const beltLoopClamp = markNamedPart(makeMesh(
            'belt_loop_clamp',
            makeRoundedBox(0.056 * S, 0.058 * S, 0.028 * S, 0.006 * S, 2, 2.3),
            matPad
        ));
        beltLoopClamp.position.set(0, L.hangerTopY, -0.006 * S);
        animGroup.add(hangerStrap, swivelBuckle, beltLoopClamp);

        for (const [idx, sy] of [L.strapUpperY, L.strapLowerY].entries()) {
            const strapPts = [];
            const steps = 16;
            const rX = L.rThigh * 1.06;
            const rZ = L.rThigh * 1.02;
            const zCenter = -rZ + 0.006 * S;
            for (let i = 0; i <= steps; i++) {
                const ang = (i / steps) * Math.PI * 2;
                strapPts.push([Math.sin(ang) * rX, sy, zCenter + Math.cos(ang) * rZ]);
            }
            const thighStrap = markNamedPart(makeMesh(
                `thigh_elastic_strap_${idx + 1}`,
                makeTaperedTube(strapPts, 0.011 * S, 24, 6, {
                    profile: 'strap', aspect: 2.8, closed: true, normalHint: [0, 1, 0]
                }),
                matCordura
            ));
            animGroup.add(thighStrap);

            const qrBuckle = makeMesh(
                `thigh_qr_buckle_${idx + 1}`,
                makeRoundedBox(0.038 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.3),
                matPad
            );
            qrBuckle.position.set(L.shroudW * 0.44, sy, 0.008 * S);
            const strapKeeper = makeMesh(
                `thigh_strap_keeper_${idx + 1}`,
                makeRoundedBox(0.022 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.2),
                matHardware
            );
            strapKeeper.position.set(-L.shroudW * 0.44, sy, 0.008 * S);
            holsterSwayPivot.add(qrBuckle, strapKeeper);
        }
    } else {
        for (const [idx, cx] of [-0.044 * S, 0.044 * S].entries()) {
            const molleClip = makeMesh(
                `tucked_molle_clip_${idx + 1}`,
                makeRoundedBox(0.024 * S, 0.118 * S, 0.012 * S, 0.004 * S, 2, 2.3),
                matPad
            );
            molleClip.position.set(cx, 0, -0.016 * S);
            holsterSwayPivot.add(molleClip);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('interior_socket', holsterCantOffset, [L.holsterCenterX, L.holsterMouthY, L.holsterCenterZ], [0, 0, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'prop_small']
    });
    addSocket('top_stack', lidOpenOffset, [0, L.hoodTopY, L.hoodTopZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_holster_main', type: 'box', parentNode: holsterSwayPivot,
        center: [0, 0, 0.068 * S], halfExtents: [L.shroudW * 0.56, L.shroudH * 0.52, 0.088 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_retention_hood', type: 'box', parentNode: lidPivot,
        center: [0, 0.028 * S, 0.018 * S], halfExtents: [L.holsterW * 0.58, 0.032 * S, 0.028 * S],
        layer: 'equipment'
    });
    if (strapMode === 'worn') {
        addCollider({
            name: 'col_thigh_harness', type: 'capsule', parentNode: animGroup,
            center: [0, 0, -L.rThigh + 0.006 * S], radius: L.rThigh * 1.08, height: L.shroudH * 0.9,
            axis: 'y', layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}