// Asset: grenade_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
// Articulation: drum_pivot (Z rotary), recoil_slide_pivot (-Z prismatic), core_pivot (energy_core)

export const meta = {
    id: 'grenade_cannon',
    name: 'Heavy Grenade Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'revolving_drum', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'grenade_launcher', 'cannon', 'firearm', 'scifi_trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_yellow', 'spec_ops', 'crimson_heavy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.40, min: 0.28, max: 0.54, step: 0.04 },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasReflexSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive MGL', values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.40, drumScale: 1.0, hasReflexSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Stubby', values: { colorway: 'spec_ops', accentColor: '', barrelLength: 0.28, drumScale: 0.85, hasReflexSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Hazard Siege Cannon', values: { colorway: 'hazard_yellow', accentColor: '', barrelLength: 0.54, drumScale: 1.20, hasReflexSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Plasma', values: { colorway: 'spec_ops', accentColor: '#00E5FF', barrelLength: 0.44, drumScale: 1.05, hasReflexSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Demolisher', values: { colorway: 'crimson_heavy', accentColor: '#FF9E2C', barrelLength: 0.32, drumScale: 1.15, hasReflexSight: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['frag_grenade_shell', 'tactical_ammo_crate', 'scifi_heavy_trooper', 'muzzle_blast_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_yellow', 'spec_ops', 'crimson_heavy'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.28, 0.54, 0.40);
    const drumScale = clamp(options.drumScale, 0.85, 1.20, 1.0);
    const hasReflexSight = options.hasReflexSight !== undefined ? Boolean(options.hasReflexSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, drumScale, hasReflexSight, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_olive: { body: '#4E6346', frame: '#2E343D', barrel: '#7C8794', brass: '#D4A24C', rubber: '#262A30', warhead: '#D97B29', glow: '#38F27A' },
        hazard_yellow: { body: '#E0A628', frame: '#2C3138', barrel: '#9AA6B4', brass: '#D4A24C', rubber: '#23272D', warhead: '#C93B4B', glow: '#FF9E2C' },
        spec_ops: { body: '#3C4654', frame: '#232830', barrel: '#8A96A6', brass: '#C89B48', rubber: '#1E2228', warhead: '#2F6FD6', glow: '#00E5FF' },
        crimson_heavy: { body: '#B53844', frame: '#2D3038', barrel: '#9BA6B2', brass: '#D8A852', rubber: '#25282E', warhead: '#E5B23A', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrum = 0.094 * drumScale * S;
    const rChamberRing = rDrum * 0.57;
    const rShell = rDrum * 0.23;
    const drumY = 0.140 * S;
    const drumZ = 0.145 * S;
    const drumLen = 0.142 * S;
    const barrelY = drumY + rChamberRing;
    const barrelStartZ = drumZ + drumLen * 0.5 + 0.016 * S;
    const barrelLen = barrelLength * S;
    const brakeLen = 0.074 * S;
    const muzzleZ = barrelStartZ + barrelLen + brakeLen;
    const recW = 0.092 * S;
    const bridgeTopY = barrelY + 0.056 * S;

    const L = strictLayout({
        S,
        rDrum,
        rChamberRing,
        rShell,
        drumY,
        drumZ,
        drumLen,
        barrelY,
        barrelStartZ,
        barrelLen,
        brakeLen,
        muzzleZ,
        rBarrelOuter: 0.038 * S,
        rBarrelBore: 0.027 * S,
        recoilStroke: 0.062 * S,
        recW,
        bridgeTopY,
        stockEndZ: -0.325 * S,
        foregripZ: barrelStartZ + barrelLen * 0.44,
        foregripY: barrelY - 0.125 * S
    });

    const matBody = makeMat('mat_gc_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gc_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBarrel = makeMat('mat_gc_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_gc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_gc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matWarhead = makeMat('mat_gc_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.38, metalness: 0.10
    });
    const matGlass = makeMat('mat_gc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_gc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gc_body) matByName.mat_gc_body.color.set(p.body);
        if (matByName.mat_gc_frame) matByName.mat_gc_frame.color.set(p.frame);
        if (matByName.mat_gc_barrel) matByName.mat_gc_barrel.color.set(p.barrel);
        if (matByName.mat_gc_warhead) matByName.mat_gc_warhead.color.set(p.warhead);
        if (matByName.mat_gc_glow) {
            matByName.mat_gc_glow.color.set(g);
            setDayEmissive(matByName.mat_gc_glow, g, 0.35);
            setNightEmissive(matByName.mat_gc_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.072 * S], [0.024 * S, -0.068 * S],
        [0.036 * S, 0.012 * S], [0.028 * S, 0.088 * S],
        [-0.030 * S, 0.088 * S], [-0.036 * S, 0.008 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('cannon_pistol_grip', gripGeo, matRubber));
    gripMesh.rotation.x = 0.16;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.062 * S, 0.006 * S, 2, 2.4));
    const gripCap = makeMesh('cannon_grip_pommel', gripCapGeo, matFrame);
    gripCap.position.set(0, -0.072 * S, -0.012 * S);
    gripCap.rotation.x = 0.16;
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.018 * S], [0.088 * S, 0.018 * S], [0.096 * S, 0.082 * S],
        [0.080 * S, 0.082 * S], [0.074 * S, 0.034 * S], [0.018 * S, 0.034 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('cannon_trigger_guard', tgGeo, matFrame);
    animGroup.add(triggerGuard);
    tgGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.044 * S], [0.056 * S, 0.042 * S], [0.052 * S, 0.078 * S], [0.038 * S, 0.078 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('cannon_trigger', trigGeo, matBrass);
    animGroup.add(triggerMesh);
    trigGeo.dispose();

    // 2. Main Receiver Housing, Top Bridge & Drum Yoke
    const rearRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, 0.155 * S, 0.215 * S, 0.016 * S, 2, 2.5));
    const rearRec = markNamedPart(makeMesh('cannon_receiver_rear', rearRecGeo, matBody));
    rearRec.position.set(0, L.drumY + 0.012 * S, -0.025 * S);
    animGroup.add(rearRec);
    rearRecGeo.dispose();

    const lowerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.042 * S, 0.340 * S, 0.010 * S, 2, 2.4));
    const lowerSpine = makeMesh('cannon_receiver_spine', lowerSpineGeo, matFrame);
    lowerSpine.position.set(0, 0.082 * S, 0.088 * S);
    animGroup.add(lowerSpine);
    lowerSpineGeo.dispose();

    const drumShaftGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, L.drumLen + 0.06 * S], [0, L.drumLen + 0.06 * S]
    ], 12);
    const drumShaft = makeMesh('cannon_drum_axle', drumShaftGeo, matFrame);
    drumShaft.rotation.x = Math.PI * 0.5;
    drumShaft.position.set(0, L.drumY, L.drumZ - L.drumLen * 0.5 - 0.03 * S);
    animGroup.add(drumShaft);
    drumShaftGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.050 * S, 0.395 * S, 0.012 * S, 2, 2.5));
    const topBridge = markNamedPart(makeMesh('cannon_top_bridge', bridgeGeo, matFrame));
    topBridge.position.set(0, L.bridgeTopY - 0.025 * S, 0.072 * S);
    animGroup.add(topBridge);
    bridgeGeo.dispose();

    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.14, L.rDrum * 1.48, 0.064 * S, 0.014 * S, 2, 2.5));
    const frontTrunnion = markNamedPart(makeMesh('cannon_front_trunnion', trunnionGeo, matBody));
    frontTrunnion.position.set(0, L.drumY + L.rChamberRing * 0.58, L.barrelStartZ - 0.012 * S);
    animGroup.add(frontTrunnion);
    trunnionGeo.dispose();

    const rearRecoilPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.12, L.rDrum * 1.44, 0.044 * S, 0.012 * S, 2, 2.5));
    const rearRecoilPlate = makeMesh('cannon_breech_shield', rearRecoilPlateGeo, matFrame);
    rearRecoilPlate.position.set(0, L.drumY + L.rChamberRing * 0.52, L.drumZ - L.drumLen * 0.5 - 0.022 * S);
    animGroup.add(rearRecoilPlate);
    rearRecoilPlateGeo.dispose();

    // Side tactical loading gate latch (+X) & recessed vent panel (-X)
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.048 * S, 0.088 * S, 0.005 * S, 2, 2.4));
    const latchMesh = makeMesh('cannon_breech_latch', latchGeo, matBrass);
    latchMesh.position.set(-L.recW * 0.5 - 0.006 * S, L.drumY + 0.025 * S, -0.022 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    const ventGeo = makeRecessedPanel(0.018 * S, 0.068 * S, 0.112 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const ventPanel = makeMesh('cannon_side_vent', ventGeo, matFrame);
    ventPanel.position.set(L.recW * 0.5 + 0.004 * S, L.drumY - 0.012 * S, -0.032 * S);
    animGroup.add(ventPanel);
    ventGeo.dispose();

    // Chunky receiver rivets
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.095, 0.025]) {
            const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.5 + 0.002 * S), L.drumY + 0.058 * S, rz * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 512px Receiver Tactical Stencil Decal on left flank (+X)
    const stencilMat = makeCanvasDecal('mat_gc_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MGL-40', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('6x 40MM HE', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('cannon_receiver_stencil', rearRec, stencilMat, [0.115 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.012 * S, 0.022 * S], parent: animGroup
    });

    // 3. Heavy Collapsible Shoulder Stock (-Z behind grip)
    const stockTubeUpper = makeStrutBetween('cannon_stock_rail_top',
        [0, L.drumY + 0.052 * S, -0.115 * S], [0, L.drumY + 0.052 * S, L.stockEndZ + 0.025 * S],
        0.016 * S, matBarrel, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    markNamedPart(stockTubeUpper);
    makeStrutBetween('cannon_stock_rail_bot',
        [0, L.drumY - 0.036 * S, -0.115 * S], [0, L.drumY - 0.018 * S, L.stockEndZ + 0.025 * S],
        0.013 * S, matFrame, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.135 * S, 0.014 * S, 2, 2.5));
    const cheekRest = makeMesh('cannon_stock_cheek', cheekGeo, matBody);
    cheekRest.position.set(0, L.drumY + 0.068 * S, -0.215 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.075 * S], [0.016 * S, -0.068 * S],
        [0.022 * S, 0.072 * S], [-0.026 * S, 0.078 * S]
    ], 0.064 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    const buttPad = markNamedPart(makeMesh('cannon_stock_buttpad', buttGeo, matRubber));
    buttPad.position.set(0, L.drumY + 0.012 * S, L.stockEndZ);
    animGroup.add(buttPad);
    buttGeo.dispose();

    // 4. Revolving 6-Chamber Grenade Drum (drum_pivot)
    const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'ammo_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const drumCoreGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5], [L.rDrum * 0.56, -L.drumLen * 0.5],
        [L.rDrum * 0.62, -L.drumLen * 0.44], [L.rDrum * 0.62, L.drumLen * 0.44],
        [L.rDrum * 0.56, L.drumLen * 0.5], [0, L.drumLen * 0.5]
    ], 18);
    const drumCore = makeMesh('cannon_drum_hub', drumCoreGeo, matFrame);
    drumCore.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumCore);
    drumCoreGeo.dispose();

    const drumRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rDrum * 0.96, -0.012 * S], [L.rDrum, -0.004 * S],
        [L.rDrum, 0.004 * S], [L.rDrum * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 20);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`cannon_drum_flange_${sz > 0 ? 'f' : 'b'}`, drumRingGeo, matBody);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(0, 0, sz * (L.drumLen * 0.42));
        drumPivot.add(cap);
    }
    drumRingGeo.dispose();

    const tubeGeo = makeLatheProfile([
        [0, -L.drumLen * 0.48], [L.rShell * 1.18, -L.drumLen * 0.48],
        [L.rShell * 1.24, -L.drumLen * 0.42], [L.rShell * 1.24, L.drumLen * 0.42],
        [L.rShell * 1.18, L.drumLen * 0.48], [0, L.drumLen * 0.48]
    ], 12);
    const casingGeo = makeLatheProfile([
        [0, -L.drumLen * 0.49], [L.rShell * 0.96, -L.drumLen * 0.49],
        [L.rShell * 0.96, L.drumLen * 0.06], [0, L.drumLen * 0.06]
    ], 10);
    const warheadGeo = makeLatheProfile([
        [0, L.drumLen * 0.04], [L.rShell * 0.92, L.drumLen * 0.04],
        [L.rShell * 0.86, L.drumLen * 0.28], [L.rShell * 0.52, L.drumLen * 0.44],
        [0, L.drumLen * 0.51]
    ], 10);

    for (let i = 0; i < 6; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI) / 3;
        const cx = Math.cos(ang) * L.rChamberRing;
        const cy = Math.sin(ang) * L.rChamberRing;

        const chamberTube = makeMesh(`drum_chamber_${i + 1}`, tubeGeo, matBody);
        chamberTube.rotation.x = Math.PI * 0.5;
        chamberTube.position.set(cx, cy, 0);
        drumPivot.add(chamberTube);

        const casing = makeMesh(`drum_shell_case_${i + 1}`, casingGeo, matBrass);
        casing.rotation.x = Math.PI * 0.5;
        casing.position.set(cx, cy, 0);
        drumPivot.add(casing);

        const warhead = makeMesh(`drum_shell_tip_${i + 1}`, warheadGeo, matWarhead);
        warhead.rotation.x = Math.PI * 0.5;
        warhead.position.set(cx, cy, 0);
        drumPivot.add(warhead);
    }
    tubeGeo.dispose();
    casingGeo.dispose();
    warheadGeo.dispose();

    // 5. Recoil Slide Assembly (-Z prismatic_slide): Heavy Barrel, Vented Shroud & Muzzle Brake
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rBarrelOuter * 1.18, -0.025 * S], [L.rBarrelOuter * 1.18, 0.04 * S],
        [L.rBarrelOuter, 0.055 * S], [L.rBarrelOuter * 0.96, L.barrelLen],
        [L.rBarrelBore, L.barrelLen], [L.rBarrelBore, L.barrelLen - 0.065 * S], [0, L.barrelLen - 0.065 * S]
    ], 18);
    const barrelMesh = markNamedPart(makeMesh('cannon_heavy_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const shroudLen = L.barrelLen * 0.72;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.094 * S, shroudLen, 0.016 * S, 2, 2.5));
    const shroudMesh = markNamedPart(makeMesh('cannon_handguard_shroud', shroudGeo, matBody));
    shroudMesh.position.set(0, -0.010 * S, shroudLen * 0.5 + 0.01 * S);
    recoilPivot.add(shroudMesh);
    shroudGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`cannon_cooling_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(0, -0.010 * S, 0.06 * S + r * (shroudLen * 0.30));
        recoilPivot.add(rib);
    }
    ribGeo.dispose();

    const brakeGeo = makeLatheProfile([
        [0, 0], [L.rBarrelOuter * 1.28, 0], [L.rBarrelOuter * 1.38, 0.016 * S],
        [L.rBarrelOuter * 1.38, L.brakeLen - 0.012 * S], [L.rBarrelOuter * 1.24, L.brakeLen],
        [L.rBarrelBore * 1.05, L.brakeLen], [L.rBarrelBore * 1.05, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const muzzleBrake = markNamedPart(makeMesh('cannon_muzzle_brake', brakeGeo, matFrame));
    muzzleBrake.rotation.x = Math.PI * 0.5;
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.008 * S);
    recoilPivot.add(muzzleBrake);
    brakeGeo.dispose();

    const brakeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelOuter * 2.95, L.rBarrelOuter * 1.15, 0.022 * S, 0.005 * S, 2, 2.4));
    const brakeCollar = makeMesh('cannon_brake_baffle', brakeCollarGeo, matBrass);
    brakeCollar.position.set(0, 0, L.barrelLen + L.brakeLen * 0.48);
    recoilPivot.add(brakeCollar);
    brakeCollarGeo.dispose();

    // Front Iron Sight Post (strictly above bore, behind muzzleZ)
    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.005 * S, 2, 2.4));
    const frontSight = makeMesh('cannon_front_sight', frontSightGeo, matFrame);
    frontSight.position.set(0, L.rBarrelOuter + 0.018 * S, L.barrelLen - 0.028 * S);
    recoilPivot.add(frontSight);
    frontSightGeo.dispose();

    const frontDotGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const frontDot = makeMesh('cannon_front_tritium', frontDotGeo, matGlow, false);
    frontDot.position.set(0, L.rBarrelOuter + 0.030 * S, L.barrelLen - 0.040 * S);
    recoilPivot.add(frontDot);
    frontDotGeo.dispose();

    // 6. Forward Tactical Foregrip (under handguard, aligns with grip_offhand)
    const foreRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.120 * S, 0.005 * S, 2, 2.4));
    const foreRail = makeMesh('cannon_under_rail', foreRailGeo, matFrame);
    foreRail.position.set(0, L.barrelY - 0.062 * S, L.foregripZ);
    animGroup.add(foreRail);
    foreRailGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, -0.058 * S], [0.024 * S, -0.058 * S], [0.026 * S, -0.045 * S],
        [0.021 * S, 0], [0.024 * S, 0.048 * S], [0.028 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const foreGrip = markNamedPart(makeMesh('cannon_foregrip', foreGripGeo, matRubber));
    foreGrip.position.set(0, L.foregripY, L.foregripZ);
    foreGrip.rotation.x = -0.14;
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    const foreCapGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const foreCap = makeMesh('cannon_foregrip_cap', foreCapGeo, matBrass);
    foreCap.position.set(0, L.foregripY - 0.062 * S, L.foregripZ + 0.008 * S);
    foreCap.rotation.x = -0.14;
    animGroup.add(foreCap);
    foreCapGeo.dispose();

    // 7. Localized Charge Energy Core (core_pivot) on Rear Top Bridge
    const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.064 * S, 0.006 * S, 2, 2.4));
    const coreBezel = makeMesh('cannon_core_bezel', coreBezelGeo, matFrame);
    coreBezel.position.set(0, L.bridgeTopY + 0.008 * S, -0.072 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bridgeTopY + 0.028 * S, -0.072 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('cannon_charge_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    // 8. Optional Reflex Sight & Rangefinder Pod (structure knob: hasReflexSight)
    if (hasReflexSight) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.165 * S, 0.004 * S, 2, 2.4));
        const topRail = makeMesh('cannon_optic_rail', railGeo, matBarrel);
        topRail.position.set(0, L.bridgeTopY + 0.006 * S, 0.078 * S);
        animGroup.add(topRail);
        railGeo.dispose();

        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, 0.098 * S, 0.006 * S, 2, 2.4));
        const opticBase = markNamedPart(makeMesh('cannon_reflex_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.bridgeTopY + 0.026 * S, 0.078 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, 0], [-0.032 * S, 0.052 * S], [-0.018 * S, 0.066 * S],
            [0.018 * S, 0.066 * S], [0.032 * S, 0.052 * S], [0.032 * S, 0],
            [0.022 * S, 0], [0.022 * S, 0.048 * S], [0.012 * S, 0.056 * S],
            [-0.012 * S, 0.056 * S], [-0.022 * S, 0.048 * S], [-0.022 * S, 0]
        ], 0.078 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const opticHood = makeMesh('cannon_reflex_hood', hoodGeo, matBody);
        opticHood.position.set(0, L.bridgeTopY + 0.036 * S, 0.078 * S);
        animGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.042 * S, 0.044 * S, 0.008 * S, 0.003 * S, 2, 2.2);
        const opticLens = makeMesh('cannon_reflex_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.bridgeTopY + 0.064 * S, 0.088 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        // Asymmetric Left-Side Ballistic Rangefinder Pod + 256px Glowing Ammo Display
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.092 * S, 0.008 * S, 2, 2.4));
        const podMesh = markNamedPart(makeMesh('cannon_rangefinder_pod', podGeo, matFrame));
        podMesh.position.set(L.recW * 0.5 + 0.018 * S, L.bridgeTopY - 0.012 * S, 0.078 * S);
        animGroup.add(podMesh);
        podGeo.dispose();

        const hudMat = makeCanvasDecal('mat_gc_ammo_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 64px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('06/06', w * 0.5, h * 0.56, w - 36);
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('RNG 120M', w * 0.5, h * 0.86, w - 36);
        }, {
            width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.40,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('cannon_ammo_hud_screen', podMesh, hudMat, [0.068 * S, 0.036 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + L.brakeLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.bridgeTopY + (hasReflexSight ? 0.104 : 0.012) * S, 0.078 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([rearRec, frontTrunnion, buttPad], { name: 'col_cannon_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(drumPivot, { name: 'col_cannon_drum', type: 'capsule', axis: 'z', parentNode: drumPivot, layer: 'equipment' });
    addAutoCollider(recoilPivot, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}