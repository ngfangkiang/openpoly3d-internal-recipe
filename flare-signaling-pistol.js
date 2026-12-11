// Asset: flare_signaling_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Break-action 26.5mm maritime rescue flare signaling pistol with articulated barrel hinge, hammer, trigger, and optional rail/lanyard kit.

export const meta = {
    id: 'flare_signaling_pistol',
    name: 'Flare Signaling Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'break_action_reload', 'emergency_signaling'],
    sceneTags: ['weapon', 'pistol', 'flare_gun', 'maritime', 'rescue', 'signaling', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'marine_yellow', 'coast_guard_red', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        breechOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasLanyardAndRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Orange SAR-04', values: { finish: 'rescue_orange', accentColor: '', barrelLength: 0.24, breechOpen: 0.0, hasLanyardAndRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lifeboat Yellow', values: { finish: 'marine_yellow', accentColor: '', barrelLength: 0.16, breechOpen: 0.0, hasLanyardAndRail: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Barrel Coast Guard', values: { finish: 'coast_guard_red', accentColor: '', barrelLength: 0.34, breechOpen: 0.2, hasLanyardAndRail: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Reload Signal', values: { finish: 'rescue_orange', accentColor: '#FF5A1F', barrelLength: 0.26, breechOpen: 0.6, hasLanyardAndRail: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tactical Slate Long', values: { finish: 'tactical_slate', accentColor: '#00E5FF', barrelLength: 0.30, breechOpen: 0.0, hasLanyardAndRail: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['signal_flare_cartridge', 'maritime_lifebuoy_ring', 'emergency_first_aid_kit', 'rescue_strobe_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['rescue_orange', 'marine_yellow', 'coast_guard_red', 'tactical_slate'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.34, 0.24);
    const breechOpen = clamp(options.breechOpen, 0.0, 1.0, 0.0);
    const hasLanyardAndRail = options.hasLanyardAndRail !== undefined ? Boolean(options.hasLanyardAndRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, breechOpen, hasLanyardAndRail, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        rescue_orange: { body: '#E85D24', barrel: '#D84E18', grip: '#2B3038', core: '#323842', brass: '#D4A24C', lanyard: '#F2C12E', shell: '#C93B4B', glow: '#FF6B1A' },
        marine_yellow: { body: '#E6B422', barrel: '#C89B16', grip: '#282E36', core: '#343B46', brass: '#D4A24C', lanyard: '#E85D24', shell: '#C93B4B', glow: '#FF9E2C' },
        coast_guard_red: { body: '#C93B4B', barrel: '#A82E3C', grip: '#262B33', core: '#363E4A', brass: '#D8AE5E', lanyard: '#FFF6E5', shell: '#E85D24', glow: '#FF4B3E' },
        tactical_slate: { body: '#4A5462', barrel: '#6E7A8A', grip: '#232830', core: '#2C313A', brass: '#C49A48', lanyard: '#3B8C5A', shell: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recDepthX: 0.046 * S,
        gripDepthX: 0.038 * S,
        hingeY: 0.074 * S,
        hingeZ: 0.074 * S,
        barrelCenterY: 0.116 * S,
        breechZ: 0.020 * S,
        barrelLen: barrelLength * S,
        rBarrelOuter: 0.024 * S,
        rBarrelInner: 0.0155 * S,
        rMuzzleFlare: 0.031 * S,
        rShell: 0.0142 * S,
        rPin: 0.0085 * S,
        openRad: breechOpen * (52 * Math.PI / 180)
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm' });
    const matBarrel = makeMat('mat_flare_barrel', 'metal_hardware', { color: pal.barrel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrip = makeMat('mat_flare_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matCore = makeMat('mat_flare_core', 'metal_hardware', { color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matLanyard = makeMat('mat_flare_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShell = makeMat('mat_flare_shell', 'secondary_trim', { color: pal.shell, roughness: 0.48, metalness: 0.04 });
    const matGlow = makeMat('mat_flare_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_barrel) matByName.mat_flare_barrel.color.set(p.barrel);
        if (matByName.mat_flare_grip) matByName.mat_flare_grip.color.set(p.grip);
        if (matByName.mat_flare_core) matByName.mat_flare_core.color.set(p.core);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_lanyard) matByName.mat_flare_lanyard.color.set(p.lanyard);
        if (matByName.mat_flare_shell) matByName.mat_flare_shell.color.set(p.shell);
        if (matByName.mat_flare_glow) {
            matByName.mat_flare_glow.color.set(g);
            setDayEmissive(matByName.mat_flare_glow, g, 0.35);
            setNightEmissive(matByName.mat_flare_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Grip & Receiver Frame (grip center strictly at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.046 * S, -0.088 * S], [0.008 * S, -0.078 * S], [0.020 * S, -0.032 * S],
        [0.026 * S, 0.012 * S], [0.028 * S, 0.064 * S], [-0.044 * S, 0.064 * S],
        [-0.034 * S, 0.012 * S], [-0.032 * S, -0.036 * S]
    ], L.gripDepthX, 0.006 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('pistol_grip_frame', gripGeo, matBody));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.098 * S, 0.042 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip);
        panel.position.set(sx * (L.gripDepthX * 0.5 + 0.002 * S), -0.018 * S, -0.010 * S);
        panel.rotation.x = -0.22;
        animGroup.add(panel);
    }
    panelGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripDepthX + 0.010 * S, 0.018 * S, 0.064 * S, 0.005 * S, 2, 2.4));
    const buttPlate = markNamedPart(makeMesh('pistol_butt_plate', buttGeo, matCore));
    buttPlate.position.set(0, -0.088 * S, -0.019 * S);
    buttPlate.rotation.x = -0.18;
    animGroup.add(buttPlate);
    buttGeo.dispose();

    const recGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.058 * S, 0.048 * S], [0.018 * S, 0.046 * S], [0.082 * S, 0.052 * S],
        [0.088 * S, 0.078 * S], [0.072 * S, 0.086 * S], [0.018 * S, 0.084 * S],
        [0.018 * S, 0.146 * S], [-0.024 * S, 0.148 * S], [-0.058 * S, 0.122 * S],
        [-0.064 * S, 0.074 * S]
    ], L.recDepthX, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const receiverMesh = markNamedPart(makeMesh('pistol_receiver_body', recGeo, matBody));
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const breechFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recDepthX * 0.88, 0.058 * S, 0.014 * S, 0.003 * S, 2, 2.5));
    const breechFace = markNamedPart(makeMesh('pistol_breech_face', breechFaceGeo, matCore));
    breechFace.position.set(0, 0.114 * S, 0.014 * S);
    animGroup.add(breechFace);
    breechFaceGeo.dispose();

    const bushingGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.005 * S], [0.003 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const firingBushing = makeMesh('pistol_firing_pin_bushing', bushingGeo, matBrass);
    firingBushing.rotation.x = Math.PI * 0.5;
    firingBushing.position.set(0, L.barrelCenterY, 0.018 * S);
    animGroup.add(firingBushing);
    bushingGeo.dispose();

    // Oversized gloved-hand trigger guard
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.052 * S], [0.076 * S, 0.056 * S], [0.070 * S, 0.002 * S],
        [0.022 * S, 0.002 * S], [0.014 * S, 0.014 * S]
    ], 0.022 * S, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[
            [0.024 * S, 0.044 * S], [0.064 * S, 0.046 * S],
            [0.059 * S, 0.013 * S], [0.025 * S, 0.013 * S]
        ]]
    }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matCore));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    // Breech release thumb latch, rear iron sight, safety selectors, hinge knuckle & rivets
    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, 0], [0.016 * S, 0.002 * S], [0.014 * S, 0.014 * S], [-0.018 * S, 0.018 * S]
    ], 0.022 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const breechLatch = markNamedPart(makeMesh('pistol_breech_latch', latchGeo, matCore));
    breechLatch.position.set(0, 0.144 * S, -0.014 * S);
    animGroup.add(breechLatch);
    latchGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.5));
    const rearSight = markNamedPart(makeMesh('pistol_rear_sight_base', rearSightGeo, matCore));
    rearSight.position.set(0, 0.150 * S, 0.008 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    const dotGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const dot = makeMesh(`pistol_rear_dot_${sx > 0 ? 'l' : 'r'}`, dotGeo, matGlow, false);
        dot.position.set(sx * 0.008 * S, 0.152 * S, 0.0005 * S);
        animGroup.add(dot);
    }
    dotGeo.dispose();

    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.012 * S, 0.020 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`pistol_safety_switch_${sx > 0 ? 'l' : 'r'}`, safetyGeo, matCore);
        sw.position.set(sx * (L.recDepthX * 0.5 + 0.004 * S), 0.072 * S, -0.036 * S);
        animGroup.add(sw);
    }
    safetyGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.recDepthX * 0.58], [L.rPin, -L.recDepthX * 0.58], [L.rPin, L.recDepthX * 0.58], [0, L.recDepthX * 0.58]
    ], 14);
    const hingePin = markNamedPart(makeMesh('pistol_hinge_pin', pinGeo, matBrass));
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    pinGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const rivetCoords = [[-0.034 * S, 0.104 * S], [-0.012 * S, 0.062 * S]];
    for (const sx of [-1, 1]) {
        for (const [idx, [rz, ry]] of rivetCoords.entries()) {
            const riv = makeMesh(`pistol_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recDepthX * 0.5 + 0.001 * S), ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 2. Articulated External Hammer & Trigger Pivots (Zeroed Rest Pose)
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, 0.114 * S, -0.048 * S], {
        role: 'hammer_cock', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }
    }));
    const hammerBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.012 * S], [0.012 * S, -0.008 * S], [0.010 * S, 0.028 * S],
        [-0.016 * S, 0.032 * S], [-0.024 * S, 0.018 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('pistol_hammer_body', hammerBodyGeo, matCore));
    hammerBodyGeo.dispose();

    const hammerSpurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.010 * S, 0.020 * S, 0.003 * S, 2, 2.5));
    const hammerSpur = makeMesh('pistol_hammer_spur', hammerSpurGeo, matBrass);
    hammerSpur.position.set(0, 0.028 * S, -0.018 * S);
    hammerSpur.rotation.x = -0.35;
    hammerPivot.add(hammerSpur);
    hammerSpurGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.048 * S, 0.038 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.007 * S, 0.004 * S], [0.012 * S, -0.026 * S],
        [0.004 * S, -0.030 * S], [-0.005 * S, -0.014 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger_blade', trigGeo, matCore));
    trigGeo.dispose();

    // 3. Break-Action Barrel Assembly (Zeroed barrel_hinge_pivot + breechOpen offset)
    const barrelHingePivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'break_action_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 58] }, defaultOpenRatio: breechOpen
    }));
    const barrelHost = makeOffsetGroup(barrelHingePivot, 'barrel_hinge_offset', { rot: [L.openRad, 0, 0] });

    const bLocalY = L.barrelCenterY - L.hingeY;
    const bBreechZ = L.breechZ - L.hingeZ;
    const bMuzzleZ = bBreechZ + L.barrelLen;

    // Watertight flared signal barrel with recessed dark bore
    const barrelProfile = [
        [0, 0.048 * S],
        [L.rBarrelInner, 0.048 * S],
        [L.rBarrelInner, L.barrelLen - 0.006 * S],
        [L.rBarrelInner * 1.15, L.barrelLen],
        [L.rMuzzleFlare, L.barrelLen],
        [L.rMuzzleFlare, L.barrelLen - 0.018 * S],
        [L.rBarrelOuter, L.barrelLen - 0.030 * S],
        [L.rBarrelOuter * 1.04, 0.032 * S],
        [L.rBarrelOuter * 1.16, 0.024 * S],
        [L.rBarrelOuter * 1.16, 0],
        [L.rShell * 1.06, 0],
        [0, 0]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 22, null, 38), 0.14);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel_main', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, bLocalY, bBreechZ);
    barrelHost.add(barrelMesh);
    barrelGeo.dispose();

    // Under-lug connecting barrel cleanly into hinge pivot
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.072 * S, 0.006 * S, 2, 2.5));
    const barrelLug = markNamedPart(makeMesh('pistol_barrel_lug', lugGeo, matCore));
    barrelLug.position.set(0, bLocalY - L.rBarrelOuter - 0.008 * S, bBreechZ + 0.048 * S);
    barrelHost.add(barrelLug);
    lugGeo.dispose();

    // Muzzle reinforcement band & top ventilated rib + front bead sight (strictly above bore)
    const muzzleBandGeo = makeLatheProfile([
        [L.rBarrelOuter * 0.98, 0], [L.rMuzzleFlare * 0.96, 0], [L.rMuzzleFlare * 0.96, 0.014 * S], [L.rBarrelOuter * 0.98, 0.014 * S]
    ], 20);
    const muzzleBand = makeMesh('pistol_muzzle_band', muzzleBandGeo, matCore);
    muzzleBand.rotation.x = Math.PI * 0.5;
    muzzleBand.position.set(0, bLocalY, bMuzzleZ - 0.046 * S);
    barrelHost.add(muzzleBand);
    muzzleBandGeo.dispose();

    const ribLen = Math.max(0.08 * S, L.barrelLen - 0.042 * S);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, ribLen, 0.003 * S, 2, 2.5));
    const topRib = markNamedPart(makeMesh('pistol_barrel_top_rib', ribGeo, matCore));
    topRib.position.set(0, bLocalY + L.rBarrelOuter + 0.003 * S, bBreechZ + 0.020 * S + ribLen * 0.5);
    barrelHost.add(topRib);
    ribGeo.dispose();

    const fSightPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, 2.5));
    const fSightPost = markNamedPart(makeMesh('pistol_front_sight_post', fSightPostGeo, matCore));
    fSightPost.position.set(0, bLocalY + L.rMuzzleFlare + 0.004 * S, bMuzzleZ - 0.018 * S);
    barrelHost.add(fSightPost);
    fSightPostGeo.dispose();

    const fBeadGeo = new THREE.SphereGeometry(0.0048 * S, 10, 8);
    const fBead = makeMesh('pistol_front_sight_bead', fBeadGeo, matGlow, false);
    fBead.position.set(0, bLocalY + L.rMuzzleFlare + 0.013 * S, bMuzzleZ - 0.018 * S);
    barrelHost.add(fBead);
    fBeadGeo.dispose();

    // Chambered 26.5mm Flare Cartridge (visible when breech is opened)
    const rimGeo = makeLatheProfile([
        [0, 0], [L.rShell * 1.16, 0], [L.rShell * 1.16, 0.005 * S], [L.rShell, 0.006 * S], [L.rShell, 0.018 * S], [0, 0.018 * S]
    ], 18);
    const chamberRim = markNamedPart(makeMesh('pistol_chambered_shell_rim', rimGeo, matBrass));
    chamberRim.rotation.x = Math.PI * 0.5;
    chamberRim.position.set(0, bLocalY, bBreechZ - 0.002 * S);
    barrelHost.add(chamberRim);
    rimGeo.dispose();

    const shellBodyGeo = makeLatheProfile([
        [0, 0], [L.rShell * 0.96, 0], [L.rShell * 0.96, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const chamberShell = makeMesh('pistol_chambered_shell_body', shellBodyGeo, matShell);
    chamberShell.rotation.x = Math.PI * 0.5;
    chamberShell.position.set(0, bLocalY, bBreechZ + 0.014 * S);
    barrelHost.add(chamberShell);
    shellBodyGeo.dispose();

    const primerGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const chamberPrimer = makeMesh('pistol_chambered_shell_primer', primerGeo, matGlow, false);
    chamberPrimer.position.set(0, bLocalY, bBreechZ - 0.003 * S);
    barrelHost.add(chamberPrimer);
    primerGeo.dispose();

    // 4. Optional Structure Kit: Top Signal Rail, Side Spare-Flare Carrier & Skinned Wrist Lanyard
    if (hasLanyardAndRail) {
        const railLen = Math.min(ribLen * 0.72, 0.14 * S);
        const railZ = bBreechZ + 0.028 * S + railLen * 0.5;
        const railY = bLocalY + L.rBarrelOuter + 0.012 * S;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, railLen, 0.002 * S, 2, 2.5));
        const railBase = markNamedPart(makeMesh('pistol_rail_base', railBaseGeo, matCore));
        railBase.position.set(0, railY, railZ);
        barrelHost.add(railBase);
        railBaseGeo.dispose();

        const toothGeo = makeRoundedBox(0.024 * S, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const tz = railZ - railLen * 0.36 + i * (railLen * 0.24);
            const tooth = makeMesh(`pistol_rail_lug_${i + 1}`, toothGeo, matCore);
            tooth.position.set(0, railY + 0.004 * S, tz);
            barrelHost.add(tooth);
        }
        toothGeo.dispose();

        // Asymmetric right-side (-X) 2-shell spare flare holder mounted on barrel side
        const carrierZ = bBreechZ + 0.056 * S;
        const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.056 * S, 0.004 * S, 2, 2.4));
        const carrier = markNamedPart(makeMesh('pistol_spare_carrier', carrierGeo, matCore));
        carrier.position.set(-(L.rBarrelOuter + 0.006 * S), bLocalY - 0.004 * S, carrierZ);
        barrelHost.add(carrier);
        carrierGeo.dispose();

        const spareBodyGeo = makeLatheProfile([
            [0, 0], [0.0095 * S, 0], [0.0095 * S, 0.044 * S], [0, 0.044 * S]
        ], 14);
        const spareRimGeo = makeLatheProfile([
            [0, 0], [0.0115 * S, 0], [0.0115 * S, 0.009 * S], [0, 0.009 * S]
        ], 14);
        for (const [idx, dz] of [-0.014 * S, 0.014 * S].entries()) {
            const sx = -(L.rBarrelOuter + 0.014 * S);
            const sb = makeMesh(`pistol_spare_flare_${idx + 1}`, spareBodyGeo, matShell);
            sb.position.set(sx, bLocalY - 0.022 * S, carrierZ + dz);
            barrelHost.add(sb);
            const sr = makeMesh(`pistol_spare_rim_${idx + 1}`, spareRimGeo, matBrass);
            sr.position.set(sx, bLocalY + 0.020 * S, carrierZ + dz);
            barrelHost.add(sr);
        }
        spareBodyGeo.dispose();
        spareRimGeo.dispose();

        // Butt D-ring & skinned rescue lanyard (<= 0.14m drop)
        const dRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
        const dRing = markNamedPart(makeMesh('pistol_lanyard_ring', dRingGeo, matBrass));
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(0, -0.098 * S, -0.036 * S);
        animGroup.add(dRing);
        dRingGeo.dispose();

        const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', animGroup, [0, -0.104 * S, -0.036 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('pistol_lanyard_strap', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.012 * S], [0.010 * S, -0.118 * S, -0.018 * S]
        ], [0.0065 * S, 0.0095 * S, 0.0055 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'ribbon', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        addSocket('optic_rail', barrelHost, [0, railY + 0.008 * S, railZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    }

    // 5. High-Contrast Rescue Decals on Unobstructed Receiver Sides
    const stencilMat = makeCanvasDecal('mat_flare_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.fillStyle = '#F2C12E';
        for (let x = 14; x < w - 24; x += 42) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 14);
            ctx2d.lineTo(x + 20, 14);
            ctx2d.lineTo(x + 8, 42);
            ctx2d.lineTo(x - 12, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('26.5MM SAR-04', w * 0.5, h * 0.62, w - 48);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08 });
    mountSurfaceDecal('pistol_stencil_l', receiverMesh, stencilMat, [0.056 * S, 0.028 * S], {
        face: '+x', offsetUV: [-0.012 * S, 0.014 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const badgeMat = makeCanvasDecal('mat_flare_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C12E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.74);
        ctx2d.lineTo(w * 0.22, h * 0.74);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('!', w * 0.5, h * 0.56, w * 0.4);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('pistol_badge_r', receiverMesh, badgeMat, [0.032 * S, 0.032 * S], {
        face: '-x', shape: 'circle', offsetUV: [0.014 * S, 0.014 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelHost, [0, bLocalY, bMuzzleZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripMesh, receiverMesh, triggerGuard], { name: 'col_pistol_frame', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelHost, { name: 'col_pistol_barrel', type: 'capsule', axis: 'z', parentNode: barrelHost, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}