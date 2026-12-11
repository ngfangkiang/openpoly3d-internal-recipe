// Asset: data_shard_chip | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chamfered neural data shard pickup with recessed core bay, gold PCB pins, 512px telemetry decals, and optional armor shroud + holo ring.
// Rig: handheld_showcase | Pivots: core_pivot (energy_core), ring_1_pivot (vfx_spinner) | Socket: pickup_center

export const meta = {
    id: 'data_shard_chip',
    name: 'Data Shard Chip',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'data_key', 'powerup_relic'],
    sceneTags: ['scifi', 'cyberpunk', 'data_shard', 'chip', 'memory', 'pickup', 'loot', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        aspectRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasHoloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neural Data Shard',
            values: { rarity: 'epic', accentColor: '', aspectRatio: 1.0, hasArmorShroud: true, hasHoloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Micro Nano-Chip',
            values: { rarity: 'common', accentColor: '', aspectRatio: 0.82, hasArmorShroud: false, hasHoloRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Vault Master Shard',
            values: { rarity: 'legendary', accentColor: '', aspectRatio: 1.22, hasArmorShroud: true, hasHoloRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overclocked Night Shard',
            values: { rarity: 'rare', accentColor: '#00E5FF', aspectRatio: 1.06, hasArmorShroud: true, hasHoloRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Prototype Cartridge',
            values: { rarity: 'epic', accentColor: '#FF3B6B', aspectRatio: 0.90, hasArmorShroud: false, hasHoloRing: true, nightMode: false, scale: 1.06 }
        }
    },
    relatedAssets: ['cyber_terminal_console', 'holographic_keycard', 'neon_battery_cell', 'encrypted_data_vault'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const aspectRatio = clamp(options.aspectRatio, 0.82, 1.24, 1.0);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasHoloRing = options.hasHoloRing !== undefined ? Boolean(options.hasHoloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, aspectRatio, hasArmorShroud, hasHoloRing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { body: '#525C6B', trim: '#2E343E', metal: '#A8B5C4', gold: '#CFA14E', core: '#38BDF8', code: 'SHD-01' },
        rare: { body: '#2F4D7A', trim: '#232B38', metal: '#B8C4D0', gold: '#D4A24C', core: '#00E5FF', code: 'SHD-04' },
        epic: { body: '#3C3258', trim: '#252134', metal: '#C0C8D6', gold: '#E0AE4F', core: '#A855F7', code: 'SHD-09' },
        legendary: { body: '#2F333D', trim: '#1F222A', metal: '#D4A24C', gold: '#F0C45A', core: '#FF9E2C', code: 'BLK-99' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseW = 0.255 * S / Math.sqrt(aspectRatio);
    const baseH = 0.44 * S * Math.sqrt(aspectRatio);
    const bodyD = 0.068 * S;
    const dockH = 0.072 * S;
    const halfW = baseW * 0.5;
    const halfD = bodyD * 0.5;
    const chassisBotY = dockH - 0.010 * S;
    const bayW = baseW * 0.62;
    const bayH = (baseH - dockH) * 0.40;
    const bayD = 0.022 * S;
    const bayRecess = 0.012 * S;
    const bayZ = halfD + 0.006 * S + bayRecess - bayD * 0.5;
    const coreY = dockH + (baseH - dockH) * 0.36;
    const labelY = dockH + (baseH - dockH) * 0.77;
    const maxBodyOuterR = Math.hypot(halfW + (hasArmorShroud ? 0.028 * S : 0.008 * S), halfD + 0.026 * S);

    const L = strictLayout({
        S,
        bodyW: baseW,
        halfW,
        totalH: baseH,
        bodyD,
        halfD,
        dockH,
        chassisBotY,
        chamferW: baseW * 0.28,
        chamferH: (baseH - dockH) * 0.22,
        notchBotY: dockH + (baseH - dockH) * 0.28,
        notchTopY: dockH + (baseH - dockH) * 0.56,
        notchDepth: 0.014 * S,
        bayW,
        bayH,
        bayD,
        bayRecess,
        bayZ,
        coreY,
        coreZ: bayZ + bayD * 0.5 - bayRecess + 0.007 * S,
        labelY,
        labelW: baseW * 0.56,
        labelH: (baseH - dockH) * 0.19,
        rHoloRing: maxBodyOuterR + 0.038 * S
    });

    const matBody = makeMat('mat_shard_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_shard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_shard_grip', 'secondary_trim', {
        color: '#262B33', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_shard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGold = makeMat('mat_shard_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_shard_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHolo = makeMat('mat_shard_holo', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.10, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGlass = makeMat('mat_shard_glass', 'glass_clear', {
        color: '#D4F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matDecalFront = makeCanvasDecal('mat_shard_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141922';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = coreHex;
        ctx.fillRect(26, 28, 16, h - 56);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px monospace';
        ctx.fillText(pal.code, 60, 86, w - 160);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('NEURAL DATA SHARD', 60, 134, w - 110);
        for (let i = 0; i < 14; i++) {
            const bw = (i % 3 === 0) ? 14 : 7;
            ctx.fillStyle = i % 4 === 0 ? coreHex : '#64748B';
            ctx.fillRect(60 + i * 24, 166, bw, 46);
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(w - 58, 66, 22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.10,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_shard_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1A202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7788';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CLASS // SEC-4', 28, 64, w - 56);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('BUS: 128-PB/S  ECC', 28, 112, w - 56);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if ((r + c) % 2 === 0 || (r * c) % 3 === 1) {
                    ctx.fillStyle = '#CBD5E1';
                    ctx.fillRect(28 + c * 22, 138 + r * 22, 16, 16);
                }
            }
        }
        ctx.fillStyle = '#64748B';
        ctx.fillRect(140, 148, w - 172, 16);
        ctx.fillRect(140, 182, (w - 172) * 0.72, 16);
    }, { width: 512, height: 256, transparent: false, roughness: 0.52, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_shard_body) matByName.mat_shard_body.color.set(p.body);
        if (matByName.mat_shard_trim) matByName.mat_shard_trim.color.set(p.trim);
        if (matByName.mat_shard_metal) matByName.mat_shard_metal.color.set(p.metal);
        if (matByName.mat_shard_gold) matByName.mat_shard_gold.color.set(p.gold);
        if (matByName.mat_shard_core) {
            matByName.mat_shard_core.color.set(g);
            setDayEmissive(matByName.mat_shard_core, g, 0.38);
            setNightEmissive(matByName.mat_shard_core, g, 1.45);
        }
        if (matByName.mat_shard_holo) {
            matByName.mat_shard_holo.color.set(g);
            setDayEmissive(matByName.mat_shard_holo, g, 0.35);
            setNightEmissive(matByName.mat_shard_holo, g, 1.35);
        }
        if (matByName.mat_shard_front_decal) {
            setDayEmissive(matByName.mat_shard_front_decal, g, 0.10);
            setNightEmissive(matByName.mat_shard_front_decal, g, 0.45);
        }
    });

    // Primary: Chamfered Asymmetric Data Shard Chassis
    const shardProfile = [
        [-L.halfW * 0.86, L.chassisBotY],
        [L.halfW * 0.86, L.chassisBotY],
        [L.halfW, L.chassisBotY + 0.028 * S],
        [L.halfW, L.notchBotY],
        [L.halfW - L.notchDepth, L.notchBotY + 0.012 * S],
        [L.halfW - L.notchDepth, L.notchTopY - 0.012 * S],
        [L.halfW, L.notchTopY],
        [L.halfW, L.totalH - L.chamferH],
        [L.halfW - L.chamferW, L.totalH],
        [-L.halfW * 0.94, L.totalH],
        [-L.halfW, L.totalH - 0.024 * S],
        [-L.halfW, L.notchTopY],
        [-L.halfW + L.notchDepth, L.notchTopY - 0.012 * S],
        [-L.halfW + L.notchDepth, L.notchBotY + 0.012 * S],
        [-L.halfW, L.notchBotY],
        [-L.halfW, L.chassisBotY + 0.028 * S]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shardProfile, L.bodyD, 0.009 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    const chassisMesh = markNamedPart(makeMesh('shard_chassis_body', chassisGeo, matBody));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // Primary Base: Connector Dock Housing & Gold PCB Pins
    const dockW = L.bodyW * 0.80;
    const dockD = L.bodyD * 0.84;
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(dockW, L.dockH, dockD, 0.007 * S, 1, 2.4));
    const dockMesh = markNamedPart(makeMesh('shard_dock_housing', dockGeo, matTrim));
    dockMesh.position.set(0, L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const railGeo = makeRoundedBox(0.018 * S, L.dockH * 0.92, dockD + 0.014 * S, 0.004 * S, 1, 2.3);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`shard_dock_rail_${side}`, railGeo, matMetal);
        rail.position.set(sgn * (dockW * 0.5 - 0.004 * S), L.dockH * 0.46, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const pinCount = 5;
    const pinSpan = dockW * 0.64;
    const pinW = (pinSpan / pinCount) * 0.56;
    const pinH = L.dockH * 0.64;
    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(pinW, pinH, 0.010 * S, 0.002 * S, 1, 2.5));
    for (let i = 0; i < pinCount; i++) {
        const px = -pinSpan * 0.5 + (i + 0.5) * (pinSpan / pinCount);
        for (const [fTag, fSgn] of [['f', 1], ['b', -1]]) {
            const pin = makeMesh(`shard_pin_${fTag}_${i + 1}`, pinGeo, matGold);
            pin.position.set(px, L.dockH * 0.44, fSgn * (dockD * 0.5 + 0.002 * S));
            animGroup.add(pin);
        }
    }
    pinGeo.dispose();

    // Secondary Front: Recessed Core Bay & Energy Core (core_pivot)
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayRecess, 0.004 * S, { face: '+z' }));
    const bayMesh = markNamedPart(makeMesh('shard_front_bay', bayGeo, matTrim));
    bayMesh.position.set(0, L.coreY, L.bayZ);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 1.2 }
    });
    markNamedPart(corePivot);

    const corePts = [
        [0, -L.bayH * 0.30],
        [L.bayW * 0.24, -L.bayH * 0.14],
        [L.bayW * 0.24, L.bayH * 0.14],
        [0, L.bayH * 0.30],
        [-L.bayW * 0.24, L.bayH * 0.14],
        [-L.bayW * 0.24, -L.bayH * 0.14]
    ];
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(corePts, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: false
    })));
    corePivot.add(markNamedPart(makeMesh('shard_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const busGeo = makeRoundedBox(L.bayW * 0.16, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const bus = makeMesh(`shard_core_bus_${side}`, busGeo, matGold);
        bus.position.set(sgn * L.bayW * 0.29, 0, -0.002 * S);
        corePivot.add(bus);
    }
    busGeo.dispose();

    const glassGeo = makeRoundedBox(L.bayW - 0.030 * S, L.bayH - 0.030 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const glassMesh = markNamedPart(makeMesh('shard_core_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.coreY, L.bayZ + L.bayD * 0.5 - 0.002 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Secondary Front Upper: Telemetry Label Plate & 512px Decal
    const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.labelW, L.labelH, 0.012 * S, 0.004 * S, 1, 2.4));
    const labelPlate = markNamedPart(makeMesh('shard_label_plate', labelPlateGeo, matTrim));
    labelPlate.position.set(-L.chamferW * 0.28, L.labelY, L.halfD + 0.003 * S);
    animGroup.add(labelPlate);
    labelPlateGeo.dispose();

    mountSurfaceDecal('shard_front_decal', labelPlate, matDecalFront, [L.labelW * 0.90, L.labelH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Secondary Top: Knurled Grip Bumper & Status LEDs
    const topBarW = L.bodyW - L.chamferW - 0.022 * S;
    const topBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBarW, 0.022 * S, L.bodyD * 0.86, 0.006 * S, 1, 2.3));
    const topBumper = markNamedPart(makeMesh('shard_top_bumper', topBumperGeo, matGrip));
    topBumper.position.set(-L.chamferW * 0.52, L.totalH + 0.005 * S, 0);
    animGroup.add(topBumper);
    topBumperGeo.dispose();

    const ledGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`shard_status_led_${i + 1}`, ledGeo, matCore, false);
        led.position.set(-L.chamferW * 0.52 + (i - 1) * 0.026 * S, L.totalH + 0.015 * S, 0);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // Secondary Back (-Z): Aluminum Heatsink Fin Array, Lock Latch & Spec Decal
    const backPlateW = L.bodyW * 0.68;
    const backPlateH = L.bayH * 0.96;
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, 0.012 * S, 0.004 * S, 1, 2.4));
    const backPlate = markNamedPart(makeMesh('shard_back_plate', backPlateGeo, matTrim));
    backPlate.position.set(0, L.coreY, -(L.halfD + 0.003 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, backPlateH * 0.82, 0.014 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const fx = -backPlateW * 0.33 + i * (backPlateW * 0.22);
        const fin = makeMesh(`shard_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(fx, L.coreY, -(L.halfD + 0.010 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const backDecalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.labelW, L.labelH, 0.012 * S, 0.004 * S, 1, 2.4));
    const backDecalPlate = markNamedPart(makeMesh('shard_back_decal_plate', backDecalPlateGeo, matTrim));
    backDecalPlate.position.set(-L.chamferW * 0.28, L.labelY, -(L.halfD + 0.003 * S));
    animGroup.add(backDecalPlate);
    backDecalPlateGeo.dispose();

    mountSurfaceDecal('shard_back_decal', backDecalPlate, matDecalBack, [L.labelW * 0.90, L.labelH * 0.84], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.3));
    const latchMesh = makeMesh('shard_back_latch', latchGeo, matGold);
    latchMesh.position.set(L.halfW * 0.56, L.coreY + L.bayH * 0.62, -(L.halfD + 0.004 * S));
    animGroup.add(latchMesh);
    latchGeo.dispose();

    // Tertiary: Chunky Corner Rivets
    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.008 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPositions = [
        [-L.halfW * 0.78, L.chassisBotY + 0.034 * S],
        [L.halfW * 0.78, L.chassisBotY + 0.034 * S],
        [-L.halfW * 0.78, L.totalH - 0.034 * S],
        [L.halfW * 0.78, L.totalH - L.chamferH - 0.016 * S]
    ];
    for (let i = 0; i < rivetPositions.length; i++) {
        const [rx, ry] = rivetPositions[i];
        const rivF = makeMesh(`shard_rivet_f_${i + 1}`, rivetGeo, matGold);
        rivF.position.set(rx, ry, L.halfD + 0.003 * S);
        animGroup.add(rivF);
        const rivB = makeMesh(`shard_rivet_b_${i + 1}`, rivetGeo, matGold);
        rivB.position.set(rx, ry, -(L.halfD + 0.003 * S));
        animGroup.add(rivB);
    }
    rivetGeo.dispose();

    // Optional Structure 1: Bolted Side Armor Shroud Clamps & Top Extraction Bail
    if (hasArmorShroud) {
        const clampH = L.notchTopY - L.notchBotY + 0.026 * S;
        const clampY = (L.notchBotY + L.notchTopY) * 0.5;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, clampH, L.bodyD + 0.022 * S, 0.006 * S, 1, 2.3));
        const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);
        boltGeo.rotateZ(Math.PI * 0.5);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const clampMesh = markNamedPart(makeMesh(`shard_armor_clamp_${side}`, clampGeo, matMetal));
            clampMesh.position.set(sgn * (L.halfW - 0.004 * S), clampY, 0);
            animGroup.add(clampMesh);

            for (const [bIdx, dy] of [[1, -clampH * 0.28], [2, clampH * 0.28]]) {
                const bolt = makeMesh(`shard_clamp_bolt_${side}_${bIdx}`, boltGeo, matGold);
                bolt.position.set(sgn * (L.halfW + 0.011 * S), clampY + dy, 0);
                animGroup.add(bolt);
            }
        }
        clampGeo.dispose();
        boltGeo.dispose();

        const bailPts = [
            [L.halfW - L.chamferW + 0.008 * S, L.totalH - 0.010 * S, 0],
            [L.halfW - L.chamferW * 0.32, L.totalH + 0.018 * S, 0],
            [L.halfW + 0.018 * S, L.totalH - L.chamferH * 0.42, 0],
            [L.halfW - 0.008 * S, L.totalH - L.chamferH - 0.006 * S, 0]
        ];
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.009 * S, 12, 8, { profile: 'strap', aspect: 0.72 }));
        animGroup.add(markNamedPart(makeMesh('shard_extract_bail', bailGeo, matMetal)));
        bailGeo.dispose();
    }

    // Optional Structure 2: Orbiting Holo-Telemetry Ring on ring_1_pivot
    if (hasHoloRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY + 0.02 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, 0.22], pos: [0, 0, 0] });
        const ringPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const ang = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * L.rHoloRing, 0, Math.sin(ang) * L.rHoloRing]);
        }
        const holoRingGeo = makeTaperedTube(ringPts, 0.006 * S, ringSegs, 6, { closed: true, profile: 'strap', aspect: 0.48 });
        const holoRingMesh = markNamedPart(makeMesh('shard_holo_ring', holoRingGeo, matHolo, false));
        holoRingMesh.userData.allowFloat = true;
        ringOffset.add(holoRingMesh);
        holoRingGeo.dispose();

        const nodeGeo = makeFaceted(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.2));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const nodeMesh = makeMesh(`shard_holo_node_${i + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(Math.cos(ang) * L.rHoloRing, 0, Math.sin(ang) * L.rHoloRing);
            nodeMesh.rotation.set(0.4, ang, 0.5);
            nodeMesh.userData.allowFloat = true;
            ringOffset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(chassisMesh, { name: 'col_shard_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(dockMesh, { name: 'col_shard_dock', type: 'box', parentNode: animGroup, layer: 'pickup' });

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