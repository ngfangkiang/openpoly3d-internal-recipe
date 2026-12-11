// Asset: holographic_weapon_optic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'holographic_weapon_optic',
    name: 'Holographic Weapon Optic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'holographic_sight'],
    sceneTags: ['optic', 'holographic', 'sight', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_matte', options: ['tactical_matte', 'desert_tan', 'cyber_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hoodHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.03 },
        hasRiserAndSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Holo-Sight', values: { colorway: 'tactical_matte', accentColor: '', housingLength: 0.36, hoodHeight: 0.22, hasRiserAndSunshade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro Reflex Sight', values: { colorway: 'tactical_matte', accentColor: '#FF9E2C', housingLength: 0.28, hoodHeight: 0.17, hasRiserAndSunshade: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Recon Optic', values: { colorway: 'desert_tan', accentColor: '', housingLength: 0.46, hoodHeight: 0.28, hasRiserAndSunshade: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'NVG Holo Mode', values: { colorway: 'cyber_white', accentColor: '#00E5FF', housingLength: 0.38, hoodHeight: 0.23, hasRiserAndSunshade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile CQB', values: { colorway: 'desert_tan', accentColor: '#FF3B6B', housingLength: 0.34, hoodHeight: 0.20, hasRiserAndSunshade: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_pulse_carbine', 'tactical_laser_module', 'ammo_crate_pickup', 'scifi_med_stim'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_matte', 'desert_tan', 'cyber_white'], 'tactical_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingLength = clamp(options.housingLength, 0.28, 0.46, 0.36);
    const hoodHeight = clamp(options.hoodHeight, 0.17, 0.28, 0.22);
    const hasRiserAndSunshade = options.hasRiserAndSunshade !== undefined ? Boolean(options.hasRiserAndSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, housingLength, hoodHeight, hasRiserAndSunshade, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_matte: { chassis: '#3A414A', hood: '#525964', hardware: '#B8C4D0', rubber: '#262B32', accent: '#FF3B6B', glass: '#8FD3F4' },
        desert_tan: { chassis: '#B89B72', hood: '#9C7E54', hardware: '#464C54', rubber: '#383028', accent: '#FF9E2C', glass: '#A2E3D8' },
        cyber_white: { chassis: '#DCE4EC', hood: '#B4C0CC', hardware: '#3A414A', rubber: '#2E333B', accent: '#00E5FF', glass: '#9CEBFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_matte;
    const reticleHex = resolveHex(accentColor, pal.accent);

    const railH = 0.044 * S;
    const riserH = hasRiserAndSunshade ? 0.048 * S : 0;
    const deckBotY = railH + riserH - 0.006 * S;
    const deckH = 0.068 * S;
    const deckTopY = deckBotY + deckH;
    const hLen = housingLength * S;
    const hoodH = hoodHeight * S;
    const bodyW = 0.168 * S;
    const hoodW = bodyW * 1.14;
    const hoodLen = hLen * 0.56;
    const hoodZ = -hLen * 0.09;

    const L = strictLayout({
        S, railH, riserH, deckBotY, deckH, deckTopY,
        hLen, hoodH, bodyW, hoodW, hoodLen, hoodZ,
        rBattery: 0.040 * S,
        rTurret: 0.022 * S,
        rReticle: Math.min(hoodW, hoodH) * 0.21,
        rLaser: 0.018 * S,
        centerY: deckTopY + hoodH * 0.35
    });

    const matChassis = makeMat('mat_optic_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHood = makeMat('mat_optic_hood', 'secondary_trim', {
        color: pal.hood, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_optic_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_optic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_optic_lens', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_optic_reticle', 'emissive_core', {
        color: reticleHex, roughness: 0.10, metalness: 0.05,
        emissive: reticleHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: reticleHex, dayEmissiveIntensity: 0.55,
        nightEmissive: reticleHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_matte;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_optic_chassis) matByName.mat_optic_chassis.color.set(p.chassis);
        if (matByName.mat_optic_hood) matByName.mat_optic_hood.color.set(p.hood);
        if (matByName.mat_optic_hardware) matByName.mat_optic_hardware.color.set(p.hardware);
        if (matByName.mat_optic_rubber) matByName.mat_optic_rubber.color.set(p.rubber);
        if (matByName.mat_optic_lens) matByName.mat_optic_lens.color.set(p.glass);
        if (matByName.mat_optic_reticle) {
            matByName.mat_optic_reticle.color.set(g);
            setDayEmissive(matByName.mat_optic_reticle, g, 0.55);
            setNightEmissive(matByName.mat_optic_reticle, g, 1.55);
        }
    });

    const rw = L.bodyW * 0.44;
    const railClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-rw, 0], [-rw * 0.72, 0], [-rw * 0.56, 0.014 * S], [rw * 0.56, 0.014 * S],
        [rw * 0.72, 0], [rw, 0], [rw * 1.06, L.railH * 0.52], [rw * 0.88, L.railH],
        [-rw * 0.88, L.railH], [-rw * 1.06, L.railH * 0.52]
    ], L.hLen * 0.82, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const railClamp = markNamedPart(makeMesh('optic_rail_clamp', railClampGeo, matHardware));
    railClamp.position.set(0, 0, -0.012 * S);
    animGroup.add(railClamp);
    railClampGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.012 * S], [0.095 * S, -0.014 * S], [0.106 * S, 0.0],
        [0.095 * S, 0.014 * S], [-0.014 * S, 0.012 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const qdLever = markNamedPart(makeMesh('optic_qd_lever', leverGeo, matHardware));
    qdLever.position.set(rw * 1.06, L.railH * 0.54, -0.055 * S);
    animGroup.add(qdLever);
    leverGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const [idx, pz] of [[-0.08 * S], [0.06 * S]].map((v, i) => [i + 1, v[0]])) {
        const bolt = makeMesh(`optic_rail_bolt_${idx}`, pinGeo, matHardware);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(-rw * 0.96, L.railH * 0.54, pz);
        animGroup.add(bolt);
    }
    pinGeo.dispose();

    if (hasRiserAndSunshade) {
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bodyW * 0.84, L.riserH + 0.010 * S, L.hLen * 0.76, 0.009 * S, 2, 2.45
        ), 0.12);
        const riserMesh = markNamedPart(makeMesh('optic_qd_riser', riserGeo, matHood));
        riserMesh.position.set(0, L.railH + L.riserH * 0.5 - 0.003 * S, -0.014 * S);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const pocketGeo = makeRecessedPanel(
                0.016 * S, L.riserH * 0.62, L.hLen * 0.44, 0.008 * S, 0.010 * S, 0.003 * S,
                { upAxis: sx > 0 ? '+x' : '-x' }
            );
            const pocket = makeMesh(`optic_riser_pocket_${side}`, pocketGeo, matRubber);
            pocket.position.set(sx * (L.bodyW * 0.42 + 0.002 * S), L.railH + L.riserH * 0.5 - 0.003 * S, -0.014 * S);
            animGroup.add(pocket);
            pocketGeo.dispose();
        }
    }

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW, L.deckH, L.hLen, 0.014 * S, 2, 2.50
    ), 0.14);
    const chassis = markNamedPart(makeMesh('optic_main_chassis', chassisGeo, matChassis));
    chassis.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(chassis);
    chassisGeo.dispose();

    const battY = L.deckTopY + L.rBattery * 0.36;
    const battZ = L.hLen * 0.34;
    const battHalfSpan = L.bodyW * 0.52;
    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -battHalfSpan], [L.rBattery * 0.88, -battHalfSpan], [L.rBattery, -battHalfSpan + 0.010 * S],
        [L.rBattery, battHalfSpan - 0.010 * S], [L.rBattery * 0.88, battHalfSpan], [0, battHalfSpan]
    ], 16), 0.12);
    const batteryHousing = markNamedPart(makeMesh('optic_battery_housing', battGeo, matChassis));
    batteryHousing.rotation.z = -Math.PI * 0.5;
    batteryHousing.position.set(0, battY, battZ);
    animGroup.add(batteryHousing);
    battGeo.dispose();

    const battCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBattery * 0.86, 0], [L.rBattery * 1.06, 0.008 * S],
        [L.rBattery * 1.06, 0.022 * S], [L.rBattery * 0.78, 0.028 * S], [0, 0.028 * S]
    ], 14), 0.14);
    const battCap = markNamedPart(makeMesh('optic_battery_cap', battCapGeo, matHardware));
    battCap.rotation.z = Math.PI * 0.5;
    battCap.position.set(-battHalfSpan + 0.004 * S, battY, battZ);
    animGroup.add(battCap);
    battCapGeo.dispose();

    const tetherGeo = makeTaperedTube([
        [-battHalfSpan - 0.018 * S, battY - 0.012 * S, battZ],
        [-battHalfSpan - 0.022 * S, battY - 0.036 * S, battZ - 0.022 * S],
        [-L.bodyW * 0.46, L.deckBotY + L.deckH * 0.55, battZ - 0.048 * S]
    ], 0.0045 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('optic_battery_tether', tetherGeo, matRubber));
    tetherGeo.dispose();

    const ohw = L.hoodW * 0.5;
    const ihw = L.hoodW * 0.36;
    const iBot = 0.024 * S;
    const iTop = L.hoodH * 0.84;
    const outerHoodPts = [
        [-ohw, 0], [ohw, 0], [ohw, L.hoodH * 0.74], [ohw * 0.78, L.hoodH],
        [-ohw * 0.78, L.hoodH], [-ohw, L.hoodH * 0.74]
    ];
    const outerHolePts = [
        [-ihw, iBot], [-ihw, iTop * 0.82], [-ihw * 0.82, iTop],
        [ihw * 0.82, iTop], [ihw, iTop * 0.82], [ihw, iBot]
    ];
    const outerHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        outerHoodPts, L.hoodLen, 0.009 * S,
        { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [outerHolePts] }
    ), 0.15);
    const outerHood = markNamedPart(makeMesh('optic_armored_hood', outerHoodGeo, matHood));
    outerHood.position.set(0, L.deckTopY - 0.010 * S, L.hoodZ);
    animGroup.add(outerHood);
    outerHoodGeo.dispose();

    const bhw = ihw + 0.012 * S;
    const winW = ihw * 0.84;
    const winBot = iBot + 0.010 * S;
    const winTop = iTop - 0.012 * S;
    const innerBezelPts = [
        [-bhw, 0.006 * S], [bhw, 0.006 * S], [bhw, iTop * 0.88],
        [bhw * 0.84, iTop + 0.012 * S], [-bhw * 0.84, iTop + 0.012 * S], [-bhw, iTop * 0.88]
    ];
    const innerWindowPts = [
        [-winW, winBot], [-winW, winTop * 0.84], [-winW * 0.82, winTop],
        [winW * 0.82, winTop], [winW, winTop * 0.84], [winW, winBot]
    ];
    const innerBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        innerBezelPts, L.hoodLen * 1.08, 0.005 * S,
        { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [innerWindowPts] }
    ), 0.12);
    const innerBezel = markNamedPart(makeMesh('optic_inner_frame', innerBezelGeo, matRubber));
    innerBezel.position.set(0, L.deckTopY - 0.008 * S, L.hoodZ);
    animGroup.add(innerBezel);
    innerBezelGeo.dispose();

    const glassW = winW * 1.92;
    const glassH = (winTop - winBot) * 0.94;
    const glassY = L.deckTopY - 0.008 * S + (winBot + winTop) * 0.5;
    const lensGeo = makeRoundedBox(glassW, glassH, 0.007 * S, 0.002 * S, 1, 2.2);
    for (const [tag, lz] of [['front', L.hoodLen * 0.34], ['rear', -L.hoodLen * 0.34]]) {
        const lens = makeMesh(`optic_lens_${tag}`, lensGeo, matGlass, false);
        lens.position.set(0, glassY, L.hoodZ + lz);
        animGroup.add(lens);
    }
    lensGeo.dispose();

    const emitterHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.3), 0.10);
    const emitterHousing = makeMesh('optic_diode_emitter', emitterHousingGeo, matHardware);
    emitterHousing.position.set(0, L.deckTopY + 0.014 * S, L.hoodZ + 0.024 * S);
    emitterHousing.rotation.x = -0.22;
    animGroup.add(emitterHousing);
    emitterHousingGeo.dispose();

    const diodeGlowGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const diodeGlow = makeMesh('optic_diode_lens', diodeGlowGeo, matReticle, false);
    diodeGlow.position.set(0, L.deckTopY + 0.022 * S, L.hoodZ + 0.018 * S);
    animGroup.add(diodeGlow);
    diodeGlowGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, glassY, L.hoodZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.002 * S, bobHz: 1.4 }
    }));
    const retRingGeo = new THREE.TorusGeometry(L.rReticle, 0.0028 * S, 6, 20);
    const retRing = makeMesh('optic_reticle_ring', retRingGeo, matReticle, false);
    retRing.userData.allowFloat = true;
    corePivot.add(retRing);
    retRingGeo.dispose();

    const retDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const retDot = makeMesh('optic_reticle_dot', retDotGeo, matReticle, false);
    retDot.userData.allowFloat = true;
    corePivot.add(retDot);
    retDotGeo.dispose();

    const tickGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.0);
    for (const [ti, tx, ty, rz] of [
        ['t', 0, L.rReticle + 0.004 * S, 0],
        ['b', 0, -(L.rReticle + 0.004 * S), 0],
        ['l', L.rReticle + 0.004 * S, 0, Math.PI * 0.5],
        ['r', -(L.rReticle + 0.004 * S), 0, Math.PI * 0.5]
    ]) {
        const tick = makeMesh(`optic_reticle_tick_${ti}`, tickGeo, matReticle, false);
        tick.position.set(tx, ty, 0);
        tick.rotation.z = rz;
        tick.userData.allowFloat = true;
        corePivot.add(tick);
    }
    tickGeo.dispose();

    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.15, 0], [L.rTurret * 1.15, 0.010 * S],
        [L.rTurret, 0.012 * S], [L.rTurret, 0.024 * S], [L.rTurret * 0.84, 0.028 * S], [0, 0.028 * S]
    ], 14), 0.14);
    for (const [tName, tz] of [['windage', L.hoodZ - 0.036 * S], ['elevation', L.hoodZ + 0.038 * S]]) {
        const turret = markNamedPart(makeMesh(`optic_turret_${tName}`, turretGeo, matHardware));
        turret.rotation.z = Math.PI * 0.5;
        turret.position.set(-L.bodyW * 0.48, L.deckBotY + L.deckH * 0.56, tz);
        animGroup.add(turret);
    }
    turretGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of [[-0.055 * S], [0.055 * S]].map((v, i) => [i + 1, v[0]])) {
            const bolt = makeMesh(`optic_hood_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matHardware);
            bolt.position.set(sx * (ohw + 0.002 * S), L.deckTopY + 0.028 * S, L.hoodZ + bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const rearPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bodyW * 0.82, L.deckH * 0.82, 0.026 * S, 0.006 * S, 2, 2.35
    ), 0.10);
    const rearPad = markNamedPart(makeMesh('optic_rear_control_pad', rearPadGeo, matRubber));
    rearPad.position.set(0, L.deckBotY + L.deckH * 0.50, -L.hLen * 0.50 - 0.006 * S);
    animGroup.add(rearPad);
    rearPadGeo.dispose();

    const btnGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    for (const [bName, bx, matB] of [
        ['up', 0.036 * S, matHardware],
        ['nv', 0, matReticle],
        ['dn', -0.036 * S, matHardware]
    ]) {
        const btn = makeMesh(`optic_btn_${bName}`, btnGeo, matB, bName !== 'nv');
        btn.position.set(bx, L.deckBotY + L.deckH * 0.68, -L.hLen * 0.50 - 0.018 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const rearDecalMat = makeCanvasDecal('mat_optic_rear_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = reticleHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HOLO-X1', 26, 72, w * 0.56);
        ctx2d.fillStyle = '#56A846';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(w - 130 + i * 26, 36, 18, 42);
        }
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('NV / 1X OPTIC', 26, 114, w - 52);
    }, { width: 512, height: 144, roughness: 0.28, metalness: 0.15, dayEmissive: reticleHex, dayEmissiveIntensity: 0.18, nightEmissive: reticleHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });
    mountSurfaceDecal('optic_rear_status_decal', rearPad, rearDecalMat, [L.bodyW * 0.66, L.deckH * 0.34], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.012 * S], parent: animGroup
    });

    const topDecalMat = makeCanvasDecal('mat_optic_top_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 56px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXPS-H1', w * 0.5, h * 0.52, w - 48);
        ctx2d.fillStyle = reticleHex;
        ctx2d.fillRect(w * 0.22, h * 0.68, w * 0.56, 14);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('optic_top_id_decal', outerHood, topDecalMat, [L.hoodW * 0.54, L.hoodLen * 0.56], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasRiserAndSunshade) {
        const shw = ihw + 0.006 * S;
        const sunshadePts = [
            [-shw, 0.012 * S], [shw, 0.012 * S], [shw, iTop * 0.85],
            [shw * 0.82, iTop + 0.004 * S], [-shw * 0.82, iTop + 0.004 * S], [-shw, iTop * 0.85]
        ];
        const sunHolePts = [
            [-winW * 0.96, winBot + 0.004 * S], [-winW * 0.96, winTop * 0.82],
            [-winW * 0.80, winTop - 0.004 * S], [winW * 0.80, winTop - 0.004 * S],
            [winW * 0.96, winTop * 0.82], [winW * 0.96, winBot + 0.004 * S]
        ];
        const shadeLen = 0.064 * S;
        const shadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            sunshadePts, shadeLen, 0.004 * S,
            { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2, holes: [sunHolePts] }
        ), 0.12);
        const sunshade = markNamedPart(makeMesh('optic_front_sunshade', shadeGeo, matHood));
        sunshade.position.set(0, L.deckTopY - 0.006 * S, L.hoodZ + L.hoodLen * 0.50 + shadeLen * 0.42);
        animGroup.add(sunshade);
        shadeGeo.dispose();

        const podX = L.bodyW * 0.50 + 0.022 * S;
        const podY = L.deckBotY + L.deckH * 0.62;
        const podZ = L.hoodZ + 0.024 * S;
        const podBracketGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.068 * S, 0.005 * S, 1, 2.3);
        const podBracket = makeMesh('optic_laser_bracket', podBracketGeo, matHardware);
        podBracket.position.set(L.bodyW * 0.48, podY, podZ);
        animGroup.add(podBracket);
        podBracketGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.056 * S], [L.rLaser * 0.88, -0.056 * S], [L.rLaser, -0.046 * S],
            [L.rLaser, 0.048 * S], [L.rLaser * 0.86, 0.056 * S], [0, 0.056 * S]
        ], 14), 0.14);
        const laserPod = markNamedPart(makeMesh('optic_side_laser_pod', podGeo, matChassis));
        laserPod.rotation.x = Math.PI * 0.5;
        laserPod.position.set(podX, podY, podZ);
        animGroup.add(laserPod);
        podGeo.dispose();

        const laserLensGeo = new THREE.SphereGeometry(L.rLaser * 0.62, 10, 8);
        const laserLens = makeMesh('optic_laser_emitter', laserLensGeo, matReticle, false);
        laserLens.position.set(podX, podY, podZ + 0.054 * S);
        animGroup.add(laserLens);
        laserLensGeo.dispose();

        const capPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [podX, podY + L.rLaser * 0.92, podZ + 0.048 * S], {
            role: 'hinged_cover', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
        }));
        const capOffset = makeOffsetGroup(capPivot, 'lens_cap_offset', { rot: [-0.85, 0, 0] });
        const capDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rLaser * 0.96, 0], [L.rLaser * 0.96, 0.009 * S], [0, 0.009 * S]
        ], 12), 0.10);
        const capDisc = makeMesh('optic_laser_flip_cap', capDiscGeo, matRubber);
        capDisc.rotation.x = Math.PI * 0.5;
        capDisc.position.set(0, -L.rLaser * 0.92, 0.006 * S);
        capOffset.add(capDisc);
        capDiscGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_optic_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}