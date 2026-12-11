// Asset: tactical_first_aid_kit | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical hardshell IFAK first aid kit with hinged lid, recessed trauma tray, med-stim & MOLLE gear.

export const meta = {
    id: 'tactical_first_aid_kit',
    name: 'Tactical First Aid Kit',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit', 'openable_container'],
    sceneTags: ['tactical', 'first_aid', 'medkit', 'ifak', 'medical', 'loot', 'pickup', 'military', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'field_olive', options: ['field_olive', 'rescue_white', 'trauma_red', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasMolleGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Olive IFAK',
            values: { colorway: 'field_olive', accentColor: '', caseThickness: 1.0, hasMolleGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Rescue Kit',
            values: { colorway: 'rescue_white', accentColor: '', caseThickness: 0.85, hasMolleGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Trauma Case',
            values: { colorway: 'trauma_red', accentColor: '', caseThickness: 1.2, hasMolleGear: true, openAmount: 0.25, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Beacon',
            values: { colorway: 'stealth_ops', accentColor: '#00E5FF', caseThickness: 1.05, hasMolleGear: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Field Triage',
            values: { colorway: 'rescue_white', accentColor: '#39FF88', caseThickness: 0.95, hasMolleGear: false, openAmount: 0.78, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_stim_injector', 'combat_supply_pack', 'emergency_flare_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal,
        makeOffsetGroup, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['field_olive', 'rescue_white', 'trauma_red', 'stealth_ops'], 'field_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.85, 1.25, 1.0);
    const hasMolleGear = options.hasMolleGear !== undefined ? Boolean(options.hasMolleGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasMolleGear, openAmount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        field_olive: {
            shell: '#4A5D46',
            bumper: '#2A2F33',
            strap: '#6E6248',
            cross: '#D9363E',
            crossPlate: '#ECE8DF',
            metal: '#5A636E',
            glow: '#39FF88'
        },
        rescue_white: {
            shell: '#E8EDF2',
            bumper: '#343B44',
            strap: '#B8323A',
            cross: '#D9363E',
            crossPlate: '#FFFFFF',
            metal: '#7C8794',
            glow: '#00E5FF'
        },
        trauma_red: {
            shell: '#B82E38',
            bumper: '#272B30',
            strap: '#3D434A',
            cross: '#F4F7FA',
            crossPlate: '#8E2028',
            metal: '#8A95A2',
            glow: '#FF9E2C'
        },
        stealth_ops: {
            shell: '#333942',
            bumper: '#1D2126',
            strap: '#48505A',
            cross: '#E04848',
            crossPlate: '#252A31',
            metal: '#646F7C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.field_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        caseW: 0.38 * S,
        caseD: 0.28 * S,
        footH: 0.012 * S,
        baseH: 0.104 * S * caseThickness,
        lidH: 0.056 * S * caseThickness,
        wallT: 0.022 * S,
        recessD: 0.072 * S * caseThickness,
        splitY: 0.012 * S + 0.104 * S * caseThickness,
        cavityFloorY: 0.012 * S + 0.104 * S * caseThickness - 0.072 * S * caseThickness,
        innerW: 0.38 * S - 0.044 * S,
        innerD: 0.28 * S - 0.044 * S,
        latchX: 0.115 * S,
        hingeX: 0.108 * S,
        handleHalfW: 0.072 * S,
        handleOutZ: 0.052 * S,
        rValve: 0.014 * S,
        rHinge: 0.011 * S,
        rGauze: 0.021 * S,
        rStim: 0.014 * S,
        rChem: 0.011 * S,
        openRad: openAmount * (102 * Math.PI / 180)
    });

    const matShell = makeMat('mat_medkit_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.56,
        metalness: 0.06,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'subtle'
    });
    const matBumper = makeMat('mat_medkit_bumper', 'secondary_trim', {
        color: pal.bumper,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matStrap = makeMat('mat_medkit_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGauze = makeMat('mat_medkit_gauze', 'cloth_accent', {
        color: '#F2EFE6',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_medkit_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCross = makeMat('mat_medkit_cross', 'secondary_trim', {
        color: pal.cross,
        roughness: 0.36,
        metalness: 0.08
    });
    const matCrossPlate = makeMat('mat_medkit_cross_plate', 'secondary_trim', {
        color: pal.crossPlate,
        roughness: 0.44,
        metalness: 0.06
    });
    const matFoil = makeMat('mat_medkit_foil', 'metal_hardware', {
        color: '#C7D1DA',
        roughness: 0.32,
        metalness: 0.48,
        hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_medkit_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_medkit_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_medkit_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 28, 0.78)';
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 16, w - 28, h - 32);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK // MED-04', 32, h * 0.42, w - 130);
        ctx.fillStyle = '#E04848';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TRAUMA RESPONSE KIT', 32, h * 0.72, w - 130);
        for (let i = 0; i < 10; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx.fillStyle = '#E8EDF2';
            ctx.fillRect(w - 102 + i * 8, 28, bw, h - 56);
        }
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.02, transparent: true });

    const matBackPlateDecal = makeCanvasDecal('mat_medkit_spec_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#8A95A2';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D8E0E8';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOT 2026-RX9 | IP67', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#9AA6B2';
        ctx.font = '20px monospace';
        ctx.fillText('INSPECT SEAL BEFORE USE', w * 0.5, h * 0.68, w - 36);
    }, { width: 384, height: 128, roughness: 0.50, metalness: 0.12, transparent: true });

    const matPadDecal = makeCanvasDecal('mat_medkit_pad_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D9363E';
        ctx.fillRect(8, 8, w - 16, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STERILE GAUZE', w * 0.5, 39, w - 32);
        ctx.fillStyle = '#24292F';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('10x10cm HEMOCLOT', w * 0.5, h * 0.62, w - 32);
        ctx.fillText('TEAR AT NOTCH', w * 0.5, h * 0.82, w - 32);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.02, transparent: true });

    const matTriageDecal = makeCanvasDecal('mat_medkit_triage_card', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#39FF88';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#39FF88';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('FIELD TRIAGE STEPS', 28, 50, w - 56);
        ctx.fillStyle = '#E6EDF3';
        ctx.font = '20px monospace';
        ctx.fillText('1. APPLY TOURNIQUET', 28, 92, w - 56);
        ctx.fillText('2. PACK TRAUMA PAD', 28, 126, w - 56);
        ctx.fillText('3. ADMINISTER STIM', 28, 160, w - 56);
    }, { width: 384, height: 192, roughness: 0.58, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.field_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_medkit_shell) matByName.mat_medkit_shell.color.set(p.shell);
        if (matByName.mat_medkit_bumper) matByName.mat_medkit_bumper.color.set(p.bumper);
        if (matByName.mat_medkit_strap) matByName.mat_medkit_strap.color.set(p.strap);
        if (matByName.mat_medkit_cross) matByName.mat_medkit_cross.color.set(p.cross);
        if (matByName.mat_medkit_cross_plate) matByName.mat_medkit_cross_plate.color.set(p.crossPlate);
        if (matByName.mat_medkit_metal) matByName.mat_medkit_metal.color.set(p.metal);
        if (matByName.mat_medkit_glow) {
            matByName.mat_medkit_glow.color.set(g);
            setDayEmissive(matByName.mat_medkit_glow, g, 0.35);
            setNightEmissive(matByName.mat_medkit_glow, g, 1.45);
        }
    });

    // ---- 1. Lower Recessed Hardshell Base & Feet ----
    const baseGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+y' })
    );
    const baseMesh = markNamedPart(makeMesh('medkit_base_shell', baseGeo, matShell));
    baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.046 * S, 0.005 * S, 1, 2.3);
    for (const [fi, sx, sz] of [
        [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
    ]) {
        const foot = makeMesh(`medkit_rubber_foot_${fi}`, footGeo, matBumper);
        foot.position.set(sx * (L.caseW * 0.5 - 0.046 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.caseD * 0.5 - 0.040 * S));
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Base corner rubberized bumpers (stepped +0.008*S outward to avoid coplanar clash)
    const baseCornerGeo = makeRoundedBox(0.048 * S, L.baseH * 0.72, 0.048 * S, 0.010 * S, 2, 2.35);
    for (const [ci, sx, sz] of [
        [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
    ]) {
        const bumper = makeMesh(`medkit_base_bumper_${ci}`, baseCornerGeo, matBumper);
        bumper.position.set(
            sx * (L.caseW * 0.5 - 0.016 * S),
            L.footH + L.baseH * 0.44,
            sz * (L.caseD * 0.5 - 0.016 * S)
        );
        animGroup.add(bumper);
    }
    baseCornerGeo.dispose();

    // Perimeter waterproof gasket bead along top rim of base
    const gasketGeo = makeRecessedPanel(
        L.caseW - 0.012 * S, 0.008 * S, L.caseD - 0.012 * S,
        0.010 * S, 0.008 * S, 0.002 * S, { upAxis: '+y', omitBack: true }
    );
    const gasketMesh = makeMesh('medkit_rim_gasket', gasketGeo, matBumper);
    gasketMesh.position.set(0, L.splitY + 0.001 * S, 0);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    // Front (+Z) Carry Handle, Pressure Valve, Latch Strikers & Bio-Status Core
    const handleBracketGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.024 * S, 0.004 * S, 1, 2.3);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const brk = makeMesh(`medkit_handle_bracket_${side}`, handleBracketGeo, matBumper);
        brk.position.set(sx * L.handleHalfW, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.006 * S);
        animGroup.add(brk);
    }
    handleBracketGeo.dispose();

    const handlePts = [
        [-L.handleHalfW, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.004 * S],
        [-L.handleHalfW, L.footH + L.baseH * 0.50, L.caseD * 0.5 + L.handleOutZ],
        [L.handleHalfW, L.footH + L.baseH * 0.50, L.caseD * 0.5 + L.handleOutZ],
        [L.handleHalfW, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.004 * S]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, 0.0085 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('medkit_carry_handle', handleBarGeo, matMetal)));
    handleBarGeo.dispose();

    const handleGripGeo = makeRoundedBox(L.handleHalfW * 1.18, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4);
    const handleGrip = makeMesh('medkit_handle_grip', handleGripGeo, matBumper);
    handleGrip.position.set(0, L.footH + L.baseH * 0.50, L.caseD * 0.5 + L.handleOutZ);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    // Pressure equalization valve on front-right lower wall
    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rValve, 0], [L.rValve, 0.010 * S], [L.rValve * 0.78, 0.015 * S], [0, 0.015 * S]
    ], 12));
    const valveMesh = makeMesh('medkit_pressure_valve', valveGeo, matMetal);
    valveMesh.rotation.x = Math.PI * 0.5;
    valveMesh.position.set(-L.caseW * 0.34, L.footH + L.baseH * 0.34, L.caseD * 0.5 - 0.003 * S);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    // Front bio-status LED indicator mounted on core_pivot (standard energy_core contract)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.caseW * 0.33, L.footH + L.baseH * 0.44, L.caseD * 0.5 + 0.005 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y']
    });
    const ledFrameGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.3);
    corePivot.add(makeMesh('medkit_status_housing', ledFrameGeo, matBumper));
    ledFrameGeo.dispose();

    const ledBarGeo = makeRoundedBox(0.030 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const ledBar = markNamedPart(makeMesh('medkit_status_led', ledBarGeo, matEmissive, false));
    ledBar.position.set(0, 0, 0.004 * S);
    corePivot.add(ledBar);
    ledBarGeo.dispose();

    // Lower front latch striker plates
    const strikerGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.3);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const striker = makeMesh(`medkit_latch_striker_${side}`, strikerGeo, matBumper);
        striker.position.set(sx * L.latchX, L.splitY - 0.020 * S, L.caseD * 0.5 + 0.004 * S);
        animGroup.add(striker);
    }
    strikerGeo.dispose();

    // Back (-Z) Hinges & Spec Plate (back_34 polish)
    const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rHinge, -0.024 * S], [L.rHinge, 0.024 * S], [0, 0.024 * S]
    ], 10));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const hinge = makeMesh(`medkit_rear_hinge_${side}`, hingeBarrelGeo, matMetal);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sx * L.hingeX, L.splitY, -L.caseD * 0.5 - 0.004 * S);
        animGroup.add(hinge);
    }
    hingeBarrelGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.014 * S, L.baseH * 0.64, 0.012 * S, 0.003 * S, 1, 2.3);
    for (const [ri, rx] of [[1, -0.042], [2, 0.042]]) {
        const rib = makeMesh(`medkit_rear_rib_${ri}`, rearRibGeo, matShell);
        rib.position.set(rx * S, L.footH + L.baseH * 0.46, -L.caseD * 0.5 - 0.003 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    mountSurfaceDecal('medkit_rear_spec_decal', baseMesh, matBackPlateDecal, [0.11 * S, 0.036 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.004 * S]
    });

    // ---- 2. Interior Recessed Trauma Tray (Zero-Clipping Partitioned Zones) ----
    const foamH = 0.010 * S;
    const foamGeo = makeRoundedBox(L.innerW - 0.008 * S, foamH, L.innerD - 0.008 * S, 0.002 * S, 1, 2.2);
    const foamMesh = makeMesh('medkit_tray_foam', foamGeo, matBumper);
    foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const trayTopY = L.cavityFloorY + foamH;
    const dividerGeo = makeRoundedBox(0.010 * S, L.recessD * 0.52, L.innerD - 0.016 * S, 0.002 * S, 1, 2.2);
    const divider = makeMesh('medkit_tray_divider', dividerGeo, matBumper);
    divider.position.set(0, trayTopY + L.recessD * 0.24, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    // Zone A (Left-Rear): Sterile Rolled Gauze Bandage
    const gauzeGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rGauze, -0.056 * S], [L.rGauze, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const gauzeMesh = markNamedPart(makeMesh('medkit_gauze_roll', gauzeGeo, matGauze));
    gauzeMesh.rotation.z = Math.PI * 0.5;
    gauzeMesh.position.set(-L.innerW * 0.26, trayTopY + L.rGauze - 0.002 * S, -L.innerD * 0.25);
    animGroup.add(gauzeMesh);
    gauzeGeo.dispose();

    const gauzeBandGeo = makeLatheProfile([
        [L.rGauze + 0.001 * S, -0.012 * S], [L.rGauze + 0.0025 * S, -0.012 * S],
        [L.rGauze + 0.0025 * S, 0.012 * S], [L.rGauze + 0.001 * S, 0.012 * S]
    ], 14);
    const gauzeBand = makeMesh('medkit_gauze_band', gauzeBandGeo, matCross);
    gauzeBand.rotation.z = Math.PI * 0.5;
    gauzeBand.position.copy(gauzeMesh.position);
    animGroup.add(gauzeBand);
    gauzeBandGeo.dispose();

    // Zone B (Left-Front): Sealed Foil Trauma Dressing Packet + Decal
    const padGeo = makeRoundedBox(0.116 * S, 0.018 * S, 0.074 * S, 0.004 * S, 1, 2.3);
    const padMesh = markNamedPart(makeMesh('medkit_trauma_pad', padGeo, matFoil));
    padMesh.position.set(-L.innerW * 0.26, trayTopY + 0.009 * S, L.innerD * 0.23);
    animGroup.add(padMesh);
    padGeo.dispose();

    mountSurfaceDecal('medkit_trauma_pad_decal', padMesh, matPadDecal, [0.092 * S, 0.058 * S], {
        face: '+y',
        surfaceOffset: 0.0035
    });

    // Zone C (Right-Rear): Med-Stim Auto-Injector (Outer Glass + Opaque Emissive Core)
    const stimZ = -L.innerD * 0.25;
    const stimX = L.innerW * 0.26;
    const stimY = trayTopY + L.rStim + 0.002 * S;

    const stimGlassGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rStim, -0.056 * S], [L.rStim, 0.044 * S], [L.rStim * 0.68, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const stimGlass = markNamedPart(makeMesh('medkit_stim_vial_glass', stimGlassGeo, matGlass, false));
    stimGlass.rotation.z = -Math.PI * 0.5;
    stimGlass.position.set(stimX, stimY, stimZ);
    animGroup.add(stimGlass);
    stimGlassGeo.dispose();

    const stimCoreGeo = makeLatheProfile([
        [0, -0.040 * S], [L.rStim * 0.76, -0.040 * S], [L.rStim * 0.76, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const stimCore = markNamedPart(makeMesh('medkit_stim_fluid_core', stimCoreGeo, matEmissive, false));
    stimCore.rotation.z = -Math.PI * 0.5;
    stimCore.position.set(stimX, stimY, stimZ);
    animGroup.add(stimCore);
    stimCoreGeo.dispose();

    const stimCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.040 * S], [L.rStim * 1.12, 0.040 * S], [L.rStim * 1.12, 0.062 * S], [0, 0.062 * S]
    ], 12));
    const stimCap = makeMesh('medkit_stim_cap', stimCapGeo, matMetal);
    stimCap.rotation.z = -Math.PI * 0.5;
    stimCap.position.set(stimX, stimY, stimZ);
    animGroup.add(stimCap);
    stimCapGeo.dispose();

    const stimPlungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.068 * S], [L.rStim * 1.08, -0.068 * S], [L.rStim * 1.08, -0.044 * S], [0, -0.044 * S]
    ], 12));
    const stimPlunger = makeMesh('medkit_stim_plunger', stimPlungerGeo, matCross);
    stimPlunger.rotation.z = -Math.PI * 0.5;
    stimPlunger.position.set(stimX, stimY, stimZ);
    animGroup.add(stimPlunger);
    stimPlungerGeo.dispose();

    // Zone D (Right-Front): Folded Field Tourniquet & Windlass Rod
    const tqBodyGeo = makeRoundedBox(0.108 * S, 0.020 * S, 0.056 * S, 0.005 * S, 1, 2.3);
    const tqBody = markNamedPart(makeMesh('medkit_tourniquet_pack', tqBodyGeo, matStrap));
    tqBody.position.set(L.innerW * 0.26, trayTopY + 0.010 * S, L.innerD * 0.23);
    animGroup.add(tqBody);
    tqBodyGeo.dispose();

    const windlassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.044 * S], [0.006 * S, -0.044 * S], [0.006 * S, 0.044 * S], [0, 0.044 * S]
    ], 8));
    const windlass = makeMesh('medkit_tourniquet_windlass', windlassGeo, matMetal);
    windlass.rotation.z = Math.PI * 0.5;
    windlass.position.set(L.innerW * 0.26, trayTopY + 0.023 * S, L.innerD * 0.23);
    animGroup.add(windlass);
    windlassGeo.dispose();

    // ---- 3. Articulated Hinged Lid (Zeroed lid_pivot -> lid_offset) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.splitY, -L.caseD * 0.5], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openRad, 0, 0] });

    const lidGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.caseW, L.lidH, L.caseD, 0.015 * S, 2, 2.35, 0.96)
    );
    const lidMesh = markNamedPart(makeMesh('medkit_lid_shell', lidGeo, matShell));
    lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    // Lid corner rubberized bumpers
    const lidCornerGeo = makeRoundedBox(0.048 * S, L.lidH * 0.76, 0.048 * S, 0.010 * S, 2, 2.35);
    for (const [ci, sx, sz] of [
        [1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]
    ]) {
        const cb = makeMesh(`medkit_lid_bumper_${ci}`, lidCornerGeo, matBumper);
        cb.position.set(
            sx * (L.caseW * 0.5 - 0.016 * S),
            L.lidH * 0.52,
            L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.016 * S)
        );
        lidOffset.add(cb);
    }
    lidCornerGeo.dispose();

    // Top-down reinforcement ribs flanking the central medical emblem
    const topRibGeo = makeRoundedBox(0.016 * S, 0.010 * S, L.caseD * 0.66, 0.004 * S, 1, 2.3);
    for (const [ri, rx] of [[1, -0.132], [2, -0.104], [3, 0.104], [4, 0.132]]) {
        const rib = makeMesh(`medkit_lid_rib_${ri}`, topRibGeo, matShell);
        rib.position.set(rx * S, L.lidH + 0.002 * S, L.caseD * 0.5);
        lidOffset.add(rib);
    }
    topRibGeo.dispose();

    // Central raised badge plate + single-piece beveled 12-point medical cross (zero Z-fighting)
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.010 * S, 0.118 * S, 0.008 * S, 2, 2.4));
    const plateMesh = markNamedPart(makeMesh('medkit_cross_plate', plateGeo, matCrossPlate));
    plateMesh.position.set(0, L.lidH + 0.003 * S, L.caseD * 0.45);
    lidOffset.add(plateMesh);
    plateGeo.dispose();

    const cw = 0.015 * S;
    const cl = 0.042 * S;
    const crossPts = [
        [-cw, cl], [cw, cl], [cw, cw], [cl, cw], [cl, -cw], [cw, -cw],
        [cw, -cl], [-cw, -cl], [-cw, -cw], [-cl, -cw], [-cl, cw], [-cw, cw]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.010 * S, 0.002 * S, {
        axis: 'y',
        cornerRadius: 0.0025 * S,
        cornerSegments: 2,
        bevelSegments: 2
    }));
    const crossMesh = markNamedPart(makeMesh('medkit_medical_cross', crossGeo, matCross));
    crossMesh.position.set(0, L.lidH + 0.011 * S, L.caseD * 0.45);
    lidOffset.add(crossMesh);
    crossGeo.dispose();

    // Top stencil decal & inner lid triage card decal
    mountSurfaceDecal('medkit_top_stencil_decal', lidMesh, matStencilDecal, [0.16 * S, 0.040 * S], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -L.caseD * 0.34]
    });
    mountSurfaceDecal('medkit_inner_triage_decal', lidMesh, matTriageDecal, [0.19 * S, 0.095 * S], {
        face: '-y',
        surfaceOffset: 0.0045
    });

    // Front dual metal toggle latches mounted on lidOffset
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.3));
    const latchTabGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.3);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const latch = markNamedPart(makeMesh(`medkit_toggle_latch_${side}`, latchGeo, matMetal));
        latch.position.set(sx * L.latchX, 0.004 * S, L.caseD + 0.008 * S);
        lidOffset.add(latch);

        const tab = makeMesh(`medkit_latch_tab_${side}`, latchTabGeo, matCross);
        tab.position.set(sx * L.latchX, -0.016 * S, L.caseD + 0.011 * S);
        lidOffset.add(tab);
    }
    latchGeo.dispose();
    latchTabGeo.dispose();

    // ---- 4. Optional Asymmetric Side MOLLE Gear (Structure Knob) ----
    if (hasMolleGear) {
        const molleStrapGeo = makeRoundedBox(0.010 * S, L.baseH * 0.56, 0.022 * S, 0.002 * S, 1, 2.2);
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            for (const [si, sz] of [[1, -0.048], [2, 0.048]]) {
                const strap = makeMesh(`medkit_molle_strap_${side}_${si}`, molleStrapGeo, matStrap);
                strap.position.set(sx * (L.caseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.48, sz * S);
                animGroup.add(strap);
            }
        }
        molleStrapGeo.dispose();

        // Left flank (+X): Clipped Tactical Chem-Light / Glow-Stick Tube
        const chemClipGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.020 * S, 0.003 * S, 1, 2.2);
        for (const [ci, cz] of [[1, -0.036], [2, 0.036]]) {
            const clip = makeMesh(`medkit_chemlight_clip_${ci}`, chemClipGeo, matBumper);
            clip.position.set(L.caseW * 0.5 + 0.010 * S, L.footH + L.baseH * 0.50, cz * S);
            animGroup.add(clip);
        }
        chemClipGeo.dispose();

        const chemBodyGeo = makeLatheProfile([
            [0, -0.068 * S], [L.rChem, -0.068 * S], [L.rChem, 0.052 * S], [L.rChem * 0.72, 0.068 * S], [0, 0.068 * S]
        ], 10);
        const chemBody = markNamedPart(makeMesh('medkit_side_chemlight', chemBodyGeo, matEmissive, false));
        chemBody.rotation.x = Math.PI * 0.5;
        chemBody.position.set(L.caseW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.50, 0);
        animGroup.add(chemBody);
        chemBodyGeo.dispose();

        // Right flank (-X): Quick-Deploy External Trauma Tourniquet Pouch
        const pouchGeo = makeRoundedBox(0.028 * S, L.baseH * 0.68, 0.112 * S, 0.007 * S, 2, 2.3);
        const pouch = markNamedPart(makeMesh('medkit_side_tq_pouch', pouchGeo, matStrap));
        pouch.position.set(-L.caseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.50, 0);
        animGroup.add(pouch);
        pouchGeo.dispose();

        const pullTabGeo = makeRoundedBox(0.008 * S, 0.024 * S, 0.032 * S, 0.002 * S, 1, 2.2);
        const pullTab = makeMesh('medkit_side_tq_pulltab', pullTabGeo, matCross);
        pullTab.position.set(-L.caseW * 0.5 - 0.028 * S, L.footH + L.baseH * 0.56, 0.030 * S);
        animGroup.add(pullTab);
        pullTabGeo.dispose();
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, (L.footH + L.baseH + L.lidH) * 0.5, 0], [0, 0, 0], {
        provides: 'pickup'
    });
    addAutoCollider(animGroup, {
        name: 'col_medkit_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });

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