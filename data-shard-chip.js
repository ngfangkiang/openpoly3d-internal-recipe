// Asset: data_shard_chip | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sub-Category: powerup_relic (scifi_trooper)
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
    affordances: ['collectible_pickup', 'data_keycard', 'powerup_item'],
    sceneTags: ['data_shard', 'chip', 'cyberpunk', 'scifi', 'loot', 'pickup', 'keycard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.03 },
        hasDockCradle: { type: 'boolean', group: 'structure', default: true },
        hasHoloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Encrypted Cyber Shard', values: { rarity: 'epic', accentColor: '', bodyHeight: 0.42, hasDockCradle: true, hasHoloRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Micro-Chip', values: { rarity: 'rare', accentColor: '', bodyHeight: 0.34, hasDockCradle: false, hasHoloRing: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Master Vault Shard', values: { rarity: 'legendary', accentColor: '', bodyHeight: 0.52, hasDockCradle: true, hasHoloRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Overclocked Night Core', values: { rarity: 'epic', accentColor: '#00E5FF', bodyHeight: 0.45, hasDockCradle: true, hasHoloRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Loose Rogue Shard', values: { rarity: 'legendary', accentColor: '#FF3B6B', bodyHeight: 0.38, hasDockCradle: false, hasHoloRing: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['holo_keycard_terminal', 'cyber_med_stim_pack', 'quantum_battery_cell', 'neon_access_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.52, 0.42);
    const hasDockCradle = options.hasDockCradle !== undefined ? Boolean(options.hasDockCradle) : true;
    const hasHoloRing = options.hasHoloRing !== undefined ? Boolean(options.hasHoloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bodyHeight, hasDockCradle, hasHoloRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { shell: '#2B3544', trim: '#465A74', metal: '#B8C4D0', core: '#00E5FF', dock: '#343D4B' },
        epic: { shell: '#2A2D3D', trim: '#4E476B', metal: '#D4A24C', core: '#A371F7', dock: '#303444' },
        legendary: { shell: '#312932', trim: '#63434E', metal: '#E6B84C', core: '#FF3B6B', dock: '#3B3038' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const chipW = 0.25 * S;
    const chipH = bodyHeight * S;
    const chipD = 0.056 * S;
    const dockH = 0.058 * S;
    const pinH = 0.028 * S;
    const baseLiftY = hasDockCradle ? dockH - 0.012 * S : pinH - 0.004 * S;
    const coreCenterY = baseLiftY + chipH * 0.57;
    const maxBodyHalfSpan = Math.hypot(chipW * 0.56, chipH * 0.54);

    const L = strictLayout({
        S,
        chipW,
        chipH,
        chipD,
        dockH,
        pinH,
        baseLiftY,
        coreCenterY,
        bayW: chipW * 0.58,
        bayH: chipH * 0.36,
        bayD: 0.024 * S,
        bayRecess: 0.010 * S,
        rHoloRing: maxBodyHalfSpan + 0.048 * S,
        rBolt: 0.0085 * S,
        rLed: 0.009 * S
    });

    const matShell = makeMat('mat_shard_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.78, metalness: 0.04,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.16,
        microKind: 'panel_lines'
    });
    const matDock = makeMat('mat_shard_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.62, metalness: 0.10,
        microKind: 'panel_lines'
    });
    const matGold = makeMat('mat_shard_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_shard_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_shard_glass', 'glass_clear', {
        color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_shard_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matHolo = makeMat('mat_shard_holo', 'emissive_core', {
        color: coreHex, roughness: 0.18, metalness: 0.05, aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_shard_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(18, 24, 34, 0.92)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = coreHex;
        ctx.fillRect(28, 28, 18, h - 56);
        ctx.font = 'bold 46px monospace';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('SHARD-09', 64, h * 0.48, w - 96);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = coreHex;
        ctx.fillText('CLASS // Q-MEM', 64, h * 0.78, w - 96);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.08,
        transparent: true, emissive: coreHex,
        emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_shard_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 32, 0.90)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            const bw = (i % 2 === 0) ? 14 : 8;
            ctx.fillRect(30 + i * 22, 34, bw, h - 68);
        }
        ctx.font = 'bold 34px monospace';
        ctx.fillStyle = '#DDE6F0';
        ctx.fillText('SN 4096-X8', 180, h * 0.48, w - 210);
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('DO NOT BEND', 180, h * 0.78, w - 210);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.10, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_shard_shell) matByName.mat_shard_shell.color.set(p.shell);
        if (matByName.mat_shard_trim) matByName.mat_shard_trim.color.set(p.trim);
        if (matByName.mat_shard_dock) matByName.mat_shard_dock.color.set(p.dock);
        if (matByName.mat_shard_gold) matByName.mat_shard_gold.color.set(p.metal);
        if (matByName.mat_shard_core) {
            matByName.mat_shard_core.color.set(g);
            setDayEmissive(matByName.mat_shard_core, g, 0.42);
            setNightEmissive(matByName.mat_shard_core, g, 1.45);
        }
        if (matByName.mat_shard_holo) {
            matByName.mat_shard_holo.color.set(g);
            setDayEmissive(matByName.mat_shard_holo, g, 0.38);
            setNightEmissive(matByName.mat_shard_holo, g, 1.25);
        }
        if (matByName.mat_shard_decal_front) {
            setDayEmissive(matByName.mat_shard_decal_front, g, 0.18);
            setNightEmissive(matByName.mat_shard_decal_front, g, 0.85);
        }
    });

    const solidGroup = makeGroup('shard_solid_assembly');
    animGroup.add(solidGroup);

    const hw = L.chipW * 0.5;
    const shardProfile = [
        [-hw * 0.76, 0],
        [hw * 0.76, 0],
        [hw, L.chipH * 0.14],
        [hw, L.chipH * 0.76],
        [hw * 0.58, L.chipH],
        [-hw * 0.88, L.chipH],
        [-hw, L.chipH * 0.88],
        [-hw, L.chipH * 0.14]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shardProfile, L.chipD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const bodyMesh = markNamedPart(makeMesh('shard_body_main', bodyGeo, matShell));
    bodyMesh.position.set(0, L.baseLiftY, 0);
    solidGroup.add(bodyMesh);
    bodyGeo.dispose();

    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayRecess, 0.004 * S, { upAxis: '+z' }));
    const frontBay = markNamedPart(makeMesh('shard_front_bay', frontBayGeo, matTrim));
    frontBay.position.set(0, L.coreCenterY, L.chipD * 0.5 + 0.003 * S);
    solidGroup.add(frontBay);
    frontBayGeo.dispose();

    const backBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH * 0.92, L.bayD, 0.016 * S, L.bayRecess, 0.004 * S, { upAxis: '-z' }));
    const backBay = markNamedPart(makeMesh('shard_back_bay', backBayGeo, matTrim));
    backBay.position.set(0, L.coreCenterY, -(L.chipD * 0.5 + 0.003 * S));
    solidGroup.add(backBay);
    backBayGeo.dispose();

    const glassGeo = makeRoundedBox(L.bayW - 0.026 * S, L.bayH - 0.026 * S, 0.006 * S, 0.003 * S, 1, 2.2);
    const glassMesh = markNamedPart(makeMesh('shard_core_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.coreCenterY, L.chipD * 0.5 + 0.0155 * S);
    solidGroup.add(glassMesh);
    glassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, L.chipD * 0.5 + 0.009 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.003 * S, bobHz: 1.1 }
    });

    const coreMainGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(Math.min(L.bayW, L.bayH) * 0.32, 0)));
    coreMainGeo.scale(0.86, 1.24, 0.28);
    const coreMain = markNamedPart(makeMesh('shard_quantum_core', coreMainGeo, matCore, false));
    corePivot.add(coreMain);
    coreMainGeo.dispose();

    const subFacetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(Math.min(L.bayW, L.bayH) * 0.14, 0)));
    subFacetGeo.scale(0.75, 1.35, 0.30);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const subMesh = makeMesh(`shard_core_facet_${sideTag}`, subFacetGeo, matCore, false);
        subMesh.position.set(sgn * L.bayW * 0.24, 0, -0.001 * S);
        subMesh.rotation.z = sgn * 0.22;
        corePivot.add(subMesh);
    }
    subFacetGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.036 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`shard_heatsink_fin_${i + 1}`, finGeo, matGold);
        const fy = L.coreCenterY + (i - 1.5) * (L.bayH * 0.19);
        fin.position.set(0, fy, -(L.chipD * 0.5 + 0.008 * S));
        solidGroup.add(fin);
    }
    finGeo.dispose();

    const frontPlateGeo = makeRoundedBox(L.chipW * 0.74, L.chipH * 0.19, 0.012 * S, 0.003 * S, 1, 2.3);
    const frontPlate = makeMesh('shard_front_plate', frontPlateGeo, matTrim);
    frontPlate.position.set(0, L.baseLiftY + L.chipH * 0.21, L.chipD * 0.5 + 0.002 * S);
    solidGroup.add(frontPlate);
    frontPlateGeo.dispose();

    mountSurfaceDecal('decal_shard_front', frontPlate, matDecalFront, [L.chipW * 0.68, L.chipH * 0.16], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPlateGeo = makeRoundedBox(L.chipW * 0.74, L.chipH * 0.18, 0.012 * S, 0.003 * S, 1, 2.3);
    const backPlate = makeMesh('shard_back_plate', backPlateGeo, matTrim);
    backPlate.position.set(0, L.baseLiftY + L.chipH * 0.21, -(L.chipD * 0.5 + 0.002 * S));
    solidGroup.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('decal_shard_back', backPlate, matDecalBack, [L.chipW * 0.68, L.chipH * 0.15], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const busGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chipW * 0.68, L.pinH, L.chipD * 0.76, 0.004 * S, 1, 2.2));
    const busMesh = markNamedPart(makeMesh('shard_connector_bus', busGeo, matTrim));
    busMesh.position.set(0, L.baseLiftY - L.pinH * 0.36, 0);
    solidGroup.add(busMesh);
    busGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.pinH * 0.86, L.chipD * 0.90, 0.0025 * S, 1, 2.2));
    for (let i = 0; i < 6; i++) {
        const px = (i - 2.5) * (L.chipW * 0.102);
        const pin = makeMesh(`shard_gold_pin_${i + 1}`, pinGeo, matGold);
        pin.position.set(px, L.baseLiftY - L.pinH * 0.38, 0);
        solidGroup.add(pin);
    }
    pinGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.chipH * 0.56, L.chipD * 1.14, 0.006 * S, 2, 2.4));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`shard_side_rail_${sideTag}`, railGeo, matTrim);
        rail.position.set(sgn * (hw + 0.002 * S), L.baseLiftY + L.chipH * 0.48, 0);
        solidGroup.add(rail);
    }
    railGeo.dispose();

    const gripToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, L.chipD * 1.20, 0.004 * S, 1, 2.3));
    for (let i = 0; i < 3; i++) {
        const tooth = makeMesh(`shard_grip_tooth_${i + 1}`, gripToothGeo, matGold);
        tooth.position.set(-(hw + 0.008 * S), L.baseLiftY + L.chipH * (0.40 + i * 0.12), 0);
        solidGroup.add(tooth);
    }
    gripToothGeo.dispose();

    const topTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chipW * 0.42, 0.028 * S, L.chipD * 0.72, 0.006 * S, 2, 2.3));
    const topTab = markNamedPart(makeMesh('shard_top_handle_tab', topTabGeo, matGold));
    topTab.position.set(-hw * 0.36, L.baseLiftY + L.chipH + 0.006 * S, 0);
    solidGroup.add(topTab);
    topTabGeo.dispose();

    const loopPts = [];
    const rLoop = 0.026 * S;
    const loopCx = hw * 0.78;
    const loopCy = L.baseLiftY + L.chipH * 0.88;
    for (let i = 0; i <= 10; i++) {
        const a = -0.35 * Math.PI + (i / 10) * 1.35 * Math.PI;
        loopPts.push([loopCx + Math.cos(a) * rLoop, loopCy + Math.sin(a) * rLoop, 0]);
    }
    const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.0065 * S, 12, 8, { profile: 'round' }));
    solidGroup.add(markNamedPart(makeMesh('shard_lanyard_shackle', loopGeo, matSteel)));
    loopGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.chipD * 1.24, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bx, by] of [
        [1, -hw * 0.72, L.baseLiftY + L.chipH * 0.88],
        [2, hw * 0.32, L.baseLiftY + L.chipH * 0.88],
        [3, -hw * 0.72, L.baseLiftY + L.chipH * 0.14],
        [4, hw * 0.72, L.baseLiftY + L.chipH * 0.14]
    ]) {
        const bolt = makeMesh(`shard_hex_bolt_${bi}`, boltGeo, matSteel);
        bolt.position.set(bx, by, 0);
        solidGroup.add(bolt);
    }
    boltGeo.dispose();

    if (hasDockCradle) {
        const dw = L.chipW * 0.68;
        const dd = L.chipD * 1.55;
        const dockPts = [
            [-dw * 0.82, -dd], [dw * 0.82, -dd], [dw, -dd * 0.55], [dw, dd * 0.55],
            [dw * 0.82, dd], [-dw * 0.82, dd], [-dw, dd * 0.55], [-dw, -dd * 0.55]
        ];
        const dockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dockPts, L.dockH, 0.007 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const dockMesh = markNamedPart(makeMesh('dock_plinth_base', dockGeo, matDock));
        dockMesh.position.set(0, L.dockH * 0.5, 0);
        solidGroup.add(dockMesh);
        dockGeo.dispose();

        const slotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.chipW * 0.94, 0.022 * S, L.chipD * 1.50, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }));
        const slotMesh = makeMesh('dock_slot_collar', slotGeo, matTrim);
        slotMesh.position.set(0, L.dockH + 0.002 * S, 0);
        solidGroup.add(slotMesh);
        slotGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.064 * S, L.chipD * 1.38, 0.005 * S, 2, 2.3));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const clampMesh = makeMesh(`dock_clamp_${sideTag}`, clampGeo, matSteel);
            clampMesh.position.set(sgn * (hw + 0.006 * S), L.dockH + 0.022 * S, 0);
            solidGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const led = makeMesh(`dock_status_led_${sideTag}`, ledGeo, matCore, false);
            led.position.set(sgn * L.chipW * 0.34, L.dockH * 0.52, dd - 0.002 * S);
            solidGroup.add(led);
        }
        ledGeo.dispose();
    }

    if (hasHoloRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, -0.22] });

        const ringPts = [];
        const segs = 28;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rHoloRing, 0, Math.sin(a) * L.rHoloRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, segs, 6, { closed: true, profile: 'strap', aspect: 1.8 });
        const ringMesh = markNamedPart(makeMesh('holo_orbit_ring', ringGeo, matHolo, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const node = makeMesh(`holo_data_node_${i + 1}`, nodeGeo, matHolo, false);
            node.position.set(Math.cos(a) * L.rHoloRing, 0, Math.sin(a) * L.rHoloRing);
            node.userData.allowFloat = true;
            ringOffset.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseLiftY + L.chipH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(solidGroup, { name: 'col_shard_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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