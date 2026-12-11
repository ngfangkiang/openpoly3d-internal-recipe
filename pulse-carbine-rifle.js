// Asset: pulse_carbine_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'pulse_carbine_rifle',
    name: 'Pulse Carbine Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'carbine', 'pulse', 'scifi', 'trooper', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.04 },
        hasHoloOptic: { type: 'boolean', group: 'structure', default: true },
        hasUnderbarrelModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pulse Carbine', values: { rarity: 'epic', accentColor: '', barrelLength: 0.42, hasHoloOptic: true, hasUnderbarrelModule: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Pulse PDW', values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, hasHoloOptic: false, hasUnderbarrelModule: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Marksman Heavy Pulse', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, hasHoloOptic: true, hasUnderbarrelModule: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overclocked Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, hasHoloOptic: true, hasUnderbarrelModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Assault', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.38, hasHoloOptic: false, hasUnderbarrelModule: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plasma_sidearm_pistol', 'tactical_holo_optic', 'cyber_trooper_hero', 'energy_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const hasHoloOptic = options.hasHoloOptic !== undefined ? Boolean(options.hasHoloOptic) : true;
    const hasUnderbarrelModule = options.hasUnderbarrelModule !== undefined ? Boolean(options.hasUnderbarrelModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasHoloOptic, hasUnderbarrelModule, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chassis: '#DCE4EC', trim: '#2F6FD6', metal: '#8E99A8', frame: '#2E3440', grip: '#262B33', glow: '#00E5FF' },
        epic: { chassis: '#C4D0DC', trim: '#4A5568', metal: '#A6B4C4', frame: '#252A34', grip: '#1F242C', glow: '#00E5FF' },
        legendary: { chassis: '#E8EDF2', trim: '#D4A24C', metal: '#B8C4D0', frame: '#282D36', grip: '#23272F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasHoloOptic,
        hasUnderbarrelModule,
        recvW: 0.082 * S,
        recvH: 0.118 * S,
        recvLen: 0.33 * S,
        recvRearZ: -0.095 * S,
        recvFrontZ: 0.235 * S,
        recvCenterZ: 0.070 * S,
        recvCenterY: 0.112 * S,
        stockLen: 0.21 * S,
        stockRearZ: -0.285 * S,
        barrelLen: barrelLength * S,
        barrelStartZ: 0.22 * S,
        barrelMaxZ: 0.22 * S + barrelLength * S,
        barrelY: 0.128 * S,
        rBarrel: 0.019 * S,
        hgLen: Math.max(0.18 * S, barrelLength * 0.66 * S),
        hgStartZ: 0.225 * S,
        hgEndZ: 0.225 * S + Math.max(0.18 * S, barrelLength * 0.66 * S),
        hgW: 0.072 * S,
        hgH: 0.088 * S,
        railTopY: 0.186 * S,
        railCenterZ: 0.095 * S,
        slideY: 0.148 * S,
        slideZ: 0.085 * S,
        recoilStroke: 0.048 * S,
        coreY: 0.118 * S,
        coreZ: 0.145 * S,
        rCore: 0.022 * S,
        offhandY: 0.068 * S,
        offhandZ: 0.225 * S + Math.max(0.18 * S, barrelLength * 0.66 * S) * 0.56,
        underbarrelY: 0.048 * S,
        underbarrelZ: 0.225 * S + Math.max(0.18 * S, barrelLength * 0.66 * S) * 0.52
    });

    const matChassis = makeMat('mat_rifle_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rifle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_rifle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matCore = makeMat('mat_rifle_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_chassis) matByName.mat_rifle_chassis.color.set(p.chassis);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_metal) matByName.mat_rifle_metal.color.set(p.metal);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_core) {
            matByName.mat_rifle_core.color.set(g);
            setDayEmissive(matByName.mat_rifle_core, g, 0.42);
            setNightEmissive(matByName.mat_rifle_core, g, 1.55);
        }
    });

    // 1. Dark Inner Receiver Core & Main Armored Chassis
    const coreFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.82, L.recvH * 0.82, L.recvLen * 1.02, 0.012 * S, 2, 2.5));
    const coreFrame = markNamedPart(makeMesh('rifle_inner_frame', coreFrameGeo, matFrame));
    coreFrame.position.set(0, L.recvCenterY, L.recvCenterZ);
    animGroup.add(coreFrame);
    coreFrameGeo.dispose();

    const upperShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.095 * S, 0.116 * S], [0.242 * S, 0.116 * S], [0.252 * S, 0.156 * S],
        [0.215 * S, 0.178 * S], [-0.055 * S, 0.178 * S], [-0.098 * S, 0.154 * S]
    ], L.recvW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const upperShell = markNamedPart(makeMesh('rifle_upper_receiver', upperShellGeo, matChassis));
    animGroup.add(upperShell);
    upperShellGeo.dispose();

    const lowerShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.068 * S], [0.028 * S, 0.052 * S], [0.168 * S, 0.052 * S],
        [0.228 * S, 0.084 * S], [0.228 * S, 0.122 * S], [-0.088 * S, 0.122 * S]
    ], L.recvW * 0.90, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const lowerShell = markNamedPart(makeMesh('rifle_lower_receiver', lowerShellGeo, matFrame));
    animGroup.add(lowerShell);
    lowerShellGeo.dispose();

    // Recessed Side Plasma Vent Bays (+X / -X)
    for (const sx of [-1, 1]) {
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.016 * S, 0.044 * S, 0.125 * S, 0.008 * S, 0.009 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ));
        const bay = makeMesh(`receiver_vent_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matTrim);
        bay.position.set(sx * (L.recvW * 0.5 + 0.004 * S), L.coreY + 0.004 * S, L.coreZ);
        animGroup.add(bay);
        bayGeo.dispose();

        const glassGeo = makeRoundedBox(0.005 * S, 0.026 * S, 0.096 * S, 0.002 * S, 1, 2.2);
        const glass = makeMesh(`chamber_window_${sx > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
        glass.position.set(sx * (L.recvW * 0.5 + 0.008 * S), L.coreY + 0.004 * S, L.coreZ);
        animGroup.add(glass);
        glassGeo.dispose();
    }

    // 2. Rotating Plasma Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.004 * S, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rCore, L.rCore, 0.088 * S, 8, 1)));
    const coreCrystal = makeMesh('pulse_plasma_core', coreCrystalGeo, matCore, false);
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreCollarGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rCore * 1.18, -0.006 * S], [L.rCore * 1.18, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(12, 8));
    for (const sz of [-1, 1]) {
        const collar = makeMesh(`core_ring_${sz > 0 ? 'f' : 'b'}`, coreCollarGeo, matMetal);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, 0, sz * 0.036 * S);
        corePivot.add(collar);
    }
    coreCollarGeo.dispose();

    // 3. Reciprocating Recoil Slide (prismatic_slide, backward -Z only)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const slideBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 1.08, 0.038 * S, 0.145 * S, 0.008 * S, 2, 2.5));
    const slideBody = markNamedPart(makeMesh('rifle_recoil_bolt', slideBodyGeo, matMetal));
    recoilOffset.add(slideBody);
    slideBodyGeo.dispose();

    // Asymmetric Left-Side Charging Handle (+X)
    const chargeKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const chargeKnob = markNamedPart(makeMesh('rifle_charging_handle', chargeKnobGeo, matTrim));
    chargeKnob.position.set(L.recvW * 0.54 + 0.012 * S, 0.004 * S, 0.032 * S);
    recoilOffset.add(chargeKnob);
    chargeKnobGeo.dispose();

    // 4. Ergonomic Sculpted Pistol Grip (centered at [0,0,0]) & Trigger Guard
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.078 * S], [0.016 * S, -0.072 * S], [0.038 * S, 0.056 * S],
        [-0.016 * S, 0.068 * S], [-0.044 * S, -0.042 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.08);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.016 * S, 0.062 * S, 0.005 * S, 2, 2.5));
    const gripBase = makeMesh('rifle_grip_cap', gripBaseGeo, matTrim);
    gripBase.position.set(0, -0.080 * S, -0.010 * S);
    gripBase.rotation.x = 0.14;
    animGroup.add(gripBase);
    gripBaseGeo.dispose();

    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.016 * S], [0.088 * S, 0.016 * S], [0.098 * S, 0.058 * S],
        [0.084 * S, 0.062 * S], [0.076 * S, 0.028 * S], [0.022 * S, 0.028 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.08);
    const triggerGuard = makeMesh('rifle_trigger_guard', triggerGuardGeo, matFrame);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.044 * S, 0.030 * S], [0.056 * S, 0.032 * S], [0.062 * S, 0.060 * S], [0.050 * S, 0.060 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 });
    animGroup.add(makeMesh('rifle_trigger', triggerGeo, matTrim));
    triggerGeo.dispose();

    // 5. Angled Pulse Magazine Cell (Forward of Trigger Guard)
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.106 * S, -0.092 * S], [0.172 * S, -0.078 * S], [0.194 * S, 0.064 * S], [0.124 * S, 0.064 * S]
    ], 0.052 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const magMesh = markNamedPart(makeMesh('rifle_pulse_magazine', magGeo, matFrame));
    animGroup.add(magMesh);
    magGeo.dispose();

    const magFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.022 * S, 0.076 * S, 0.006 * S, 2, 2.5));
    const magFoot = makeMesh('rifle_mag_baseplate', magFootGeo, matTrim);
    magFoot.position.set(0, -0.088 * S, 0.138 * S);
    magFoot.rotation.x = -0.18;
    animGroup.add(magFoot);
    magFootGeo.dispose();

    // 6. Chunky Sculpted Buttstock & Rubberized Buttpad (stock.z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ + 0.022 * S, 0.026 * S], [-0.145 * S, 0.048 * S], [-0.078 * S, 0.092 * S],
        [-0.078 * S, 0.160 * S], [L.stockRearZ + 0.022 * S, 0.164 * S]
    ], 0.062 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    const stockMesh = markNamedPart(makeMesh('rifle_buttstock', stockGeo, matChassis));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.135 * S, 0.009 * S, 2, 2.6));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekRestGeo, matTrim);
    cheekRest.position.set(0, 0.168 * S, -0.175 * S);
    animGroup.add(cheekRest);
    cheekRestGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.146 * S, 0.028 * S, 0.009 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('rifle_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, 0.096 * S, L.stockRearZ + 0.012 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const stockStrut = makeStrutBetween('rifle_stock_brace', [0, 0.072 * S, -0.075 * S], [0, 0.044 * S, L.stockRearZ + 0.028 * S], [0.012 * S, 0.014 * S], matMetal, { embed: 0.015 * S, parent: animGroup });
    markNamedPart(stockStrut);

    // 7. Rear Telemetry Housing & 512px Ammo Counter Decal (Back-3/4 & FPS Polish)
    const rearHudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.032 * S, 0.006 * S, 2, 2.5));
    const rearHudBlock = markNamedPart(makeMesh('rifle_rear_hud_housing', rearHudGeo, matFrame));
    rearHudBlock.position.set(0, 0.156 * S, L.recvRearZ - 0.004 * S);
    animGroup.add(rearHudBlock);
    rearHudGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1320';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('48', w * 0.36, h * 0.50, w * 0.52);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#28384A';
            ctx2d.fillRect(w * 0.68, h * (0.20 + i * 0.16), w * 0.22, h * 0.11);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.10, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_counter_decal', rearHudBlock, hudDecalMat, [0.052 * S, 0.028 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Tactical Serial & Crest Decal (+X outer upper receiver)
    const sideBadgeMat = makeCanvasDecal('mat_rifle_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w * 0.18, h);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.24, h * 0.42, w * 0.70);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('PULSE CARBINE', w * 0.24, h * 0.76, w * 0.70);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('rifle_side_serial_decal', upperShell, sideBadgeMat, [0.088 * S, 0.030 * S], {
        face: '+x', offsetUV: [0.06 * S, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Ventilated Forward Handguard Shroud
    const hgCenterZ = (L.hgStartZ + L.hgEndZ) * 0.5;
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hgW, L.hgH, L.hgLen, 0.012 * S, 2, 2.5, 0.90));
    const hgMesh = markNamedPart(makeMesh('rifle_handguard', hgGeo, matChassis));
    hgMesh.position.set(0, L.barrelY - 0.006 * S, hgCenterZ);
    animGroup.add(hgMesh);
    hgGeo.dispose();

    const hgCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hgW * 1.12, L.hgH * 1.08, 0.032 * S, 0.008 * S, 2, 2.5));
    const hgCollar = makeMesh('rifle_handguard_collar', hgCollarGeo, matTrim);
    hgCollar.position.set(0, L.barrelY - 0.004 * S, L.hgStartZ + 0.010 * S);
    animGroup.add(hgCollar);
    hgCollarGeo.dispose();

    // Side Cooling Louver Pips & Glowing Charge Strips
    const stripGeo = makeRoundedBox(0.006 * S, 0.010 * S, L.hgLen * 0.68, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`handguard_glow_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matCore, false);
        strip.position.set(sx * (L.hgW * 0.50 + 0.002 * S), L.barrelY + 0.012 * S, hgCenterZ);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // 9. Fluted Pulse Barrel & Chunky Muzzle Brake (Strictly ending at L.barrelMaxZ, zero bore obstruction)
    const barrelLenTotal = L.barrelMaxZ - L.barrelStartZ - 0.056 * S;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.25, 0],
        [L.rBarrel * 1.25, barrelLenTotal * 0.18],
        [L.rBarrel * 1.02, barrelLenTotal * 0.24],
        [L.rBarrel * 0.94, barrelLenTotal * 0.88],
        [L.rBarrel * 1.12, barrelLenTotal * 0.94],
        [L.rBarrel * 1.12, barrelLenTotal],
        [0, barrelLenTotal]
    ], lodSeg(16, 10)));
    const barrelMesh = markNamedPart(makeMesh('rifle_pulse_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Muzzle Brake (ends cleanly at L.barrelMaxZ with open forward crown)
    const brakeLen = 0.062 * S;
    const brakeCenterZ = L.barrelMaxZ - brakeLen * 0.5;
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.052 * S, brakeLen, 0.008 * S, 2, 2.5));
    const brakeMesh = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matFrame));
    brakeMesh.position.set(0, L.barrelY, brakeCenterZ);
    animGroup.add(brakeMesh);
    brakeGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel * 0.86, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(12, 8));
    const crownMesh = makeMesh('rifle_muzzle_crown', crownGeo, matCore, false);
    crownMesh.rotation.x = Math.PI * 0.5;
    crownMesh.position.set(0, L.barrelY, L.barrelMaxZ - 0.006 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 10. Top Picatinny Rail & Backup Iron Sights (Above Bore Corridor)
    const railLen = (L.hgEndZ - 0.02 * S) - (-0.045 * S);
    const railCenterZ = (-0.045 * S + (L.hgEndZ - 0.02 * S)) * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, railLen, 0.003 * S, 1, 2.4));
    const railMesh = markNamedPart(makeMesh('rifle_top_rail', railGeo, matMetal));
    railMesh.position.set(0, L.railTopY - 0.006 * S, railCenterZ);
    animGroup.add(railMesh);
    railGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0], [0.016 * S, 0], [0.008 * S, 0.032 * S], [-0.008 * S, 0.032 * S]
    ], 0.028 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const frontSight = makeMesh('rifle_front_sight', frontSightGeo, matTrim);
    frontSight.position.set(0, L.railTopY - 0.002 * S, L.hgEndZ - 0.038 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // 11. Conditional Structure Knob #1: Holographic Optic Assembly
    if (L.hasHoloOptic) {
        const opticZ = L.railCenterZ - 0.015 * S;
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.020 * S, 0.112 * S, 0.005 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('rifle_optic_mount', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.railTopY + 0.008 * S, opticZ);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.050 * S, 0], [0.052 * S, 0], [0.044 * S, 0.056 * S], [-0.042 * S, 0.056 * S]
        ], 0.054 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
        const hood = markNamedPart(makeMesh('rifle_holo_hood', hoodGeo, matTrim));
        hood.position.set(0, L.railTopY + 0.016 * S, opticZ);
        animGroup.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.038 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const lens = makeMesh('rifle_holo_lens', lensGeo, matGlass, false);
        lens.position.set(0, L.railTopY + 0.044 * S, opticZ + 0.038 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        const reticleGeo = new THREE.OctahedronGeometry(0.005 * S, 0);
        const reticle = makeMesh('rifle_holo_reticle', reticleGeo, matCore, false);
        reticle.position.set(0, L.railTopY + 0.044 * S, opticZ + 0.032 * S);
        animGroup.add(reticle);
        reticleGeo.dispose();
    }

    // 12. Conditional Structure Knob #2: Underbarrel Capacitor Pod & Foregrip
    if (L.hasUnderbarrelModule) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, L.hgLen * 0.72, 0.010 * S, 2, 2.5));
        const pod = markNamedPart(makeMesh('rifle_underbarrel_pod', podGeo, matFrame));
        pod.position.set(0, L.underbarrelY + 0.012 * S, L.underbarrelZ);
        animGroup.add(pod);
        podGeo.dispose();

        const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.068 * S], [0.018 * S, -0.062 * S], [0.028 * S, 0.012 * S], [-0.016 * S, 0.012 * S]
        ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.08);
        const foregrip = markNamedPart(makeMesh('rifle_angled_foregrip', foregripGeo, matGrip));
        foregrip.position.set(0, L.underbarrelY - 0.006 * S, L.underbarrelZ + 0.018 * S);
        animGroup.add(foregrip);
        foregripGeo.dispose();

        const laserTipGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(10, 8));
        const laserTip = makeMesh('rifle_underbarrel_emitter', laserTipGeo, matCore, false);
        laserTip.rotation.x = Math.PI * 0.5;
        laserTip.position.set(0, L.underbarrelY + 0.012 * S, L.underbarrelZ + L.hgLen * 0.35);
        animGroup.add(laserTip);
        laserTipGeo.dispose();
    }

    // 13. Chunky Rivet Hardware Accents
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.055 * S, 0.045 * S, 0.195 * S]) {
            const riv = makeMesh(`rifle_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(rz * 1000)}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.recvW * 0.50), L.recvCenterY + 0.038 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 14. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.barrelMaxZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.underbarrelY, L.underbarrelZ], [0, 0, 0], { accepts: ['prop_small'] });

    const bodyHalfZ = (L.barrelMaxZ - L.stockRearZ) * 0.5;
    const bodyCenterZ = (L.barrelMaxZ + L.stockRearZ) * 0.5;
    addCollider({
        name: 'col_rifle_body', type: 'box', parentNode: animGroup,
        center: [0, L.recvCenterY + 0.012 * S, bodyCenterZ],
        halfExtents: [L.recvW * 0.62, L.recvH * 0.68, bodyHalfZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_rifle_grip_mag', type: 'box', parentNode: animGroup,
        center: [0, -0.022 * S, 0.072 * S],
        halfExtents: [0.036 * S, 0.075 * S, 0.115 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}