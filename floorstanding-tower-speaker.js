// Asset: floorstanding_tower_speaker | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Hi-Fi floorstanding tower speaker with isolation plinth, top tweeter pod, dynamic woofers, hinged acoustic grille & rear bi-wire terminals.

export const meta = {
    id: 'floorstanding_tower_speaker',
    name: 'Floorstanding Tower Speaker',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_playback', 'openable_grille', 'interior_decor'],
    sceneTags: ['speaker', 'hi_fi', 'audio', 'tower_speaker', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'piano_ebony', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wooferCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasAcousticGrille: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Reference Tower', values: { colorway: 'walnut_brass', accentColor: '', wooferCount: 2, hasAcousticGrille: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ash Monitor', values: { colorway: 'nordic_ash', accentColor: '', wooferCount: 1, hasAcousticGrille: true, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple-Woofer Flagship', values: { colorway: 'piano_ebony', accentColor: '', wooferCount: 3, hasAcousticGrille: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Listening Mode', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', wooferCount: 2, hasAcousticGrille: false, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Ebony Studio', values: { colorway: 'piano_ebony', accentColor: '#00E5FF', wooferCount: 3, hasAcousticGrille: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vinyl_turntable_console', 'hifi_tube_amplifier', 'mid_century_media_credenza', 'acoustic_lounge_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'piano_ebony', 'nordic_ash'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wooferCount = clampInt(options.wooferCount, 1, 3, 2);
    const hasAcousticGrille = options.hasAcousticGrille !== undefined ? Boolean(options.hasAcousticGrille) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wooferCount, hasAcousticGrille, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#85532E', baffle: '#2C2826', plinth: '#2A2E35',
            trim: '#D4A24C', darkMetal: '#363C45', cone: '#B87B3A',
            cloth: '#3D3733', rubber: '#22252A', glow: '#FF9E2C'
        },
        piano_ebony: {
            wood: '#2B3038', baffle: '#1E2228', plinth: '#1C2026',
            trim: '#C2CDD8', darkMetal: '#3E4550', cone: '#4F5A68',
            cloth: '#252930', rubber: '#181B20', glow: '#00E5FF'
        },
        nordic_ash: {
            wood: '#D2B48C', baffle: '#434952', plinth: '#3B4048',
            trim: '#C8B08A', darkMetal: '#4C535E', cone: '#7A838E',
            cloth: '#B8B0A4', rubber: '#2E3238', glow: '#FFF2A6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabBaseH = (wooferCount === 1 ? 0.78 : wooferCount === 2 ? 0.96 : 1.12) * S;
    const plinthH = 0.044 * S;
    const spikeLiftY = 0.036 * S;
    const plinthTopY = spikeLiftY + plinthH;
    const cabTopY = plinthTopY + cabBaseH;

    const L = strictLayout({
        S,
        wooferCount,
        hasAcousticGrille,
        smooth: roleProfile.smoothness || 2.35,
        bevelSeg: roleProfile.bevelSegments || 2,
        spikeLiftY,
        plinthW: 0.34 * S,
        plinthD: 0.42 * S,
        plinthH,
        plinthTopY,
        cabW: 0.255 * S,
        cabD: 0.335 * S,
        cabH: cabBaseH,
        cabTopY,
        baffleW: 0.215 * S,
        baffleThick: 0.022 * S,
        baffleFrontZ: 0.335 * S * 0.5 + 0.014 * S,
        rPuck: 0.020 * S,
        rMid: 0.062 * S,
        rWoofer: 0.078 * S,
        rTweeterPod: 0.044 * S,
        rPort: 0.034 * S,
        rPost: 0.011 * S,
        tweeterPodLen: 0.165 * S,
        tweeterPodY: cabTopY + 0.064 * S,
        grilleOpenMaxRad: 1.92
    });

    const matWood = makeMat('mat_speaker_wood', 'wood_natural', {
        color: pal.wood,
        roughness: colorway === 'piano_ebony' ? 0.44 : 0.68,
        metalness: 0.02,
        hdrClearcoat: colorway === 'piano_ebony' ? 0.72 : 0.18,
        weathering: roleProfile.weatheringPreset
    });
    const matBaffle = makeMat('mat_speaker_baffle', 'primary_surface', {
        color: pal.baffle, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_speaker_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.82, metalness: 0.06
    });
    const matTrim = makeMat('mat_speaker_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_speaker_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCone = makeMat('mat_speaker_cone', 'primary_surface', {
        color: pal.cone, roughness: 0.48, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_speaker_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_speaker_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matRedRing = makeMat('mat_speaker_term_red', 'secondary_trim', {
        color: '#C93B4B', roughness: 0.40, metalness: 0.08
    });
    const matGlow = makeMat('mat_speaker_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matFrontBadge = makeCanvasDecal('mat_speaker_front_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2E6D0';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY HI-FI', w * 0.5, h * 0.38, w - 32);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('REFERENCE TOWER · 800S', w * 0.5, h * 0.70, w - 32);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35, transparent: false });

    const matRearPlate = makeCanvasDecal('mat_speaker_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#20242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA6B2';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MODEL OP-800 TOWER', w * 0.5, h * 0.28, w - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '18px monospace';
        ctx.fillText('8 OHMS · 35Hz-28kHz', w * 0.5, h * 0.58, w - 24);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '16px monospace';
        ctx.fillText('BI-WIRE / BI-AMP INPUT', w * 0.5, h * 0.82, w - 24);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_speaker_wood) {
            matByName.mat_speaker_wood.color.set(p.wood);
            setBasePbr(matByName.mat_speaker_wood, { roughness: applied.colorway === 'piano_ebony' ? 0.44 : 0.68 });
        }
        if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
        if (matByName.mat_speaker_plinth) matByName.mat_speaker_plinth.color.set(p.plinth);
        if (matByName.mat_speaker_trim) matByName.mat_speaker_trim.color.set(p.trim);
        if (matByName.mat_speaker_dark_metal) matByName.mat_speaker_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
        if (matByName.mat_speaker_cloth) matByName.mat_speaker_cloth.color.set(p.cloth);
        if (matByName.mat_speaker_rubber) matByName.mat_speaker_rubber.color.set(p.rubber);
        if (matByName.mat_speaker_led) {
            matByName.mat_speaker_led.color.set(g);
            setDayEmissive(matByName.mat_speaker_led, g, 0.28);
            setNightEmissive(matByName.mat_speaker_led, g, 1.65);
        }
    });

    // 1. Isolation Plinth, Outrigger Bars & Brass Floor Spikes
    const plinthMesh = markNamedPart(makeMesh(
        'speaker_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, L.bevelSeg, L.smooth)),
        matPlinth
    ));
    plinthMesh.position.set(0, L.spikeLiftY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthTrim = makeMesh(
        'speaker_plinth_trim',
        makeRoundedBox(L.plinthW - 0.024 * S, 0.010 * S, L.plinthD - 0.024 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    plinthTrim.position.set(0, L.plinthTopY + 0.002 * S, 0);
    animGroup.add(plinthTrim);

    const puckGeo = makeLatheProfile([
        [0, 0], [L.rPuck, 0], [L.rPuck, 0.008 * S], [L.rPuck * 0.78, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(12, 8));
    const spikeGeo = makeLatheProfile([
        [0, 0.008 * S], [0.004 * S, 0.010 * S], [0.014 * S, 0.038 * S], [0.017 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(10, 8));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.5 + 0.016 * S);
            const fz = sz * (L.plinthD * 0.5 - 0.042 * S);
            const outrigger = makeMesh(
                `speaker_outrigger_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.040 * S, 0.006 * S, 1, 2.5)),
                matDarkMetal
            );
            outrigger.position.set(sx * (L.plinthW * 0.5 - 0.006 * S), L.spikeLiftY + 0.018 * S, fz);
            const puck = makeMesh(`speaker_floor_puck_${tag}`, puckGeo, matDarkMetal);
            puck.position.set(fx, 0, fz);
            const spike = makeMesh(`speaker_brass_spike_${tag}`, spikeGeo, matTrim);
            spike.position.set(fx, 0, fz);
            animGroup.add(outrigger, puck, spike);
        }
    }
    puckGeo.dispose();
    spikeGeo.dispose();

    // 2. Main Acoustic Tower Cabinet & Recessed Leather Front Baffle
    const cabMesh = markNamedPart(makeMesh(
        'speaker_cabinet_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, L.bevelSeg, L.smooth, { taper: 0.94, taperAnchor: 'bottom' })),
        matWood
    ));
    cabMesh.position.set(0, L.plinthTopY + L.cabH * 0.5 - 0.004 * S, 0);
    animGroup.add(cabMesh);

    for (const sgn of [-1, 1]) {
        const sideStrip = makeMesh(
            `speaker_side_accent_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, L.cabH * 0.84, 0.022 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        sideStrip.position.set(sgn * (L.cabW * 0.488), L.plinthTopY + L.cabH * 0.50, L.cabD * 0.34);
        animGroup.add(sideStrip);
    }

    const baffleH = L.cabH - 0.056 * S;
    const baffleCenterY = L.plinthTopY + L.cabH * 0.50;
    const baffleMesh = markNamedPart(makeMesh(
        'speaker_front_baffle',
        makeRecessedPanel(L.baffleW, baffleH, L.baffleThick, 0.016 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
        matBaffle
    ));
    baffleMesh.position.set(0, baffleCenterY, L.cabD * 0.5 + 0.003 * S);
    animGroup.add(baffleMesh);

    const topInlay = makeMesh(
        'speaker_top_inlay',
        makeRoundedBox(L.cabW * 0.72, 0.012 * S, L.cabD * 0.74, 0.005 * S, 1, 2.5),
        matBaffle
    );
    topInlay.position.set(0, L.cabTopY + 0.002 * S, -0.008 * S);
    animGroup.add(topInlay);

    // 3. Top-Mounted Nautilus-Style Sculpted Tweeter Pod
    const neckMesh = makeMesh(
        'speaker_tweeter_neck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, 0.072 * S, 0.012 * S, 2, 2.4)),
        matDarkMetal
    );
    neckMesh.position.set(0, L.cabTopY + 0.020 * S, 0.010 * S);
    animGroup.add(neckMesh);

    const neckCollar = makeMesh(
        'speaker_tweeter_collar',
        makeRoundedBox(0.064 * S, 0.012 * S, 0.084 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    neckCollar.position.set(0, L.cabTopY + 0.009 * S, 0.010 * S);
    animGroup.add(neckCollar);

    const tweeterPodGeo = makeLatheProfile([
        [0, -0.115 * S], [0.008 * S, -0.105 * S], [0.022 * S, -0.058 * S],
        [L.rTweeterPod * 0.88, -0.005 * S], [L.rTweeterPod, 0.036 * S],
        [L.rTweeterPod * 0.94, 0.054 * S], [0, 0.054 * S]
    ], lodSeg(16, 10));
    const tweeterPod = markNamedPart(makeMesh('speaker_tweeter_pod', tweeterPodGeo, matDarkMetal));
    tweeterPod.rotation.x = Math.PI * 0.5;
    tweeterPod.position.set(0, L.tweeterPodY, 0.018 * S);
    animGroup.add(tweeterPod);
    tweeterPodGeo.dispose();

    const twRingGeo = makeLatheProfile([
        [0, 0], [L.rTweeterPod * 0.95, 0], [L.rTweeterPod * 0.98, 0.010 * S],
        [L.rTweeterPod * 0.72, 0.014 * S], [0, 0.006 * S]
    ], lodSeg(16, 10));
    const twRing = makeMesh('speaker_tweeter_bezel', twRingGeo, matTrim);
    twRing.rotation.x = Math.PI * 0.5;
    twRing.position.set(0, L.tweeterPodY, 0.070 * S);
    animGroup.add(twRing);
    twRingGeo.dispose();

    const twDomeGeo = makeLatheProfile([
        [0, 0], [L.rTweeterPod * 0.54, 0], [L.rTweeterPod * 0.48, 0.012 * S],
        [L.rTweeterPod * 0.28, 0.022 * S], [0, 0.025 * S]
    ], lodSeg(14, 10));
    const twDome = makeMesh('speaker_tweeter_dome', twDomeGeo, matCone);
    twDome.rotation.x = Math.PI * 0.5;
    twDome.position.set(0, L.tweeterPodY, 0.076 * S);
    animGroup.add(twDome);
    twDomeGeo.dispose();

    // 4. Sculpted Acoustic Driver Builder (Midrange + Woofers)
    const screwGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0], [0.0055 * S, 0.006 * S], [0, 0.007 * S]
    ], 6);

    const buildDriver = (namePrefix, centerY, radius) => {
        const baseZ = L.baffleFrontZ - 0.004 * S;
        const bezelGeo = makeLatheProfile([
            [0, 0], [radius, 0], [radius * 1.02, 0.010 * S],
            [radius * 0.86, 0.013 * S], [radius * 0.82, 0.004 * S], [0, 0.004 * S]
        ], lodSeg(18, 12));
        const bezel = markNamedPart(makeMesh(`${namePrefix}_bezel`, bezelGeo, matTrim));
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, centerY, baseZ);
        bezelGeo.dispose();

        const surroundGeo = makeLatheProfile([
            [0, 0.002 * S], [radius * 0.84, 0.002 * S], [radius * 0.80, 0.014 * S],
            [radius * 0.72, 0.016 * S], [radius * 0.65, 0.006 * S], [0, 0.006 * S]
        ], lodSeg(18, 12));
        const surround = makeMesh(`${namePrefix}_surround`, surroundGeo, matRubber);
        surround.rotation.x = Math.PI * 0.5;
        surround.position.set(0, centerY, baseZ + 0.003 * S);
        surroundGeo.dispose();

        const coneGeo = makeLatheProfile([
            [0, -0.014 * S], [radius * 0.24, -0.012 * S], [radius * 0.52, 0.002 * S],
            [radius * 0.68, 0.012 * S], [radius * 0.64, 0.014 * S], [0, -0.010 * S]
        ], lodSeg(18, 12));
        const cone = makeMesh(`${namePrefix}_cone`, coneGeo, matCone);
        cone.rotation.x = Math.PI * 0.5;
        cone.position.set(0, centerY, baseZ + 0.005 * S);
        coneGeo.dispose();

        const plugGeo = makeLatheProfile([
            [0, -0.008 * S], [radius * 0.22, -0.008 * S], [radius * 0.19, 0.010 * S],
            [radius * 0.09, 0.022 * S], [0, 0.025 * S]
        ], lodSeg(12, 8));
        const plug = makeMesh(`${namePrefix}_phase_plug`, plugGeo, matTrim);
        plug.rotation.x = Math.PI * 0.5;
        plug.position.set(0, centerY, baseZ + 0.004 * S);
        plugGeo.dispose();

        animGroup.add(bezel, surround, cone, plug);

        const rScrew = radius * 0.92;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const bolt = makeMesh(`${namePrefix}_bolt_${i + 1}`, screwGeo, matDarkMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(Math.cos(ang) * rScrew, centerY + Math.sin(ang) * rScrew, baseZ + 0.010 * S);
            animGroup.add(bolt);
        }
    };

    const midY = L.cabTopY - 0.125 * S;
    buildDriver('driver_midrange', midY, L.rMid);

    const wooferTopY = midY - L.rMid - 0.115 * S;
    const wooferStep = 0.185 * S;
    for (let i = 0; i < L.wooferCount; i++) {
        buildDriver(`driver_woofer_${i + 1}`, wooferTopY - i * wooferStep, L.rWoofer);
    }
    screwGeo.dispose();

    // Front Brand Plaque & Localized Emissive Status LED
    const badgeY = L.plinthTopY + 0.068 * S;
    const badgeFrame = markNamedPart(makeMesh(
        'speaker_front_badge_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matDarkMetal
    ));
    badgeFrame.position.set(0, badgeY, L.baffleFrontZ + 0.002 * S);
    animGroup.add(badgeFrame);

    mountSurfaceDecal('speaker_front_badge_decal', badgeFrame, matFrontBadge, [0.104 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const statusLed = markNamedPart(makeMesh(
        'speaker_status_led',
        makeRoundedBox(0.036 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    ));
    statusLed.position.set(0, badgeY + 0.034 * S, L.baffleFrontZ + 0.002 * S);
    animGroup.add(statusLed);

    // 5. Articulated Magnetic Acoustic Grille (Hinged on Viewer-Left -X Edge, Swings Outward +Z)
    if (L.hasAcousticGrille) {
        const grilleW = L.baffleW - 0.014 * S;
        const grilleTopY = wooferTopY + L.rWoofer + 0.026 * S;
        const grilleBotY = wooferTopY - (L.wooferCount - 1) * wooferStep - L.rWoofer - 0.026 * S;
        const grilleH = Math.max(0.22 * S, grilleTopY - grilleBotY);
        const grilleMidY = (grilleTopY + grilleBotY) * 0.5;

        const grillePivot = markNamedPart(mountPivotAtLocal('grille_pivot', animGroup, [-grilleW * 0.5, grilleMidY, L.baffleFrontZ + 0.014 * S], {
            role: 'hinged_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const grilleOff = makeOffsetGroup(grillePivot, 'grille_open_offset', {
            rot: [0, -openAmount * L.grilleOpenMaxRad, 0]
        });

        const grilleFrame = markNamedPart(makeMesh(
            'speaker_grille_frame',
            makeRecessedPanel(grilleW, grilleH, 0.018 * S, 0.016 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }),
            matDarkMetal
        ));
        grilleFrame.position.set(grilleW * 0.5, 0, 0.009 * S);

        const grilleCloth = makeMesh(
            'speaker_grille_cloth',
            makeRoundedBox(grilleW - 0.022 * S, grilleH - 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.4),
            matCloth
        );
        grilleCloth.position.set(grilleW * 0.5, 0, 0.013 * S);
        grilleOff.add(grilleFrame, grilleCloth);

        for (const frac of [-0.30, 0, 0.30]) {
            const slat = makeMesh(
                `speaker_grille_rib_${frac < 0 ? 'l' : frac > 0 ? 'r' : 'c'}`,
                makeRoundedBox(0.008 * S, grilleH - 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.5),
                matTrim
            );
            slat.position.set(grilleW * (0.5 + frac), 0, 0.019 * S);
            grilleOff.add(slat);
        }

        for (const sy of [-1, 1]) {
            const pin = makeMesh(
                `speaker_grille_magnet_${sy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.012 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.5),
                matTrim
            );
            pin.position.set(grilleW - 0.012 * S, sy * (grilleH * 0.36), -0.002 * S);
            grilleOff.add(pin);
        }

        addSocket('interior_socket', grilleOff, [grilleW * 0.5, 0, 0.024 * S], [0, 0, 0], {
            accepts: ['prop_small', 'vfx_status']
        });
    }

    // 6. Back 3/4 Polish: Flared Bass-Reflex Ports, Heatsink & Recessed Bi-Wire Binding Post Cup
    const rearZ = -L.cabD * 0.5;
    const portGeo = makeLatheProfile([
        [0, 0], [L.rPort * 0.72, 0], [L.rPort * 0.76, 0.022 * S],
        [L.rPort, 0.030 * S], [L.rPort * 0.96, 0.034 * S], [L.rPort * 0.62, 0.020 * S], [0, 0.006 * S]
    ], lodSeg(16, 10));
    const portThroatGeo = makeLatheProfile([
        [0, 0], [L.rPort * 0.58, 0], [L.rPort * 0.58, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));

    const portYs = [L.cabTopY - 0.16 * S, L.plinthTopY + L.cabH * 0.44];
    for (const [idx, py] of portYs.entries()) {
        const port = markNamedPart(makeMesh(`speaker_bass_port_${idx + 1}`, portGeo, matDarkMetal));
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(0, py, rearZ + 0.020 * S);
        const throat = makeMesh(`speaker_bass_throat_${idx + 1}`, portThroatGeo, matRubber);
        throat.rotation.x = -Math.PI * 0.5;
        throat.position.set(0, py, rearZ + 0.014 * S);
        animGroup.add(port, throat);
    }
    portGeo.dispose();
    portThroatGeo.dispose();

    const heatsinkY = L.plinthTopY + 0.255 * S;
    const heatsinkBack = makeMesh(
        'speaker_rear_crossover_plate',
        makeRoundedBox(0.148 * S, 0.088 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matDarkMetal
    );
    heatsinkBack.position.set(0, heatsinkY, rearZ - 0.003 * S);
    animGroup.add(heatsinkBack);
    for (let f = -3; f <= 3; f++) {
        const fin = makeMesh(
            `speaker_heatsink_fin_${f + 4}`,
            makeRoundedBox(0.008 * S, 0.074 * S, 0.014 * S, 0.002 * S, 1, 2.5),
            matDarkMetal
        );
        fin.position.set(f * 0.019 * S, heatsinkY, rearZ - 0.012 * S);
        animGroup.add(fin);
    }

    const termY = L.plinthTopY + 0.125 * S;
    const termCup = markNamedPart(makeMesh(
        'speaker_terminal_cup',
        makeRecessedPanel(0.146 * S, 0.124 * S, 0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matDarkMetal
    ));
    termCup.position.set(0, termY, rearZ - 0.005 * S);
    animGroup.add(termCup);

    mountSurfaceDecal('speaker_rear_spec_decal', termCup, matRearPlate, [0.112 * S, 0.044 * S], {
        face: '-z', offsetUV: [0, 0.028 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost, 0.012 * S], [L.rPost * 0.72, 0.015 * S],
        [L.rPost * 0.92, 0.024 * S], [L.rPost * 0.86, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(10, 8));
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.16, 0], [L.rPost * 1.16, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(10, 8));

    const postOffsets = [
        { tag: 'hf_pos', x: 0.032 * S, y: termY - 0.010 * S, isPos: true },
        { tag: 'hf_neg', x: -0.032 * S, y: termY - 0.010 * S, isPos: false },
        { tag: 'lf_pos', x: 0.032 * S, y: termY - 0.042 * S, isPos: true },
        { tag: 'lf_neg', x: -0.032 * S, y: termY - 0.042 * S, isPos: false }
    ];
    for (const p of postOffsets) {
        const post = makeMesh(`speaker_binding_post_${p.tag}`, postGeo, matTrim);
        post.rotation.x = -Math.PI * 0.5;
        post.position.set(p.x, p.y, rearZ - 0.008 * S);
        const colRing = makeMesh(`speaker_post_ring_${p.tag}`, ringGeo, p.isPos ? matRedRing : matRubber);
        colRing.rotation.x = -Math.PI * 0.5;
        colRing.position.set(p.x, p.y, rearZ - 0.010 * S);
        animGroup.add(post, colRing);
    }
    postGeo.dispose();
    ringGeo.dispose();

    makeStrutBetween('speaker_biwire_jumper_pos', [0.032 * S, termY - 0.010 * S, rearZ - 0.022 * S], [0.032 * S, termY - 0.042 * S, rearZ - 0.022 * S], 0.004 * S, matTrim, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('speaker_biwire_jumper_neg', [-0.032 * S, termY - 0.010 * S, rearZ - 0.022 * S], [-0.032 * S, termY - 0.042 * S, rearZ - 0.022 * S], 0.004 * S, matTrim, { parent: animGroup, embed: 0.004 * S });

    // 7. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.tweeterPodY + L.rTweeterPod, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('cable_port', animGroup, [0, termY - 0.026 * S, rearZ - 0.036 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(cabMesh, { name: 'col_speaker_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plinthMesh, { name: 'col_speaker_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });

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