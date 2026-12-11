// Asset: studio_monitor_speaker | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Nearfield Reference Studio Monitor with Kevlar Woofer, Flared Waveguide, Rear Amp Heatsink & Acoustic Isolation Stand
// Authoring: Modular V1.0 Recipe -> Deterministic AST Tree-Shaking

export const meta = {
    id: 'studio_monitor_speaker',
    name: 'Studio Monitor Speaker',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_monitor', 'audio_playback', 'desktop_equipment', 'tilt_adjustable'],
    sceneTags: ['speaker', 'studio_monitor', 'audio', 'creator_studio', 'music', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'classic_ivory', 'walnut_reference'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinetAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        hasIsoStand: { type: 'boolean', group: 'structure', default: true },
        hasAcousticGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Graphite Reference Monitor', values: { colorway: 'studio_graphite', accentColor: '', cabinetAspect: 1.0, hasIsoStand: true, hasAcousticGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 5" Ivory Monitor', values: { colorway: 'classic_ivory', accentColor: '', cabinetAspect: 0.88, hasIsoStand: false, hasAcousticGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Walnut 8" Mastering Rig', values: { colorway: 'walnut_reference', accentColor: '', cabinetAspect: 1.18, hasIsoStand: true, hasAcousticGuards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Mixing Session', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', cabinetAspect: 1.06, hasIsoStand: true, hasAcousticGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Ivory Isolation Pair', values: { colorway: 'classic_ivory', accentColor: '#FF9E2C', cabinetAspect: 0.94, hasIsoStand: true, hasAcousticGuards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['creator_studio_desk', 'studio_condenser_mic_arm', 'usb_audio_interface', 'acoustic_foam_wall_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'classic_ivory', 'walnut_reference'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinetAspect = clamp(options.cabinetAspect, 0.88, 1.18, 1.0);
    const hasIsoStand = options.hasIsoStand !== undefined ? Boolean(options.hasIsoStand) : true;
    const hasAcousticGuards = options.hasAcousticGuards !== undefined ? Boolean(options.hasAcousticGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinetAspect, hasIsoStand, hasAcousticGuards, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_graphite: { cab: '#2D323B', baffle: '#1E2229', cone: '#E2B43C', rubber: '#181B20', metal: '#586270', dome: '#C6D0DC', glow: '#00E5FF', switchRed: '#C93B4B' },
        classic_ivory: { cab: '#E7E3DA', baffle: '#252931', cone: '#3B424D', rubber: '#1C2026', metal: '#B8C4D0', dome: '#D6DFE8', glow: '#00E5FF', switchRed: '#C93B4B' },
        walnut_reference: { cab: '#7C502D', baffle: '#232120', cone: '#D9C398', rubber: '#1A1918', metal: '#D4A24C', dome: '#E5CFA0', glow: '#FF9E2C', switchRed: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = 0.245 * cabinetAspect * S;
    const cabH = 0.365 * S;
    const cabD = 0.275 * S;
    const standH = hasIsoStand ? 0.068 * S : 0.016 * S;
    const baffleThick = 0.022 * S;
    const rWoofer = Math.min(cabW * 0.37, cabH * 0.245);
    const rTweeter = rWoofer * 0.44;

    const L = strictLayout({
        S, cabW, cabH, cabD, standH, baffleThick, rWoofer, rTweeter,
        baffleZ: cabD * 0.5 + 0.002 * S + baffleThick * 0.5,
        wooferY: cabH * 0.39,
        tweeterY: cabH * 0.755,
        portY: cabH * 0.095,
        tiltRad: hasIsoStand ? 0.087 : 0.0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matCab = makeMat('mat_monitor_cab', 'primary_surface', {
        color: pal.cab, roughness: 0.56, metalness: 0.04,
        microKind: colorway === 'walnut_reference' ? 'wood' : 'panel_lines', aoMode: 'warm'
    });
    const matBaffle = makeMat('mat_monitor_baffle', 'secondary_trim', {
        color: pal.baffle, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matCone = makeMat('mat_monitor_cone', 'cloth_accent', {
        color: pal.cone, roughness: 0.64, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDome = makeMat('mat_monitor_dome', 'metal_hardware', {
        color: pal.dome, roughness: 0.16, metalness: 0.46, hdrMetalness: 0.84
    });
    const matSwitch = makeMat('mat_monitor_switch', 'cloth_accent', {
        color: pal.switchRed, roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_monitor_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A8594';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D PRO-M6', w * 0.5, h * 0.42, w * 0.86);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('REFERENCE MONITOR', w * 0.5, h * 0.74, w * 0.86);
    }, { width: 256, height: 96, roughness: 0.35, metalness: 0.20, transparent: false });

    const matRearLegend = makeCanvasDecal('mat_monitor_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525964';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('STUDIO MONITOR PRO-M6', 28, 48, w - 56);
        ctx.fillStyle = '#9BA6B4';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('BI-AMPED 120W CLASS-D  |  42Hz-24kHz', 28, 82, w - 56);
        ctx.strokeStyle = '#3B424D';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(24, 102); ctx.lineTo(w - 24, 102);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('INPUT: BALANCED XLR / 1/4" TRS', 28, 134, w - 56);
        ctx.fillStyle = '#C2CDD8';
        ctx.font = '16px sans-serif';
        ctx.fillText('GAIN: -12dB..+6dB   HF TRIM: -2 / 0 / +2dB', 28, 166, w - 56);
        ctx.fillText('AC POWER: 100-240V ~ 50/60Hz  CE  FCC', 28, 198, w - 56);
        ctx.fillStyle = '#525964';
        ctx.fillRect(28, 220, w - 56, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(36, 223, 64, 8);
        ctx.fillRect(112, 223, 18, 8);
        ctx.fillRect(140, 223, 42, 8);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monitor_cab) matByName.mat_monitor_cab.color.set(p.cab);
        if (matByName.mat_monitor_baffle) matByName.mat_monitor_baffle.color.set(p.baffle);
        if (matByName.mat_monitor_cone) matByName.mat_monitor_cone.color.set(p.cone);
        if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
        if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
        if (matByName.mat_monitor_dome) matByName.mat_monitor_dome.color.set(p.dome);
        if (matByName.mat_monitor_glow) {
            matByName.mat_monitor_glow.color.set(g);
            setDayEmissive(matByName.mat_monitor_glow, g, 0.35);
            setNightEmissive(matByName.mat_monitor_glow, g, 1.65);
        }
    });

    // --- 1. Base / Acoustic Isolation Stand (Grounded at y = 0) ---
    const footGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.004 * S], [0.017 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const fxOff = L.cabW * 0.38;
    const fzOff = L.cabD * 0.36;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * fxOff, 0, sz * fzOff);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    if (hasIsoStand) {
        const standPlate = markNamedPart(makeMesh('iso_stand_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.014 * S, L.cabD * 0.92, 0.005 * S, 2, 2.5)), matMetal));
        standPlate.position.set(0, 0.016 * S, 0);
        animGroup.add(standPlate);

        const wedgeHalfD = L.cabD * 0.43;
        const wedgePts = [
            [-wedgeHalfD, 0.018 * S],
            [wedgeHalfD, 0.018 * S],
            [wedgeHalfD, L.standH + 0.014 * S],
            [-wedgeHalfD, L.standH - 0.010 * S]
        ];
        const foamWedgeGeo = makeBeveledExtrude(wedgePts, L.cabW * 0.86, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
        const foamWedge = markNamedPart(makeMesh('iso_stand_foam_wedge', foamWedgeGeo, matRubber));
        animGroup.add(foamWedge);

        const railBoltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.012 * S, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideRail = makeMesh(`iso_stand_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, L.cabD * 0.84, 0.004 * S, 2, 2.5)), matMetal);
            sideRail.position.set(sgn * (L.cabW * 0.45), 0.036 * S, 0);
            animGroup.add(sideRail);
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`iso_stand_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, railBoltGeo, matDome);
                bolt.rotation.z = Math.PI * 0.5;
                bolt.position.set(sgn * (L.cabW * 0.45 + 0.004 * S), 0.036 * S, sz * L.cabD * 0.30);
                animGroup.add(bolt);
            }
        }
        railBoltGeo.dispose();

        const frontLip = makeMesh('iso_stand_front_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.88, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matMetal);
        frontLip.position.set(0, L.standH + 0.012 * S, L.cabD * 0.45);
        animGroup.add(frontLip);
    }

    // --- 2. Tilting Speaker Cabinet Pivot (Zeroed Rest Pose + Offset Sink) ---
    const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', animGroup, [0, L.standH, 0], {
        role: 'acoustic_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 10] }
    }));
    const tiltOff = makeOffsetGroup(tiltPivot, 'tilt_offset', { rot: [-L.tiltRad, 0, 0] });

    // Primary Enclosure Body
    const cabMesh = markNamedPart(makeMesh('monitor_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, 3, L.smoothness)), matCab));
    cabMesh.position.set(0, L.cabH * 0.5, 0);
    tiltOff.add(cabMesh);

    // Top Acoustic Damping Inlay (top_down polish)
    const topCap = markNamedPart(makeMesh('monitor_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.80, 0.010 * S, L.cabD * 0.76, 0.004 * S, 2, 2.5)), matBaffle));
    topCap.position.set(0, L.cabH + 0.001 * S, -0.008 * S);
    tiltOff.add(topCap);

    // Optional Side Acoustic Guard Rails
    if (hasAcousticGuards) {
        const studGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.008 * S, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const guardRail = markNamedPart(makeMesh(`monitor_side_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.cabH * 0.74, 0.024 * S, 0.005 * S, 2, 2.5)), matMetal));
            guardRail.position.set(sgn * (L.cabW * 0.5 + 0.001 * S), L.cabH * 0.5, L.cabD * 0.24);
            tiltOff.add(guardRail);
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`monitor_side_stud_${tag}_${sy > 0 ? 't' : 'b'}`, studGeo, matDome);
                stud.rotation.z = Math.PI * 0.5;
                stud.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.cabH * 0.5 + sy * L.cabH * 0.29, L.cabD * 0.24);
                tiltOff.add(stud);
            }
        }
        studGeo.dispose();
    }

    // --- 3. Front Acoustic Baffle (+Z) ---
    const frontBaffle = markNamedPart(makeMesh('monitor_front_baffle', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.91, L.cabH * 0.92, L.baffleThick, 0.012 * S, 2, 2.4)), matBaffle));
    frontBaffle.position.set(0, L.cabH * 0.5, L.cabD * 0.5 + 0.002 * S);
    tiltOff.add(frontBaffle);

    // Woofer Outer Trim Ring
    const wooferRingGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rWoofer * 1.13, -0.006 * S], [L.rWoofer * 1.13, 0.004 * S],
        [L.rWoofer * 1.07, 0.009 * S], [L.rWoofer * 0.97, 0.009 * S], [L.rWoofer * 0.95, 0.002 * S], [0, 0.002 * S]
    ], 20);
    const wooferRing = markNamedPart(makeMesh('monitor_woofer_bezel', wooferRingGeo, matMetal));
    wooferRing.rotation.x = Math.PI * 0.5;
    wooferRing.position.set(0, L.wooferY, L.baffleZ);
    tiltOff.add(wooferRing);
    wooferRingGeo.dispose();

    // Woofer Half-Roll Rubber Surround
    const surroundGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rWoofer * 0.96, -0.004 * S], [L.rWoofer * 0.96, 0.004 * S],
        [L.rWoofer * 0.90, 0.014 * S], [L.rWoofer * 0.82, 0.013 * S], [L.rWoofer * 0.77, 0.003 * S], [0, 0.003 * S]
    ], 20);
    const wooferSurround = markNamedPart(makeMesh('monitor_woofer_surround', surroundGeo, matRubber));
    wooferSurround.rotation.x = Math.PI * 0.5;
    wooferSurround.position.set(0, L.wooferY, L.baffleZ + 0.001 * S);
    tiltOff.add(wooferSurround);
    surroundGeo.dispose();

    // Woofer Woven Kevlar / Aramid Parabolic Cone
    const coneGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rWoofer * 0.25, -0.022 * S], [L.rWoofer * 0.52, -0.012 * S],
        [L.rWoofer * 0.79, 0.005 * S], [L.rWoofer * 0.77, 0.008 * S],
        [L.rWoofer * 0.50, -0.008 * S], [L.rWoofer * 0.23, -0.017 * S], [0, -0.018 * S]
    ], 20);
    const wooferCone = markNamedPart(makeMesh('monitor_woofer_cone', coneGeo, matCone));
    wooferCone.rotation.x = Math.PI * 0.5;
    wooferCone.position.set(0, L.wooferY, L.baffleZ + 0.003 * S);
    tiltOff.add(wooferCone);
    coneGeo.dispose();

    // Woofer Center Dust Cap
    const dustCapGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rWoofer * 0.28, -0.018 * S], [L.rWoofer * 0.24, -0.006 * S],
        [L.rWoofer * 0.14, 0.002 * S], [0, 0.005 * S]
    ], 16);
    const dustCap = makeMesh('monitor_woofer_dustcap', dustCapGeo, matRubber);
    dustCap.rotation.x = Math.PI * 0.5;
    dustCap.position.set(0, L.wooferY, L.baffleZ + 0.003 * S);
    tiltOff.add(dustCap);
    dustCapGeo.dispose();

    // 6 Woofer Mounting Hex Screws
    const screwGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.007 * S, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const screw = makeMesh(`monitor_woofer_screw_${i + 1}`, screwGeo, matDome);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(Math.cos(ang) * L.rWoofer * 1.045, L.wooferY + Math.sin(ang) * L.rWoofer * 1.045, L.baffleZ + 0.008 * S);
        tiltOff.add(screw);
    }
    screwGeo.dispose();

    // Flared Elliptical Tweeter Waveguide & Silk/Titanium Dome
    const waveguideGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rTweeter * 1.38, -0.008 * S], [L.rTweeter * 1.38, 0.006 * S],
        [L.rTweeter * 1.24, 0.011 * S], [L.rTweeter * 0.84, 0.004 * S],
        [L.rTweeter * 0.54, -0.004 * S], [0, -0.004 * S]
    ], 18, [1.18, 1.0, 0.94]);
    const tweeterWaveguide = markNamedPart(makeMesh('monitor_tweeter_waveguide', waveguideGeo, matMetal));
    tweeterWaveguide.rotation.x = Math.PI * 0.5;
    tweeterWaveguide.position.set(0, L.tweeterY, L.baffleZ);
    tiltOff.add(tweeterWaveguide);
    waveguideGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rTweeter * 0.54, -0.006 * S], [L.rTweeter * 0.50, 0.002 * S],
        [L.rTweeter * 0.34, 0.009 * S], [L.rTweeter * 0.16, 0.012 * S], [0, 0.013 * S]
    ], 16);
    const tweeterDome = markNamedPart(makeMesh('monitor_tweeter_dome', domeGeo, matDome));
    tweeterDome.rotation.x = Math.PI * 0.5;
    tweeterDome.position.set(0, L.tweeterY, L.baffleZ + 0.001 * S);
    tiltOff.add(tweeterDome);
    domeGeo.dispose();

    if (hasAcousticGuards) {
        const gSpan = L.rTweeter * 1.32;
        for (const sy of [-1, 1]) {
            const barPts = [
                [-gSpan, L.tweeterY + sy * L.rTweeter * 0.36, L.baffleZ + 0.005 * S],
                [-gSpan * 0.48, L.tweeterY + sy * L.rTweeter * 0.36, L.baffleZ + 0.019 * S],
                [gSpan * 0.48, L.tweeterY + sy * L.rTweeter * 0.36, L.baffleZ + 0.019 * S],
                [gSpan, L.tweeterY + sy * L.rTweeter * 0.36, L.baffleZ + 0.005 * S]
            ];
            const guardBar = makeMesh(`monitor_tweeter_guard_${sy > 0 ? 'top' : 'bot'}`, makeTaperedTube(barPts, 0.0026 * S, 10, 6), matDome);
            tiltOff.add(guardBar);
        }
    }

    // Front Laminar Bass-Reflex Slot Port
    const bassPort = markNamedPart(makeMesh('monitor_bass_port', makeRecessedPanel(L.cabW * 0.68, 0.028 * S, 0.020 * S, 0.006 * S, 0.016 * S, 0.003 * S, { upAxis: '+z' }), matRubber));
    bassPort.position.set(0, L.portY, L.baffleZ - 0.005 * S);
    tiltOff.add(bassPort);

    // Front Power / Status LED Bezel & Glowing Bar
    const ledY = (L.wooferY + L.rWoofer * 1.12 + L.tweeterY - L.rTweeter * 1.18) * 0.5;
    const ledBezel = makeMesh('monitor_led_bezel', makeRoundedBox(0.034 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
    ledBezel.position.set(0, ledY, L.baffleZ + 0.002 * S);
    const ledBar = markNamedPart(makeMesh('monitor_power_led', makeRoundedBox(0.024 * S, 0.0055 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false));
    ledBar.position.set(0, ledY, L.baffleZ + 0.005 * S);
    tiltOff.add(ledBezel, ledBar);

    // Top-Front Brand Plaque + Canvas Decal
    const badgePlaque = makeMesh('monitor_brand_plaque', makeRoundedBox(L.cabW * 0.42, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.6), matMetal);
    badgePlaque.position.set(0, L.cabH * 0.915, L.baffleZ + 0.001 * S);
    tiltOff.add(badgePlaque);
    mountSurfaceDecal('monitor_brand_decal', badgePlaque, matFrontBadge, [L.cabW * 0.39, 0.017 * S], { face: '+z', surfaceOffset: 0.0025 * S, parent: tiltOff });

    // --- 4. Rear Amplifier, Heatsink & I/O Panel (-Z · back_34 Polish) ---
    const rearZ = -L.cabD * 0.5;
    const rearPlate = markNamedPart(makeMesh('monitor_rear_amp_plate', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.80, 0.020 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matMetal));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.cabH * 0.5, rearZ - 0.001 * S);
    tiltOff.add(rearPlate);

    // Upper-Rear Vertical Cooling Heatsink Fins
    const finCount = 7;
    const finSpanW = L.cabW * 0.64;
    const finGeo = makeRoundedBox(0.006 * S, L.cabH * 0.24, 0.018 * S, 0.002 * S, 1, 2.6);
    for (let i = 0; i < finCount; i++) {
        const fx = -finSpanW * 0.5 + (i / (finCount - 1)) * finSpanW;
        const fin = makeMesh(`monitor_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(fx, L.cabH * 0.72, rearZ - 0.010 * S);
        tiltOff.add(fin);
    }
    finGeo.dispose();

    // Rear Rotary Gain Knob + Twin Acoustic Room-Trim Dials
    const gainKnobGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.017 * S, 0.006 * S], [0.014 * S, 0.016 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const gainKnob = markNamedPart(makeMesh('monitor_rear_gain_knob', gainKnobGeo, matRubber));
    gainKnob.rotation.x = -Math.PI * 0.5;
    gainKnob.position.set(-L.cabW * 0.20, L.cabH * 0.50, rearZ - 0.005 * S);
    tiltOff.add(gainKnob);
    gainKnobGeo.dispose();

    const trimDialGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const [idx, dx] of [0.04, 0.20].entries()) {
        const dial = makeMesh(`monitor_rear_trim_dial_${idx + 1}`, trimDialGeo, matDome);
        dial.rotation.x = -Math.PI * 0.5;
        dial.position.set(dx * L.cabW, L.cabH * 0.50, rearZ - 0.005 * S);
        tiltOff.add(dial);
    }
    trimDialGeo.dispose();

    // Rear Balanced XLR & 1/4" TRS Input Jacks
    const xlrGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.010 * S], [0.011 * S, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const xlrJack = markNamedPart(makeMesh('monitor_rear_xlr_jack', xlrGeo, matRubber));
    xlrJack.rotation.x = -Math.PI * 0.5;
    xlrJack.position.set(-L.cabW * 0.20, L.cabH * 0.36, rearZ - 0.005 * S);
    tiltOff.add(xlrJack);
    xlrGeo.dispose();

    const trsGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.009 * S], [0.005 * S, 0.009 * S], [0.005 * S, 0.004 * S], [0, 0.004 * S]
    ], 10);
    const trsJack = makeMesh('monitor_rear_trs_jack', trsGeo, matDome);
    trsJack.rotation.x = -Math.PI * 0.5;
    trsJack.position.set(0.02 * L.cabW, L.cabH * 0.36, rearZ - 0.005 * S);
    tiltOff.add(trsJack);
    trsGeo.dispose();

    // Rear IEC Power Inlet, Red Rocker Switch & Rear Power Indicator LED
    const iecInlet = makeMesh('monitor_rear_iec_inlet', makeRecessedPanel(0.038 * S, 0.028 * S, 0.014 * S, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '+z' }), matRubber);
    iecInlet.rotation.y = Math.PI;
    iecInlet.position.set(0.20 * L.cabW, L.cabH * 0.36, rearZ - 0.006 * S);
    const powerSwitch = makeMesh('monitor_rear_power_switch', makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5), matSwitch);
    powerSwitch.rotation.x = 0.22;
    powerSwitch.position.set(0.20 * L.cabW, L.cabH * 0.23, rearZ - 0.008 * S);
    const rearLed = makeMesh('monitor_rear_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    rearLed.position.set(0.06 * L.cabW, L.cabH * 0.23, rearZ - 0.007 * S);
    tiltOff.add(iecInlet, powerSwitch, rearLed);

    // Lower-Rear Spec Plate + 512px I/O Legend Decal
    const rearSpecPlate = makeMesh('monitor_rear_spec_plate', makeRoundedBox(L.cabW * 0.64, L.cabH * 0.14, 0.006 * S, 0.002 * S, 1, 2.6), matBaffle);
    rearSpecPlate.position.set(-0.02 * L.cabW, L.cabH * 0.16, rearZ - 0.005 * S);
    tiltOff.add(rearSpecPlate);
    mountSurfaceDecal('monitor_rear_spec_decal', rearSpecPlate, matRearLegend, [L.cabW * 0.60, L.cabH * 0.125], { face: '-z', surfaceOffset: 0.0025 * S, parent: tiltOff });

    // --- 5. Sockets & Analytical Physics Collider ---
    addSocket('top_stack', tiltOff, [0, L.cabH + 0.006 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', tiltOff, [0, L.cabH * 0.56, rearZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_monitor_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}