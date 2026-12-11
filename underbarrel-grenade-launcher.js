// Asset: underbarrel_grenade_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked, +Z muzzle)
// Features: 40mm fluted barrel on prismatic recoil_slide_pivot, Picatinny QD / standalone stock, flip leaf sight, smart rangefinder core

export const meta = {
    id: 'underbarrel_grenade_launcher',
    name: 'Underbarrel Grenade Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'underbarrel_attachment', 'prismatic_recoil', 'energy_core'],
    sceneTags: ['weapon', 'firearm', 'grenade_launcher', 'underbarrel', 'tactical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        railMountStyle: { type: 'select', group: 'structure', default: 'picatinny_clamp', options: ['picatinny_clamp', 'standalone_stock'] },
        hasLeafSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical M40 Underbarrel', values: { rarity: 'epic', accentColor: '', barrelLength: 0.34, railMountStyle: 'picatinny_clamp', hasLeafSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher Pod', values: { rarity: 'rare', accentColor: '', barrelLength: 0.24, railMountStyle: 'picatinny_clamp', hasLeafSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Standalone Thumper', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, railMountStyle: 'standalone_stock', hasLeafSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Smart Launcher', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.36, railMountStyle: 'picatinny_clamp', hasLeafSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Carbine Rig', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.30, railMountStyle: 'standalone_stock', hasLeafSight: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_assault_rifle', 'he_40mm_grenade_round', 'holo_reflex_optic', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.44, 0.34);
    const railMountStyle = pick(options.railMountStyle, ['picatinny_clamp', 'standalone_stock'], 'picatinny_clamp');
    const hasLeafSight = options.hasLeafSight !== undefined ? Boolean(options.hasLeafSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, railMountStyle, hasLeafSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { receiver: '#4A545E', barrel: '#353C45', trim: '#8E99A8', grip: '#2B3038', shell: '#C99B3B', accent: '#3B8C5A', glow: '#2F81F7' },
        epic: { receiver: '#3D4842', barrel: '#2F3640', trim: '#B8C4D0', grip: '#252930', shell: '#D4A24C', accent: '#C93B4B', glow: '#00E5FF' },
        legendary: { receiver: '#383E4A', barrel: '#2A2F38', trim: '#D4A24C', grip: '#3A2E26', shell: '#E6B84C', accent: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        gripH: 0.128 * S,
        gripD: 0.062 * S,
        recW: 0.086 * S,
        recH: 0.104 * S,
        recZMin: -0.048 * S,
        recZMax: 0.156 * S,
        recCenterY: 0.108 * S,
        barrelY: 0.108 * S,
        breechZ: 0.128 * S,
        barrelLen: barrelLength * S,
        rBarrelOuter: 0.034 * S,
        rBarrelInner: 0.023 * S,
        rFlange: 0.041 * S,
        rShell: 0.021 * S,
        rBolt: 0.0075 * S,
        recoilStroke: 0.045 * S,
        topRailY: 0.162 * S,
        isStandalone: railMountStyle === 'standalone_stock' ? 1 : 0,
        sightEnabled: hasLeafSight ? 1 : 0
    });

    const matReceiver = makeMat('mat_ugl_receiver', 'primary_surface', {
        color: pal.receiver, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_ugl_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_ugl_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_ugl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_ugl_shell', 'metal_hardware', {
        color: pal.shell, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_ugl_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.72, metalness: 0.06, microKind: 'rubber'
    });
    const matCore = makeMat('mat_ugl_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ugl_receiver) matByName.mat_ugl_receiver.color.set(p.receiver);
        if (matByName.mat_ugl_barrel) matByName.mat_ugl_barrel.color.set(p.barrel);
        if (matByName.mat_ugl_trim) matByName.mat_ugl_trim.color.set(p.trim);
        if (matByName.mat_ugl_grip) matByName.mat_ugl_grip.color.set(p.grip);
        if (matByName.mat_ugl_shell) matByName.mat_ugl_shell.color.set(p.shell);
        if (matByName.mat_ugl_accent) matByName.mat_ugl_accent.color.set(p.accent);
        if (matByName.mat_ugl_core) {
            matByName.mat_ugl_core.color.set(g);
            setDayEmissive(matByName.mat_ugl_core, g, 0.35);
            setNightEmissive(matByName.mat_ugl_core, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip & Trigger Assembly (centered strictly around [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.068 * S], [0.024 * S, -0.062 * S], [0.036 * S, 0.015 * S],
        [0.032 * S, 0.064 * S], [-0.026 * S, 0.064 * S], [-0.036 * S, -0.008 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('launcher_grip_body', gripGeo, matGrip));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const backstrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.72, 0.098 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    const backstrap = makeMesh('launcher_grip_backstrap', backstrapGeo, matAccent);
    backstrap.position.set(0, -0.006 * S, -0.028 * S);
    backstrap.rotation.x = 0.14;
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.14, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const baseCap = makeMesh('launcher_grip_basecap', baseCapGeo, matTrim);
    baseCap.position.set(0, -0.068 * S, -0.002 * S);
    animGroup.add(baseCap);
    baseCapGeo.dispose();

    const guardLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.020 * S, 0.010 * S], [0.104 * S, 0.012 * S], [0.114 * S, 0.064 * S],
        [0.098 * S, 0.064 * S], [0.090 * S, 0.026 * S], [0.020 * S, 0.024 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('launcher_trigger_guard', guardLoopGeo, matBarrel));
    triggerGuard.position.set(0, 0, 0);
    animGroup.add(triggerGuard);
    guardLoopGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.052 * S, 0.058 * S], [0.068 * S, 0.058 * S], [0.060 * S, 0.032 * S], [0.048 * S, 0.036 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const triggerMesh = makeMesh('launcher_trigger', triggerGeo, matTrim);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Sculpted Receiver & Breech Housing
    const recLen = L.recZMax - L.recZMin;
    const recCenterZ = (L.recZMin + L.recZMax) * 0.5;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, recLen, 0.014 * S, 2, 2.55));
    const receiverMesh = markNamedPart(makeMesh('launcher_receiver_core', recGeo, matReceiver));
    receiverMesh.position.set(0, L.recCenterY, recCenterZ);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    // Recessed Side Inspection Bays on Left (+X) & Right (-X)
    const panelW = 0.014 * S;
    const panelH = 0.054 * S;
    const panelD = 0.112 * S;
    const panelGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' }), 0.12);
    const panelL = makeMesh('launcher_receiver_panel_l', panelGeoL, matBarrel);
    panelL.position.set(L.recW * 0.5 + 0.002 * S, L.recCenterY, recCenterZ + 0.014 * S);
    animGroup.add(panelL);
    panelGeoL.dispose();

    const panelGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' }), 0.12);
    const panelR = makeMesh('launcher_receiver_panel_r', panelGeoR, matBarrel);
    panelR.position.set(-L.recW * 0.5 - 0.002 * S, L.recCenterY, recCenterZ + 0.014 * S);
    animGroup.add(panelR);
    panelGeoR.dispose();

    // Rear Breech Buffer Cap (guarantees rear mass < grip Z=0)
    const breechCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.82, 0.032 * S, 0.010 * S, 2, 2.4));
    const breechCap = markNamedPart(makeMesh('launcher_breech_cap', breechCapGeo, matBarrel));
    breechCap.position.set(0, L.recCenterY, L.recZMin - 0.010 * S);
    animGroup.add(breechCap);
    breechCapGeo.dispose();

    // Visible Chambered 40mm Grenade Round seated inside the breech window
    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShell, 0], [L.rShell, 0.042 * S], [L.rShell * 0.94, 0.048 * S],
        [L.rShell * 0.92, 0.072 * S], [L.rShell * 0.65, 0.092 * S], [0, 0.102 * S]
    ], lodSeg(16, 12)), 0.14);
    const shellMesh = markNamedPart(makeMesh('launcher_chambered_round', shellGeo, matShell));
    shellMesh.rotation.x = Math.PI * 0.5;
    shellMesh.position.set(0, L.barrelY, L.breechZ - 0.032 * S);
    animGroup.add(shellMesh);
    shellGeo.dispose();

    // Safety Selector Lever (+X rear receiver)
    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.034 * S, 0.004 * S, 2, 2.3));
    const safetyMesh = makeMesh('launcher_safety_switch', safetyGeo, matAccent);
    safetyMesh.position.set(L.recW * 0.5 + 0.008 * S, L.recCenterY - 0.028 * S, 0.012 * S);
    safetyMesh.rotation.x = -0.25;
    animGroup.add(safetyMesh);
    safetyGeo.dispose();

    // 3. Asymmetric Tactical Rangefinder & Energy Core (-X side)
    const rfHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.074 * S, 0.008 * S, 2, 2.45));
    const rfHousing = markNamedPart(makeMesh('launcher_rangefinder_pod', rfHostGeo, matBarrel));
    rfHousing.position.set(-L.recW * 0.5 - 0.014 * S, L.recCenterY + 0.012 * S, L.recZMax - 0.036 * S);
    animGroup.add(rfHousing);
    rfHostGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        -L.recW * 0.5 - 0.016 * S, L.recCenterY + 0.012 * S, L.recZMax + 0.002 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    corePivot.add(makeMesh('launcher_rangefinder_core', coreGeo, matCore, false));
    coreGeo.dispose();

    // 4. 512px Tactical Stencil Decal on unobstructed receiver face
    const stencilMat = makeCanvasDecal('mat_ugl_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.barrel;
        ctx2d.fillRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.shell;
        for (let i = 0; i < 4; i++) {
            const x0 = 36 + i * 32;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 42);
            ctx2d.lineTo(x0 + 18, 42);
            ctx2d.lineTo(x0 + 8, 72);
            ctx2d.lineTo(x0 - 10, 72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('40MM HE', 38, 152, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('M40-X // SMART', 38, 210, w - 76);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('launcher_receiver_stencil', receiverMesh, stencilMat, [0.094 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.011 * S, offsetUV: [0.014 * S, 0.002 * S], parent: animGroup
    });

    // 5. Structural Mount Variant: Picatinny Quick-Detach Clamps OR Standalone Folding Stock
    if (L.isStandalone === 0) {
        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.192 * S, 0.006 * S, 2, 2.4));
        const saddle = markNamedPart(makeMesh('launcher_top_saddle', saddleGeo, matBarrel));
        saddle.position.set(0, L.topRailY + 0.004 * S, recCenterZ + 0.012 * S);
        animGroup.add(saddle);
        saddleGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.036 * S, 0], [0.036 * S, 0], [0.040 * S, 0.024 * S],
            [0.024 * S, 0.036 * S], [-0.024 * S, 0.036 * S], [-0.040 * S, 0.024 * S]
        ], 0.038 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.044 * S, 0.004 * S, 2, 2.3));
        for (const [idx, zPos] of [0.008 * S, 0.118 * S].entries()) {
            const qdClamp = makeMesh(`launcher_qd_clamp_${idx}`, clampGeo, matTrim);
            qdClamp.position.set(0, L.topRailY + 0.006 * S, zPos);
            animGroup.add(qdClamp);
            const qdLever = makeMesh(`launcher_qd_lever_${idx}`, leverGeo, matAccent);
            qdLever.position.set(-0.042 * S, L.topRailY + 0.022 * S, zPos);
            animGroup.add(qdLever);
        }
        clampGeo.dispose();
        leverGeo.dispose();
    } else {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.204 * S, 0.004 * S, 2, 2.4));
        const topRail = markNamedPart(makeMesh('launcher_top_rail', railGeo, matTrim));
        topRail.position.set(0, L.topRailY + 0.006 * S, recCenterZ + 0.008 * S);
        animGroup.add(topRail);
        railGeo.dispose();

        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.4));
        const stockHinge = markNamedPart(makeMesh('launcher_stock_hinge', hingeGeo, matTrim));
        stockHinge.position.set(0, L.recCenterY - 0.006 * S, L.recZMin - 0.024 * S);
        animGroup.add(stockHinge);
        hingeGeo.dispose();

        const stockButtZ = -0.245 * S;
        makeStrutBetween('launcher_stock_strut_top', [0, L.recCenterY + 0.014 * S, L.recZMin - 0.022 * S], [0, L.recCenterY + 0.018 * S, stockButtZ], [0.012 * S, 0.011 * S], matBarrel, { embed: 0.012 * S, parent: animGroup });
        makeStrutBetween('launcher_stock_strut_bot', [0, L.recCenterY - 0.026 * S, L.recZMin - 0.022 * S], [0, L.recCenterY - 0.068 * S, stockButtZ], [0.011 * S, 0.010 * S], matBarrel, { embed: 0.012 * S, parent: animGroup });

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.118 * S, 0.010 * S, 2, 2.5));
        const cheekMesh = makeMesh('launcher_stock_cheek', cheekGeo, matReceiver);
        cheekMesh.position.set(0, L.recCenterY + 0.026 * S, -0.158 * S);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.128 * S, 0.034 * S, 0.010 * S, 2, 2.4));
        const buttPad = markNamedPart(makeMesh('launcher_stock_buttpad', buttGeo, matGrip));
        buttPad.position.set(0, L.recCenterY - 0.022 * S, stockButtZ);
        animGroup.add(buttPad);
        buttGeo.dispose();
    }

    // 6. Optional Flip-Up Quadrant Leaf Sight (+X side, clear of +Z bore corridor)
    if (L.sightEnabled === 1) {
        const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.046 * S, 0.005 * S, 2, 2.3));
        const sightBase = makeMesh('launcher_sight_base', sightBaseGeo, matTrim);
        sightBase.position.set(L.recW * 0.5 + 0.008 * S, L.recCenterY + 0.034 * S, L.recZMax - 0.032 * S);
        animGroup.add(sightBase);
        sightBaseGeo.dispose();

        const sightPivot = markNamedPart(mountPivotAtLocal('sight_pivot', animGroup, [
            L.recW * 0.5 + 0.016 * S, L.recCenterY + 0.044 * S, L.recZMax - 0.032 * S
        ], {
            role: 'sight_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-90, 0] }
        }));
        const sightOffset = makeOffsetGroup(sightPivot, 'sight_offset', [0, 0, 0], [0, 0, 0]);
        const ladderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.018 * S, 0.072 * S], [-0.018 * S, 0.072 * S]
        ], 0.010 * S, 0.0025 * S, {
            axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2,
            holes: [[[-0.011 * S, 0.014 * S], [0.011 * S, 0.014 * S], [0.009 * S, 0.056 * S], [-0.009 * S, 0.056 * S]]]
        }), 0.14);
        const ladderMesh = markNamedPart(makeMesh('launcher_sight_ladder', ladderGeo, matBarrel));
        sightOffset.add(ladderMesh);
        ladderGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const pipMesh = makeMesh('launcher_sight_pip', pipGeo, matCore, false);
        pipMesh.position.set(0, 0.064 * S, 0.004 * S);
        sightOffset.add(pipMesh);
        pipGeo.dispose();
    }

    // 7. Prismatic Recoil Slide Pivot & 40mm Fluted Barrel + Forend Handguard
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.breechZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    // Watertight 40mm barrel with recessed dark bore mouth along +Z
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrelOuter * 1.12, 0], [L.rBarrelOuter * 1.12, 0.032 * S],
        [L.rBarrelOuter, 0.040 * S], [L.rBarrelOuter, L.barrelLen - 0.028 * S],
        [L.rFlange, L.barrelLen - 0.022 * S], [L.rFlange, L.barrelLen - 0.005 * S],
        [L.rBarrelOuter * 1.04, L.barrelLen], [L.rBarrelInner, L.barrelLen],
        [L.rBarrelInner, L.barrelLen - 0.052 * S], [0, L.barrelLen - 0.056 * S]
    ], lodSeg(20, 14)), 0.15);
    const barrelMesh = markNamedPart(makeMesh('launcher_barrel_tube', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(barrelMesh);
    barrelGeo.dispose();

    // Brass / Titanium Muzzle Collar Ring (strictly behind muzzle face, clear of bore)
    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBarrelOuter * 0.98, 0], [L.rFlange * 1.08, 0.004 * S],
        [L.rFlange * 1.08, 0.020 * S], [L.rBarrelOuter * 0.98, 0.024 * S]
    ], lodSeg(18, 12)), 0.15);
    const muzzleCollar = makeMesh('launcher_muzzle_collar', muzzleCollarGeo, matTrim);
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, 0, L.barrelLen - 0.036 * S);
    recoilOffset.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    // Sculpted Lower Pump Forend & Tactile Grip Ribs
    const forendLen = L.barrelLen * 0.62;
    const forendZ = 0.036 * S + forendLen * 0.5;
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelOuter * 2.24, 0.044 * S, forendLen, 0.011 * S, 2, 2.5));
    const forendMesh = markNamedPart(makeMesh('launcher_forend_shroud', forendGeo, matGrip));
    forendMesh.position.set(0, -L.rBarrelOuter * 0.62, forendZ);
    recoilOffset.add(forendMesh);
    forendGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelOuter * 2.38, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ribZ = 0.056 * S + i * ((forendLen - 0.044 * S) / 3);
        const rib = makeMesh(`launcher_forend_rib_${i}`, ribGeo, matReceiver);
        rib.position.set(0, -L.rBarrelOuter * 0.68, ribZ);
        recoilOffset.add(rib);
    }
    ribGeo.dispose();

    // Upper Perforated Heatshield Shroud (terminates well behind muzzle)
    const heatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelOuter * 1.72, 0.026 * S, forendLen * 0.88, 0.008 * S, 2, 2.45));
    const heatshield = markNamedPart(makeMesh('launcher_heatshield_top', heatGeo, matReceiver));
    heatshield.position.set(0, L.rBarrelOuter * 0.82, forendZ - 0.008 * S);
    recoilOffset.add(heatshield);
    heatGeo.dispose();

    // Asymmetric Barrel-Release Latch (+X side of forend)
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.036 * S, 0.005 * S, 2, 2.3));
    const barrelLatch = makeMesh('launcher_barrel_latch', latchGeo, matTrim);
    barrelLatch.position.set(L.rBarrelOuter * 1.12, -0.010 * S, 0.058 * S);
    recoilOffset.add(barrelLatch);
    latchGeo.dispose();

    // 8. Chunky 1.5x Domed Hardware Bolts (6 rivets across receiver & forend)
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const boltCoords = [
        [L.recW * 0.5 + 0.004 * S, L.recCenterY + 0.036 * S, L.recZMin + 0.024 * S],
        [-L.recW * 0.5 - 0.004 * S, L.recCenterY + 0.036 * S, L.recZMin + 0.024 * S],
        [L.recW * 0.5 + 0.004 * S, L.recCenterY - 0.034 * S, L.recZMax - 0.022 * S],
        [-L.recW * 0.5 - 0.004 * S, L.recCenterY - 0.034 * S, L.recZMax - 0.022 * S],
        [L.rBarrelOuter * 0.92, L.rBarrelOuter * 0.86, forendZ + forendLen * 0.32],
        [-L.rBarrelOuter * 0.92, L.rBarrelOuter * 0.86, forendZ + forendLen * 0.32]
    ];
    for (const [idx, [bx, by, bz]] of boltCoords.entries()) {
        const host = idx < 4 ? animGroup : recoilOffset;
        const bolt = makeMesh(`launcher_hardware_bolt_${idx}`, boltGeo, matTrim);
        bolt.position.set(bx, by, bz);
        host.add(bolt);
    }
    boltGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', recoilOffset, [0, -L.rBarrelOuter - 0.018 * S, forendZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, 0, L.barrelLen + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.026 * S, recCenterZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_launcher_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilOffset, { name: 'col_launcher_barrel', type: 'capsule', axis: 'z', parentNode: recoilOffset, layer: 'equipment' });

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