// Asset: space_power_bank | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi sci-fi EVA power cell

export const meta = {
    id: 'space_power_bank',
    name: 'Space Power Bank',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_recharge'],
    sceneTags: ['space', 'sci-fi', 'power_bank', 'battery', 'energy_cell', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'overclocked', options: ['standard', 'overclocked', 'quantum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.85, min: 0.25, max: 1.0, step: 0.05 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        hasCarryBail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Overclock Cell',
            values: { rarity: 'overclocked', accentColor: '', chargeLevel: 0.85, hasSolarWings: true, hasCarryBail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Reserve Pocket Pack',
            values: { rarity: 'standard', accentColor: '', chargeLevel: 0.40, hasSolarWings: false, hasCarryBail: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Quantum Expedition Bank',
            values: { rarity: 'quantum', accentColor: '', chargeLevel: 1.0, hasSolarWings: true, hasCarryBail: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'EVA Night Beacon',
            values: { rarity: 'overclocked', accentColor: '#00E5FF', chargeLevel: 0.90, hasSolarWings: true, hasCarryBail: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Field Battery',
            values: { rarity: 'quantum', accentColor: '#FF9E2C', chargeLevel: 0.65, hasSolarWings: false, hasCarryBail: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_med_stim', 'eva_plasma_lantern', 'sci_fi_charging_dock', 'zero_g_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['standard', 'overclocked', 'quantum'], 'overclocked');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.85);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const hasCarryBail = options.hasCarryBail !== undefined ? Boolean(options.hasCarryBail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, chargeLevel, hasSolarWings, hasCarryBail, nightMode, scale: S });

    const rarityMap = { standard: 'rare', overclocked: 'epic', quantum: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: rarityMap[rarity],
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        standard: { hull: '#DCE4EE', bumper: '#323842', metal: '#A6B4C4', accent: '#35C6FF', solar: '#1E3454' },
        overclocked: { hull: '#EEF3F9', bumper: '#2A303A', metal: '#D4A24C', accent: '#00E5FF', solar: '#1A2D4D' },
        quantum: { hull: '#38414E', bumper: '#22262E', metal: '#E6B84C', accent: '#FF3B6B', solar: '#251E46' }
    };
    const pal = PALETTES[rarity] || PALETTES.overclocked;
    const glowHex = resolveHex(accentColor, pal.accent);

    const footH = 0.014 * S;
    const bumperH = 0.044 * S;
    const bodyH = 0.268 * S;
    const bodyW = 0.228 * S;
    const bodyD = 0.136 * S;
    const totalH = footH + bumperH * 2 + bodyH;

    const L = strictLayout({
        S,
        footH,
        bumperH,
        bodyH,
        bodyW,
        bodyD,
        bumperW: bodyW + 0.018 * S,
        bumperD: bodyD + 0.018 * S,
        botBumperY: footH + bumperH * 0.5,
        bodyCenterY: footH + bumperH + bodyH * 0.5,
        topBumperY: footH + bumperH + bodyH + bumperH * 0.5,
        topDeckY: totalH,
        totalH,
        bayW: 0.128 * S,
        bayH: 0.152 * S,
        bayD: 0.040 * S,
        bayRecess: 0.020 * S,
        bayY: footH + bumperH + bodyH * 0.36,
        bayZ: bodyD * 0.5 + 0.008 * S,
        rCore: 0.026 * S,
        screenW: 0.140 * S,
        screenH: 0.062 * S,
        screenD: 0.016 * S,
        screenY: footH + bumperH + bodyH * 0.80,
        rDial: 0.024 * S,
        rBtn: 0.016 * S,
        rBolt: 0.009 * S,
        rDock: 0.022 * S,
        rBail: 0.010 * S,
        wingW: 0.118 * S,
        wingH: 0.176 * S,
        wingD: 0.016 * S
    });

    const matHull = makeMat('mat_pbank_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBumper = makeMat('mat_pbank_bumper', 'secondary_trim', {
        color: pal.bumper,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pbank_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_pbank_dark_metal', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matSolar = makeMat('mat_pbank_solar', 'secondary_trim', {
        color: pal.solar,
        roughness: 0.14,
        metalness: 0.38,
        hdrMetalness: 0.65,
        microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_pbank_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.09,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_pbank_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const pctText = `${Math.round(chargeLevel * 100)}%`;
    const matTelemetry = makeCanvasDecal('mat_pbank_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#9FB7CE';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('EVA-PWR // 2400W', 26, 52, w - 160);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pctText, w - 26, 56, 130);
        ctx.textAlign = 'left';
        const segs = 10;
        const filled = Math.max(1, Math.round(chargeLevel * segs));
        const barX = 26;
        const barY = 82;
        const barW = w - 52;
        const barH = 96;
        const gap = 8;
        const segW = (barW - gap * (segs - 1)) / segs;
        for (let i = 0; i < segs; i++) {
            ctx.fillStyle = i < filled ? glowHex : '#1E2A3A';
            ctx.fillRect(barX + i * (segW + gap), barY, segW, barH);
        }
        ctx.fillStyle = '#7E95AD';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('48V DC  NOMINAL', 26, h - 24, w - 52);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_pbank_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1B222C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = i === 0 ? glowHex : '#B8C4D0';
            ctx.lineWidth = i === 0 ? 10 : 5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26);
            ctx.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matRearSpec = makeCanvasDecal('mat_pbank_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#252C35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#1E242B';
        for (let x = -40; x < w + 40; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 18, 0);
            ctx.lineTo(x + 4, 34);
            ctx.lineTo(x - 14, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ORBITAL CELL MK-IV', 24, 88, w - 48);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('OUT: 48V / 50A MAX', 24, 134, w - 48);
        ctx.fillText('VACUUM RATED IP69K', 24, 174, w - 48);
        ctx.strokeStyle = '#6C7888';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, {
        width: 512,
        height: 224,
        transparent: false,
        roughness: 0.52
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.overclocked;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_pbank_hull) matByName.mat_pbank_hull.color.set(p.hull);
        if (matByName.mat_pbank_bumper) matByName.mat_pbank_bumper.color.set(p.bumper);
        if (matByName.mat_pbank_metal) matByName.mat_pbank_metal.color.set(p.metal);
        if (matByName.mat_pbank_solar) matByName.mat_pbank_solar.color.set(p.solar);
        if (matByName.mat_pbank_core) {
            matByName.mat_pbank_core.color.set(g);
            setDayEmissive(matByName.mat_pbank_core, g, 0.42);
            setNightEmissive(matByName.mat_pbank_core, g, 1.55);
        }
        if (matByName.mat_pbank_telemetry) {
            setDayEmissive(matByName.mat_pbank_telemetry, g, 0.28);
            setNightEmissive(matByName.mat_pbank_telemetry, g, 0.95);
        }
        if (matByName.mat_pbank_dial_decal) {
            setDayEmissive(matByName.mat_pbank_dial_decal, g, 0.12);
            setNightEmissive(matByName.mat_pbank_dial_decal, g, 0.55);
        }
    });

    // Primary Chassis & Rubberized EVA Bumpers
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, 2.45));
    const hullMesh = markNamedPart(makeMesh('powerbank_chassis', hullGeo, matHull));
    hullMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.bumperH, L.bumperD, 0.016 * S, 2, 2.35));
    const botBumper = markNamedPart(makeMesh('powerbank_bumper_bot', bumperGeo, matBumper));
    botBumper.position.set(0, L.botBumperY, 0);
    animGroup.add(botBumper);

    const topBumper = markNamedPart(makeMesh('powerbank_bumper_top', bumperGeo, matBumper));
    topBumper.position.set(0, L.topBumperY, 0);
    animGroup.add(topBumper);
    bumperGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.038 * S, 0.006 * S, 1, 2.2);
    const fxOff = L.bumperW * 0.34;
    const fzOff = L.bumperD * 0.30;
    for (const [fi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const foot = makeMesh(`powerbank_foot_${fi}`, footGeo, matDarkMetal);
        foot.position.set(sx * fxOff, (L.footH + 0.008 * S) * 0.5, sz * fzOff);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Front Sight-Glass Core Bay (+Z) & Articulated core_pivot
    const bayGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.015 * S, L.bayRecess, 0.004 * S, { upAxis: '+z' })
    );
    const bayMesh = markNamedPart(makeMesh('powerbank_sight_bay', bayGeo, matDarkMetal));
    bayMesh.position.set(0, L.bayY, L.bayZ);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const coreMaxH = L.bayH - 0.038 * S;
    const coreH = Math.max(0.036 * S, coreMaxH * chargeLevel);
    const coreZ = L.bayZ + L.bayD * 0.5 - L.bayRecess + L.rCore * 0.42;
    const coreBaseY = L.bayY - coreMaxH * 0.5;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreBaseY + coreH * 0.5, coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    markNamedPart(corePivot);

    const coreGeo = makeLatheProfile([
        [0, -coreH * 0.5],
        [L.rCore * 0.85, -coreH * 0.5],
        [L.rCore, -coreH * 0.38],
        [L.rCore * 0.92, 0],
        [L.rCore, coreH * 0.38],
        [L.rCore * 0.85, coreH * 0.5],
        [0, coreH * 0.5]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('powerbank_energy_core', coreGeo, matCore, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const coreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.90, -0.007 * S],
        [L.rCore * 1.18, -0.005 * S],
        [L.rCore * 1.18, 0.005 * S],
        [L.rCore * 0.90, 0.007 * S]
    ], 14));
    const coreRingBot = makeMesh('powerbank_core_ring_bot', coreRingGeo, matMetal);
    coreRingBot.position.set(0, -coreH * 0.32, 0);
    corePivot.add(coreRingBot);
    const coreRingTop = makeMesh('powerbank_core_ring_top', coreRingGeo, matMetal);
    coreRingTop.position.set(0, coreH * 0.32, 0);
    corePivot.add(coreRingTop);
    coreRingGeo.dispose();

    const glassGeo = makeRoundedBox(L.bayW - 0.032 * S, L.bayH - 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const glassMesh = markNamedPart(makeMesh('powerbank_sight_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.bayY, L.bayZ + L.bayD * 0.5 - 0.002 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Front Telemetry Screen (+Z upper)
    const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.006 * S, 1, 2.3));
    const screenBezel = markNamedPart(makeMesh('powerbank_telemetry_bezel', screenBezelGeo, matDarkMetal));
    screenBezel.position.set(0, L.screenY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(screenBezel);
    screenBezelGeo.dispose();

    mountSurfaceDecal('powerbank_telemetry_decal', screenBezel, matTelemetry, [L.screenW * 0.86, L.screenH * 0.80], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Top Port Deck (+Y): Dual Output Sockets, Knurled Voltage Dial, Power Button
    const portOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    const portInnerGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.0);
    for (const [pi, px] of [[1, -0.056 * S], [2, -0.012 * S]]) {
        const pOuter = makeMesh(`powerbank_port_bezel_${pi}`, portOuterGeo, matMetal);
        pOuter.position.set(px, L.topDeckY + 0.002 * S, 0.018 * S);
        animGroup.add(pOuter);
        const pInner = makeMesh(`powerbank_port_slot_${pi}`, portInnerGeo, matBumper);
        pInner.position.set(px, L.topDeckY + 0.008 * S, 0.018 * S);
        animGroup.add(pInner);
    }
    portOuterGeo.dispose();
    portInnerGeo.dispose();

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial * 1.04, 0.006 * S],
        [L.rDial * 0.96, 0.018 * S],
        [L.rDial * 0.88, 0.022 * S],
        [0, 0.022 * S]
    ], 16));
    const dialMesh = markNamedPart(makeMesh('powerbank_voltage_dial', dialGeo, matMetal));
    dialMesh.position.set(0.058 * S, L.topDeckY - 0.004 * S, 0.010 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const dialDecalSize = L.rDial * 1.56;
    mountSurfaceDecal('powerbank_dial_decal', dialMesh, matDialDecal, [dialDecalSize, dialDecalSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const btnRingGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 1.15, 0], [L.rBtn * 1.15, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const btnRing = makeMesh('powerbank_power_btn_ring', btnRingGeo, matCore, false);
    btnRing.position.set(0.058 * S, L.topDeckY - 0.004 * S, -0.036 * S);
    animGroup.add(btnRing);
    btnRingGeo.dispose();

    const btnCapGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 0.78, 0], [L.rBtn * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const btnCap = makeMesh('powerbank_power_btn_cap', btnCapGeo, matDarkMetal);
    btnCap.position.set(0.058 * S, L.topDeckY - 0.002 * S, -0.036 * S);
    animGroup.add(btnCap);
    btnCapGeo.dispose();

    // Back-3/4 Industrial Detail (-Z): Cooling Louver Array, Spec Nameplate, Dual Dock Pads
    const rearPlateW = L.bodyW * 0.76;
    const rearPlateH = L.bodyH * 0.44;
    const rearPlateGeo = makeRoundedBox(rearPlateW, rearPlateH, 0.014 * S, 0.004 * S, 1, 2.2);
    const rearPlate = markNamedPart(makeMesh('powerbank_rear_heatsink', rearPlateGeo, matDarkMetal));
    rearPlate.position.set(0, L.bodyCenterY + L.bodyH * 0.16, -(L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPlateW * 0.86, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.1));
    for (let i = 0; i < 5; i++) {
        const ly = (L.bodyCenterY + L.bodyH * 0.16) - rearPlateH * 0.36 + (i / 4) * rearPlateH * 0.72;
        const louver = makeMesh(`powerbank_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, ly, -(L.bodyD * 0.5 + 0.013 * S));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const specPlateW = L.bodyW * 0.72;
    const specPlateH = L.bodyH * 0.24;
    const specPlateGeo = makeRoundedBox(specPlateW, specPlateH, 0.012 * S, 0.003 * S, 1, 2.1);
    const specPlate = makeMesh('powerbank_rear_spec_plate', specPlateGeo, matDarkMetal);
    specPlate.position.set(0, L.bodyCenterY - L.bodyH * 0.24, -(L.bodyD * 0.5 + 0.003 * S));
    animGroup.add(specPlate);
    specPlateGeo.dispose();

    mountSurfaceDecal('powerbank_rear_spec_decal', specPlate, matRearSpec, [specPlateW * 0.90, specPlateH * 0.84], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const dockGeo = makeLatheProfile([
        [0, 0], [L.rDock, 0], [L.rDock * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 14);
    for (const [di, dx] of [[1, -0.056 * S], [2, 0.056 * S]]) {
        const dock = makeMesh(`powerbank_rear_dock_${di}`, dockGeo, matMetal);
        dock.rotation.x = -Math.PI * 0.5;
        dock.position.set(dx, L.botBumperY, -(L.bumperD * 0.5 - 0.002 * S));
        animGroup.add(dock);
    }
    dockGeo.dispose();

    // Chunky 1.5x Corner Hex Bolts on Bumpers (Front & Back)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    const bxOff = L.bumperW * 0.40;
    const bzFace = L.bumperD * 0.5 + 0.002 * S;
    let boltIdx = 0;
    for (const by of [L.botBumperY, L.topBumperY]) {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                boltIdx++;
                const bolt = makeMesh(`powerbank_corner_bolt_${boltIdx}`, boltGeo, matMetal);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(sx * bxOff, by, sz * bzFace);
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    // Optional Structure 1: Ruggedized EVA Carry Handle Bail + Asymmetric Carabiner Loop
    if (hasCarryBail) {
        const bailSpan = L.bodyW * 0.34;
        const bailH = 0.056 * S;
        const bailPts = [
            [-bailSpan, L.topDeckY - 0.010 * S, -0.022 * S],
            [-bailSpan, L.topDeckY + bailH * 0.72, -0.022 * S],
            [-bailSpan * 0.65, L.topDeckY + bailH, -0.022 * S],
            [bailSpan * 0.65, L.topDeckY + bailH, -0.022 * S],
            [bailSpan, L.topDeckY + bailH * 0.72, -0.022 * S],
            [bailSpan, L.topDeckY - 0.010 * S, -0.022 * S]
        ];
        const bailGeo = makeTaperedTube(bailPts, L.rBail, 18, 8);
        animGroup.add(markNamedPart(makeMesh('powerbank_carry_bail', bailGeo, matDarkMetal)));
        bailGeo.dispose();

        const gripGeo = makeRoundedBox(bailSpan * 1.05, L.rBail * 2.5, L.rBail * 2.5, 0.006 * S, 1, 2.2);
        const gripMesh = makeMesh('powerbank_bail_grip', gripGeo, matBumper);
        gripMesh.position.set(0, L.topDeckY + bailH, -0.022 * S);
        animGroup.add(gripMesh);
        gripGeo.dispose();

        const lugGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.1);
        for (const [li, sx] of [[1, -1], [2, 1]]) {
            const lug = makeMesh(`powerbank_bail_lug_${li}`, lugGeo, matMetal);
            lug.position.set(sx * bailSpan, L.topDeckY + 0.002 * S, -0.022 * S);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const loopMesh = makeMesh('powerbank_carabiner_loop', loopGeo, matMetal);
        loopMesh.position.set(-bailSpan - 0.016 * S, L.topDeckY + 0.014 * S, -0.022 * S);
        loopMesh.rotation.y = Math.PI * 0.35;
        animGroup.add(loopMesh);
        loopGeo.dispose();
    }

    // Optional Structure 2: Articulated Side Solar Collector Wings
    if (hasSolarWings) {
        const hingeGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.036 * S, 0.005 * S, 1, 2.2);
        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.006 * S, 1, 2.2));
        const cellGeo = makeRoundedBox(L.wingW * 0.80, L.wingH * 0.25, L.wingD + 0.005 * S, 0.002 * S, 1, 2.0);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pivot = mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY + 0.010 * S, 0], {
                role: 'solar_wing',
                kind: 'rigid_pivot',
                axes: ['y'],
                limitsDeg: { y: side === 'l' ? [-75, 45] : [-45, 75] }
            });
            markNamedPart(pivot);

            const offset = makeOffsetGroup(pivot, `wing_${side}_offset`, { rot: [0, sgn * -0.26, sgn * 0.08], pos: [0, 0, 0] });

            const hinge = makeMesh(`powerbank_wing_hinge_${side}`, hingeGeo, matMetal);
            hinge.position.set(-sgn * 0.004 * S, 0, 0);
            offset.add(hinge);

            const frame = makeMesh(`powerbank_wing_frame_${side}`, frameGeo, matDarkMetal);
            frame.position.set(sgn * (L.wingW * 0.5 + 0.008 * S), 0, 0);
            offset.add(frame);

            for (let c = 0; c < 3; c++) {
                const cy = (c - 1) * (L.wingH * 0.30);
                const cell = makeMesh(`powerbank_solar_cell_${side}_${c + 1}`, cellGeo, matSolar);
                cell.position.set(sgn * (L.wingW * 0.5 + 0.008 * S), cy, 0);
                offset.add(cell);
            }
        }
        hingeGeo.dispose();
        frameGeo.dispose();
        cellGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_powerbank_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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