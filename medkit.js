// Asset: medkit | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Tactical field medkit pickup with articulated lid, recessed supply tray, 3D cross emblem, and optional side bio-stim holster.

export const meta = {
    id: 'medkit',
    name: 'Tactical Field Medkit',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'health_restore', 'openable_case'],
    sceneTags: ['medkit', 'first_aid', 'health', 'pickup', 'medical', 'powerup', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_white', options: ['rescue_white', 'trauma_red', 'field_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        hasSidePouchesAndAmpoule: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Field Medkit',
            values: { colorway: 'rescue_white', accentColor: '', caseWidth: 0.44, hasSidePouchesAndAmpoule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Kit',
            values: { colorway: 'rescue_white', accentColor: '', caseWidth: 0.36, hasSidePouchesAndAmpoule: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Trauma Case',
            values: { colorway: 'trauma_red', accentColor: '', caseWidth: 0.54, hasSidePouchesAndAmpoule: true, openAmount: 0.0, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Open Night Triage',
            values: { colorway: 'rescue_white', accentColor: '#00E5FF', caseWidth: 0.46, hasSidePouchesAndAmpoule: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Olive Hardcase',
            values: { colorway: 'field_olive', accentColor: '#FF9E2C', caseWidth: 0.48, hasSidePouchesAndAmpoule: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nano_stim_injector', 'bandage_roll_pack', 'shield_battery_cell', 'emergency_defib_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_white', 'trauma_red', 'field_olive'], 'rescue_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseWidth = clamp(options.caseWidth, 0.36, 0.54, 0.44);
    const hasSidePouchesAndAmpoule = options.hasSidePouchesAndAmpoule !== undefined ? Boolean(options.hasSidePouchesAndAmpoule) : true;
    const openAmount = clamp(options.openAmount, 0.0, 0.85, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, caseWidth, hasSidePouchesAndAmpoule, openAmount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rescue_white: { shell: '#EEF3F7', trim: '#3A414A', cross: '#D63646', pouch: '#4B5563', metal: '#B8C4D0', glow: '#22E58A' },
        trauma_red: { shell: '#C93B4B', trim: '#2E333B', cross: '#FFF6E5', pouch: '#5A3A22', metal: '#C4CDD6', glow: '#00E5FF' },
        field_olive: { shell: '#4E6348', trim: '#2E333B', cross: '#E8E2D0', pouch: '#5A4A32', metal: '#9AA4AE', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const caseW = caseWidth * S;
    const caseD = 0.31 * S;
    const footLift = 0.012 * S;
    const baseH = 0.126 * S;
    const lidH = 0.072 * S;
    const wallT = 0.024 * S;
    const recessD = 0.088 * S;
    const baseCenterY = footLift + baseH * 0.5;
    const baseTopY = footLift + baseH;
    const trayFloorY = baseTopY - recessD;
    const innerW = caseW - wallT * 2;
    const innerD = caseD - wallT * 2;
    const totalH = baseTopY + lidH;

    const L = strictLayout({
        S, caseW, caseD, footLift, baseH, lidH, wallT, recessD,
        baseCenterY, baseTopY, trayFloorY, innerW, innerD, totalH,
        hasSidePouchesAndAmpoule, openAmount,
        rHinge: 0.013 * S, rHandle: 0.014 * S, rBandage: 0.030 * S, rVial: 0.022 * S, rAmpoule: 0.024 * S
    });

    const matShell = makeMat('mat_case_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.04,
        microKind: 'panel_lines', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCross = makeMat('mat_cross_emblem', 'cloth_accent', {
        color: pal.cross, roughness: 0.36, metalness: 0.04
    });
    const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
        color: '#34414E', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPouch = makeMat('mat_side_pouch', 'cloth_accent', {
        color: pal.pouch, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matGauze = makeMat('mat_sterile_gauze', 'organic_skin', {
        color: '#F5EFE2', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTopSpecDecal = makeCanvasDecal('mat_medkit_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262C34';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D63646';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF3F7';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FIRST AID · MK-IV', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#9AA8B6';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('STERILE TRAUMA RESPONSE', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 160, roughness: 0.35, metalness: 0.05 });

    const matRearPlateDecal = makeCanvasDecal('mat_medkit_rear_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E343D';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#9AA4AE';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#EEF3F7';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT: MED-04A', 30, 58, w - 60);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SEALED · ISO-9001', 30, 102, w - 60);
        for (let i = 0; i < 14; i++) {
            ctx.fillStyle = '#EEF3F7';
            ctx.fillRect(30 + i * 24, 120, i % 3 === 0 ? 12 : 6, 36);
        }
    }, { width: 384, height: 180, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.trim);
        if (matByName.mat_cross_emblem) matByName.mat_cross_emblem.color.set(p.cross);
        if (matByName.mat_side_pouch) matByName.mat_side_pouch.color.set(p.pouch);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_status_glow, g, 1.45);
        }
    });

    // ---- 1. Lower Recessed Case Body & Corner Bumpers ----
    const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.caseW, L.baseH, L.caseD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+y' }
    ));
    const baseMesh = markNamedPart(makeMesh('medkit_base_shell', baseGeo, matShell));
    baseMesh.position.set(0, L.baseCenterY, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const gasketGeo = makeRoundedBox(L.caseW - 0.014 * S, 0.012 * S, L.caseD - 0.014 * S, 0.005 * S, 2, 2.4);
    const gasketMesh = makeMesh('medkit_seal_gasket', gasketGeo, matTrim);
    gasketMesh.position.set(0, L.baseTopY - 0.002 * S, 0);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const linerGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.010 * S, L.innerD - 0.006 * S, 0.003 * S, 1, 2.2);
    const linerMesh = makeMesh('medkit_tray_liner', linerGeo, matLiner);
    linerMesh.position.set(0, L.trayFloorY + 0.003 * S, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.064 * S, 0.014 * S, 2, 2.4));
    for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const b = makeMesh(`medkit_corner_bumper_${idx}`, bumperGeo, matTrim);
        b.position.set(sx * (L.caseW * 0.5 - 0.022 * S), 0.024 * S, sz * (L.caseD * 0.5 - 0.022 * S));
        animGroup.add(b);
    }
    bumperGeo.dispose();

    // ---- 2. Interior Medical Supplies (Non-Overlapping inside Recessed Cavity) ----
    const dividerGeo = makeRoundedBox(0.012 * S, L.recessD * 0.68, L.innerD - 0.016 * S, 0.003 * S, 1, 2.2);
    const dividerMesh = makeMesh('medkit_tray_divider', dividerGeo, matTrim);
    dividerMesh.position.set(L.innerW * 0.06, L.trayFloorY + L.recessD * 0.34, 0);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    const bandageGeo = makeLatheProfile([
        [0, 0], [L.rBandage, 0], [L.rBandage, 0.062 * S], [0, 0.062 * S]
    ], 14);
    for (const [bi, bx, bz] of [[1, -L.innerW * 0.24, -L.innerD * 0.22], [2, -L.innerW * 0.24, L.innerD * 0.20]]) {
        const roll = makeMesh(`medkit_bandage_roll_${bi}`, bandageGeo, matGauze);
        roll.position.set(bx, L.trayFloorY + 0.006 * S, bz);
        animGroup.add(roll);
    }
    bandageGeo.dispose();

    const padGeo = makeRoundedBox(L.innerW * 0.36, 0.044 * S, L.innerD * 0.42, 0.008 * S, 2, 2.3);
    const padMesh = makeMesh('medkit_trauma_pad_pack', padGeo, matGauze);
    padMesh.position.set(L.innerW * 0.28, L.trayFloorY + 0.026 * S, -L.innerD * 0.20);
    animGroup.add(padMesh);
    padGeo.dispose();

    const padCrossGeo = makeRoundedBox(0.042 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    const padCrossA = makeMesh('medkit_pad_cross_h', padCrossGeo, matCross);
    padCrossA.position.set(L.innerW * 0.28, L.trayFloorY + 0.049 * S, -L.innerD * 0.20);
    animGroup.add(padCrossA);
    const padCrossB = makeMesh('medkit_pad_cross_v', padCrossGeo, matCross);
    padCrossB.position.set(L.innerW * 0.28, L.trayFloorY + 0.050 * S, -L.innerD * 0.20);
    padCrossB.rotation.y = Math.PI * 0.5;
    animGroup.add(padCrossB);
    padCrossGeo.dispose();

    // Inner Bio-Stim Vial (lying flat inside right-front compartment)
    const vialGroup = new THREE.Group();
    vialGroup.name = 'medkit_inner_vial_group';
    vialGroup.position.set(L.innerW * 0.27, L.trayFloorY + L.rVial + 0.006 * S, L.innerD * 0.22);
    vialGroup.rotation.z = -Math.PI * 0.5;
    animGroup.add(vialGroup);

    const innerVialLen = Math.min(L.innerW * 0.34, 0.115 * S);
    const vialGlassGeo = makeLatheProfile([
        [0, -innerVialLen * 0.5], [L.rVial, -innerVialLen * 0.46],
        [L.rVial, innerVialLen * 0.32], [L.rVial * 0.72, innerVialLen * 0.44], [0, innerVialLen * 0.44]
    ], 14);
    vialGroup.add(makeMesh('medkit_inner_vial_glass', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();

    const vialLiqGeo = makeLatheProfile([
        [0, -innerVialLen * 0.38], [L.rVial * 0.80, -innerVialLen * 0.36],
        [L.rVial * 0.80, innerVialLen * 0.24], [0, innerVialLen * 0.24]
    ], 12);
    vialGroup.add(makeMesh('medkit_inner_vial_serum', vialLiqGeo, matGlow, false));
    vialLiqGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, innerVialLen * 0.30], [L.rVial * 0.92, innerVialLen * 0.30],
        [L.rVial * 0.92, innerVialLen * 0.50], [0, innerVialLen * 0.50]
    ], 12);
    vialGroup.add(makeMesh('medkit_inner_vial_cap', vialCapGeo, matMetal));
    vialCapGeo.dispose();

    // ---- 3. Front Carry Handle, Latches, & Core Energy Status Bar ----
    const handlePts = [
        [-0.088 * S, L.baseCenterY, L.caseD * 0.5 - 0.008 * S],
        [-0.082 * S, L.baseCenterY, L.caseD * 0.5 + 0.056 * S],
        [0, L.baseCenterY, L.caseD * 0.5 + 0.062 * S],
        [0.082 * S, L.baseCenterY, L.caseD * 0.5 + 0.056 * S],
        [0.088 * S, L.baseCenterY, L.caseD * 0.5 - 0.008 * S]
    ];
    const handleArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, L.rHandle * 0.78, 16, 10, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('medkit_carry_handle', handleArchGeo, matMetal)));
    handleArchGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.030 * S, 0.011 * S, 2, 2.4));
    const gripMesh = makeMesh('medkit_handle_grip', gripGeo, matTrim);
    gripMesh.position.set(0, L.baseCenterY, L.caseD * 0.5 + 0.060 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    const latchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.3));
    for (const [li, sx] of [[1, -1], [2, 1]]) {
        const lx = sx * (L.caseW * 0.32);
        const lb = markNamedPart(makeMesh(`medkit_front_latch_${li}`, latchBodyGeo, matMetal));
        lb.position.set(lx, L.baseTopY - 0.006 * S, L.caseD * 0.5 + 0.007 * S);
        animGroup.add(lb);
        const lc = makeMesh(`medkit_latch_clasp_${li}`, latchClaspGeo, matTrim);
        lc.position.set(lx, L.baseTopY - 0.020 * S, L.caseD * 0.5 + 0.017 * S);
        animGroup.add(lc);
    }
    latchBodyGeo.dispose();
    latchClaspGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY - 0.022 * S, L.caseD * 0.5 + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const ledBezelGeo = makeRoundedBox(0.094 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.3);
    corePivot.add(makeMesh('medkit_status_bezel', ledBezelGeo, matTrim));
    ledBezelGeo.dispose();
    const ledBarGeo = makeRoundedBox(0.074 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const ledBar = markNamedPart(makeMesh('medkit_status_led', ledBarGeo, matGlow, false));
    ledBar.position.set(0, 0, 0.005 * S);
    corePivot.add(ledBar);
    ledBarGeo.dispose();

    // ---- 4. Rear Barrel Hinges & Back-3/4 Industrial Detail ----
    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]
    ], 12));
    for (const [hi, sx] of [[1, -1], [2, 1]]) {
        const hm = markNamedPart(makeMesh(`medkit_rear_hinge_${hi}`, hingeGeo, matMetal));
        hm.rotation.z = Math.PI * 0.5;
        hm.position.set(sx * (L.caseW * 0.30), L.baseTopY, -L.caseD * 0.5 - 0.004 * S);
        animGroup.add(hm);
    }
    hingeGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.022 * S, L.baseH * 0.68, 0.014 * S, 0.004 * S, 1, 2.3);
    for (const [ri, sx] of [[1, -1], [2, 1]]) {
        const rib = makeMesh(`medkit_rear_rib_${ri}`, rearRibGeo, matTrim);
        rib.position.set(sx * (L.caseW * 0.32), L.baseCenterY, -L.caseD * 0.5 - 0.003 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    mountSurfaceDecal('medkit_rear_serial_decal', baseMesh, matRearPlateDecal, [0.145 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0], parent: animGroup
    });

    // ---- 5. Articulated Upper Lid & 3D Hero Medical Cross ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.baseTopY, -L.caseD * 0.5 + 0.010 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', [-openAmount * (Math.PI * 0.52), 0, 0]);

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.caseW - 0.004 * S, L.lidH, L.caseD - 0.004 * S, 0.016 * S, 2, 2.4, 0.94
    ));
    const lidMesh = markNamedPart(makeMesh('medkit_upper_lid', lidGeo, matShell));
    lidMesh.position.set(0, L.lidH * 0.5 + 0.004 * S, L.caseD * 0.5 - 0.010 * S);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const lidTopY = L.lidH + 0.004 * S;
    const lidCenterZ = L.caseD * 0.5 - 0.010 * S;

    const badgePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.014 * S, 0.168 * S, 0.022 * S, 2, 2.5));
    const badgePlinth = makeMesh('medkit_cross_plinth', badgePlinthGeo, matTrim);
    badgePlinth.position.set(0, lidTopY + 0.003 * S, lidCenterZ - 0.012 * S);
    lidOffset.add(badgePlinth);
    badgePlinthGeo.dispose();

    const crossArmW = 0.118 * S;
    const crossArmThick = 0.038 * S;
    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmW, 0.018 * S, crossArmThick, 0.006 * S, 2, 2.4));
    const crossH = markNamedPart(makeMesh('medkit_hero_cross_h', crossHGeo, matCross));
    crossH.position.set(0, lidTopY + 0.012 * S, lidCenterZ - 0.012 * S);
    lidOffset.add(crossH);
    crossHGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossArmThick - 0.003 * S, 0.020 * S, crossArmW, 0.006 * S, 2, 2.4));
    const crossV = markNamedPart(makeMesh('medkit_hero_cross_v', crossVGeo, matCross));
    crossV.position.set(0, lidTopY + 0.013 * S, lidCenterZ - 0.012 * S);
    lidOffset.add(crossV);
    crossVGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.010 * S, 8);
    for (const [ri, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const rv = makeMesh(`medkit_lid_rivet_${ri}`, rivetGeo, matMetal);
        rv.position.set(sx * (L.caseW * 0.38), lidTopY + 0.003 * S, lidCenterZ + sz * (L.caseD * 0.36));
        lidOffset.add(rv);
    }
    rivetGeo.dispose();

    const sideRibGeo = makeRoundedBox(0.026 * S, 0.012 * S, L.caseD * 0.62, 0.005 * S, 1, 2.3);
    for (const [si, sx] of [[1, -1], [2, 1]]) {
        const srib = makeMesh(`medkit_lid_rib_${si}`, sideRibGeo, matTrim);
        srib.position.set(sx * (L.caseW * 0.33), lidTopY + 0.002 * S, lidCenterZ);
        lidOffset.add(srib);
    }
    sideRibGeo.dispose();

    mountSurfaceDecal('medkit_lid_spec_decal', lidMesh, matTopSpecDecal, [0.165 * S, 0.048 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -L.caseD * 0.35], parent: lidOffset
    });

    // ---- 6. Optional Structure: Side Bio-Stim Ampoule (+X) & Utility Pouch (-X) ----
    if (L.hasSidePouchesAndAmpoule) {
        const ampX = L.caseW * 0.5 + L.rAmpoule + 0.006 * S;
        const ampY = L.baseCenterY + 0.004 * S;

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.3));
        for (const [bi, bz] of [[1, -0.052 * S], [2, 0.052 * S]]) {
            const br = makeMesh(`medkit_ampoule_clamp_${bi}`, bracketGeo, matMetal);
            br.position.set(L.caseW * 0.5 + 0.014 * S, ampY, bz);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const ampGroup = new THREE.Group();
        ampGroup.name = 'medkit_side_ampoule_group';
        ampGroup.position.set(ampX, ampY, 0);
        ampGroup.rotation.x = Math.PI * 0.5;
        animGroup.add(ampGroup);

        const ampGlassGeo = makeLatheProfile([
            [0, -0.078 * S], [L.rAmpoule, -0.074 * S], [L.rAmpoule, 0.068 * S], [0, 0.072 * S]
        ], 14);
        ampGroup.add(markNamedPart(makeMesh('medkit_side_ampoule_glass', ampGlassGeo, matGlass, false)));
        ampGlassGeo.dispose();

        const ampLiqGeo = makeLatheProfile([
            [0, -0.064 * S], [L.rAmpoule * 0.80, -0.062 * S], [L.rAmpoule * 0.80, 0.054 * S], [0, 0.056 * S]
        ], 12);
        ampGroup.add(makeMesh('medkit_side_ampoule_serum', ampLiqGeo, matGlow, false));
        ampLiqGeo.dispose();

        const ampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.092 * S], [L.rAmpoule * 1.12, -0.092 * S], [L.rAmpoule * 1.12, -0.068 * S], [0, -0.068 * S]
        ], 12));
        ampGroup.add(makeMesh('medkit_side_ampoule_cap_bot', ampCapGeo, matMetal));
        const ampCapTop = makeMesh('medkit_side_ampoule_cap_top', ampCapGeo, matMetal);
        ampCapTop.rotation.x = Math.PI;
        ampGroup.add(ampCapTop);
        ampCapGeo.dispose();

        // Left-side trauma utility pouch (-X)
        const pouchW = 0.052 * S;
        const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(pouchW, 0.094 * S, 0.168 * S, 0.014 * S, 2, 2.35));
        const pouchMesh = markNamedPart(makeMesh('medkit_side_pouch', pouchGeo, matPouch));
        pouchMesh.position.set(-L.caseW * 0.5 - pouchW * 0.42, L.baseCenterY + 0.004 * S, 0);
        animGroup.add(pouchMesh);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(pouchW + 0.008 * S, 0.028 * S, 0.174 * S, 0.008 * S, 2, 2.3);
        const flapMesh = makeMesh('medkit_side_pouch_flap', flapGeo, matTrim);
        flapMesh.position.set(-L.caseW * 0.5 - pouchW * 0.44, L.baseCenterY + 0.044 * S, 0);
        animGroup.add(flapMesh);
        flapGeo.dispose();

        const buckleGeo = makeRoundedBox(0.012 * S, 0.028 * S, 0.032 * S, 0.003 * S, 1, 2.2);
        const buckleMesh = makeMesh('medkit_side_pouch_buckle', buckleGeo, matMetal);
        buckleMesh.position.set(-L.caseW * 0.5 - pouchW * 0.92, L.baseCenterY + 0.024 * S, 0);
        animGroup.add(buckleMesh);
        buckleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_medkit_case', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}