// Asset: tactical_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-hero pump-action tactical shotgun with sliding forend, 4-shell side saddle,
// ventilated heatshield, breacher muzzle brake, modular stock, and optional reflex optic.

export const meta = {
    id: 'tactical_shotgun',
    name: 'Tactical Pump-Action Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'pump_action_slide', 'optic_ready'],
    sceneTags: ['weapon', 'firearm', 'shotgun', 'tactical', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'ranger_od', 'desert_tan', 'arctic_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        stockStyle: { type: 'select', group: 'structure', default: 'tactical_fixed', options: ['tactical_fixed', 'skeleton_folding', 'breacher_stub'] },
        hasReflexOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Breacher', values: { finish: 'matte_black', accentColor: '', barrelLength: 0.44, stockStyle: 'tactical_fixed', hasReflexOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Entry Stub', values: { finish: 'ranger_od', accentColor: '', barrelLength: 0.36, stockStyle: 'breacher_stub', hasReflexOptic: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Patrol', values: { finish: 'desert_tan', accentColor: '', barrelLength: 0.56, stockStyle: 'tactical_fixed', hasReflexOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Recon', values: { finish: 'matte_black', accentColor: '#00E5FF', barrelLength: 0.44, stockStyle: 'skeleton_folding', hasReflexOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Skeleton', values: { finish: 'arctic_spec', accentColor: '#FF9E2C', barrelLength: 0.48, stockStyle: 'skeleton_folding', hasReflexOptic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_trooper', 'tactical_ammo_crate', 'reflex_holo_sight', 'frag_grenade_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['matte_black', 'ranger_od', 'desert_tan', 'arctic_spec'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.56, 0.44);
    const stockStyle = pick(options.stockStyle, ['tactical_fixed', 'skeleton_folding', 'breacher_stub'], 'tactical_fixed');
    const hasReflexOptic = options.hasReflexOptic !== undefined ? Boolean(options.hasReflexOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, stockStyle, hasReflexOptic, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        matte_black: { body: '#363C46', polymer: '#23272E', steel: '#66707E', bolt: '#BCC6D2', brass: '#D4A24C', shell: '#C93B4B', glow: '#39FF88' },
        ranger_od: { body: '#495847', polymer: '#282E28', steel: '#5B6470', bolt: '#B8C2CE', brass: '#D4A24C', shell: '#C93B4B', glow: '#FF9E2C' },
        desert_tan: { body: '#B89B72', polymer: '#3D352C', steel: '#59606B', bolt: '#C2CBD6', brass: '#D4A24C', shell: '#B8333E', glow: '#00E5FF' },
        arctic_spec: { body: '#DCE3EC', polymer: '#2E343E', steel: '#6C7888', bolt: '#CFD8E4', brass: '#D4A24C', shell: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.matte_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recvW: 0.062 * S,
        recvH: 0.092 * S,
        recvLen: 0.27 * S,
        recvCenterY: 0.096 * S,
        recvCenterZ: 0.088 * S,
        recvFrontZ: 0.223 * S,
        recvRearZ: -0.047 * S,
        recvTopY: 0.142 * S,
        railTopY: 0.156 * S,
        barrelLen: barrelLength * S,
        barrelY: 0.118 * S,
        rBarrel: 0.0185 * S,
        rBore: 0.012 * S,
        barrelStartZ: 0.212 * S,
        barrelEndZ: 0.212 * S + barrelLength * S,
        muzzleLen: 0.044 * S,
        muzzleZ: 0.212 * S + barrelLength * S + 0.044 * S,
        magTubeY: 0.072 * S,
        rMag: 0.0155 * S,
        magEndZ: 0.212 * S + barrelLength * S - 0.024 * S,
        forendLen: 0.175 * S,
        forendZ: 0.212 * S + Math.min(0.165, barrelLength * 0.42) * S,
        pumpStroke: 0.078 * S,
        rShell: 0.0108 * S,
        rLight: 0.014 * S
    });

    const matBody = makeMat('mat_sg_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPolymer = makeMat('mat_sg_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.84, metalness: 0.03,
        microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_sg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBolt = makeMat('mat_sg_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_sg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matShell = makeMat('mat_sg_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_sg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_sg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.matte_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sg_body) matByName.mat_sg_body.color.set(p.body);
        if (matByName.mat_sg_polymer) matByName.mat_sg_polymer.color.set(p.polymer);
        if (matByName.mat_sg_steel) matByName.mat_sg_steel.color.set(p.steel);
        if (matByName.mat_sg_shell) matByName.mat_sg_shell.color.set(p.shell);
        if (matByName.mat_sg_glow) {
            matByName.mat_sg_glow.color.set(g);
            setDayEmissive(matByName.mat_sg_glow, g, 0.40);
            setNightEmissive(matByName.mat_sg_glow, g, 1.55);
        }
    });

    const coreMeshes = [];

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.068 * S], [0.022 * S, 0.068 * S],
        [0.018 * S, -0.008 * S], [0.004 * S, -0.062 * S],
        [-0.044 * S, -0.062 * S], [-0.036 * S, -0.002 * S]
    ], 0.040 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('shotgun_pistol_grip', gripGeo, matPolymer));
    animGroup.add(gripMesh);
    coreMeshes.push(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const gripCap = makeMesh('grip_base_cap', gripCapGeo, matSteel);
    gripCap.position.set(0, -0.062 * S, -0.020 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const fingerGrooveGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`grip_finger_rib_${i}`, fingerGrooveGeo, matSteel);
        rib.position.set(0, (0.018 - i * 0.026) * S, (0.016 - i * 0.005) * S);
        animGroup.add(rib);
    }
    fingerGrooveGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, 0.056 * S], [0.098 * S, 0.056 * S],
        [0.092 * S, 0.004 * S], [0.012 * S, 0.004 * S]
    ], 0.020 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[[0.022 * S, 0.046 * S], [0.082 * S, 0.046 * S], [0.078 * S, 0.015 * S], [0.024 * S, 0.015 * S]]]
    }), 0.12);
    const tGuard = markNamedPart(makeMesh('trigger_guard', tGuardGeo, matSteel));
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.036 * S, 0.050 * S], [0.049 * S, 0.050 * S],
        [0.044 * S, 0.024 * S], [0.034 * S, 0.028 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const trigger = makeMesh('trigger_blade', triggerGeo, matBolt);
    animGroup.add(trigger);
    triggerGeo.dispose();

    // 2. Main Chamfered Receiver, Recessed Ejection Port & Bolt Carrier
    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvLen, 0.012 * S, 2, 2.55), 0.14);
    const receiver = markNamedPart(makeMesh('shotgun_receiver', recvGeo, matBody));
    receiver.position.set(0, L.recvCenterY, L.recvCenterZ);
    animGroup.add(receiver);
    coreMeshes.push(receiver);
    recvGeo.dispose();

    const portPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.034 * S, 0.092 * S, 0.005 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' }), 0.12);
    const ejectPort = markNamedPart(makeMesh('ejection_port_recess', portPanelGeo, matPolymer));
    ejectPort.position.set(L.recvW * 0.5 + 0.003 * S, L.recvCenterY + 0.012 * S, L.recvCenterZ + 0.024 * S);
    animGroup.add(ejectPort);
    portPanelGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.072 * S, 0.003 * S, 2, 2.4), 0.16);
    const boltMesh = makeMesh('bolt_carrier', boltGeo, matBolt);
    boltMesh.position.set(L.recvW * 0.5 + 0.002 * S, L.recvCenterY + 0.012 * S, L.recvCenterZ + 0.024 * S);
    animGroup.add(boltMesh);
    boltGeo.dispose();

    const chargeGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.005 * S, 0.016 * S],
        [0.0095 * S, 0.018 * S], [0.0095 * S, 0.028 * S], [0, 0.029 * S]
    ], 10);
    const chargeKnob = makeMesh('charging_handle', chargeGeo, matSteel);
    chargeKnob.rotation.z = -Math.PI * 0.5;
    chargeKnob.position.set(L.recvW * 0.5 + 0.002 * S, L.recvCenterY + 0.012 * S, L.recvCenterZ + 0.004 * S);
    animGroup.add(chargeKnob);
    chargeGeo.dispose();

    // Receiver bottom loading gate recess
    const loadGateGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.088 * S, 0.003 * S, 2, 2.4);
    const loadGate = makeMesh('loading_gate', loadGateGeo, matBolt);
    loadGate.position.set(0, L.recvCenterY - L.recvH * 0.5 + 0.001 * S, L.recvCenterZ + 0.048 * S);
    animGroup.add(loadGate);
    loadGateGeo.dispose();

    // Receiver tactical stencil & digital counter decal on +X rear flank (unobstructed)
    const decalMat = makeCanvasDecal('mat_sg_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('M870-T', 28, 72, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px monospace';
        ctx2d.fillText('08 // 12GA', 28, 152, w - 56);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(28, 178, w - 56, 10);
    }, {
        width: 512, height: 224, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_tactical_stencil', receiver, decalMat, [0.090 * S, 0.038 * S], {
        face: '+x', offsetUV: [-0.070 * S, -0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Top Picatinny Rail & Iron Sights
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, L.recvLen * 0.88, 0.003 * S, 2, 2.4), 0.14);
    const railBase = markNamedPart(makeMesh('picatinny_rail_base', railBaseGeo, matSteel));
    railBase.position.set(0, L.recvTopY + 0.005 * S, L.recvCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`rail_lug_${i}`, lugGeo, matSteel);
        lug.position.set(0, L.recvTopY + 0.011 * S, L.recvCenterZ - 0.085 * S + i * 0.034 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Rear ghost-ring sight
    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0], [0.015 * S, 0.028 * S], [-0.015 * S, 0.028 * S]
    ], 0.016 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2,
        holes: [[[-0.008 * S, 0.010 * S], [0.008 * S, 0.010 * S], [0.008 * S, 0.022 * S], [-0.008 * S, 0.022 * S]]]
    }), 0.14);
    const rearSight = makeMesh('rear_ghost_sight', rearSightGeo, matSteel);
    rearSight.position.set(0, L.railTopY - 0.002 * S, L.recvRearZ + 0.028 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    // 4. Heavy Barrel, Ventilated Heatshield, Breacher Muzzle Brake & Fiber Front Sight
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.045 * S],
        [L.rBarrel, 0.055 * S], [L.rBarrel, L.barrelLen],
        [L.rBore, L.barrelLen], [L.rBore, L.barrelLen - 0.024 * S], [0, L.barrelLen - 0.024 * S]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('shotgun_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    coreMeshes.push(barrelMesh);
    barrelGeo.dispose();

    // Ventilated upper heatshield (strictly clear of +Z bore corridor)
    const shroudLen = L.barrelLen * 0.68;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.38, 0.022 * S, shroudLen, 0.007 * S, 2, 2.5), 0.14);
    const heatshield = markNamedPart(makeMesh('barrel_heatshield', shroudGeo, matBody));
    heatshield.position.set(0, L.barrelY + L.rBarrel * 0.66, L.barrelStartZ + shroudLen * 0.5 + 0.018 * S);
    animGroup.add(heatshield);
    shroudGeo.dispose();

    const ventGeo = makeRoundedBox(L.rBarrel * 2.48, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 5; i++) {
        const vent = makeMesh(`heatshield_vent_${i}`, ventGeo, matPolymer);
        vent.position.set(0, L.barrelY + L.rBarrel * 0.72, L.barrelStartZ + 0.048 * S + i * (shroudLen * 0.18));
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Breacher standoff muzzle brake (recessed open bore at muzzleZ, zero obstruction beyond muzzleZ)
    const muzzleGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.24, 0], [L.rBarrel * 1.36, 0.008 * S],
        [L.rBarrel * 1.36, L.muzzleLen - 0.006 * S], [L.rBarrel * 1.26, L.muzzleLen],
        [L.rBore * 1.06, L.muzzleLen], [L.rBore * 1.06, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const muzzleBrake = markNamedPart(makeMesh('breacher_muzzle_brake', muzzleGeo, matSteel));
    muzzleBrake.rotation.x = Math.PI * 0.5;
    muzzleBrake.position.set(0, L.barrelY, L.barrelEndZ - 0.004 * S);
    animGroup.add(muzzleBrake);
    muzzleGeo.dispose();

    // Front fiber-optic sight perched cleanly above barrel top
    const frontBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.4), 0.14);
    const frontBase = makeMesh('front_sight_base', frontBaseGeo, matSteel);
    frontBase.position.set(0, L.barrelY + L.rBarrel + 0.009 * S, L.barrelEndZ - 0.032 * S);
    animGroup.add(frontBase);
    frontBaseGeo.dispose();

    const beadGeo = makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0));
    const frontBead = makeMesh('front_sight_fiber', beadGeo, matGlow, false);
    frontBead.position.set(0, L.barrelY + L.rBarrel + 0.022 * S, L.barrelEndZ - 0.032 * S);
    animGroup.add(frontBead);
    beadGeo.dispose();

    // 5. Under-Barrel Tubular Magazine, Clamp & Tactical Flashlight
    const magLen = L.magEndZ - L.barrelStartZ;
    const magGeo = makeLatheProfile([
        [0, 0], [L.rMag, 0], [L.rMag, magLen - 0.026 * S],
        [L.rMag * 1.18, magLen - 0.022 * S], [L.rMag * 1.18, magLen - 0.004 * S],
        [L.rMag * 0.85, magLen], [0, magLen]
    ], 14);
    const magTube = markNamedPart(makeMesh('tubular_magazine', magGeo, matSteel));
    magTube.rotation.x = Math.PI * 0.5;
    magTube.position.set(0, L.magTubeY, L.barrelStartZ);
    animGroup.add(magTube);
    magGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.074 * S, 0.028 * S, 0.006 * S, 2, 2.4), 0.12);
    const barrelClamp = markNamedPart(makeMesh('barrel_mag_clamp', clampGeo, matBody));
    barrelClamp.position.set(0, (L.barrelY + L.magTubeY) * 0.5, L.magEndZ - 0.056 * S);
    animGroup.add(barrelClamp);
    clampGeo.dispose();

    // Side-mounted tactical flashlight on +X of barrel clamp
    const lightGeo = makeLatheProfile([
        [0, 0], [L.rLight * 0.85, 0], [L.rLight * 0.85, 0.055 * S],
        [L.rLight * 1.12, 0.062 * S], [L.rLight * 1.12, 0.088 * S],
        [L.rLight * 0.88, 0.088 * S], [0, 0.082 * S]
    ], 12);
    const flashBody = markNamedPart(makeMesh('tactical_flashlight', lightGeo, matPolymer));
    flashBody.rotation.x = Math.PI * 0.5;
    flashBody.position.set(0.032 * S, L.magTubeY + 0.006 * S, L.magEndZ - 0.084 * S);
    animGroup.add(flashBody);
    lightGeo.dispose();

    const lightLensGeo = new THREE.SphereGeometry(L.rLight * 0.82, 10, 8);
    const lightLens = makeMesh('flashlight_lens', lightLensGeo, matGlass, false);
    lightLens.scale.set(1, 1, 0.35);
    lightLens.position.set(0.032 * S, L.magTubeY + 0.006 * S, L.magEndZ + 0.001 * S);
    animGroup.add(lightLens);
    lightLensGeo.dispose();

    // 6. Pump-Action Sliding Forend (prismatic_slide along -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.magTubeY, L.forendZ], {
        role: 'pump_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.pumpStroke, 0] },
        defaultOpenRatio: 0
    }));

    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, L.forendLen, 0.014 * S, 2, 2.5), 0.12);
    const forendMesh = markNamedPart(makeMesh('pump_forend_body', forendGeo, matPolymer));
    recoilSlidePivot.add(forendMesh);
    forendGeo.dispose();

    const ribGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.012 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const zOff = (-L.forendLen * 0.36) + i * (L.forendLen * 0.18);
        const fRib = makeMesh(`forend_grip_rib_${i}`, ribGeo, matBody);
        fRib.position.set(0, -0.004 * S, zOff);
        recoilSlidePivot.add(fRib);
    }
    ribGeo.dispose();

    // Twin steel action bars extending from forend into receiver
    const barLen = Math.max(0.08 * S, L.forendZ - L.recvFrontZ + 0.055 * S);
    const barGeo = makeRoundedBox(0.008 * S, 0.012 * S, barLen, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`action_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matSteel);
        bar.position.set(sx * 0.022 * S, 0.008 * S, -L.forendLen * 0.35 - barLen * 0.42);
        recoilSlidePivot.add(bar);
    }
    barGeo.dispose();

    // 7. 4-Shell Tactical Side Saddle on -X Receiver Flank (Asymmetric Focal Detail)
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.058 * S, 0.128 * S, 0.004 * S, 2, 2.4), 0.12);
    const sideSaddle = markNamedPart(makeMesh('side_saddle_carrier', saddleGeo, matPolymer));
    sideSaddle.position.set(-L.recvW * 0.5 - 0.005 * S, L.recvCenterY - 0.002 * S, L.recvCenterZ + 0.016 * S);
    animGroup.add(sideSaddle);
    saddleGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, 0], [L.rShell, 0], [L.rShell, 0.044 * S], [L.rShell * 0.92, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const rimGeo = makeLatheProfile([
        [0, 0], [L.rShell * 1.14, 0], [L.rShell * 1.14, 0.005 * S],
        [L.rShell * 1.04, 0.006 * S], [L.rShell * 1.04, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const sz = L.recvCenterZ - 0.026 * S + i * 0.028 * S;
        const sx = -L.recvW * 0.5 - 0.016 * S;
        const hull = makeMesh(`saddle_shell_hull_${i}`, hullGeo, matShell);
        hull.position.set(sx, L.recvCenterY - 0.028 * S, sz);
        animGroup.add(hull);

        const rim = makeMesh(`saddle_shell_brass_${i}`, rimGeo, matBrass);
        rim.position.set(sx, L.recvCenterY + 0.014 * S, sz);
        animGroup.add(rim);
    }
    hullGeo.dispose();
    rimGeo.dispose();

    // 8. Modular Rear Stock (stockStyle: tactical_fixed | skeleton_folding | breacher_stub)
    const stockMeshes = [];
    if (stockStyle === 'tactical_fixed') {
        const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.070 * S, 0.010 * S, 2, 2.4), 0.12);
        const stockNeck = makeMesh('stock_buffer_neck', neckGeo, matSteel);
        stockNeck.position.set(0, L.recvCenterY - 0.004 * S, L.recvRearZ - 0.028 * S);
        animGroup.add(stockNeck);
        stockMeshes.push(stockNeck);
        neckGeo.dispose();

        const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.295 * S, 0.128 * S], [-0.072 * S, 0.118 * S],
            [-0.072 * S, 0.068 * S], [-0.295 * S, -0.012 * S]
        ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
        const stockBody = markNamedPart(makeMesh('tactical_fixed_stock', stockBodyGeo, matPolymer));
        animGroup.add(stockBody);
        stockMeshes.push(stockBody);
        stockBodyGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.135 * S, 0.009 * S, 2, 2.5), 0.12);
        const cheekRiser = makeMesh('stock_cheek_riser', cheekGeo, matBody);
        cheekRiser.position.set(0, L.recvCenterY + 0.032 * S, -0.188 * S);
        animGroup.add(cheekRiser);
        cheekGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.146 * S, 0.026 * S, 0.008 * S, 2, 2.4), 0.10);
        const buttPad = makeMesh('stock_rubber_buttpad', padGeo, matPolymer);
        buttPad.position.set(0, 0.058 * S, -0.304 * S);
        animGroup.add(buttPad);
        stockMeshes.push(buttPad);
        padGeo.dispose();
    } else if (stockStyle === 'skeleton_folding') {
        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.074 * S, 0.044 * S, 0.008 * S, 2, 2.4), 0.14);
        const hingeBlock = markNamedPart(makeMesh('folding_stock_hinge', hingeGeo, matSteel));
        hingeBlock.position.set(0, L.recvCenterY - 0.004 * S, L.recvRearZ - 0.016 * S);
        animGroup.add(hingeBlock);
        stockMeshes.push(hingeBlock);
        hingeGeo.dispose();

        const topStrut = makeStrutBetween('stock_strut_top', [0, L.recvCenterY + 0.018 * S, L.recvRearZ - 0.025 * S], [0, L.recvCenterY + 0.014 * S, -0.275 * S], [0.012 * S, 0.011 * S], matSteel, { embed: 0.012 * S, parent: animGroup });
        const botStrut = makeStrutBetween('stock_strut_bot', [0, L.recvCenterY - 0.024 * S, L.recvRearZ - 0.025 * S], [0, 0.002 * S, -0.275 * S], [0.012 * S, 0.011 * S], matSteel, { embed: 0.012 * S, parent: animGroup });
        stockMeshes.push(topStrut, botStrut);

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.132 * S, 0.028 * S, 0.007 * S, 2, 2.4), 0.12);
        const skelPad = markNamedPart(makeMesh('skeleton_buttpad', padGeo, matPolymer));
        skelPad.position.set(0, 0.056 * S, -0.282 * S);
        animGroup.add(skelPad);
        stockMeshes.push(skelPad);
        padGeo.dispose();
    } else {
        const stubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.074 * S, 0.042 * S, 0.010 * S, 2, 2.5), 0.14);
        const stubCap = markNamedPart(makeMesh('breacher_end_cap', stubGeo, matSteel));
        stubCap.position.set(0, L.recvCenterY - 0.004 * S, L.recvRearZ - 0.016 * S);
        animGroup.add(stubCap);
        stockMeshes.push(stubCap);
        stubGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const qdRing = makeMesh('breacher_qd_ring', ringGeo, matBrass);
        qdRing.position.set(0, L.recvCenterY - 0.004 * S, L.recvRearZ - 0.044 * S);
        animGroup.add(qdRing);
        ringGeo.dispose();
    }

    // 9. Optional Hooded Reflex Optic & Energy Core Emitter
    const corePivotPos = hasReflexOptic
        ? [0, L.railTopY + 0.036 * S, L.recvCenterZ + 0.012 * S]
        : [0.032 * S, L.magTubeY + 0.006 * S, L.magEndZ - 0.008 * S];

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePivotPos, {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const emitterGeo = makeFaceted(new THREE.OctahedronGeometry(0.006 * S, 0));
    corePivot.add(makeMesh('optic_reticle_core', emitterGeo, matGlow, false));
    emitterGeo.dispose();

    if (hasReflexOptic) {
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.018 * S, 0.088 * S, 0.004 * S, 2, 2.4), 0.14);
        const opticRiser = markNamedPart(makeMesh('reflex_optic_riser', riserGeo, matPolymer));
        opticRiser.position.set(0, L.railTopY + 0.008 * S, L.recvCenterZ + 0.012 * S);
        animGroup.add(opticRiser);
        riserGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.025 * S, 0], [0.025 * S, 0], [0.022 * S, 0.044 * S], [-0.022 * S, 0.044 * S]
        ], 0.068 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.017 * S, 0.008 * S], [0.017 * S, 0.008 * S], [0.015 * S, 0.036 * S], [-0.015 * S, 0.036 * S]]]
        }), 0.16);
        const opticHood = markNamedPart(makeMesh('reflex_optic_hood', hoodGeo, matBody));
        opticHood.position.set(0, L.railTopY + 0.015 * S, L.recvCenterZ + 0.012 * S);
        animGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.004 * S, 0.002 * S, 1, 2.2);
        const opticLens = makeMesh('reflex_optic_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.railTopY + 0.037 * S, L.recvCenterZ + 0.028 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S], [0, 0.010 * S]
        ], 10);
        const windageDial = makeMesh('optic_windage_dial', dialGeo, matBrass);
        windageDial.rotation.z = -Math.PI * 0.5;
        windageDial.position.set(0.022 * S, L.railTopY + 0.026 * S, L.recvCenterZ + 0.012 * S);
        animGroup.add(windageDial);
        dialGeo.dispose();
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', recoilSlidePivot, [0, -0.022 * S, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, L.recvCenterZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(coreMeshes, { name: 'col_shotgun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(stockMeshes, { name: 'col_shotgun_stock', type: 'box', parentNode: animGroup, layer: 'equipment' });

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