// Asset: medic_trauma_kit | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical field medic trauma kit with articulated hinged lid, recessed foam tray, bio-stim ampoule, and optional defib telemetry pod.

export const meta = {
    id: 'medic_trauma_kit',
    name: 'Medic Trauma Kit',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medkit', 'openable_container'],
    sceneTags: ['medkit', 'trauma_kit', 'medical', 'health', 'loot', 'pickup', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_white', options: ['rescue_white', 'tactical_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        hasDefibModule: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 0.90, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Trauma Kit',
            values: { colorway: 'rescue_white', accentColor: '', caseWidth: 0.44, hasDefibModule: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact First-Aid Case',
            values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.36, hasDefibModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Triage Case',
            values: { colorway: 'hazard_amber', accentColor: '', caseWidth: 0.54, hasDefibModule: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Beacon Medkit',
            values: { colorway: 'rescue_white', accentColor: '#00E5FF', caseWidth: 0.44, hasDefibModule: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Basic Trauma Tray',
            values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', caseWidth: 0.48, hasDefibModule: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['bio_stim_auto_injector', 'field_defibrillator_pack', 'tactical_ammo_crate', 'emergency_flare_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_white', 'tactical_olive', 'hazard_amber'], 'rescue_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseWidth = clamp(options.caseWidth, 0.36, 0.56, 0.44);
    const hasDefibModule = options.hasDefibModule !== undefined ? Boolean(options.hasDefibModule) : true;
    const openAmount = clamp(options.openAmount, 0.0, 0.90, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, caseWidth, hasDefibModule, openAmount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rescue_white: { shell: '#EDF2F7', trim: '#2E343D', cross: '#D63344', liner: '#36404D', glow: '#00E5FF', metal: '#B8C4D0' },
        tactical_olive: { shell: '#4E6151', trim: '#282E2B', cross: '#D63344', liner: '#2F3834', glow: '#2EE68A', metal: '#9AA6B2' },
        hazard_amber: { shell: '#E08E2B', trim: '#2B2F36', cross: '#C93B4B', liner: '#383D47', glow: '#FF9E2C', metal: '#C2CCD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const caseW = caseWidth * S;
    const caseD = 0.31 * S;
    const wallT = 0.022 * S;
    const innerW = caseW - 2 * wallT;
    const innerD = caseD - 2 * wallT;
    const divT = 0.012 * S;
    const bayW = (innerW - divT) * 0.5;
    const footH = 0.014 * S;
    const baseH = 0.135 * S;
    const floorT = 0.022 * S;
    const linerH = 0.014 * S;

    const L = strictLayout({
        S,
        caseW,
        caseD,
        wallT,
        innerW,
        innerD,
        divT,
        bayW,
        leftX: -(divT * 0.5 + bayW * 0.5),
        rightX: +(divT * 0.5 + bayW * 0.5),
        footH,
        baseH,
        lidH: 0.058 * S,
        recessDepth: baseH - floorT,
        cavityFloorY: footH + floorT,
        linerH,
        trayTopY: footH + floorT + linerH,
        hingeY: footH + baseH,
        openRad: openAmount * (Math.PI * 0.58),
        rVial: 0.022 * S,
        vialLen: 0.148 * S,
        rCanister: 0.025 * S,
        canisterH: 0.086 * S,
        rRoll: 0.024 * S,
        rollH: 0.066 * S,
        hasDefibModule: hasDefibModule ? 1 : 0
    });

    const matShell = makeMat('mat_kit_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_kit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_kit_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCross = makeMat('mat_kit_cross', 'cloth_accent', {
        color: pal.cross, roughness: 0.34, metalness: 0.04
    });
    const matBandage = makeMat('mat_kit_bandage', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_kit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_kit_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_kit_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_kit_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalTop = makeCanvasDecal('mat_kit_decal_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(16, 20, w - 32, 34);
        ctx.fillStyle = '#D63344';
        ctx.fillRect(16, 20, 96, 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('MED', 34, 45, 76);
        ctx.fillText('TRAUMA // TYPE-IV', 126, 45, w - 150);

        ctx.fillStyle = '#2B313A';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FIRST AID', 20, 108, w - 40);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = '#525964';
        ctx.fillText('BIO-STIM + TRIAGE UNIT', 20, 144, w - 40);

        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillStyle = '#2B313A';
            ctx.fillRect(20 + i * 16, 174, bw, 46);
        }
        ctx.fillStyle = '#D63344';
        ctx.fillRect(w - 110, 174, 90, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('04-A', w - 94, 204, 70);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.02 });

    const matDecalScreen = makeCanvasDecal('mat_kit_decal_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.18)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(20, 148); ctx.lineTo(110, 148); ctx.lineTo(138, 122);
        ctx.lineTo(164, 172); ctx.lineTo(194, 54); ctx.lineTo(222, 204);
        ctx.lineTo(250, 148); ctx.lineTo(350, 148); ctx.lineTo(380, 124);
        ctx.lineTo(408, 148); ctx.lineTo(492, 148);
        ctx.stroke();

        ctx.fillStyle = '#2EE68A';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('BPM 78', 24, 52, 200);
        ctx.fillStyle = '#00E5FF';
        ctx.fillText('SpO2 99%', 300, 52, 190);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('DEFIB READY // 200J', 24, 236, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.10 : 0.42,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10
    });

    const matDecalGauge = makeCanvasDecal('mat_kit_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2E343D';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#2EE68A';
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.74, -Math.PI * 0.85, Math.PI * 0.10); ctx.stroke();
        ctx.strokeStyle = '#D63344';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.74, Math.PI * 0.12, Math.PI * 0.35); ctx.stroke();
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.52, cy - r * 0.36); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2E343D';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('O2', cx - 18, cy + 56, 60);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
        if (matByName.mat_kit_trim) matByName.mat_kit_trim.color.set(p.trim);
        if (matByName.mat_kit_liner) matByName.mat_kit_liner.color.set(p.liner);
        if (matByName.mat_kit_cross) matByName.mat_kit_cross.color.set(p.cross);
        if (matByName.mat_kit_metal) matByName.mat_kit_metal.color.set(p.metal);
        if (matByName.mat_kit_emissive) {
            matByName.mat_kit_emissive.color.set(g);
            setDayEmissive(matByName.mat_kit_emissive, g, 0.35);
            setNightEmissive(matByName.mat_kit_emissive, g, 1.45);
        }
    });

    // ---- 1. Lower Recessed Trauma Case ----
    const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.recessDepth, 0.010 * S, { upAxis: '+y' });
    const baseMesh = markNamedPart(makeMesh('case_base_tray', baseGeo, matShell));
    baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.007 * S, 2, 2.3);
    for (const [idx, fx, fz] of [
        [1, -L.caseW * 0.36, L.caseD * 0.34],
        [2, L.caseW * 0.36, L.caseD * 0.34],
        [3, -L.caseW * 0.36, -L.caseD * 0.34],
        [4, L.caseW * 0.36, -L.caseD * 0.34]
    ]) {
        const foot = makeMesh(`case_foot_${idx}`, footGeo, matTrim);
        foot.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Rubber weather-seal gasket collar around upper base rim
    const gasketW = L.caseW + 0.006 * S;
    const gasketD = L.caseD + 0.006 * S;
    const gasketStripFBGeo = makeRoundedBox(gasketW, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const gasketStripLRGeo = makeRoundedBox(0.012 * S, 0.012 * S, gasketD - 0.016 * S, 0.003 * S, 1, 2.2);
    for (const [tag, zPos] of [['front', L.caseD * 0.5], ['back', -L.caseD * 0.5]]) {
        const gBar = makeMesh(`case_gasket_${tag}`, gasketStripFBGeo, matTrim);
        gBar.position.set(0, L.hingeY - 0.006 * S, zPos);
        animGroup.add(gBar);
    }
    for (const [tag, xPos] of [['l', L.caseW * 0.5], ['r', -L.caseW * 0.5]]) {
        const gSide = makeMesh(`case_gasket_${tag}`, gasketStripLRGeo, matTrim);
        gSide.position.set(xPos, L.hingeY - 0.006 * S, 0);
        animGroup.add(gSide);
    }
    gasketStripFBGeo.dispose();
    gasketStripLRGeo.dispose();

    // Back spine armor ribs for back_34 visual interest
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.24, L.baseH * 0.66, 0.014 * S, 0.004 * S, 2, 2.3));
    for (const [tag, rx] of [['l', L.caseW * 0.24], ['r', -L.caseW * 0.24]]) {
        const rib = makeMesh(`case_back_rib_${tag}`, backRibGeo, matTrim);
        rib.position.set(rx, L.footH + L.baseH * 0.48, -L.caseD * 0.5 - 0.003 * S);
        animGroup.add(rib);
    }
    backRibGeo.dispose();

    // Front ergonomic carry handle & brackets
    const handleSpan = Math.min(0.145 * S, L.caseW * 0.36);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.026 * S, 0.004 * S, 2, 2.2));
    for (const [tag, bx] of [['l', handleSpan * 0.5], ['r', -handleSpan * 0.5]]) {
        const brk = makeMesh(`handle_bracket_${tag}`, bracketGeo, matMetal);
        brk.position.set(bx, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.004 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const handlePts = [
        [-handleSpan * 0.5, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.006 * S],
        [-handleSpan * 0.5, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.044 * S],
        [-handleSpan * 0.32, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.056 * S],
        [handleSpan * 0.32, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.056 * S],
        [handleSpan * 0.5, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.044 * S],
        [handleSpan * 0.5, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.006 * S]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, 0.009 * S, 16, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('case_carry_handle', handleBarGeo, matMetal)));
    handleBarGeo.dispose();

    const gripGeo = makeRoundedBox(handleSpan * 0.62, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.4);
    const gripMesh = makeMesh('case_handle_grip', gripGeo, matTrim);
    gripMesh.position.set(0, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.055 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Front lower compression latch bases
    const latchX = L.caseW * 0.32;
    const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.020 * S, 0.004 * S, 2, 2.3));
    const latchPinGeo = makeLatheProfile([
        [0, -0.020 * S], [0.0045 * S, -0.020 * S], [0.0045 * S, 0.020 * S], [0, 0.020 * S]
    ], 8);
    for (const [tag, lx] of [['l', latchX], ['r', -latchX]]) {
        const lBase = makeMesh(`case_latch_base_${tag}`, latchBaseGeo, matMetal);
        lBase.position.set(lx, L.hingeY - 0.032 * S, L.caseD * 0.5 + 0.005 * S);
        animGroup.add(lBase);
        const lPin = makeMesh(`case_latch_pin_${tag}`, latchPinGeo, matBrass);
        lPin.rotation.z = Math.PI * 0.5;
        lPin.position.set(lx, L.hingeY - 0.016 * S, L.caseD * 0.5 + 0.014 * S);
        animGroup.add(lPin);
    }
    latchBaseGeo.dispose();
    latchPinGeo.dispose();

    // ---- 2. Recessed Foam Liner & Partitioned Medical Supplies ----
    const linerGeo = makeRoundedBox(L.innerW - 0.006 * S, L.linerH + 0.006 * S, L.innerD - 0.006 * S, 0.004 * S, 1, 2.2);
    const linerMesh = markNamedPart(makeMesh('tray_foam_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.cavityFloorY + (L.linerH - 0.004 * S) * 0.5, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const divGeo = makeRoundedBox(L.divT, 0.056 * S, L.innerD - 0.016 * S, 0.003 * S, 1, 2.2);
    const divMesh = makeMesh('tray_center_divider', divGeo, matTrim);
    divMesh.position.set(0, L.trayTopY + 0.024 * S, 0);
    animGroup.add(divMesh);
    divGeo.dispose();

    // Left Bay A: Bio-Stim Auto-Injector Ampoule (mounted on core_pivot)
    const vialX = L.leftX - L.bayW * 0.21;
    const vialY = L.trayTopY + L.rVial + 0.008 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [vialX, vialY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });

    const vialClipGeo = makeRoundedBox(L.rVial * 2.2, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    for (const [ci, cz] of [[1, -L.vialLen * 0.28], [2, L.vialLen * 0.28]]) {
        const clip = makeMesh(`vial_cradle_clip_${ci}`, vialClipGeo, matTrim);
        clip.position.set(vialX, L.trayTopY + 0.008 * S, cz);
        animGroup.add(clip);
    }
    vialClipGeo.dispose();

    const vialGlassGeo = makeLatheProfile([
        [0, -L.vialLen * 0.36], [L.rVial * 0.92, -L.vialLen * 0.36],
        [L.rVial, -L.vialLen * 0.30], [L.rVial, L.vialLen * 0.30],
        [L.rVial * 0.92, L.vialLen * 0.36], [0, L.vialLen * 0.36]
    ], 14);
    const vialGlass = markNamedPart(makeMesh('biostim_outer_glass', vialGlassGeo, matGlass, false));
    vialGlass.rotation.x = Math.PI * 0.5;
    corePivot.add(vialGlass);
    vialGlassGeo.dispose();

    // Opaque glowing nano-fluid core (zero double-transparent Z-sort risk)
    const vialCoreGeo = makeLatheProfile([
        [0, -L.vialLen * 0.27], [L.rVial * 0.74, -L.vialLen * 0.27],
        [L.rVial * 0.78, 0], [L.rVial * 0.74, L.vialLen * 0.27], [0, L.vialLen * 0.27]
    ], 12);
    const vialCore = markNamedPart(makeMesh('biostim_nano_core', vialCoreGeo, matEmissive, false));
    vialCore.rotation.x = Math.PI * 0.5;
    corePivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.vialLen * 0.32], [L.rVial * 1.06, L.vialLen * 0.32],
        [L.rVial * 1.06, L.vialLen * 0.44], [L.rVial * 0.55, L.vialLen * 0.48],
        [L.rVial * 0.42, L.vialLen * 0.54], [0, L.vialLen * 0.54]
    ], 12));
    const vialCapF = makeMesh('biostim_cap_front', vialCapGeo, matMetal);
    vialCapF.rotation.x = Math.PI * 0.5;
    corePivot.add(vialCapF);
    const vialCapB = makeMesh('biostim_cap_rear', vialCapGeo, matBrass);
    vialCapB.rotation.x = -Math.PI * 0.5;
    corePivot.add(vialCapB);
    vialCapGeo.dispose();

    // Left Bay B: Upright Mini O2 / Antiseptic Pressure Canister + Circular Pressure Gauge
    const canX = L.leftX + L.bayW * 0.24;
    const canZ = -0.044 * S;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCanister * 0.90, 0], [L.rCanister, 0.008 * S],
        [L.rCanister, L.canisterH * 0.78], [L.rCanister * 0.84, L.canisterH * 0.90],
        [L.rCanister * 0.84, L.canisterH], [0, L.canisterH]
    ], 14));
    const canMesh = markNamedPart(makeMesh('o2_pressure_canister', canGeo, matMetal));
    canMesh.position.set(canX, L.trayTopY - 0.004 * S, canZ);
    animGroup.add(canMesh);
    canGeo.dispose();

    const canBandGeo = makeLatheProfile([
        [L.rCanister * 0.99, L.canisterH * 0.34], [L.rCanister * 1.05, L.canisterH * 0.34],
        [L.rCanister * 1.05, L.canisterH * 0.54], [L.rCanister * 0.99, L.canisterH * 0.54]
    ], 14);
    const canBand = makeMesh('o2_canister_band', canBandGeo, matCross);
    canBand.position.set(canX, L.trayTopY - 0.004 * S, canZ);
    animGroup.add(canBand);
    canBandGeo.dispose();

    const gaugeDia = L.rCanister * 1.48;
    mountSurfaceDecal('o2_pressure_gauge_decal', canMesh, matDecalGauge, [gaugeDia, gaugeDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S
    });

    // Left Bay C: Diagnostic Bio-Scanner Cartridge
    const scanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.030 * S, 0.056 * S, 0.005 * S, 2, 2.3));
    const scanMesh = makeMesh('tray_bio_scanner', scanGeo, matTrim);
    scanMesh.position.set(canX, L.trayTopY + 0.012 * S, 0.054 * S);
    animGroup.add(scanMesh);
    scanGeo.dispose();

    const scanLedGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const scanLed = makeMesh('tray_bio_scanner_led', scanLedGeo, matEmissive, false);
    scanLed.position.set(canX, L.trayTopY + 0.026 * S, 0.068 * S);
    animGroup.add(scanLed);
    scanLedGeo.dispose();

    // Right Bay A: Sterile Trauma Dressing Pack
    const packW = Math.min(0.118 * S, L.bayW * 0.78);
    const packGeo = makeRoundedBox(packW, 0.036 * S, 0.080 * S, 0.008 * S, 2, 2.4);
    const packMesh = markNamedPart(makeMesh('trauma_dressing_pack', packGeo, matBandage));
    packMesh.position.set(L.rightX, L.trayTopY + 0.015 * S, -0.056 * S);
    packMesh.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(packMesh);
    packGeo.dispose();

    const packStrapGeo = makeRoundedBox(packW + 0.004 * S, 0.039 * S, 0.018 * S, 0.003 * S, 1, 2.2);
    const packStrap = makeMesh('trauma_dressing_band', packStrapGeo, matCross);
    packStrap.position.copy(packMesh.position);
    packStrap.rotation.y = packMesh.rotation.y;
    animGroup.add(packStrap);
    packStrapGeo.dispose();

    // Right Bay B: Twin Rolled Sterile Gauze Bandages
    const rollGeo = makeLatheProfile([
        [0, 0], [L.rRoll * 0.94, 0], [L.rRoll, 0.006 * S],
        [L.rRoll, L.rollH - 0.006 * S], [L.rRoll * 0.92, L.rollH],
        [L.rRoll * 0.34, L.rollH], [L.rRoll * 0.30, L.rollH - 0.008 * S], [0, L.rollH - 0.008 * S]
    ], 14);
    const rollTapeGeo = makeLatheProfile([
        [L.rRoll * 0.99, L.rollH * 0.38], [L.rRoll * 1.05, L.rollH * 0.38],
        [L.rRoll * 1.05, L.rollH * 0.62], [L.rRoll * 0.99, L.rollH * 0.62]
    ], 14);
    const rollOffX = Math.max(L.rRoll + 0.008 * S, L.bayW * 0.24);
    for (const [ri, rx, rz] of [
        [1, L.rightX - rollOffX, 0.052 * S],
        [2, L.rightX + rollOffX, 0.052 * S]
    ]) {
        const tiltZ = (rand() - 0.5) * 0.05;
        const roll = markNamedPart(makeMesh(`gauze_roll_${ri}`, rollGeo, matBandage));
        roll.position.set(rx, L.trayTopY - 0.003 * S, rz);
        roll.rotation.z = tiltZ;
        animGroup.add(roll);
        const tape = makeMesh(`gauze_roll_tape_${ri}`, rollTapeGeo, matCross);
        tape.position.copy(roll.position);
        tape.rotation.z = tiltZ;
        animGroup.add(tape);
    }
    rollGeo.dispose();
    rollTapeGeo.dispose();

    // ---- 3. Articulated Hinged Lid (Zeroed Pivot + Offset Sink) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -L.caseD * 0.5], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', [-L.openRad, 0, 0]);

    // Rear metal hinge knuckles bridging lower case & lid along hinge axis
    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.011 * S, -0.024 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
    ], 10));
    for (const [tag, hx] of [['l', L.caseW * 0.28], ['r', -L.caseW * 0.28]]) {
        const knk = makeMesh(`lid_hinge_knuckle_${tag}`, hingeGeo, matMetal);
        knk.rotation.z = Math.PI * 0.5;
        knk.position.set(hx, L.hingeY, -L.caseD * 0.5 - 0.002 * S);
        animGroup.add(knk);
    }
    hingeGeo.dispose();

    // Recessed hollow lid shell (upAxis: '-y' carves the interior underside cavity)
    const lidShellGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH - 0.018 * S, 0.011 * S, { upAxis: '-y' });
    const lidShellMesh = markNamedPart(makeMesh('lid_shell', lidShellGeo, matShell));
    lidShellMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(lidShellMesh);
    lidShellGeo.dispose();

    // Interior lid elastic retention straps
    const strapGeo = makeRoundedBox(L.innerW - 0.020 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (const [si, sz] of [[1, L.caseD * 0.34], [2, L.caseD * 0.66]]) {
        const strap = makeMesh(`lid_inner_strap_${si}`, strapGeo, matTrim);
        strap.position.set(0, L.lidH - 0.024 * S, sz);
        lidOffset.add(strap);
    }
    strapGeo.dispose();

    // 3D Beveled Medical Cross Emblem (single watertight 12-vertex polygon, zero overlap)
    const cLen = 0.058 * S;
    const cArm = 0.019 * S;
    const crossPts = [
        [-cArm, cLen], [cArm, cLen], [cArm, cArm], [cLen, cArm],
        [cLen, -cArm], [cArm, -cArm], [cArm, -cLen], [-cArm, -cLen],
        [-cArm, -cArm], [-cLen, -cArm], [-cLen, cArm], [-cArm, cArm]
    ];
    const crossPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(cLen * 2.22, 0.008 * S, cLen * 2.22, 0.010 * S, 2, 2.4));
    const crossPlinth = makeMesh('lid_cross_plinth', crossPlinthGeo, matTrim);
    crossPlinth.position.set(-L.caseW * 0.21, L.lidH + 0.002 * S, L.caseD * 0.5);
    lidOffset.add(crossPlinth);
    crossPlinthGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.012 * S, 0.0025 * S, { axis: 'y', bevelSegments: 2 }));
    const crossMesh = markNamedPart(makeMesh('lid_medical_cross', crossGeo, matCross));
    crossMesh.position.set(-L.caseW * 0.21, L.lidH + 0.010 * S, L.caseD * 0.5);
    lidOffset.add(crossMesh);
    crossGeo.dispose();

    // Top medical stencil decal mounted cleanly to the right of the cross emblem
    mountSurfaceDecal('lid_stencil_decal', lidShellMesh, matDecalTop, [L.caseW * 0.42, L.caseD * 0.44], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [L.caseW * 0.21, 0], parent: lidOffset
    });

    // Front lid status beacon LED bar (<= 10% accent glow)
    const beaconFrameGeo = makeRoundedBox(0.084 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const beaconFrame = makeMesh('lid_beacon_frame', beaconFrameGeo, matTrim);
    beaconFrame.position.set(0, L.lidH * 0.52, L.caseD + 0.002 * S);
    lidOffset.add(beaconFrame);
    beaconFrameGeo.dispose();

    const beaconLedGeo = makeRoundedBox(0.064 * S, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const beaconLed = markNamedPart(makeMesh('lid_beacon_led', beaconLedGeo, matEmissive, false));
    beaconLed.position.set(0, L.lidH * 0.52, L.caseD + 0.006 * S);
    lidOffset.add(beaconLed);
    beaconLedGeo.dispose();

    // Upper latch catches mounted on lidOffset
    const latchTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.3));
    for (const [tag, lx] of [['l', latchX], ['r', -latchX]]) {
        const lTop = makeMesh(`lid_latch_catch_${tag}`, latchTopGeo, matMetal);
        lTop.position.set(lx, L.lidH * 0.36, L.caseD + 0.005 * S);
        lidOffset.add(lTop);
    }
    latchTopGeo.dispose();

    // ---- 4. Structure Extension: Side Bio-Monitor / Defib Pod & Corner Bumpers ----
    if (hasDefibModule) {
        const podW = 0.048 * S;
        const podH = L.baseH * 0.78;
        const podD = L.caseD * 0.66;
        const podX = -L.caseW * 0.5 - podW * 0.5 - 0.006 * S;
        const podY = L.footH + L.baseH * 0.52;

        const podGeo = makeRecessedPanel(podW, podH, podD, 0.010 * S, 0.010 * S, 0.006 * S, { upAxis: '-x' });
        const podMesh = markNamedPart(makeMesh('defib_monitor_pod', podGeo, matTrim));
        podMesh.position.set(podX, podY, 0);
        animGroup.add(podMesh);
        podGeo.dispose();

        // Twin mounting struts anchoring pod into left side wall
        for (const [si, sz] of [[1, -podD * 0.30], [2, podD * 0.30]]) {
            makeStrutBetween(`defib_mount_strut_${si}`,
                [-L.caseW * 0.5, podY, sz], [podX + podW * 0.35, podY, sz],
                0.009 * S, matMetal, { embed: 0.012 * S, parent: animGroup });
        }

        // Emissive ECG waveform telemetry screen inside recessed pod bay
        mountSurfaceDecal('defib_ecg_screen', podMesh, matDecalScreen, [podD * 0.76, podH * 0.64], {
            face: '-x', surfaceOffset: 0.003 * S, insideRecess: true, recessDepth: 0.008 * S
        });

        // Armored sensor lead looping cleanly from pod top into lower case side grommet
        const leadPts = [
            [podX, podY + podH * 0.35, -podD * 0.28],
            [podX - 0.012 * S, podY + podH * 0.52, -podD * 0.42],
            [-L.caseW * 0.5 - 0.018 * S, podY + podH * 0.28, -podD * 0.52],
            [-L.caseW * 0.5 + 0.008 * S, podY + 0.005 * S, -podD * 0.46]
        ];
        const leadGeo = makeTaperedTube(leadPts, 0.006 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh('defib_sensor_cable', leadGeo, matCross));
        leadGeo.dispose();

        // Heavy-duty corner bumper guards on lower case
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.baseH * 0.86, 0.030 * S, 0.007 * S, 2, 2.3));
        for (const [bi, bx, bz] of [
            [1, L.caseW * 0.5 - 0.004 * S, L.caseD * 0.5 - 0.004 * S],
            [2, -L.caseW * 0.5 + 0.004 * S, L.caseD * 0.5 - 0.004 * S],
            [3, L.caseW * 0.5 - 0.004 * S, -L.caseD * 0.5 + 0.004 * S],
            [4, -L.caseW * 0.5 + 0.004 * S, -L.caseD * 0.5 + 0.004 * S]
        ]) {
            const bmp = makeMesh(`case_corner_bumper_${bi}`, bumperGeo, matTrim);
            bmp.position.set(bx, L.footH + L.baseH * 0.5, bz);
            animGroup.add(bmp);
        }
        bumperGeo.dispose();
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.footH + L.baseH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_medic_kit_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}