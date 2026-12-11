// Asset: heavy_drum_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
// Articulation: recoil_slide_pivot (prismatic -Z) + drum_pivot (rotary Z) | Sockets: grip, grip_offhand, muzzle_fx, optic_rail

export const meta = {
    id: 'heavy_drum_shotgun',
    name: 'Heavy Drum Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'rotary_drum'],
    sceneTags: ['weapon', 'firearm', 'shotgun', 'drum_mag', 'heavy', 'tactical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_gunmetal', options: ['tactical_gunmetal', 'hazard_industrial', 'arctic_breacher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        drumRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.14, step: 0.01 },
        attachmentKit: { type: 'select', group: 'structure', default: 'holo_choke', options: ['iron_compact', 'holo_choke', 'heavy_breacher'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Breacher',
            values: { finish: 'tactical_gunmetal', accentColor: '', barrelLength: 0.42, drumRadius: 0.115, attachmentKit: 'holo_choke', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic CQB Stubby',
            values: { finish: 'arctic_breacher', accentColor: '', barrelLength: 0.30, drumRadius: 0.09, attachmentKit: 'iron_compact', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Siege Sweeper',
            values: { finish: 'hazard_industrial', accentColor: '', barrelLength: 0.56, drumRadius: 0.14, attachmentKit: 'heavy_breacher', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Holo',
            values: { finish: 'tactical_gunmetal', accentColor: '#00E5FF', barrelLength: 0.46, drumRadius: 0.115, attachmentKit: 'holo_choke', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Riot Drum',
            values: { finish: 'hazard_industrial', accentColor: '#FF9E2C', barrelLength: 0.38, drumRadius: 0.135, attachmentKit: 'heavy_breacher', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_riot_shield', 'breacher_combat_helmet', 'tactical_frag_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_gunmetal', 'hazard_industrial', 'arctic_breacher'], 'tactical_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const drumRadius = clamp(options.drumRadius, 0.09, 0.14, 0.115);
    const attachmentKit = pick(options.attachmentKit, ['iron_compact', 'holo_choke', 'heavy_breacher'], 'holo_choke');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, drumRadius, attachmentKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper', rarity: 'epic'
    });

    const PALETTES = {
        tactical_gunmetal: { body: '#46505C', barrel: '#8E9AA8', core: '#2A3038', brass: '#D4A24C', grip: '#2C3138', shell: '#C93B4B', glow: '#00E5FF' },
        hazard_industrial: { body: '#D98E2B', barrel: '#7C8692', core: '#2B2F36', brass: '#C9953C', grip: '#2A2C30', shell: '#C93B4B', glow: '#FF9E2C' },
        arctic_breacher: { body: '#DCE4EC', barrel: '#9AA8B8', core: '#323A44', brass: '#C8A65E', grip: '#3A424C', shell: '#2F6FD6', glow: '#38D6FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isHolo = attachmentKit === 'holo_choke';
    const isBreacher = attachmentKit === 'heavy_breacher';
    const barrelLenScaled = barrelLength * S;
    const muzzleExtLen = (isBreacher ? 0.082 : (isHolo ? 0.062 : 0.022)) * S;

    const L = strictLayout({
        S,
        recW: 0.092 * S,
        recH: 0.128 * S,
        recStartZ: -0.055 * S,
        recEndZ: 0.255 * S,
        recCenterY: 0.122 * S,
        railTopY: 0.194 * S,
        barrelY: 0.146 * S,
        barrelStartZ: 0.235 * S,
        barrelLen: barrelLenScaled,
        barrelEndZ: 0.235 * S + barrelLenScaled,
        muzzleEndZ: 0.235 * S + barrelLenScaled + muzzleExtLen,
        rBarrel: 0.024 * S,
        rBore: 0.015 * S,
        rGasTube: 0.014 * S,
        handguardStartZ: 0.242 * S,
        handguardLen: Math.min(barrelLenScaled * 0.62, 0.275 * S),
        forendY: 0.072 * S,
        forendZ: 0.242 * S + Math.min(barrelLenScaled * 0.62, 0.275 * S) * 0.56,
        rDrum: drumRadius * S,
        drumThick: 0.096 * S,
        drumZ: 0.178 * S,
        drumY: 0.062 * S - drumRadius * S * 0.66,
        stockRearZ: -0.295 * S,
        opticZ: 0.088 * S,
        recoilStroke: 0.044 * S
    });

    const matBody = makeMat('mat_sg_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72,
        weathering: roleProfile.weatheringPreset, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_sg_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matCore = makeMat('mat_sg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_sg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_sg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_sg_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_sg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_sg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sg_body) matByName.mat_sg_body.color.set(p.body);
        if (matByName.mat_sg_barrel) matByName.mat_sg_barrel.color.set(p.barrel);
        if (matByName.mat_sg_core) matByName.mat_sg_core.color.set(p.core);
        if (matByName.mat_sg_brass) matByName.mat_sg_brass.color.set(p.brass);
        if (matByName.mat_sg_grip) matByName.mat_sg_grip.color.set(p.grip);
        if (matByName.mat_sg_shell) matByName.mat_sg_shell.color.set(p.shell);
        if (matByName.mat_sg_glow) {
            matByName.mat_sg_glow.color.set(g);
            setDayEmissive(matByName.mat_sg_glow, g, 0.35);
            setNightEmissive(matByName.mat_sg_glow, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Strictly Centered at [0, 0, 0]) & Trigger Assembly ----
    const gripGroup = markNamedPart(makeGroup('weapon_pistol_grip'));
    const gripProfile = [
        [0, -0.078 * S], [0.026 * S, -0.078 * S], [0.030 * S, -0.062 * S],
        [0.025 * S, -0.028 * S], [0.028 * S, 0.012 * S], [0.024 * S, 0.048 * S],
        [0.029 * S, 0.072 * S], [0, 0.072 * S]
    ];
    const gripBodyGeo = makeLatheProfile(gripProfile, lodSeg(14, 10), [0.84, 1.0, 1.18]);
    const gripBody = makeMesh('grip_handle_core', gripBodyGeo, matGrip);
    gripBody.rotation.x = 0.22;
    gripBody.position.set(0, -0.002 * S, -0.002 * S);
    gripGroup.add(gripBody);
    gripBodyGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.072 * S, 0.008 * S, 2, 2.5));
    const gripBase = makeMesh('grip_pommel_cap', gripBaseGeo, matCore);
    gripBase.rotation.x = 0.22;
    gripBase.position.set(0, -0.076 * S, -0.018 * S);
    gripGroup.add(gripBase);
    gripBaseGeo.dispose();

    const gripNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.042 * S, 0.076 * S, 0.010 * S, 2, 2.5));
    const gripNeck = makeMesh('grip_tang_collar', gripNeckGeo, matCore);
    gripNeck.position.set(0, 0.058 * S, 0.012 * S);
    gripGroup.add(gripNeck);
    gripNeckGeo.dispose();

    const guardPts = [
        [0, 0.064 * S, 0.024 * S],
        [0, 0.004 * S, 0.032 * S],
        [0, 0.002 * S, 0.104 * S],
        [0, 0.066 * S, 0.114 * S]
    ];
    const trigGuardGeo = makeTaperedTube(guardPts, 0.009 * S, lodSeg(14, 8), 8, { profile: 'rect', aspect: 1.55, normalHint: [1, 0, 0] });
    gripGroup.add(makeMesh('trigger_guard', trigGuardGeo, matCore));
    trigGuardGeo.dispose();

    const trigGeo = makeTaperedTube([
        [0, 0.062 * S, 0.062 * S], [0, 0.038 * S, 0.056 * S], [0, 0.020 * S, 0.068 * S]
    ], [0.007 * S, 0.006 * S, 0.004 * S], 8, 6, { profile: 'rect', aspect: 0.7, normalHint: [1, 0, 0] });
    gripGroup.add(makeMesh('weapon_trigger', trigGeo, matBrass));
    trigGeo.dispose();
    animGroup.add(gripGroup);

    // ---- 2. Heavy Tactical Receiver (Inner Core + Armored Shroud + Side Recesses + Top Rail) ----
    const recLen = L.recEndZ - L.recStartZ;
    const recMidZ = (L.recStartZ + L.recEndZ) * 0.5;

    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.92, recLen * 0.96, 0.012 * S, 2, 2.4));
    const innerCore = markNamedPart(makeMesh('receiver_inner_core', innerCoreGeo, matCore));
    innerCore.position.set(0, L.recCenterY, recMidZ);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const shroudPts = [
        [L.recStartZ, 0.072 * S], [L.recStartZ + 0.025 * S, 0.058 * S], [L.recEndZ - 0.015 * S, 0.058 * S],
        [L.recEndZ, 0.078 * S], [L.recEndZ, 0.172 * S], [L.recEndZ - 0.022 * S, 0.188 * S],
        [L.recStartZ + 0.022 * S, 0.188 * S], [L.recStartZ, 0.168 * S]
    ];
    const upperShroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.recW, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const upperShroud = markNamedPart(makeMesh('receiver_armored_shroud', upperShroudGeo, matBody));
    animGroup.add(upperShroud);
    upperShroudGeo.dispose();

    const sideRecessLGeo = makeRecessedPanel(0.016 * S, 0.054 * S, 0.155 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '+x' });
    const sideRecessL = makeMesh('receiver_panel_l', sideRecessLGeo, matCore);
    sideRecessL.position.set(L.recW * 0.5 + 0.002 * S, L.recCenterY + 0.004 * S, recMidZ - 0.008 * S);
    animGroup.add(sideRecessL);
    sideRecessLGeo.dispose();

    const ejectPortGeo = makeRecessedPanel(0.022 * S, 0.044 * S, 0.095 * S, 0.008 * S, 0.015 * S, 0.003 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('receiver_ejection_port', ejectPortGeo, matCore);
    ejectPort.position.set(-L.recW * 0.5 - 0.001 * S, L.barrelY - 0.002 * S, 0.125 * S);
    animGroup.add(ejectPort);
    ejectPortGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, recLen * 0.90, 0.004 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('receiver_picatinny_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.railTopY - 0.004 * S, recMidZ + 0.005 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const railLugGeo = makeRoundedBox(0.048 * S, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const lug = makeMesh(`rail_lug_${i + 1}`, railLugGeo, matBarrel);
        lug.position.set(0, L.railTopY + 0.002 * S, L.recStartZ + 0.032 * S + i * 0.034 * S);
        animGroup.add(lug);
    }
    railLugGeo.dispose();

    // Receiver rivets & status LED indicator
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [L.recStartZ + 0.028 * S, L.recEndZ - 0.028 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.5 + 0.003 * S), L.recCenterY - 0.032 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ledGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.028 * S, 0.003 * S, 1, 2.4);
    const statusLed = makeMesh('receiver_status_led', ledGeo, matGlow, false);
    statusLed.position.set(-L.recW * 0.5 - 0.003 * S, L.recCenterY - 0.022 * S, 0.015 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // Asymmetric 3-Shell Tactical Saddle on +X Receiver Flank
    const saddleGroup = markNamedPart(makeGroup('receiver_shell_saddle'));
    const saddlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.092 * S, 0.005 * S, 2, 2.4));
    const saddlePlate = makeMesh('shell_saddle_plate', saddlePlateGeo, matCore);
    saddlePlate.position.set(L.recW * 0.5 + 0.009 * S, L.recCenterY + 0.004 * S, 0.042 * S);
    saddleGroup.add(saddlePlate);
    saddlePlateGeo.dispose();

    const shellHullGeo = makeLatheProfile([
        [0, -0.022 * S], [0.0105 * S, -0.022 * S], [0.0105 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const shellBrassGeo = makeLatheProfile([
        [0, -0.034 * S], [0.0118 * S, -0.034 * S], [0.0118 * S, -0.018 * S], [0, -0.018 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const sz = 0.014 * S + i * 0.028 * S;
        const hull = makeMesh(`saddle_shell_hull_${i + 1}`, shellHullGeo, matShell);
        hull.position.set(L.recW * 0.5 + 0.022 * S, L.recCenterY + 0.004 * S, sz);
        saddleGroup.add(hull);
        const cap = makeMesh(`saddle_shell_brass_${i + 1}`, shellBrassGeo, matBrass);
        cap.position.set(L.recW * 0.5 + 0.022 * S, L.recCenterY + 0.004 * S, sz);
        saddleGroup.add(cap);
    }
    shellHullGeo.dispose();
    shellBrassGeo.dispose();
    animGroup.add(saddleGroup);

    // 512px Receiver Tactical Stencil & Ammo Counter Decal on -X Unobstructed Flank
    const stencilMat = makeCanvasDecal('mat_sg_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12G-20', 34, h * 0.38, w - 68);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MK-IV DRUM', 34, h * 0.72, w - 68);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.22, transparent: false });
    mountSurfaceDecal('receiver_tactical_decal', upperShroud, stencilMat, [0.105 * S, 0.044 * S], {
        face: '-x', offsetUV: [-0.048 * S, -0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Heavy Adjustable Buttstock (z < 0) ----
    const stockGroup = markNamedPart(makeGroup('weapon_buttstock'));
    const stockBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.245 * S, 0.012 * S, 2, 2.5));
    const stockBeam = makeMesh('stock_upper_beam', stockBeamGeo, matBody);
    stockBeam.position.set(0, 0.128 * S, -0.170 * S);
    stockGroup.add(stockBeam);
    stockBeamGeo.dispose();

    const cheekRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.036 * S, 0.145 * S, 0.014 * S, 2, 2.6));
    const cheekRiser = makeMesh('stock_cheek_riser', cheekRiserGeo, matGrip);
    cheekRiser.position.set(0, 0.162 * S, -0.168 * S);
    stockGroup.add(cheekRiser);
    cheekRiserGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.162 * S, 0.042 * S, 0.014 * S, 2, 2.4));
    const buttpad = makeMesh('stock_recoil_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, 0.082 * S, L.stockRearZ + 0.018 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockStrut = makeStrutBetween('stock_lower_strut',
        [0, 0.018 * S, L.stockRearZ + 0.032 * S],
        [0, 0.062 * S, -0.045 * S],
        [0.016 * S, 0.018 * S], matCore, { embed: 0.018 * S, radialSeg: 10, parent: stockGroup }
    );
    stockStrut.scale.set(1.15, 1.0, 1.0);

    const slingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const slingLoop = makeMesh('stock_sling_swivel', slingGeo, matBrass);
    slingLoop.rotation.y = Math.PI * 0.5;
    slingLoop.position.set(-0.036 * S, 0.088 * S, -0.255 * S);
    stockGroup.add(slingLoop);
    slingGeo.dispose();
    animGroup.add(stockGroup);

    // ---- 4. Rotary Drum Magazine (drum_pivot -> Rotary Z) ----
    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.056 * S, 0.106 * S, 0.010 * S, 2, 2.4));
    const magwell = markNamedPart(makeMesh('receiver_magwell_collar', magwellGeo, matCore));
    magwell.position.set(0, 0.054 * S, L.drumZ);
    animGroup.add(magwell);
    magwellGeo.dispose();

    const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'drum_magazine', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const halfDrumT = L.drumThick * 0.5;
    const drumLatheGeo = makeLatheProfile([
        [0, -halfDrumT], [L.rDrum * 0.86, -halfDrumT], [L.rDrum, -halfDrumT * 0.72],
        [L.rDrum * 1.03, -halfDrumT * 0.35], [L.rDrum * 1.03, halfDrumT * 0.35],
        [L.rDrum, halfDrumT * 0.72], [L.rDrum * 0.86, halfDrumT], [0, halfDrumT]
    ], lodSeg(24, 16));
    const drumCasing = makeMesh('drum_main_casing', drumLatheGeo, matCore);
    drumCasing.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumCasing);
    drumLatheGeo.dispose();

    const drumBandGeo = makeLatheProfile([
        [0, -halfDrumT * 0.24], [L.rDrum * 1.055, -halfDrumT * 0.24],
        [L.rDrum * 1.055, halfDrumT * 0.24], [0, halfDrumT * 0.24]
    ], lodSeg(24, 16));
    const drumBand = makeMesh('drum_center_band', drumBandGeo, matBody);
    drumBand.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumBand);
    drumBandGeo.dispose();

    const capPts = [];
    const capSegs = 16;
    const rFaceplate = L.rDrum * 0.76;
    for (let i = 0; i < capSegs; i++) {
        const a = (i / capSegs) * Math.PI * 2;
        capPts.push([Math.cos(a) * rFaceplate, Math.sin(a) * rFaceplate]);
    }
    const faceplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const drumFaceFront = makeMesh('drum_faceplate_front', faceplateGeo, matBody);
    drumFaceFront.position.set(0, 0, halfDrumT + 0.002 * S);
    drumPivot.add(drumFaceFront);
    const drumFaceRear = makeMesh('drum_faceplate_rear', faceplateGeo, matBody);
    drumFaceRear.position.set(0, 0, -halfDrumT - 0.002 * S);
    drumPivot.add(drumFaceRear);
    faceplateGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -halfDrumT - 0.018 * S], [L.rDrum * 0.30, -halfDrumT - 0.018 * S],
        [L.rDrum * 0.34, -halfDrumT - 0.006 * S], [L.rDrum * 0.34, halfDrumT + 0.006 * S],
        [L.rDrum * 0.30, halfDrumT + 0.018 * S], [0, halfDrumT + 0.018 * S]
    ], 14);
    const drumHub = makeMesh('drum_winding_hub', hubCapGeo, matBrass);
    drumHub.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumHub);
    hubCapGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.drumThick * 0.92, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rib = makeMesh(`drum_rib_${i + 1}`, ribGeo, matBarrel);
        rib.position.set(Math.cos(ang) * (L.rDrum * 0.98), Math.sin(ang) * (L.rDrum * 0.98), 0);
        rib.rotation.z = ang + Math.PI * 0.5;
        drumPivot.add(rib);
    }
    ribGeo.dispose();

    const drumDialMat = makeCanvasDecal('mat_sg_drum_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#232830';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.fillStyle = i < 9 ? pal.shell : '#464E58';
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30, w * 0.048, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('20', cx, cy, w * 0.35);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });
    const dialDiam = rFaceplate * 1.72;
    mountSurfaceDecal('drum_front_dial', drumFaceFront, drumDialMat, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumPivot
    });

    // ---- 5. Chunky Vented Handguard, Pump Forend & Underbarrel Tube ----
    const hgMidZ = L.handguardStartZ + L.handguardLen * 0.5;
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.098 * S, L.handguardLen, 0.014 * S, 2, 2.5));
    const handguard = markNamedPart(makeMesh('weapon_handguard_shroud', hgGeo, matBody));
    handguard.position.set(0, 0.132 * S, hgMidZ);
    animGroup.add(handguard);
    hgGeo.dispose();

    const ventGeo = makeRoundedBox(0.094 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const ventCount = Math.max(3, Math.floor(L.handguardLen / (0.052 * S)));
    for (let i = 0; i < ventCount; i++) {
        const vz = L.handguardStartZ + 0.032 * S + i * ((L.handguardLen - 0.064 * S) / Math.max(1, ventCount - 1));
        const vent = makeMesh(`handguard_vent_${i + 1}`, ventGeo, matCore);
        vent.position.set(0, 0.148 * S, vz);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, L.handguardLen * 0.72, 0.014 * S, 2, 2.5));
    const forend = markNamedPart(makeMesh('weapon_pump_forend', forendGeo, matGrip));
    forend.position.set(0, L.forendY, L.forendZ);
    animGroup.add(forend);
    forendGeo.dispose();

    const gasTubeLen = L.barrelLen * 0.78;
    const gasTubeGeo = makeLatheProfile([
        [0, 0], [L.rGasTube, 0], [L.rGasTube, gasTubeLen - 0.014 * S],
        [L.rGasTube * 1.25, gasTubeLen - 0.010 * S], [L.rGasTube * 1.25, gasTubeLen], [0, gasTubeLen]
    ], 12);
    const gasTube = makeMesh('weapon_underbarrel_tube', gasTubeGeo, matCore);
    gasTube.rotation.x = Math.PI * 0.5;
    gasTube.position.set(0, L.barrelY - 0.044 * S, L.barrelStartZ);
    animGroup.add(gasTube);
    gasTubeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const barrelClamp = makeMesh('barrel_gas_clamp', clampGeo, matBrass);
    barrelClamp.position.set(0, L.barrelY - 0.022 * S, L.barrelStartZ + gasTubeLen - 0.024 * S);
    animGroup.add(barrelClamp);
    clampGeo.dispose();

    // ---- 6. Recoil Slide Pivot (prismatic -Z) -> Heavy Barrel, Bolt Carrier & Muzzle ----
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rBarrel * 1.28, -0.025 * S], [L.rBarrel * 1.28, 0.045 * S],
        [L.rBarrel, 0.055 * S], [L.rBarrel, L.barrelLen - 0.028 * S],
        [L.rBarrel * 1.16, L.barrelLen - 0.022 * S], [L.rBarrel * 1.16, L.barrelLen],
        [L.rBore, L.barrelLen], [L.rBore, L.barrelLen - 0.032 * S], [0, L.barrelLen - 0.032 * S]
    ], lodSeg(18, 12));
    const barrelMesh = markNamedPart(makeMesh('weapon_heavy_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(barrelMesh);
    barrelGeo.dispose();

    // Reciprocating Bolt Carrier & +X Charging Handle inside Receiver
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.115 * S, 0.006 * S, 2, 2.4));
    const boltMesh = makeMesh('recoil_bolt_carrier', boltGeo, matBarrel);
    boltMesh.position.set(-0.012 * S, -0.002 * S, -0.110 * S);
    recoilSlidePivot.add(boltMesh);
    boltGeo.dispose();

    const chargeStemGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const chargeStem = makeMesh('charging_handle_stem', chargeStemGeo, matCore);
    chargeStem.position.set(L.recW * 0.5 + 0.018 * S, 0.006 * S, -0.088 * S);
    recoilSlidePivot.add(chargeStem);
    chargeStemGeo.dispose();

    const chargeKnobGeo = makeLatheProfile([
        [0, -0.016 * S], [0.014 * S, -0.016 * S], [0.016 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const chargeKnob = makeMesh('charging_handle_knob', chargeKnobGeo, matBrass);
    chargeKnob.rotation.z = -Math.PI * 0.5;
    chargeKnob.position.set(L.recW * 0.5 + 0.040 * S, 0.006 * S, -0.088 * S);
    recoilSlidePivot.add(chargeKnob);
    chargeKnobGeo.dispose();

    // ---- 7. Attachment Kit (Structure Knob: Adds/Removes Distinct Muzzle & Optic Meshes) ----
    if (isBreacher) {
        // Heavy Breacher Standoff Muzzle Brake (zero bore obstruction)
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.48, 0], [L.rBarrel * 1.56, 0.018 * S],
            [L.rBarrel * 1.56, 0.048 * S], [L.rBarrel * 1.38, 0.056 * S],
            [L.rBore * 1.15, 0.056 * S], [L.rBore * 1.15, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const breacherCollar = markNamedPart(makeMesh('muzzle_breacher_collar', collarGeo, matCore));
        breacherCollar.rotation.x = Math.PI * 0.5;
        breacherCollar.position.set(0, 0, L.barrelLen - 0.008 * S);
        recoilSlidePivot.add(breacherCollar);
        collarGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.042 * S, 0.003 * S, 1, 2.3));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const tooth = makeMesh(`breacher_tooth_${i + 1}`, toothGeo, matBarrel);
            tooth.position.set(Math.cos(ang) * (L.rBarrel * 1.24), Math.sin(ang) * (L.rBarrel * 1.24), L.barrelLen + 0.058 * S);
            tooth.rotation.z = ang;
            recoilSlidePivot.add(tooth);
        }
        toothGeo.dispose();

        // Heavy Thermal Box Optic on Top Rail
        const opticMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.135 * S, 0.005 * S, 2, 2.4));
        const opticMount = makeMesh('breacher_optic_mount', opticMountGeo, matCore);
        opticMount.position.set(0, L.railTopY + 0.016 * S, L.opticZ);
        animGroup.add(opticMount);
        opticMountGeo.dispose();

        const scopeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.155 * S, 0.014 * S, 2, 2.5));
        const scopeBody = markNamedPart(makeMesh('breacher_thermal_scope', scopeBodyGeo, matBody));
        scopeBody.position.set(0, L.railTopY + 0.054 * S, L.opticZ);
        animGroup.add(scopeBody);
        scopeBodyGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.006 * S], [0.024 * S, -0.006 * S], [0.024 * S, 0.006 * S], [0, 0.006 * S]
        ], 14);
        const frontLens = makeMesh('breacher_scope_lens_f', lensGeo, matGlass, false);
        frontLens.rotation.x = Math.PI * 0.5;
        frontLens.position.set(0, L.railTopY + 0.054 * S, L.opticZ + 0.076 * S);
        animGroup.add(frontLens);
        lensGeo.dispose();

        // Underbarrel Tactical Laser Module
        const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.095 * S, 0.008 * S, 2, 2.5));
        const laserBody = markNamedPart(makeMesh('underbarrel_laser_module', laserGeo, matCore));
        laserBody.position.set(0, L.barrelY - 0.074 * S, L.handguardStartZ + L.handguardLen - 0.035 * S);
        animGroup.add(laserBody);
        laserGeo.dispose();

        const laserEmitGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 10);
        const laserEmitter = makeMesh('underbarrel_laser_emitter', laserEmitGeo, matGlow, false);
        laserEmitter.rotation.x = Math.PI * 0.5;
        laserEmitter.position.set(0, L.barrelY - 0.074 * S, L.handguardStartZ + L.handguardLen + 0.010 * S);
        animGroup.add(laserEmitter);
        laserEmitGeo.dispose();
    } else if (isHolo) {
        // Ported Tactical Choke Compensator (zero bore obstruction)
        const chokeGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.38, 0], [L.rBarrel * 1.44, 0.016 * S],
            [L.rBarrel * 1.34, 0.062 * S], [L.rBore * 1.12, 0.062 * S],
            [L.rBore * 1.12, 0.010 * S], [0, 0.010 * S]
        ], 16);
        const choke = markNamedPart(makeMesh('muzzle_tactical_choke', chokeGeo, matCore));
        choke.rotation.x = Math.PI * 0.5;
        choke.position.set(0, 0, L.barrelLen - 0.004 * S);
        recoilSlidePivot.add(choke);
        chokeGeo.dispose();

        const finGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.042 * S, 0.002 * S, 1, 2.3);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`choke_vent_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
            fin.position.set(sx * (L.rBarrel * 1.38), 0, L.barrelLen + 0.028 * S);
            recoilSlidePivot.add(fin);
        }
        finGeo.dispose();

        // Holographic Reflex Sight on Top Rail
        const holoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.105 * S, 0.006 * S, 2, 2.5));
        const holoBase = markNamedPart(makeMesh('holo_sight_base', holoBaseGeo, matCore));
        holoBase.position.set(0, L.railTopY + 0.016 * S, L.opticZ);
        animGroup.add(holoBase);
        holoBaseGeo.dispose();

        const hoodPts = [
            [-0.028 * S, 0], [-0.028 * S, 0.052 * S], [0.028 * S, 0.052 * S], [0.028 * S, 0],
            [0.020 * S, 0], [0.020 * S, 0.044 * S], [-0.020 * S, 0.044 * S], [-0.020 * S, 0]
        ];
        const holoHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.072 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
        const holoHood = makeMesh('holo_sight_hood', holoHoodGeo, matBody);
        holoHood.position.set(0, L.railTopY + 0.024 * S, L.opticZ);
        animGroup.add(holoHood);
        holoHoodGeo.dispose();

        const holoGlassGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.004 * S, 0.001 * S, 1, 2.2);
        const holoGlass = makeMesh('holo_sight_glass', holoGlassGeo, matGlass, false);
        holoGlass.position.set(0, L.railTopY + 0.046 * S, L.opticZ + 0.012 * S);
        animGroup.add(holoGlass);
        holoGlassGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const reticle = makeMesh('holo_sight_reticle', reticleGeo, matGlow, false);
        reticle.position.set(0, L.railTopY + 0.046 * S, L.opticZ + 0.012 * S);
        animGroup.add(reticle);
        reticleGeo.dispose();
    } else {
        // Iron Compact: Crowned Muzzle Ring + Chunky Front & Rear Iron Sights
        const crownGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.32, 0.022 * S],
            [L.rBore * 1.08, 0.022 * S], [L.rBore * 1.08, 0.006 * S], [0, 0.006 * S]
        ], 14);
        const crown = markNamedPart(makeMesh('muzzle_compact_crown', crownGeo, matBrass));
        crown.rotation.x = Math.PI * 0.5;
        crown.position.set(0, 0, L.barrelLen - 0.002 * S);
        recoilSlidePivot.add(crown);
        crownGeo.dispose();

        const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, 0.022 * S, 0.004 * S, 1, 2.4));
        const frontPost = makeMesh('iron_sight_front', frontPostGeo, matCore);
        frontPost.position.set(0, L.rBarrel + 0.014 * S, L.barrelLen - 0.024 * S);
        recoilSlidePivot.add(frontPost);
        frontPostGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const frontBead = makeMesh('iron_sight_front_bead', beadGeo, matGlow, false);
        frontBead.position.set(0, L.rBarrel + 0.029 * S, L.barrelLen - 0.024 * S);
        recoilSlidePivot.add(frontBead);
        beadGeo.dispose();

        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.028 * S, 0.005 * S, 2, 2.4));
        const rearSight = makeMesh('iron_sight_rear', rearSightGeo, matCore);
        rearSight.position.set(0, L.railTopY + 0.016 * S, L.recStartZ + 0.042 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();
    }

    // ---- 8. Hardware Interface Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY, L.forendZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilSlidePivot, [0, 0, L.barrelLen + muzzleExtLen + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_shotgun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(drumPivot, { name: 'col_shotgun_drum', type: 'capsule', axis: 'z', parentNode: drumPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}