// Asset: studio_monitor | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Active nearfield studio monitor with woven woofer, horn waveguide tweeter, rear amp I/O panel, and optional acoustic isolation stand & grille.

export const meta = {
    id: 'studio_monitor',
    name: 'Active Studio Monitor',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_monitor', 'acoustic_tilt', 'surface_placement'],
    sceneTags: ['studio', 'monitor', 'speaker', 'audio', 'music', 'creator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_black_amber', options: ['pro_black_amber', 'classic_white_cone', 'walnut_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wooferSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.10 },
        hasIsolationStand: { type: 'boolean', group: 'structure', default: true },
        hasFrontGrille: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Nearfield Monitor',
            values: { colorway: 'pro_black_amber', accentColor: '', wooferSize: 1.0, hasIsolationStand: true, hasFrontGrille: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 5-Inch Desk',
            values: { colorway: 'classic_white_cone', accentColor: '', wooferSize: 0.80, hasIsolationStand: false, hasFrontGrille: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Mastering 8-Inch Grille',
            values: { colorway: 'pro_black_amber', accentColor: '#FF9E2C', wooferSize: 1.20, hasIsolationStand: true, hasFrontGrille: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Late Night Mix Session',
            values: { colorway: 'classic_white_cone', accentColor: '#00E5FF', wooferSize: 1.0, hasIsolationStand: true, hasFrontGrille: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Vintage Walnut Grille',
            values: { colorway: 'walnut_vintage', accentColor: '#FF9E2C', wooferSize: 1.10, hasIsolationStand: false, hasFrontGrille: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['usb_audio_interface', 'condenser_boom_mic', 'studio_mixing_console', 'acoustic_foam_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_black_amber', 'classic_white_cone', 'walnut_vintage'], 'pro_black_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wooferSize = clamp(options.wooferSize, 0.80, 1.20, 1.0);
    const hasIsolationStand = options.hasIsolationStand !== undefined ? Boolean(options.hasIsolationStand) : true;
    const hasFrontGrille = options.hasFrontGrille !== undefined ? Boolean(options.hasFrontGrille) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wooferSize, hasIsolationStand, hasFrontGrille, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_black_amber: {
            cab: '#252A32', baffle: '#1C2027', cone: '#E0A326', rubber: '#181B20',
            metal: '#B8C4D0', darkMetal: '#343B44', tweeter: '#2C333D', glow: '#00E5FF',
            cabRough: 0.56, cabMicro: 'panel_lines'
        },
        classic_white_cone: {
            cab: '#22262E', baffle: '#1B1E24', cone: '#ECEFF4', rubber: '#171A1F',
            metal: '#C2CCD6', darkMetal: '#383F49', tweeter: '#282E36', glow: '#FFF6E5',
            cabRough: 0.52, cabMicro: 'panel_lines'
        },
        walnut_vintage: {
            cab: '#7A4F2B', baffle: '#232830', cone: '#D6C4A4', rubber: '#1D2025',
            metal: '#D4A24C', darkMetal: '#3A3E46', tweeter: '#302A24', glow: '#FF9E2C',
            cabRough: 0.72, cabMicro: 'wood'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_black_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = 0.265 * wooferSize * S;
    const cabH = 0.395 * wooferSize * S;
    const cabD = 0.295 * S;
    const standH = hasIsolationStand ? 0.110 * S : 0.016 * S;
    const cabPivotY = hasIsolationStand ? standH + 0.014 * S : standH - 0.003 * S;
    const baffleThick = 0.024 * S;
    const baffleFrontZ = cabD * 0.5 + baffleThick * 0.5 - 0.008 * S;
    const rWoofer = Math.min(cabW * 0.38, cabH * 0.24);
    const rTweeter = Math.min(cabW * 0.14, cabH * 0.085);

    const L = strictLayout({
        S,
        wooferSize,
        hasIsolationStand,
        hasFrontGrille,
        cabW,
        cabH,
        cabD,
        standH,
        cabPivotY,
        baffleThick,
        baffleFrontZ,
        wooferY: cabH * 0.38,
        tweeterY: cabH * 0.77,
        portY: cabH * 0.115,
        badgeY: cabH * 0.605,
        rWoofer,
        rTweeter,
        rFoot: 0.022 * S,
        rKnob: 0.013 * S,
        rJack: 0.015 * S,
        rScrew: 0.006 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matCab = makeMat('mat_monitor_cabinet', 'primary_surface', {
        color: pal.cab, roughness: pal.cabRough, metalness: 0.04, microKind: pal.cabMicro
    });
    const matBaffle = makeMat('mat_monitor_baffle', 'secondary_trim', {
        color: pal.baffle, roughness: 0.74, metalness: 0.05, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCone = makeMat('mat_monitor_cone', 'cloth_accent', {
        color: pal.cone, roughness: 0.64, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_monitor_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTweeter = makeMat('mat_monitor_tweeter', 'glass_clear', {
        color: pal.tweeter, roughness: 0.14, metalness: 0.24, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_monitor_front_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RP-8 STUDIO', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.20, transparent: false });

    const matRearSpec = makeCanvasDecal('mat_monitor_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1F242C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#586270';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D8E0EA';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ACTIVE BI-AMP MONITOR', 28, 52, w - 56);
        ctx.fillStyle = '#98A4B3';
        ctx.font = '20px monospace';
        ctx.fillText('FREQ: 38Hz - 30kHz  |  120W RMS', 28, 92, w - 56);
        ctx.strokeStyle = '#3E4652';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 114);
        ctx.lineTo(w - 28, 114);
        ctx.stroke();
        ctx.fillStyle = '#E0A326';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('BALANCED XLR / TRS INPUT', 28, 150, w - 56);
        ctx.fillStyle = '#C4CDD8';
        ctx.font = '18px monospace';
        ctx.fillText('HF TRIM: -2dB / 0dB / +2dB', 28, 186, w - 56);
        ctx.fillText('LF CUT:  FLAT / 80Hz / 100Hz', 28, 218, w - 56);
        ctx.fillText('CE  FC  RoHS  SERIAL: OP3D-804', 28, 260, w - 56);
    }, { width: 512, height: 300, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_black_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monitor_cabinet) matByName.mat_monitor_cabinet.color.set(p.cab);
        if (matByName.mat_monitor_baffle) matByName.mat_monitor_baffle.color.set(p.baffle);
        if (matByName.mat_monitor_cone) matByName.mat_monitor_cone.color.set(p.cone);
        if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
        if (matByName.mat_monitor_dark_metal) matByName.mat_monitor_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_monitor_glow) {
            matByName.mat_monitor_glow.color.set(g);
            setDayEmissive(matByName.mat_monitor_glow, g, 0.30);
            setNightEmissive(matByName.mat_monitor_glow, g, 1.55);
        }
    });

    // ---- Base / Acoustic Isolation Stand ----
    const standGroup = markNamedPart(K.makeGroup('monitor_base_assembly'));
    animGroup.add(standGroup);

    if (L.hasIsolationStand) {
        const footH = 0.010 * S;
        const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.92, 0], [L.rFoot, footH * 0.4], [L.rFoot * 0.85, footH], [0, footH]], lodSeg(12, 8));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * L.cabW * 0.36, 0, sz * L.cabD * 0.34);
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        const basePlateH = 0.018 * S;
        const basePlate = markNamedPart(makeMesh(
            'stand_base_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.92, basePlateH, L.cabD * 0.88, 0.006 * S, 2, 2.5)),
            matDarkMetal
        ));
        basePlate.position.set(0, footH + basePlateH * 0.5 - 0.002 * S, 0);
        standGroup.add(basePlate);

        const topTrayH = 0.014 * S;
        const topTrayY = L.standH - topTrayH * 0.5;
        const topTray = markNamedPart(makeMesh(
            'stand_top_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.90, topTrayH, L.cabD * 0.82, 0.005 * S, 2, 2.5)),
            matDarkMetal
        ));
        topTray.position.set(0, topTrayY, 0);
        standGroup.add(topTray);

        const padH = 0.012 * S;
        const isolationPad = makeMesh(
            'stand_isolation_pad',
            makeRoundedBox(L.cabW * 0.84, padH, L.cabD * 0.76, 0.004 * S, 1, 2.5),
            matRubber
        );
        isolationPad.position.set(0, L.standH + padH * 0.5 - 0.002 * S, 0);
        standGroup.add(isolationPad);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * L.cabW * 0.34;
            makeStrutBetween(`stand_pillar_front_${tag}`, [px, footH + basePlateH * 0.5, L.cabD * 0.24], [px, topTrayY, L.cabD * 0.16], 0.012 * S, matMetal, { parent: standGroup, embed: 0.010 * S });
            makeStrutBetween(`stand_pillar_rear_${tag}`, [px, footH + basePlateH * 0.5, -L.cabD * 0.24], [px, topTrayY, -L.cabD * 0.18], 0.012 * S, matMetal, { parent: standGroup, embed: 0.010 * S });
            const yoke = makeMesh(`stand_trunnion_${tag}`, makeRoundedBox(0.014 * S, 0.032 * S, 0.036 * S, 0.004 * S, 1, 2.5), matMetal);
            yoke.position.set(sx * (L.cabW * 0.45 + 0.004 * S), L.cabPivotY, 0);
            standGroup.add(yoke);
        }
        makeStrutBetween('stand_rear_crossbrace', [-L.cabW * 0.34, L.standH * 0.52, -L.cabD * 0.21], [L.cabW * 0.34, L.standH * 0.52, -L.cabD * 0.21], 0.009 * S, matDarkMetal, { parent: standGroup, embed: 0.010 * S });
    } else {
        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.standH * 0.5], [L.rFoot * 0.90, L.standH], [0, L.standH]], lodSeg(12, 8));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * L.cabW * 0.35, 0, sz * L.cabD * 0.34);
                standGroup.add(foot);
            }
        }
        footGeo.dispose();
    }

    // ---- Articulated Cabinet Tilt Pivot (Zeroed Rest Pose) ----
    const cabinetPivot = markNamedPart(mountPivotAtLocal('cabinet_tilt_pivot', animGroup, [0, L.cabPivotY, 0], {
        role: 'monitor_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-12, 12] }
    }));
    const tiltRad = L.hasIsolationStand ? -0.07 : 0;
    const cabinetHost = makeOffsetGroup(cabinetPivot, 'cabinet_tilt_offset', { rot: [tiltRad, 0, 0] });

    // ---- Primary Acoustic Cabinet & Front Baffle ----
    const cabMesh = markNamedPart(makeMesh(
        'monitor_cabinet_body',
        makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024 * S, 3, L.smooth),
        matCab
    ));
    cabMesh.position.set(0, L.cabH * 0.5, 0);
    cabinetHost.add(cabMesh);

    const topTrim = makeMesh(
        'monitor_top_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.008 * S, L.cabD * 0.72, 0.003 * S, 1, 2.5)),
        matBaffle
    );
    topTrim.position.set(0, L.cabH + 0.003 * S, -0.006 * S);
    cabinetHost.add(topTrim);

    const baffleMesh = markNamedPart(makeMesh(
        'monitor_front_baffle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.90, L.cabH * 0.93, L.baffleThick, 0.012 * S, 2, 2.5)),
        matBaffle
    ));
    baffleMesh.position.set(0, L.cabH * 0.5, L.baffleFrontZ - L.baffleThick * 0.5);
    cabinetHost.add(baffleMesh);

    // ---- Front Woofer Assembly (Trim Ring + Rubber Surround + Woven Cone + Dust Cap + Fasteners) ----
    const segW = lodSeg(24, 14);
    const ringGeo = makeLatheProfile([
        [L.rWoofer * 0.88, -0.006 * S],
        [L.rWoofer * 1.06, -0.006 * S],
        [L.rWoofer * 1.06, 0.006 * S],
        [L.rWoofer * 0.98, 0.010 * S],
        [L.rWoofer * 0.88, 0.008 * S],
        [L.rWoofer * 0.88, -0.006 * S]
    ], segW);
    const wooferRing = markNamedPart(makeMesh('monitor_woofer_ring', ringGeo, matDarkMetal));
    wooferRing.rotation.x = Math.PI * 0.5;
    wooferRing.position.set(0, L.wooferY, L.baffleFrontZ);
    cabinetHost.add(wooferRing);
    ringGeo.dispose();

    const surroundGeo = makeLatheProfile([
        [L.rWoofer * 0.73, -0.004 * S],
        [L.rWoofer * 0.89, -0.004 * S],
        [L.rWoofer * 0.89, 0.006 * S],
        [L.rWoofer * 0.84, 0.013 * S],
        [L.rWoofer * 0.78, 0.013 * S],
        [L.rWoofer * 0.73, 0.004 * S],
        [L.rWoofer * 0.73, -0.004 * S]
    ], segW);
    const wooferSurround = markNamedPart(makeMesh('monitor_woofer_surround', surroundGeo, matRubber));
    wooferSurround.rotation.x = Math.PI * 0.5;
    wooferSurround.position.set(0, L.wooferY, L.baffleFrontZ);
    cabinetHost.add(wooferSurround);
    surroundGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rWoofer * 0.24, -0.020 * S],
        [L.rWoofer * 0.52, -0.010 * S],
        [L.rWoofer * 0.76, 0.005 * S],
        [L.rWoofer * 0.76, -0.002 * S],
        [0, -0.024 * S]
    ], segW);
    const wooferCone = markNamedPart(makeMesh('monitor_woofer_cone', coneGeo, matCone));
    wooferCone.rotation.x = Math.PI * 0.5;
    wooferCone.position.set(0, L.wooferY, L.baffleFrontZ);
    cabinetHost.add(wooferCone);
    coneGeo.dispose();

    const dustCapGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rWoofer * 0.27, -0.020 * S],
        [L.rWoofer * 0.24, -0.010 * S],
        [L.rWoofer * 0.14, -0.002 * S],
        [0, 0.001 * S]
    ], lodSeg(16, 10));
    const dustCap = markNamedPart(makeMesh('monitor_woofer_dustcap', dustCapGeo, matRubber));
    dustCap.rotation.x = Math.PI * 0.5;
    dustCap.position.set(0, L.wooferY, L.baffleFrontZ);
    cabinetHost.add(dustCap);
    dustCapGeo.dispose();

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.005 * S], [L.rScrew * 0.7, 0.007 * S], [0, 0.007 * S]], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const sc = makeMesh(`woofer_screw_${i + 1}`, screwGeo, matMetal);
        sc.rotation.x = Math.PI * 0.5;
        sc.position.set(Math.cos(ang) * L.rWoofer * 0.97, L.wooferY + Math.sin(ang) * L.rWoofer * 0.97, L.baffleFrontZ + 0.006 * S);
        cabinetHost.add(sc);
    }

    // ---- Front Tweeter Waveguide & Silk Dome ----
    const wgW = L.cabW * 0.62;
    const wgH = L.cabH * 0.22;
    const waveguideBay = markNamedPart(makeMesh(
        'monitor_tweeter_waveguide',
        makeRecessedPanel(wgW, wgH, 0.022 * S, 0.018 * S, 0.014 * S, 0.006 * S),
        matDarkMetal
    ));
    waveguideBay.position.set(0, L.tweeterY, L.baffleFrontZ + 0.002 * S);
    cabinetHost.add(waveguideBay);

    const hornGeo = makeLatheProfile([
        [L.rTweeter * 0.85, -0.008 * S],
        [L.rTweeter * 1.48, -0.008 * S],
        [L.rTweeter * 1.48, 0.008 * S],
        [L.rTweeter * 1.18, 0.006 * S],
        [L.rTweeter * 0.85, -0.002 * S],
        [L.rTweeter * 0.85, -0.008 * S]
    ], lodSeg(20, 12), [1.22, 1.0, 1.0]);
    const tweeterHorn = makeMesh('monitor_tweeter_horn', hornGeo, matBaffle);
    tweeterHorn.rotation.x = Math.PI * 0.5;
    tweeterHorn.position.set(0, L.tweeterY, L.baffleFrontZ + 0.004 * S);
    cabinetHost.add(tweeterHorn);
    hornGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rTweeter * 0.90, -0.006 * S],
        [L.rTweeter * 0.86, 0.002 * S],
        [L.rTweeter * 0.52, 0.011 * S],
        [0, 0.014 * S]
    ], lodSeg(16, 10));
    const tweeterDome = markNamedPart(makeMesh('monitor_tweeter_dome', domeGeo, matTweeter));
    tweeterDome.rotation.x = Math.PI * 0.5;
    tweeterDome.position.set(0, L.tweeterY, L.baffleFrontZ + 0.002 * S);
    cabinetHost.add(tweeterDome);
    domeGeo.dispose();

    makeStrutBetween(
        'tweeter_phase_guard',
        [-L.rTweeter * 1.20, L.tweeterY, L.baffleFrontZ + 0.015 * S],
        [L.rTweeter * 1.20, L.tweeterY, L.baffleFrontZ + 0.015 * S],
        0.0032 * S, matMetal, { parent: cabinetHost, embed: 0.004 * S }
    );

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const tsc = makeMesh(`tweeter_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            tsc.rotation.x = Math.PI * 0.5;
            tsc.position.set(sx * (wgW * 0.42), L.tweeterY + sy * (wgH * 0.38), L.baffleFrontZ + 0.010 * S);
            cabinetHost.add(tsc);
        }
    }
    screwGeo.dispose();

    // ---- Front Bass Reflex Port, Power LED & Brand Badge ----
    const bassPort = markNamedPart(makeMesh(
        'monitor_bass_reflex_port',
        makeRecessedPanel(L.cabW * 0.64, L.cabH * 0.072, 0.028 * S, 0.009 * S, 0.022 * S, 0.004 * S),
        matRubber
    ));
    bassPort.position.set(0, L.portY, L.baffleFrontZ - 0.004 * S);
    cabinetHost.add(bassPort);

    const badgeFrame = markNamedPart(makeMesh(
        'monitor_front_badge',
        makeRoundedBox(L.cabW * 0.36, 0.024 * S, 0.008 * S, 0.0025 * S, 1, 2.5),
        matDarkMetal
    ));
    badgeFrame.position.set(-L.cabW * 0.14, L.badgeY, L.baffleFrontZ + 0.003 * S);
    cabinetHost.add(badgeFrame);
    mountSurfaceDecal('monitor_front_badge_decal', badgeFrame, matFrontBadge, [L.cabW * 0.32, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: cabinetHost
    });

    const ledBezel = makeMesh('monitor_led_bezel', makeRoundedBox(0.032 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
    ledBezel.position.set(L.cabW * 0.24, L.badgeY, L.baffleFrontZ + 0.003 * S);
    const powerLed = markNamedPart(makeMesh('monitor_power_led', makeRoundedBox(0.022 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false));
    powerLed.position.set(L.cabW * 0.24, L.badgeY, L.baffleFrontZ + 0.007 * S);
    cabinetHost.add(ledBezel, powerLed);

    // ---- Optional Removable Magnetic Front Acoustic Grille ----
    if (L.hasFrontGrille) {
        const gW = L.cabW * 0.84;
        const gH = L.cabH * 0.56;
        const gY = L.wooferY + 0.025 * S;
        const gZ = L.baffleFrontZ + 0.020 * S;
        const barT = 0.010 * S;
        const grilleTop = markNamedPart(makeMesh('grille_frame_top', makeRoundedBox(gW, barT, barT, 0.003 * S, 1, 2.5), matDarkMetal));
        grilleTop.position.set(0, gY + gH * 0.5, gZ);
        const grilleBot = makeMesh('grille_frame_bot', makeRoundedBox(gW, barT, barT, 0.003 * S, 1, 2.5), matDarkMetal);
        grilleBot.position.set(0, gY - gH * 0.5, gZ);
        const grilleL = makeMesh('grille_frame_l', makeRoundedBox(barT, gH - barT, barT, 0.003 * S, 1, 2.5), matDarkMetal);
        grilleL.position.set(gW * 0.5 - barT * 0.5, gY, gZ);
        const grilleR = makeMesh('grille_frame_r', makeRoundedBox(barT, gH - barT, barT, 0.003 * S, 1, 2.5), matDarkMetal);
        grilleR.position.set(-gW * 0.5 + barT * 0.5, gY, gZ);
        cabinetHost.add(grilleTop, grilleBot, grilleL, grilleR);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                makeStrutBetween(
                    `grille_standoff_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                    [sx * (gW * 0.45), gY + sy * (gH * 0.45), L.baffleFrontZ - 0.002 * S],
                    [sx * (gW * 0.45), gY + sy * (gH * 0.45), gZ],
                    0.004 * S, matMetal, { parent: cabinetHost, embed: 0.003 * S }
                );
            }
        }
        const ribCount = 5;
        for (let r = 0; r < ribCount; r++) {
            const ry = gY - gH * 0.36 + (r / (ribCount - 1)) * gH * 0.72;
            const rib = makeMesh(`grille_rib_${r + 1}`, makeRoundedBox(gW - barT * 1.8, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.4), matMetal);
            rib.position.set(0, ry, gZ);
            cabinetHost.add(rib);
        }
    }

    // ---- Rear Amplifier Backplate, Heat-Sink Fins, XLR/TRS I/O & Controls (Back 3/4 Polish) ----
    const rearZ = -L.cabD * 0.5;
    const ampPlate = markNamedPart(makeMesh(
        'monitor_rear_amp_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.80, L.cabH * 0.84, 0.016 * S, 0.005 * S, 2, 2.5)),
        matDarkMetal
    ));
    ampPlate.position.set(0, L.cabH * 0.5, rearZ - 0.004 * S);
    cabinetHost.add(ampPlate);

    const finCount = 7;
    const finSpanW = L.cabW * 0.62;
    const finH = L.cabH * 0.24;
    for (let f = 0; f < finCount; f++) {
        const fx = -finSpanW * 0.5 + (f / (finCount - 1)) * finSpanW;
        const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, makeRoundedBox(0.007 * S, finH, 0.018 * S, 0.002 * S, 1, 2.4), matDarkMetal);
        fin.position.set(fx, L.cabH * 0.76, rearZ - 0.016 * S);
        cabinetHost.add(fin);
    }

    const specPlate = markNamedPart(makeMesh(
        'monitor_rear_spec_plate',
        makeRoundedBox(L.cabW * 0.66, L.cabH * 0.20, 0.008 * S, 0.002 * S, 1, 2.5),
        matBaffle
    ));
    specPlate.position.set(0, L.cabH * 0.50, rearZ - 0.013 * S);
    cabinetHost.add(specPlate);
    mountSurfaceDecal('monitor_rear_spec_decal', specPlate, matRearSpec, [L.cabW * 0.62, L.cabH * 0.18], {
        face: '-z', surfaceOffset: 0.0045, parent: cabinetHost
    });

    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.82, 0.018 * S], [0, 0.018 * S]], lodSeg(12, 8));
    for (const [idx, kx] of [-L.cabW * 0.20, 0].entries()) {
        const knob = markNamedPart(makeMesh(`rear_gain_knob_${idx + 1}`, knobGeo, matMetal));
        knob.rotation.x = -Math.PI * 0.5;
        knob.position.set(kx, L.cabH * 0.32, rearZ - 0.010 * S);
        cabinetHost.add(knob);
    }
    knobGeo.dispose();

    const xlrGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [L.rJack * 0.72, 0.012 * S], [L.rJack * 0.72, 0.004 * S], [0, 0.004 * S]], lodSeg(12, 8));
    const xlrJack = markNamedPart(makeMesh('rear_xlr_input', xlrGeo, matMetal));
    xlrJack.rotation.x = -Math.PI * 0.5;
    xlrJack.position.set(L.cabW * 0.21, L.cabH * 0.32, rearZ - 0.010 * S);
    cabinetHost.add(xlrJack);
    xlrGeo.dispose();

    const iecInlet = markNamedPart(makeMesh(
        'rear_ac_power_inlet',
        makeRecessedPanel(0.046 * S, 0.032 * S, 0.016 * S, 0.006 * S, 0.010 * S, 0.003 * S),
        matRubber
    ));
    iecInlet.rotation.y = Math.PI;
    iecInlet.position.set(-L.cabW * 0.16, L.cabH * 0.17, rearZ - 0.012 * S);
    cabinetHost.add(iecInlet);

    const powerSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.4), matRubber);
    powerSwitch.position.set(L.cabW * 0.14, L.cabH * 0.17, rearZ - 0.014 * S);
    const rearLed = makeMesh('rear_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    rearLed.position.set(L.cabW * 0.26, L.cabH * 0.17, rearZ - 0.014 * S);
    cabinetHost.add(powerSwitch, rearLed);

    // ---- Sockets & Analytical Colliders ----
    addSocket('top_stack', cabinetHost, [0, L.cabH + 0.007 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cable_port', cabinetHost, [L.cabW * 0.21, L.cabH * 0.32, rearZ - 0.022 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(cabinetHost, { name: 'col_monitor_cabinet', type: 'box', parentNode: cabinetHost, layer: 'prop' });
    if (L.hasIsolationStand) {
        addAutoCollider(standGroup, { name: 'col_monitor_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}