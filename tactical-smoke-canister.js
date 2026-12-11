// Asset: tactical_smoke_canister | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized tactical M18-class smoke canister with hinged safety spoon, pull-pin ring, top exhaust ports, sight-glass chem core, and MOLLE clip.
// Rig: handheld_showcase | Pivot: bottom-center | Sockets: pickup_center, vfx_exhaust | Colliders: 1 capsule

export const meta = {
    id: 'tactical_smoke_canister',
    name: 'Tactical Smoke Canister',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable', 'throwable_smoke'],
    sceneTags: ['smoke', 'canister', 'tactical', 'grenade', 'military', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        smokeColor: { type: 'select', group: 'style', default: 'signal_green', options: ['signal_green', 'hazard_amber', 'crimson_flare', 'stealth_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        ventTier: { type: 'select', group: 'structure', default: 'dual_port', options: ['standard', 'dual_port'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Signal Green M18-X',
            values: { smokeColor: 'signal_green', accentColor: '', canisterHeight: 0.36, hasProtectiveCage: true, ventTier: 'dual_port', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Canister',
            values: { smokeColor: 'stealth_cyan', accentColor: '', canisterHeight: 0.28, hasProtectiveCage: false, ventTier: 'standard', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Smoke',
            values: { smokeColor: 'hazard_amber', accentColor: '', canisterHeight: 0.44, hasProtectiveCage: true, ventTier: 'dual_port', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Ops Beacon Smoke',
            values: { smokeColor: 'stealth_cyan', accentColor: '#00E5FF', canisterHeight: 0.36, hasProtectiveCage: true, ventTier: 'standard', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Crimson Flare',
            values: { smokeColor: 'crimson_flare', accentColor: '#FF3B6B', canisterHeight: 0.32, hasProtectiveCage: false, ventTier: 'dual_port', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_flashbang_canister', 'tactical_med_stim_pack', 'tactical_ammo_crate', 'tactical_smoke_plume_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const smokeColor = pick(options.smokeColor, ['signal_green', 'hazard_amber', 'crimson_flare', 'stealth_cyan'], 'signal_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.28, 0.44, 0.36);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const ventTier = pick(options.ventTier, ['standard', 'dual_port'], 'dual_port');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ smokeColor, accentColor, canisterHeight, hasProtectiveCage, ventTier, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper', rarity: 'rare'
    });

    const PALETTES = {
        signal_green: { body: '#4A564D', band: '#3B8C5A', glow: '#39E58C', metal: '#9AA6B2', brass: '#D4A24C', rubber: '#282D34' },
        hazard_amber: { body: '#4D5259', band: '#E59226', glow: '#FF9E2C', metal: '#A2AEB8', brass: '#D4A24C', rubber: '#262A30' },
        crimson_flare: { body: '#484D56', band: '#C93B4B', glow: '#FF3B6B', metal: '#A6B2BD', brass: '#D8A952', rubber: '#252930' },
        stealth_cyan: { body: '#3C4652', band: '#2F6FD6', glow: '#00E5FF', metal: '#98A8B8', brass: '#C8A252', rubber: '#22272E' }
    };
    const pal = PALETTES[smokeColor] || PALETTES.signal_green;
    const bandHex = resolveHex(accentColor, pal.band);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyH = canisterHeight * S;
    const rBody = 0.088 * S;
    const bootH = 0.044 * S;
    const shoulderH = 0.046 * S;
    const topCapY = bodyH;
    const fuseH = 0.064 * S;
    const rFuse = 0.032 * S;
    const fuseTopY = topCapY + fuseH;
    const sightY = bodyH * 0.56;

    const L = strictLayout({
        S,
        bodyH,
        rBody,
        bootH,
        shoulderH,
        topCapY,
        fuseH,
        rFuse,
        fuseTopY,
        sightY,
        bandBotY: bodyH * 0.70,
        bandTopY: bodyH * 0.84,
        gripBotY: bodyH * 0.16,
        gripTopY: bodyH * 0.42,
        rRing: 0.034 * S,
        rNozzle: 0.017 * S,
        rDial: 0.022 * S
    });

    const matBody = makeMat('mat_canister_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.45,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_canister_grip', 'secondary_trim', {
        color: '#30363F', roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBand = makeMat('mat_canister_band', 'cloth_accent', {
        color: bandHex, roughness: 0.42, metalness: 0.10, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_canister_dark_metal', 'metal_hardware', {
        color: '#363D46', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_canister_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.smokeColor] || PALETTES.signal_green;
        const bHex = rHex(applied.accentColor, p.band);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
        if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
        if (matByName.mat_canister_band) matByName.mat_canister_band.color.set(bHex);
        if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.metal);
        if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
        if (matByName.mat_canister_core) {
            matByName.mat_canister_core.color.set(gHex);
            setDayEmissive(matByName.mat_canister_core, gHex, 0.35);
            setNightEmissive(matByName.mat_canister_core, gHex, 1.55);
        }
    });

    // Primary cylindrical pressure vessel
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rBody * 0.86, 0.008 * S],
        [L.rBody * 0.98, L.bootH * 0.85],
        [L.rBody, L.bootH + 0.014 * S],
        [L.rBody * 1.015, L.bodyH * 0.50],
        [L.rBody, L.bodyH - L.shoulderH],
        [L.rBody * 0.86, L.bodyH - 0.010 * S],
        [L.rBody * 0.78, L.topCapY],
        [0, L.topCapY]
    ], 20));
    const bodyMesh = markNamedPart(makeMesh('canister_main_shell', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Heavy bottom rubberized impact boot
    const bootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.94, 0],
        [L.rBody * 1.07, 0.010 * S],
        [L.rBody * 1.08, L.bootH * 0.78],
        [L.rBody * 1.04, L.bootH],
        [L.rBody * 0.94, L.bootH],
        [0, L.bootH * 0.85]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_bottom_boot', bootGeo, matRubber)));
    bootGeo.dispose();

    // Knurled tactile waist grip sleeve
    const gripGeo = makeLatheProfile([
        [L.rBody * 0.98, L.gripBotY],
        [L.rBody * 1.045, L.gripBotY + 0.006 * S],
        [L.rBody * 1.045, L.gripTopY - 0.006 * S],
        [L.rBody * 0.98, L.gripTopY]
    ], 18);
    const gripMesh = markNamedPart(makeMesh('canister_knurled_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Color-coded tactical smoke identification band
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.98, L.bandBotY],
        [L.rBody * 1.055, L.bandBotY + 0.005 * S],
        [L.rBody * 1.055, L.bandTopY - 0.005 * S],
        [L.rBody * 0.98, L.bandTopY]
    ], 20));
    const bandMesh = markNamedPart(makeMesh('canister_color_band', bandGeo, matBand));
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // Top armored shoulder shroud collar
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.bodyH - L.shoulderH - 0.006 * S],
        [L.rBody * 1.07, L.bodyH - L.shoulderH + 0.004 * S],
        [L.rBody * 1.05, L.bodyH - 0.016 * S],
        [L.rBody * 0.86, L.topCapY + 0.006 * S],
        [L.rBody * 0.68, L.topCapY + 0.006 * S],
        [L.rBody * 0.64, L.topCapY - 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canister_shoulder_shroud', shroudGeo, matDarkMetal)));
    shroudGeo.dispose();

    // Top-down radial smoke emission vent ports (4x)
    const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.015 * S, 0],
        [0.015 * S, 0.016 * S],
        [0.010 * S, 0.018 * S],
        [0.009 * S, 0.005 * S],
        [0, 0.005 * S]
    ], 10));
    const rVentRing = L.rBody * 0.54;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const vent = makeMesh(`canister_top_vent_${i + 1}`, ventCollarGeo, matDarkMetal);
        vent.position.set(Math.cos(ang) * rVentRing, L.topCapY - 0.004 * S, Math.sin(ang) * rVentRing);
        animGroup.add(vent);
    }
    ventCollarGeo.dispose();

    // Central striker fuse turret & stepped collar
    const fuseNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapY - 0.008 * S],
        [L.rFuse * 1.28, L.topCapY - 0.008 * S],
        [L.rFuse * 1.32, L.topCapY + 0.016 * S],
        [L.rFuse * 1.02, L.topCapY + 0.024 * S],
        [L.rFuse * 0.96, L.fuseTopY - 0.012 * S],
        [L.rFuse * 1.12, L.fuseTopY - 0.004 * S],
        [L.rFuse * 0.92, L.fuseTopY + 0.008 * S],
        [0, L.fuseTopY + 0.008 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('canister_fuse_collar', fuseNeckGeo, matSteel)));
    fuseNeckGeo.dispose();

    const fuseHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFuse * 2.15, 0.032 * S, L.rFuse * 1.75, 0.006 * S, 2, 2.3));
    const fuseHead = markNamedPart(makeMesh('canister_striker_housing', fuseHeadGeo, matSteel));
    fuseHead.position.set(0.004 * S, L.fuseTopY - 0.014 * S, 0);
    animGroup.add(fuseHead);
    fuseHeadGeo.dispose();

    // Localized armed status LED on fuse base
    const ledBaseGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.010 * S, 8);
    const ledBase = makeMesh('canister_led_bezel', ledBaseGeo, matBrass);
    ledBase.position.set(0, L.topCapY + 0.006 * S, L.rBody * 0.56);
    animGroup.add(ledBase);
    ledBaseGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const ledMesh = markNamedPart(makeMesh('canister_status_led', ledGeo, matCore, false));
    ledMesh.position.set(0, L.topCapY + 0.013 * S, L.rBody * 0.56);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    // Articulated safety spoon lever (right +X flank, zeroed rest pose)
    const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', animGroup, [L.rFuse * 0.98, L.fuseTopY - 0.010 * S, 0], {
        role: 'lever_hinge',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-65, 0] }
    }));

    const spoonDropH = L.bodyH * 0.72;
    const spoonClearX = L.rBody + 0.022 * S - L.rFuse * 0.98;
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0.012 * S],
        [spoonClearX * 0.72, 0.010 * S],
        [spoonClearX + 0.010 * S, -0.026 * S],
        [spoonClearX + 0.012 * S, -spoonDropH * 0.74],
        [spoonClearX + 0.020 * S, -spoonDropH],
        [spoonClearX + 0.008 * S, -spoonDropH - 0.008 * S],
        [spoonClearX - 0.002 * S, -spoonDropH * 0.74],
        [spoonClearX - 0.004 * S, -0.032 * S],
        [spoonClearX * 0.56, -0.004 * S],
        [-0.016 * S, -0.004 * S]
    ], 0.030 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S }));
    spoonPivot.add(markNamedPart(makeMesh('canister_safety_spoon', spoonGeo, matSteel)));
    spoonGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.044 * S, 8);
    hingePinGeo.rotateX(Math.PI * 0.5);
    spoonPivot.add(makeMesh('canister_spoon_hinge_pin', hingePinGeo, matBrass));
    hingePinGeo.dispose();

    // Pull-pin & chunky safety ring (left -X flank, prismatic_slide)
    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [-L.rFuse * 0.95, L.fuseTopY - 0.014 * S, 0], {
        role: 'pin_pull',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.065 * S, 0] }
    }));

    const pinShaftGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.046 * S, 8);
    pinShaftGeo.rotateZ(Math.PI * 0.5);
    const pinShaft = makeMesh('canister_cotter_pin', pinShaftGeo, matBrass);
    pinShaft.position.set(0.006 * S, 0, 0);
    pinPivot.add(pinShaft);
    pinShaftGeo.dispose();

    const pinRingOffset = makeOffsetGroup(pinPivot, 'pin_ring_offset', { rot: [0.18, 0.22, 0.34], pos: [-0.014 * S, -0.006 * S, 0] });
    const pullRingGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 18);
    const pullRing = markNamedPart(makeMesh('canister_pull_ring', pullRingGeo, matBrass));
    pullRing.position.set(-L.rRing * 0.85, 0, 0);
    pinRingOffset.add(pullRing);
    pullRingGeo.dispose();

    // Front recessed chemical sight-glass bay (+Z) + core_pivot
    const sightW = 0.048 * S;
    const sightH = 0.088 * S;
    const sightD = 0.022 * S;
    const sightFrameGeo = makeRecessedPanel(sightW, sightH, sightD, 0.008 * S, 0.011 * S, 0.003 * S, { upAxis: '+z' });
    const sightFrame = markNamedPart(makeMesh('canister_sight_frame', sightFrameGeo, matDarkMetal));
    sightFrame.position.set(0, L.sightY, L.rBody - 0.002 * S);
    animGroup.add(sightFrame);
    sightFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sightY, L.rBody + 0.002 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const chemCoreGeo = makeRoundedBox(sightW - 0.020 * S, sightH - 0.022 * S, 0.009 * S, 0.003 * S, 1, 2.4);
    corePivot.add(markNamedPart(makeMesh('canister_chem_core', chemCoreGeo, matCore, false)));
    chemCoreGeo.dispose();

    const sightGlassGeo = makeRoundedBox(sightW - 0.016 * S, sightH - 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.3);
    const sightGlass = markNamedPart(makeMesh('canister_sight_glass', sightGlassGeo, matGlass, false));
    sightGlass.position.set(0, L.sightY, L.rBody + 0.009 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    // Back-3/4 MOLLE belt clip & mounting bracket (-Z face)
    const clipMountGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.3);
    const clipMount = makeMesh('canister_molle_mount', clipMountGeo, matDarkMetal);
    clipMount.position.set(0, L.bodyH * 0.64, -L.rBody - 0.004 * S);
    animGroup.add(clipMount);
    clipMountGeo.dispose();

    const clipBarGeo = makeBeveledExtrude([
        [0, 0.02 * S],
        [0.014 * S, 0.02 * S],
        [0.020 * S, -0.01 * S],
        [0.018 * S, -0.115 * S],
        [0.024 * S, -0.130 * S],
        [0.014 * S, -0.135 * S],
        [0.008 * S, -0.115 * S],
        [0.008 * S, 0.006 * S],
        [0, 0.006 * S]
    ], 0.026 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S });
    const clipBar = markNamedPart(makeMesh('canister_molle_clip', clipBarGeo, matSteel));
    clipBar.rotation.y = Math.PI;
    clipBar.position.set(0, L.bodyH * 0.64, -L.rBody - 0.006 * S);
    animGroup.add(clipBar);
    clipBarGeo.dispose();

    // Tactical stencil decal on unobstructed lower-front cylinder
    const matStencil = makeCanvasDecal('mat_canister_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 30, 0.86)';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6B84C';
        for (let x = 22; x < w - 28; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 22);
            ctx2d.lineTo(x + 14, 22);
            ctx2d.lineTo(x + 4, 42);
            ctx2d.lineTo(x - 10, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M18-X SMOKE', w * 0.5, h * 0.56, w - 44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('LOT 04 // TACTICAL', w * 0.5, h * 0.82, w - 44);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.12 });

    mountSurfaceDecal('canister_front_stencil', gripMesh, matStencil, [0.095 * S, 0.048 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Optional protective shock-bumper cage ribs + hex rivets
    if (hasProtectiveCage) {
        const ribAngles = [2.25, 3.85, 5.45];
        const rivetGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.009 * S, 6);
        rivetGeo.rotateX(Math.PI * 0.5);
        for (const [ri, ang] of ribAngles.entries()) {
            const cx = Math.cos(ang);
            const sz = Math.sin(ang);
            const rOut = L.rBody + 0.011 * S;
            const ribGeo = makeTaperedTube([
                [cx * (L.rBody + 0.002 * S), L.bootH * 0.85, sz * (L.rBody + 0.002 * S)],
                [cx * rOut, L.bootH + 0.016 * S, sz * rOut],
                [cx * rOut, L.bodyH - L.shoulderH - 0.012 * S, sz * rOut],
                [cx * (L.rBody + 0.002 * S), L.bodyH - L.shoulderH + 0.010 * S, sz * (L.rBody + 0.002 * S)]
            ], 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`canister_cage_rib_${ri + 1}`, ribGeo, matRubber)));
            ribGeo.dispose();

            for (const [bi, by] of [[1, L.bootH + 0.016 * S], [2, L.bodyH - L.shoulderH - 0.012 * S]]) {
                const riv = makeMesh(`canister_cage_rivet_${ri + 1}_${bi}`, rivetGeo, matBrass);
                riv.position.set(cx * (rOut + 0.003 * S), by, sz * (rOut + 0.003 * S));
                riv.lookAt(cx * (rOut + 0.10 * S), by, sz * (rOut + 0.10 * S));
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();
    }

    // Optional dual-port lateral pressure nozzles & miniature pressure gauge
    if (ventTier === 'dual_port') {
        const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rNozzle * 1.15, 0],
            [L.rNozzle * 1.05, 0.016 * S],
            [L.rNozzle * 0.82, 0.026 * S],
            [L.rNozzle * 0.62, 0.026 * S],
            [L.rNozzle * 0.56, 0.012 * S],
            [0, 0.012 * S]
        ], 12));
        nozzleGeo.rotateX(Math.PI * 0.5);
        for (const [ni, ang] of [[1, 2.55], [2, 3.73]]) {
            const nx = Math.cos(ang);
            const nz = Math.sin(ang);
            const noz = markNamedPart(makeMesh(`canister_side_nozzle_${ni}`, nozzleGeo, matBrass));
            noz.position.set(nx * (L.rBody - 0.006 * S), L.bandBotY + (L.bandTopY - L.bandBotY) * 0.5, nz * (L.rBody - 0.006 * S));
            noz.lookAt(nx * (L.rBody + 0.15 * S), L.bandBotY + (L.bandTopY - L.bandBotY) * 0.5, nz * (L.rBody + 0.15 * S));
            animGroup.add(noz);
        }
        nozzleGeo.dispose();

        const dialBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rDial, 0],
            [L.rDial, 0.012 * S],
            [L.rDial * 0.90, 0.014 * S],
            [0, 0.014 * S]
        ], 14));
        const dialMesh = markNamedPart(makeMesh('canister_pressure_gauge', dialBodyGeo, matDarkMetal));
        dialMesh.position.set(0, L.topCapY - 0.002 * S, -L.rBody * 0.55);
        animGroup.add(dialMesh);
        dialBodyGeo.dispose();

        const matDial = makeCanvasDecal('mat_canister_dial', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.fillStyle = '#141920';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#39E58C';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.85, Math.PI * 1.65);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.76, Math.PI * 1.68, Math.PI * 2.15);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#F8FAFC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10 });

        const dialFaceDiam = L.rDial * 2 * 0.84;
        mountSurfaceDecal('canister_gauge_face', dialMesh, matDial, [dialFaceDiam, dialFaceDiam], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.003 * S,
            parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_exhaust', animGroup, [0, L.topCapY + 0.016 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_smoke_canister', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}