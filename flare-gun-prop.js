// Asset: flare_gun_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi break-action 26.5mm emergency signal flare gun with articulated barrel, hammer, trigger, spare shell saddle, and skinned wrist lanyard.

export const meta = {
    id: 'flare_gun_prop',
    name: 'Emergency Signal Flare Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'break_action_reload', 'signal_beacon', 'energy_core'],
    sceneTags: ['weapon', 'flare_gun', 'pistol', 'rescue', 'maritime', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'maritime_yellow', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasSideShellRack: { type: 'boolean', group: 'structure', default: true },
        breakOpenAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Orange 26.5mm', values: { colorway: 'rescue_orange', accentColor: '', barrelLength: 0.24, hasSideShellRack: true, breakOpenAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snub Lifeboat Pistol', values: { colorway: 'maritime_yellow', accentColor: '', barrelLength: 0.18, hasSideShellRack: false, breakOpenAmount: 0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Range Signal Cannon', values: { colorway: 'rescue_orange', accentColor: '', barrelLength: 0.30, hasSideShellRack: true, breakOpenAmount: 0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Breech', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrelLength: 0.26, hasSideShellRack: true, breakOpenAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Reload Action', values: { colorway: 'maritime_yellow', accentColor: '#FF5E1A', barrelLength: 0.22, hasSideShellRack: false, breakOpenAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rescue_flare_cartridge', 'maritime_life_buoy', 'emergency_medkit_case', 'coast_guard_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'maritime_yellow', 'tactical_slate'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.30, 0.24);
    const hasSideShellRack = options.hasSideShellRack !== undefined ? Boolean(options.hasSideShellRack) : true;
    const breakOpenAmount = clamp(options.breakOpenAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSideShellRack, breakOpenAmount, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        rescue_orange: {
            body: '#E85A28', barrel: '#363D47', brass: '#D4A24C', grip: '#2C3036',
            shell: '#C93B4B', lanyard: '#F2A93B', glow: '#FF6A1A', badgeBg: '#262C34'
        },
        maritime_yellow: {
            body: '#E5B52A', barrel: '#2B3B52', brass: '#B8C4D0', grip: '#272D35',
            shell: '#D94336', lanyard: '#2F6FD6', glow: '#00E5FF', badgeBg: '#1E293B'
        },
        tactical_slate: {
            body: '#4A564E', barrel: '#2B3038', brass: '#C89844', grip: '#4A3222',
            shell: '#E85A28', lanyard: '#C93B4B', glow: '#FF3B5C', badgeBg: '#22272E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripThickX: 0.044 * S,
        recThickX: 0.052 * S,
        hingeY: 0.062 * S,
        hingeZ: 0.088 * S,
        breechWorldZ: 0.034 * S,
        breechRelZ: -0.054 * S,
        barrelLen: barrelLength * S,
        barrelRelY: 0.046 * S,
        muzzleRelZ: -0.054 * S + barrelLength * S,
        rChamber: 0.031 * S,
        rMid: 0.025 * S,
        rCrown: 0.036 * S,
        rBore: 0.017 * S,
        rShell: 0.0165 * S,
        rPin: 0.011 * S,
        hasSideShellRack
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, weathering: 'subtle'
    });
    const matBarrel = makeMat('mat_flare_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_flare_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_flare_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.52, metalness: 0.04
    });
    const matLanyard = makeMat('mat_flare_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_flare_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_barrel) matByName.mat_flare_barrel.color.set(p.barrel);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_grip) matByName.mat_flare_grip.color.set(p.grip);
        if (matByName.mat_flare_shell) matByName.mat_flare_shell.color.set(p.shell);
        if (matByName.mat_flare_lanyard) matByName.mat_flare_lanyard.color.set(p.lanyard);
        if (matByName.mat_flare_glow) {
            matByName.mat_flare_glow.color.set(g);
            setDayEmissive(matByName.mat_flare_glow, g, 0.32);
            setNightEmissive(matByName.mat_flare_glow, g, 1.55);
        }
    });

    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.088 * S], [0.008 * S, -0.074 * S], [0.018 * S, -0.044 * S],
        [0.026 * S, -0.014 * S], [0.024 * S, 0.018 * S], [0.032 * S, 0.056 * S],
        [-0.042 * S, 0.062 * S], [-0.046 * S, 0.022 * S], [-0.038 * S, -0.026 * S]
    ], L.gripThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('flare_grip_body', gripGeo, matBody));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.012 * S, 0.094 * S, 0.042 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`flare_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripThickX * 0.5 + 0.001 * S), -0.012 * S, -0.011 * S);
        panel.rotation.x = -0.22;
        animGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 1.12, 0.020 * S, 0.074 * S, 0.006 * S, 2, 2.4));
    const buttCap = markNamedPart(makeMesh('flare_grip_buttcap', buttCapGeo, matBarrel));
    buttCap.position.set(0, -0.086 * S, -0.024 * S);
    buttCap.rotation.x = -0.20;
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const recGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.074 * S, 0.066 * S], [-0.060 * S, 0.116 * S], [0.028 * S, 0.122 * S],
        [0.032 * S, 0.074 * S], [0.098 * S, 0.074 * S], [0.106 * S, 0.052 * S],
        [0.084 * S, 0.036 * S], [0.034 * S, 0.044 * S], [0.018 * S, 0.038 * S],
        [-0.048 * S, 0.044 * S]
    ], L.recThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const receiverMesh = markNamedPart(makeMesh('flare_receiver_frame', recGeo, matBody));
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.082 * S, 0.004 * S, 2, 2.4));
    const cheekPlateL = markNamedPart(makeMesh('flare_cheek_plate_l', cheekPlateGeo, matBarrel));
    cheekPlateL.position.set(L.recThickX * 0.5 + 0.002 * S, 0.084 * S, -0.014 * S);
    animGroup.add(cheekPlateL);
    const cheekPlateR = markNamedPart(makeMesh('flare_cheek_plate_r', cheekPlateGeo, matBarrel));
    cheekPlateR.position.set(-(L.recThickX * 0.5 + 0.002 * S), 0.084 * S, -0.014 * S);
    animGroup.add(cheekPlateR);
    cheekPlateGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_flare_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brass;
        for (let i = -2; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 20, h);
            ctx2d.lineTo(i * 44 + 44, h * 0.72);
            ctx2d.lineTo(i * 44 + 24, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.body;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIGNAL 26.5MM', w * 0.5, h * 0.38, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('flare_badge_decal_l', cheekPlateL, badgeMat, [0.070 * S, 0.032 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('flare_badge_decal_r', cheekPlateR, badgeMat, [0.070 * S, 0.032 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const guardGeo = makeTaperedTube([
        [0, -0.022 * S, 0.016 * S],
        [0, -0.032 * S, 0.056 * S],
        [0, -0.014 * S, 0.082 * S],
        [0, 0.028 * S, 0.088 * S],
        [0, 0.052 * S, 0.078 * S]
    ], 0.0085 * S, 18, 8, { profile: 'rect', aspect: 1.5 });
    const triggerGuard = markNamedPart(makeMesh('flare_trigger_guard', guardGeo, matBarrel));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4));
    const breechLatch = markNamedPart(makeMesh('flare_breech_latch', latchGeo, matBrass));
    breechLatch.position.set(0, 0.124 * S, 0.010 * S);
    animGroup.add(breechLatch);
    latchGeo.dispose();

    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.4));
    const safetyLever = markNamedPart(makeMesh('flare_safety_switch', safetyGeo, matBrass));
    safetyLever.position.set(L.recThickX * 0.5 + 0.010 * S, 0.068 * S, -0.044 * S);
    safetyLever.rotation.x = 0.24;
    animGroup.add(safetyLever);
    safetyGeo.dispose();

    const bushingGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.005 * S, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const firingBushing = makeMesh('flare_firing_bushing', bushingGeo, matBrass);
    firingBushing.rotation.x = Math.PI * 0.5;
    firingBushing.position.set(0, L.hingeY + L.barrelRelY, L.breechWorldZ - 0.008 * S);
    animGroup.add(firingBushing);
    bushingGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.034 * S], [L.rPin * 1.15, -0.034 * S], [L.rPin * 1.15, -0.026 * S],
        [L.rPin, -0.026 * S], [L.rPin, 0.026 * S], [L.rPin * 1.15, 0.026 * S],
        [L.rPin * 1.15, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const hingePin = markNamedPart(makeMesh('flare_hinge_pin', pinGeo, matBrass));
    hingePin.rotation.z = -Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    pinGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [ry, rz, tag] of [[0.098 * S, 0.014 * S, 'f'], [0.072 * S, -0.042 * S, 'b']]) {
            const riv = makeMesh(`flare_rec_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recThickX * 0.5 + 0.006 * S), ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, 0.094 * S, -0.044 * S], {
        role: 'trigger_hammer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const hammerOffset = makeOffsetGroup(hammerPivot, 'hammer_offset', { rot: [-0.22 * breakOpenAmount, 0, 0] });
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.006 * S], [0.010 * S, -0.006 * S], [0.012 * S, 0.028 * S],
        [-0.004 * S, 0.042 * S], [-0.034 * S, 0.048 * S], [-0.038 * S, 0.034 * S],
        [-0.014 * S, 0.022 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    hammerOffset.add(makeMesh('flare_hammer_spur', hammerGeo, matBarrel));
    hammerGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.042 * S, 0.048 * S], {
        role: 'trigger', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 24] }
    }));
    const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_offset', { rot: [0, 0, 0] });
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.006 * S], [0.008 * S, 0.006 * S], [0.004 * S, -0.020 * S],
        [0.014 * S, -0.042 * S], [0.002 * S, -0.048 * S], [-0.010 * S, -0.024 * S]
    ], 0.014 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    triggerOffset.add(makeMesh('flare_trigger_shoe', triggerGeo, matBrass));
    triggerGeo.dispose();

    const barrelHingePivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'hinge_barrel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }, defaultOpenRatio: breakOpenAmount
    }));
    const barrelOffset = makeOffsetGroup(barrelHingePivot, 'barrel_hinge_offset', { rot: [breakOpenAmount * 0.62, 0, 0] });

    const underLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.072 * S, 0.007 * S, 2, 2.4));
    const underLug = markNamedPart(makeMesh('flare_barrel_underlug', underLugGeo, matBarrel));
    underLug.position.set(0, 0.014 * S, -0.008 * S);
    barrelOffset.add(underLug);
    underLugGeo.dispose();

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rChamber, 0],
        [L.rChamber, 0.052 * S],
        [L.rMid, 0.062 * S],
        [L.rMid, L.barrelLen - 0.034 * S],
        [L.rCrown, L.barrelLen - 0.010 * S],
        [L.rCrown, L.barrelLen],
        [L.rBore, L.barrelLen],
        [L.rBore, L.barrelLen - 0.044 * S],
        [0, L.barrelLen - 0.044 * S]
    ], 22, null, 38), 0.14);
    const barrelMesh = markNamedPart(makeMesh('flare_barrel_tube', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelRelY, L.breechRelZ);
    barrelOffset.add(barrelMesh);
    barrelGeo.dispose();

    const shroudLen = Math.max(0.085 * S, L.barrelLen * 0.54);
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChamber * 2.16, L.rChamber * 1.96, shroudLen, 0.012 * S, 2, 2.45));
    const shroudMesh = markNamedPart(makeMesh('flare_barrel_shroud', shroudGeo, matBody));
    shroudMesh.position.set(0, L.barrelRelY - 0.002 * S, L.breechRelZ + shroudLen * 0.5 + 0.010 * S);
    barrelOffset.add(shroudMesh);
    shroudGeo.dispose();

    const ribBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChamber * 2.28, L.rChamber * 1.82, 0.014 * S, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 3; i++) {
        const band = makeMesh(`flare_shroud_rib_${i}`, ribBandGeo, matBarrel);
        band.position.set(0, L.barrelRelY - 0.002 * S, L.breechRelZ + 0.030 * S + i * 0.030 * S);
        barrelOffset.add(band);
    }
    ribBandGeo.dispose();

    const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, L.barrelLen * 0.84, 0.004 * S, 2, 2.4));
    const topRib = markNamedPart(makeMesh('flare_top_sight_rib', topRibGeo, matBarrel));
    topRib.position.set(0, L.barrelRelY + L.rChamber + 0.004 * S, L.breechRelZ + L.barrelLen * 0.48);
    barrelOffset.add(topRib);
    topRibGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.3));
    const frontSight = markNamedPart(makeMesh('flare_front_sight', frontSightGeo, matBody));
    frontSight.position.set(0, L.barrelRelY + L.rCrown + 0.006 * S, L.muzzleRelZ - 0.016 * S);
    barrelOffset.add(frontSight);
    frontSightGeo.dispose();

    const sightDotGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const frontDot = makeMesh('flare_tritium_front', sightDotGeo, matGlow, false);
    frontDot.position.set(0, L.barrelRelY + L.rCrown + 0.010 * S, L.muzzleRelZ - 0.025 * S);
    barrelOffset.add(frontDot);
    for (const sx of [-1, 1]) {
        const rearDot = makeMesh(`flare_tritium_rear_${sx > 0 ? 'l' : 'r'}`, sightDotGeo, matGlow, false);
        rearDot.position.set(sx * 0.009 * S, L.barrelRelY + L.rChamber + 0.014 * S, L.breechRelZ + 0.014 * S);
        barrelOffset.add(rearDot);
    }
    sightDotGeo.dispose();

    const loadedShellGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rShell * 1.18, -0.008 * S], [L.rShell * 1.18, -0.002 * S],
        [L.rShell, -0.002 * S], [L.rShell, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const loadedShell = markNamedPart(makeMesh('flare_loaded_shell', loadedShellGeo, matShell));
    loadedShell.rotation.x = Math.PI * 0.5;
    loadedShell.position.set(0, L.barrelRelY, L.breechRelZ + 0.002 * S);
    barrelOffset.add(loadedShell);
    loadedShellGeo.dispose();

    const primerGeo = makeLatheProfile([
        [0, -0.010 * S], [0.007 * S, -0.010 * S], [0.007 * S, -0.006 * S], [0, -0.006 * S]
    ], 10);
    const shellPrimer = makeMesh('flare_shell_primer', primerGeo, matBrass);
    shellPrimer.rotation.x = Math.PI * 0.5;
    shellPrimer.position.set(0, L.barrelRelY, L.breechRelZ + 0.002 * S);
    barrelOffset.add(shellPrimer);
    primerGeo.dispose();

    const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    const beaconBezel = makeMesh('flare_beacon_bezel', beaconBezelGeo, matBrass);
    beaconBezel.position.set(0, L.barrelRelY + L.rChamber + 0.010 * S, L.breechRelZ + 0.044 * S);
    barrelOffset.add(beaconBezel);
    beaconBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelOffset, [0, L.barrelRelY + L.rChamber + 0.018 * S, L.breechRelZ + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('flare_beacon_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    if (L.hasSideShellRack) {
        const rackBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.052 * S, 0.068 * S, 0.004 * S, 2, 2.4));
        const rackBase = markNamedPart(makeMesh('flare_shell_saddle', rackBaseGeo, matGrip));
        rackBase.position.set(-(L.rChamber * 1.08 + 0.006 * S), L.barrelRelY - 0.002 * S, L.breechRelZ + 0.054 * S);
        barrelOffset.add(rackBase);
        rackBaseGeo.dispose();

        const spareShellGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S],
            [0.0115 * S, 0.010 * S], [0.0115 * S, 0.056 * S], [0.009 * S, 0.060 * S], [0, 0.060 * S]
        ], 14);
        const spareRimGeo = makeLatheProfile([
            [0, -0.003 * S], [0.0148 * S, -0.003 * S], [0.0148 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        for (const [idx, dz] of [-0.017 * S, 0.017 * S].entries()) {
            const spShell = makeMesh(`flare_spare_shell_${idx}`, spareShellGeo, matShell);
            spShell.position.set(-(L.rChamber * 1.08 + 0.018 * S), L.barrelRelY - 0.032 * S, L.breechRelZ + 0.054 * S + dz);
            barrelOffset.add(spShell);
            const spRim = makeMesh(`flare_spare_rim_${idx}`, spareRimGeo, matBrass);
            spRim.position.set(-(L.rChamber * 1.08 + 0.018 * S), L.barrelRelY - 0.032 * S, L.breechRelZ + 0.054 * S + dz);
            barrelOffset.add(spRim);
        }
        spareShellGeo.dispose();
        spareRimGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 6, 12);
    const lanyardRing = makeMesh('flare_lanyard_ring', ringGeo, matBrass);
    lanyardRing.rotation.y = Math.PI * 0.5;
    lanyardRing.position.set(0, -0.098 * S, -0.044 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', animGroup, [0, -0.104 * S, -0.046 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('flare_wrist_lanyard', [
        [0, 0, 0], [0.008 * S, -0.052 * S, -0.014 * S], [0.014 * S, -0.112 * S, -0.020 * S]
    ], [0.006 * S, 0.008 * S, 0.005 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'round'
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelOffset, [0, L.barrelRelY, L.muzzleRelZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', barrelOffset, [0, L.barrelRelY + L.rChamber + 0.014 * S, L.breechRelZ + L.barrelLen * 0.55], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([gripMesh, receiverMesh, triggerGuard], { name: 'col_flare_frame', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelOffset, { name: 'col_flare_barrel', type: 'capsule', axis: 'z', parentNode: barrelOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}