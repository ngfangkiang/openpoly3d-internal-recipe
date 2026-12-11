// Asset: nearfield_studio_monitor | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Active bi-amped nearfield studio reference monitor with sculpted waveguide, woven woofer cone,
// cantilevered acoustic isolation stand, rear heatsink amplifier plate, and localized night LEDs.

export const meta = {
    id: 'nearfield_studio_monitor',
    name: 'Nearfield Studio Monitor',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_audio', 'desk_equipment', 'acoustic_monitor'],
    sceneTags: ['speaker', 'studio', 'monitor', 'audio', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_amber', options: ['obsidian_amber', 'arctic_studio', 'walnut_reference'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        driverSize: { type: 'select', group: 'proportion', default: '6_inch', options: ['5_inch', '6_inch', '8_inch'] },
        hasIsolationStand: { type: 'boolean', group: 'structure', default: true },
        hasWaveguideGrille: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian 6" Studio Hero', values: { colorway: 'obsidian_amber', accentColor: '', driverSize: '6_inch', hasIsolationStand: true, hasWaveguideGrille: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic 5" Compact Desk', values: { colorway: 'arctic_studio', accentColor: '', driverSize: '5_inch', hasIsolationStand: false, hasWaveguideGrille: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Walnut 8" Mastering', values: { colorway: 'walnut_reference', accentColor: '', driverSize: '8_inch', hasIsolationStand: true, hasWaveguideGrille: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Mix Session', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', driverSize: '6_inch', hasIsolationStand: true, hasWaveguideGrille: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic 8" Direct Mount', values: { colorway: 'arctic_studio', accentColor: '#FF9E2C', driverSize: '8_inch', hasIsolationStand: false, hasWaveguideGrille: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_mixing_desk', 'condenser_boom_mic', 'midi_controller_keyboard', 'acoustic_foam_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_amber', 'arctic_studio', 'walnut_reference'], 'obsidian_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const driverSize = pick(options.driverSize, ['5_inch', '6_inch', '8_inch'], '6_inch');
    const hasIsolationStand = options.hasIsolationStand !== undefined ? Boolean(options.hasIsolationStand) : true;
    const hasWaveguideGrille = options.hasWaveguideGrille !== undefined ? Boolean(options.hasWaveguideGrille) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, driverSize, hasIsolationStand, hasWaveguideGrille, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_amber: {
            cabinet: '#282D36', baffle: '#1C2026', cone: '#D4A24C',
            metal: '#7D8794', darkMetal: '#343A44', rubber: '#22252A',
            dome: '#1A1E24', glow: '#00E5FF', isWood: false
        },
        arctic_studio: {
            cabinet: '#E4EAF0', baffle: '#2A303A', cone: '#DDE4EC',
            metal: '#B8C4D0', darkMetal: '#3E4552', rubber: '#262A32',
            dome: '#202630', glow: '#00E5FF', isWood: false
        },
        walnut_reference: {
            cabinet: '#7A4F2B', baffle: '#22262E', cone: '#3B424C',
            metal: '#D4A24C', darkMetal: '#2F353F', rubber: '#1F2227',
            dome: '#242933', glow: '#FF9E2C', isWood: true
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const DRIVER_DIMS = {
        '5_inch': { w: 0.185, h: 0.295, d: 0.235, label: 'REF-5' },
        '6_inch': { w: 0.220, h: 0.345, d: 0.275, label: 'REF-6' },
        '8_inch': { w: 0.260, h: 0.405, d: 0.315, label: 'REF-8' }
    };
    const dim = DRIVER_DIMS[driverSize] || DRIVER_DIMS['6_inch'];

    const cabW = dim.w * S;
    const cabH = dim.h * S;
    const cabD = dim.d * S;
    const standBaseH = 0.020 * S;
    const standLiftH = 0.095 * S;
    const footH = 0.015 * S;

    const L = strictLayout({
        S,
        cabW, cabH, cabD,
        cabR: 0.018 * S,
        baffleW: cabW * 0.90,
        baffleH: cabH * 0.92,
        baffleD: 0.022 * S,
        baffleBorder: 0.012 * S,
        baffleRecess: 0.010 * S,
        baffleInnerZ: cabD * 0.5 + 0.004 * S,
        rWoofer: cabW * 0.328,
        wooferY: cabH * 0.435,
        rTweeter: cabW * 0.182,
        tweeterY: cabH * 0.805,
        portW: cabW * 0.62,
        portH: cabH * 0.062,
        portY: cabH * 0.140,
        badgeW: cabW * 0.32,
        badgeH: cabH * 0.044,
        badgeY: cabH * 0.064,
        ampW: cabW * 0.78,
        ampH: cabH * 0.80,
        ampD: 0.018 * S,
        ampInnerZ: -cabD * 0.5 - 0.003 * S,
        standBaseH,
        standLiftH,
        footH,
        tiltPivotY: hasIsolationStand ? standLiftH : footH - 0.002 * S,
        tiltAngleRad: hasIsolationStand ? -0.085 : 0.0,
        rFoot: 0.015 * S,
        rKnob: 0.010 * S,
        rJack: 0.012 * S
    });

    const matCabinet = makeMat('mat_monitor_cabinet', pal.isWood ? 'wood_natural' : 'primary_surface', {
        color: pal.cabinet,
        roughness: pal.isWood ? 0.72 : 0.46,
        metalness: pal.isWood ? 0.02 : 0.05,
        microKind: pal.isWood ? 'wood' : 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matBaffle = makeMat('mat_monitor_baffle', 'secondary_trim', {
        color: pal.baffle, roughness: 0.60, metalness: 0.05, microKind: 'panel_lines'
    });
    const matCone = makeMat('mat_monitor_cone', 'cloth_accent', {
        color: pal.cone, roughness: 0.52, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_monitor_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matDome = makeMat('mat_monitor_dome', 'secondary_trim', {
        color: pal.dome, roughness: 0.14, metalness: 0.14, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_front_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7686';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`OPENPOLY ${dim.label}`, w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35, transparent: false });

    const matDecalRear = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#556070';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`STUDIO ${dim.label} BI-AMP`, 22, 42, w - 44);
        ctx.fillStyle = '#9BA7B8';
        ctx.font = '20px monospace';
        ctx.fillText('120W CLASS-D  |  42Hz - 28kHz', 22, 76, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(22, 92, w - 44, 3);
        ctx.fillStyle = '#C4D0DF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('XLR BAL   TRS IN   HF TRIM   GAIN', 22, 118, w - 44);
    }, { width: 512, height: 140, roughness: 0.38, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monitor_cabinet) matByName.mat_monitor_cabinet.color.set(p.cabinet);
        if (matByName.mat_monitor_baffle) matByName.mat_monitor_baffle.color.set(p.baffle);
        if (matByName.mat_monitor_cone) matByName.mat_monitor_cone.color.set(p.cone);
        if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
        if (matByName.mat_monitor_dark_metal) matByName.mat_monitor_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_monitor_glow) {
            matByName.mat_monitor_glow.color.set(g);
            setDayEmissive(matByName.mat_monitor_glow, g, 0.35);
            setNightEmissive(matByName.mat_monitor_glow, g, 1.65);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.004 * S],
        [L.rFoot * 0.82, L.footH], [0, L.footH]
    ], lodSeg(12, 8));

    if (hasIsolationStand) {
        const baseW = L.cabW * 0.96;
        const baseD = L.cabD * 0.92;
        const standBase = markNamedPart(makeMesh(
            'monitor_stand_base',
            bakeConvexEdgeHighlight(makeRoundedBox(baseW, L.standBaseH, baseD, 0.008 * S, 2, 2.5)),
            matDarkMetal
        ));
        standBase.position.set(0, L.footH * 0.65 + L.standBaseH * 0.5, 0);
        animGroup.add(standBase);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (baseW * 0.38), 0, sz * (baseD * 0.38));
                animGroup.add(foot);
            }
            const armX = sx * (baseW * 0.34);
            makeStrutBetween(
                `stand_arm_${sx > 0 ? 'l' : 'r'}`,
                [armX, L.footH * 0.65 + L.standBaseH * 0.6, -baseD * 0.24],
                [armX, L.tiltPivotY - 0.008 * S, 0.005 * S],
                [0.011 * S, 0.009 * S],
                matMetal,
                { parent: animGroup, embed: 0.008 * S, radialSeg: lodSeg(10, 6) }
            );
        }
        const yokeBar = makeMesh(
            'stand_hinge_yoke',
            bakeConvexEdgeHighlight(makeRoundedBox(baseW * 0.78, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
            matMetal
        );
        yokeBar.position.set(0, L.tiltPivotY - 0.009 * S, 0);
        animGroup.add(yokeBar);
    } else {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.cabW * 0.36), 0, sz * (L.cabD * 0.36));
                animGroup.add(foot);
            }
        }
    }
    footGeo.dispose();

    const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', animGroup, [0, L.tiltPivotY, 0], {
        role: 'acoustic_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 15] }
    }));
    const tiltOff = makeOffsetGroup(tiltPivot, 'monitor_tilt_offset', { rot: [L.tiltAngleRad, 0, 0] });

    if (hasIsolationStand) {
        const trayW = L.cabW * 0.96;
        const trayD = L.cabD * 0.90;
        const cradleTray = markNamedPart(makeMesh(
            'stand_cradle_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 2, 2.5)),
            matDarkMetal
        ));
        cradleTray.position.set(0, -0.005 * S, 0);
        tiltOff.add(cradleTray);

        for (const sz of [-1, 1]) {
            const padStrip = makeMesh(
                `stand_iso_pad_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(trayW * 0.84, 0.007 * S, 0.026 * S, 0.003 * S, 1, 2.6),
                matRubber
            );
            padStrip.position.set(0, 0.001 * S, sz * (trayD * 0.34));
            tiltOff.add(padStrip);
        }
        const frontLip = makeMesh(
            'stand_front_lip',
            bakeConvexEdgeHighlight(makeRoundedBox(trayW * 0.56, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matMetal
        );
        frontLip.position.set(0, 0.004 * S, L.cabD * 0.5 + 0.004 * S);
        tiltOff.add(frontLip);
    }

    const cabinet = markNamedPart(makeMesh(
        'monitor_cabinet_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, L.cabR, 3, 2.45)),
        matCabinet
    ));
    cabinet.position.set(0, L.cabH * 0.5, 0);
    tiltOff.add(cabinet);

    const topInlay = markNamedPart(makeMesh(
        'monitor_top_crown_inlay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.009 * S, L.cabD * 0.76, 0.004 * S, 2, 2.5)),
        matBaffle
    ));
    topInlay.position.set(0, L.cabH + 0.0015 * S, -0.004 * S);
    tiltOff.add(topInlay);

    const frontBaffle = markNamedPart(makeMesh(
        'monitor_front_baffle',
        makeRecessedPanel(L.baffleW, L.baffleH, L.baffleD, L.baffleBorder, L.baffleRecess, 0.005 * S, { upAxis: '+z' }),
        matBaffle
    ));
    frontBaffle.position.set(0, L.cabH * 0.5, L.cabD * 0.5 + 0.003 * S);
    tiltOff.add(frontBaffle);

    const wooferBezelGeo = makeLatheProfile([
        [L.rWoofer * 0.94, 0],
        [L.rWoofer * 1.10, 0],
        [L.rWoofer * 1.10, 0.007 * S],
        [L.rWoofer * 1.02, 0.011 * S],
        [L.rWoofer * 0.94, 0.007 * S],
        [L.rWoofer * 0.94, 0]
    ], lodSeg(24, 16));
    const wooferBezel = markNamedPart(makeMesh('woofer_trim_bezel', wooferBezelGeo, matMetal));
    wooferBezel.rotation.x = Math.PI * 0.5;
    wooferBezel.position.set(0, L.wooferY, L.baffleInnerZ - 0.002 * S);
    tiltOff.add(wooferBezel);
    wooferBezelGeo.dispose();

    const surroundGeo = makeLatheProfile([
        [L.rWoofer * 0.76, 0.001 * S],
        [L.rWoofer * 0.82, 0.011 * S],
        [L.rWoofer * 0.89, 0.012 * S],
        [L.rWoofer * 0.95, 0.004 * S],
        [L.rWoofer * 0.95, 0],
        [L.rWoofer * 0.76, 0]
    ], lodSeg(24, 16));
    const wooferSurround = markNamedPart(makeMesh('woofer_rubber_surround', surroundGeo, matRubber));
    wooferSurround.rotation.x = Math.PI * 0.5;
    wooferSurround.position.set(0, L.wooferY, L.baffleInnerZ - 0.001 * S);
    tiltOff.add(wooferSurround);
    surroundGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rWoofer * 0.24, -0.017 * S],
        [L.rWoofer * 0.52, -0.009 * S],
        [L.rWoofer * 0.79, 0.004 * S],
        [L.rWoofer * 0.79, 0.001 * S],
        [0, -0.020 * S]
    ], lodSeg(24, 16));
    const wooferCone = markNamedPart(makeMesh('woofer_woven_cone', coneGeo, matCone));
    wooferCone.rotation.x = Math.PI * 0.5;
    wooferCone.position.set(0, L.wooferY, L.baffleInnerZ + 0.002 * S);
    tiltOff.add(wooferCone);
    coneGeo.dispose();

    const dustCapGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rWoofer * 0.26, -0.004 * S],
        [L.rWoofer * 0.23, 0.005 * S],
        [L.rWoofer * 0.14, 0.011 * S],
        [0, 0.013 * S]
    ], lodSeg(16, 12));
    const wooferDustCap = markNamedPart(makeMesh('woofer_dust_cap', dustCapGeo, matDome));
    wooferDustCap.rotation.x = Math.PI * 0.5;
    wooferDustCap.position.set(0, L.wooferY, L.baffleInnerZ - 0.013 * S);
    tiltOff.add(wooferDustCap);
    dustCapGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.006 * S, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`woofer_bolt_${i}`, boltGeo, matDarkMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(
            Math.cos(ang) * L.rWoofer * 1.03,
            L.wooferY + Math.sin(ang) * L.rWoofer * 1.03,
            L.baffleInnerZ + 0.009 * S
        );
        tiltOff.add(bolt);
    }

    const waveguideGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rTweeter * 0.44, -0.011 * S],
        [L.rTweeter * 0.72, -0.003 * S],
        [L.rTweeter * 1.04, 0.009 * S],
        [L.rTweeter * 1.12, 0.008 * S],
        [L.rTweeter * 1.12, -0.002 * S],
        [0, -0.014 * S]
    ], lodSeg(22, 14));
    const tweeterWaveguide = markNamedPart(makeMesh('tweeter_waveguide', waveguideGeo, matDarkMetal));
    tweeterWaveguide.rotation.x = Math.PI * 0.5;
    tweeterWaveguide.position.set(0, L.tweeterY, L.baffleInnerZ + 0.001 * S);
    tiltOff.add(tweeterWaveguide);
    waveguideGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.003 * S],
        [L.rTweeter * 0.42, -0.003 * S],
        [L.rTweeter * 0.36, 0.005 * S],
        [L.rTweeter * 0.20, 0.010 * S],
        [0, 0.012 * S]
    ], lodSeg(16, 10));
    const tweeterDome = markNamedPart(makeMesh('tweeter_silk_dome', domeGeo, matDome));
    tweeterDome.rotation.x = Math.PI * 0.5;
    tweeterDome.position.set(0, L.tweeterY, L.baffleInnerZ - 0.008 * S);
    tiltOff.add(tweeterDome);
    domeGeo.dispose();

    if (hasWaveguideGrille) {
        const ringGeo = makeLatheProfile([
            [L.rTweeter * 0.98, 0],
            [L.rTweeter * 1.13, 0],
            [L.rTweeter * 1.13, 0.005 * S],
            [L.rTweeter * 1.01, 0.006 * S],
            [L.rTweeter * 0.98, 0.003 * S],
            [L.rTweeter * 0.98, 0]
        ], lodSeg(20, 14));
        const tweeterRing = markNamedPart(makeMesh('tweeter_grille_ring', ringGeo, matMetal));
        tweeterRing.rotation.x = Math.PI * 0.5;
        tweeterRing.position.set(0, L.tweeterY, L.baffleInnerZ + 0.008 * S);
        tiltOff.add(tweeterRing);
        ringGeo.dispose();

        for (const sy of [-1, 0, 1]) {
            const barY = L.tweeterY + sy * L.rTweeter * 0.36;
            const halfSpan = Math.sqrt(Math.max(0.0001, (L.rTweeter * 1.02) ** 2 - (sy * L.rTweeter * 0.36) ** 2));
            const barGeo = makeTaperedTube(
                [[-halfSpan, barY, L.baffleInnerZ + 0.010 * S], [0, barY, L.baffleInnerZ + 0.016 * S], [halfSpan, barY, L.baffleInnerZ + 0.010 * S]],
                0.0022 * S,
                lodSeg(10, 6),
                6
            );
            tiltOff.add(makeMesh(`tweeter_guard_bar_${sy + 1}`, barGeo, matMetal));
        }

        for (const sx of [-1, 1]) {
            const fin = makeMesh(
                `port_diffuser_fin_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.004 * S, L.portH * 0.72, 0.012 * S, 0.0015 * S, 1, 2.5),
                matMetal
            );
            fin.position.set(sx * L.portW * 0.24, L.portY, L.baffleInnerZ + 0.003 * S);
            tiltOff.add(fin);
        }
    }

    const bassPort = markNamedPart(makeMesh(
        'front_bass_reflex_port',
        makeRecessedPanel(L.portW, L.portH, 0.016 * S, 0.005 * S, 0.013 * S, 0.003 * S, { upAxis: '+z' }),
        matRubber
    ));
    bassPort.position.set(0, L.portY, L.baffleInnerZ + 0.002 * S);
    tiltOff.add(bassPort);

    const badgePlate = markNamedPart(makeMesh(
        'front_brand_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.badgeW, L.badgeH, 0.008 * S, 0.0025 * S, 1, 2.5)),
        matMetal
    ));
    badgePlate.position.set(0, L.badgeY, L.baffleInnerZ + 0.005 * S);
    tiltOff.add(badgePlate);
    mountSurfaceDecal('front_badge_decal', badgePlate, matDecalFront, [L.badgeW * 0.88, L.badgeH * 0.78], {
        face: '+z', surfaceOffset: 0.0025 * S, parent: tiltOff
    });

    const powerLed = markNamedPart(makeMesh(
        'front_status_led',
        makeRoundedBox(L.badgeW * 0.24, 0.0055 * S, 0.006 * S, 0.0025 * S, 1, 2.5),
        matGlow,
        false
    ));
    powerLed.position.set(L.badgeW * 0.72, L.badgeY, L.baffleInnerZ + 0.006 * S);
    tiltOff.add(powerLed);

    const ampPlate = markNamedPart(makeMesh(
        'rear_amp_plate',
        makeRecessedPanel(L.ampW, L.ampH, L.ampD, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
        matDarkMetal
    ));
    ampPlate.rotation.y = Math.PI;
    ampPlate.position.set(0, L.cabH * 0.5, -L.cabD * 0.5 - 0.002 * S);
    tiltOff.add(ampPlate);

    const finCount = 7;
    const finSpanW = L.ampW * 0.78;
    const finH = L.ampH * 0.34;
    const finY = L.cabH * 0.69;
    for (let i = 0; i < finCount; i++) {
        const u = finCount > 1 ? i / (finCount - 1) - 0.5 : 0;
        const fin = makeMesh(
            `rear_heatsink_fin_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.0055 * S, finH, 0.018 * S, 0.0018 * S, 1, 2.4)),
            matMetal
        );
        fin.position.set(u * finSpanW, finY, L.ampInnerZ - 0.009 * S);
        tiltOff.add(fin);
    }

    const rearLabelPlate = makeMesh(
        'rear_spec_label_plate',
        makeRoundedBox(L.ampW * 0.80, L.ampH * 0.17, 0.006 * S, 0.002 * S, 1, 2.5),
        matBaffle
    );
    rearLabelPlate.position.set(0, L.cabH * 0.44, L.ampInnerZ - 0.003 * S);
    tiltOff.add(rearLabelPlate);
    mountSurfaceDecal('rear_spec_decal', rearLabelPlate, matDecalRear, [L.ampW * 0.76, L.ampH * 0.15], {
        face: '-z', surfaceOffset: 0.0025 * S, parent: tiltOff
    });

    const xlrGeo = makeLatheProfile([
        [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.008 * S],
        [L.rJack * 0.88, 0.009 * S], [L.rJack * 0.88, 0.003 * S], [0, 0.003 * S]
    ], lodSeg(14, 10));
    const xlrJack = markNamedPart(makeMesh('rear_xlr_jack', xlrGeo, matMetal));
    xlrJack.rotation.x = -Math.PI * 0.5;
    xlrJack.position.set(-L.ampW * 0.28, L.cabH * 0.28, L.ampInnerZ - 0.002 * S);
    tiltOff.add(xlrJack);
    xlrGeo.dispose();

    const trsGeo = makeLatheProfile([
        [0, 0], [L.rJack * 0.72, 0], [L.rJack * 0.72, 0.007 * S],
        [L.rJack * 0.45, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(10, 6));
    const trsJack = makeMesh('rear_trs_jack', trsGeo, matMetal);
    trsJack.rotation.x = -Math.PI * 0.5;
    trsJack.position.set(-L.ampW * 0.06, L.cabH * 0.28, L.ampInnerZ - 0.002 * S);
    tiltOff.add(trsJack);
    trsGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.05, 0], [L.rKnob * 1.02, 0.011 * S],
        [L.rKnob * 0.82, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(12, 8));
    const gainKnob = markNamedPart(makeMesh('rear_gain_knob', knobGeo, matMetal));
    gainKnob.rotation.x = -Math.PI * 0.5;
    gainKnob.position.set(L.ampW * 0.14, L.cabH * 0.28, L.ampInnerZ - 0.002 * S);
    const hfKnob = makeMesh('rear_hf_trim_knob', knobGeo, matMetal);
    hfKnob.rotation.x = -Math.PI * 0.5;
    hfKnob.position.set(L.ampW * 0.30, L.cabH * 0.28, L.ampInnerZ - 0.002 * S);
    tiltOff.add(gainKnob, hfKnob);
    knobGeo.dispose();

    const iecSocket = markNamedPart(makeMesh(
        'rear_iec_power_inlet',
        makeRecessedPanel(0.036 * S, 0.024 * S, 0.010 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '+z' }),
        matRubber
    ));
    iecSocket.rotation.y = Math.PI;
    iecSocket.position.set(-L.ampW * 0.18, L.cabH * 0.17, L.ampInnerZ - 0.004 * S);
    const powerRocker = makeMesh(
        'rear_power_switch',
        makeRoundedBox(0.016 * S, 0.022 * S, 0.010 * S, 0.0025 * S, 1, 2.5),
        matRubber
    );
    powerRocker.position.set(L.ampW * 0.14, L.cabH * 0.17, L.ampInnerZ - 0.005 * S);
    const rearLed = makeMesh(
        'rear_power_led',
        new THREE.SphereGeometry(0.0036 * S, 8, 6),
        matGlow,
        false
    );
    rearLed.position.set(L.ampW * 0.28, L.cabH * 0.17, L.ampInnerZ - 0.004 * S);
    tiltOff.add(iecSocket, powerRocker, rearLed);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const ampScrew = makeMesh(`rear_amp_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            ampScrew.rotation.x = -Math.PI * 0.5;
            ampScrew.position.set(sx * (L.ampW * 0.45), L.cabH * 0.5 + sy * (L.ampH * 0.45), L.ampInnerZ - 0.006 * S);
            tiltOff.add(ampScrew);
        }
    }
    boltGeo.dispose();

    addSocket('top_stack', tiltOff, [0, L.cabH + 0.006 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('custom_audio_in', tiltOff, [-L.ampW * 0.28, L.cabH * 0.28, L.ampInnerZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_monitor_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}