// Asset: studio_condenser_mic | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'studio_condenser_mic',
    name: 'Studio Condenser Mic',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_microphone', 'articulated_tilt', 'audio_recording', 'creator_prop'],
    sceneTags: ['microphone', 'condenser', 'studio', 'podcast', 'creator', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'vintage_chrome', 'studio_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.03 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        micTilt: { type: 'number', group: 'state', default: 0.15, min: -0.5, max: 0.5, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Gold Studio', values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 0.38, hasPopFilter: true, micTilt: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Mic', values: { colorway: 'vintage_chrome', accentColor: '', standHeight: 0.30, hasPopFilter: false, micTilt: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Tall Broadcast Rig', values: { colorway: 'studio_crimson', accentColor: '', standHeight: 0.48, hasPopFilter: true, micTilt: -0.25, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'On-Air Night Session', values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', standHeight: 0.42, hasPopFilter: true, micTilt: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Vintage Chrome Bare', values: { colorway: 'vintage_chrome', accentColor: '#00E5FF', standHeight: 0.36, hasPopFilter: false, micTilt: -0.15, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['broadcast_boom_arm', 'studio_audio_interface', 'podcast_headphone_stand', 'acoustic_foam_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'vintage_chrome', 'studio_crimson'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.30, 0.48, 0.38);
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const micTilt = clamp(options.micTilt, -0.5, 0.5, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasPopFilter, micTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: { body: '#272C35', base: '#1E222A', trim: '#D4A24C', grille: '#383F4B', cloth: '#22252C', glow: '#FF3B6B' },
        vintage_chrome: { body: '#A8B4C2', base: '#3A3E46', trim: '#E0C078', grille: '#C8D2DC', cloth: '#2B303A', glow: '#00E5FF' },
        studio_crimson: { body: '#2B2D36', base: '#1C1E24', trim: '#C93B4B', grille: '#454C58', cloth: '#1F2228', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stemTopY = standHeight * S * 0.54;
    const yokeH = 0.115 * S;
    const L = strictLayout({
        S,
        rBase: 0.095 * S,
        footH: 0.008 * S,
        baseH: 0.036 * S,
        rStemLow: 0.015 * S,
        rStemUp: 0.010 * S,
        stemMidY: (0.036 + standHeight * 0.24) * S,
        yokeBaseY: stemTopY,
        yokeHalfW: 0.068 * S,
        tiltPivotY: stemTopY + yokeH,
        rShockOuter: 0.054 * S,
        shockHalfH: 0.032 * S,
        rBody: 0.030 * S,
        bodyBotY: -0.074 * S,
        bodyTopY: 0.056 * S,
        rGrille: 0.033 * S,
        grilleTopY: 0.138 * S,
        capsuleCenterY: 0.095 * S,
        popClampY: (0.036 + standHeight * 0.17) * S,
        popZ: 0.105 * S,
        rPop: 0.056 * S,
        tiltRad: micTilt * (42 * Math.PI / 180)
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_mic_base', 'secondary_trim', {
        color: pal.base, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_mic_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'carbon_weave'
    });
    const matCloth = makeMat('mat_mic_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalFrontBadge = makeCanvasDecal('decal_mic_front', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E8EDF5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, 26, Math.PI * 0.15, Math.PI * 0.85, true);
        ctx.quadraticCurveTo(w * 0.5, h * 0.54, w * 0.5 + 22, h * 0.46);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('U-87 PRO', w * 0.5, h * 0.72, w - 32);
        ctx.fillStyle = '#AAB4C4';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('48V STUDIO', w * 0.5, h * 0.88, w - 32);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.18, transparent: false });

    const decalRearPanel = makeCanvasDecal('decal_mic_rear', (ctx, w, h) => {
        ctx.fillStyle = '#151820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525B6A';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6ECF5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PAD  -10dB  0', w * 0.5, h * 0.28, w - 28);
        ctx.fillText('HPF   80Hz  FLAT', w * 0.5, h * 0.56, w - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CARDIOID · OMNI', w * 0.5, h * 0.84, w - 28);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.14, transparent: false });

    const decalBasePlaque = makeCanvasDecal('decal_base_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#F0F4FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STUDIO SERIES', w * 0.5, h * 0.62, w - 24);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_base) matByName.mat_mic_base.color.set(p.base);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_cloth) matByName.mat_mic_cloth.color.set(p.cloth);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.28);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
    });

    // --- 1. Heavy Weighted Studio Base & Cable Anchor ---
    const footPad = makeMesh('mic_base_pad', makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase * 0.98, L.footH], [0, L.footH]
    ], 24), matBase);
    const basePlinth = markNamedPart(makeMesh('mic_base_plinth', makeLatheProfile([
        [0, L.footH * 0.6],
        [L.rBase, L.footH * 0.6],
        [L.rBase, L.footH + 0.010 * S],
        [L.rBase * 0.92, L.baseH - 0.008 * S],
        [L.rBase * 0.72, L.baseH],
        [0, L.baseH]
    ], 28), matBody));
    const baseTrimRing = makeMesh('mic_base_trim_ring', makeLatheProfile([
        [0, L.footH + 0.008 * S],
        [L.rBase * 1.015, L.footH + 0.009 * S],
        [L.rBase * 1.015, L.footH + 0.015 * S],
        [L.rBase * 0.95, L.footH + 0.016 * S],
        [0, L.footH + 0.016 * S]
    ], 28), matTrim);
    animGroup.add(footPad, basePlinth, baseTrimRing);

    const basePlaqueHost = makeMesh('mic_base_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matTrim);
    basePlaqueHost.position.set(0, L.baseH * 0.62, L.rBase * 0.88);
    basePlaqueHost.rotation.x = -0.34;
    animGroup.add(basePlaqueHost);
    mountSurfaceDecal('mic_base_plaque_decal', basePlaqueHost, decalBasePlaque, [0.048 * S, 0.012 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearStrainBoot = makeMesh('mic_base_rear_boot', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.5)), matBase);
    rearStrainBoot.position.set(0, L.footH + 0.011 * S, -L.rBase * 0.94);
    animGroup.add(rearStrainBoot);

    // --- 2. Telescoping Stand Column & Clutch ---
    const stemCollar = makeMesh('mic_stem_collar', makeLatheProfile([
        [0, L.baseH - 0.006 * S],
        [L.rStemLow * 1.95, L.baseH - 0.006 * S],
        [L.rStemLow * 1.85, L.baseH + 0.014 * S],
        [L.rStemLow * 1.45, L.baseH + 0.024 * S],
        [0, L.baseH + 0.024 * S]
    ], 18), matTrim);
    const stemLower = markNamedPart(makeMesh('mic_stem_lower', makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rStemLow, L.baseH - 0.008 * S],
        [L.rStemLow, L.stemMidY + 0.008 * S],
        [0, L.stemMidY + 0.008 * S]
    ], 16), matBody));
    const clutchGrip = markNamedPart(makeMesh('mic_clutch_grip', makeLatheProfile([
        [0, L.stemMidY - 0.018 * S],
        [L.rStemLow * 1.38, L.stemMidY - 0.018 * S],
        [L.rStemLow * 1.48, L.stemMidY - 0.010 * S],
        [L.rStemLow * 1.48, L.stemMidY + 0.014 * S],
        [L.rStemLow * 1.28, L.stemMidY + 0.022 * S],
        [0, L.stemMidY + 0.022 * S]
    ], 18), matTrim));
    const stemUpper = markNamedPart(makeMesh('mic_stem_upper', makeLatheProfile([
        [0, L.stemMidY - 0.006 * S],
        [L.rStemUp, L.stemMidY - 0.006 * S],
        [L.rStemUp, L.yokeBaseY + 0.010 * S],
        [0, L.yokeBaseY + 0.010 * S]
    ], 16), matGrille));
    animGroup.add(stemCollar, stemLower, clutchGrip, stemUpper);

    const cableClip = makeMesh('mic_rear_cable_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5)), matBase);
    cableClip.position.set(0, L.stemMidY - 0.035 * S, -L.rStemLow - 0.006 * S);
    const standCable = makeMesh('mic_stand_xlr_cable', makeTaperedTube([
        [0, L.yokeBaseY - 0.015 * S, -L.rStemUp - 0.008 * S],
        [0, L.stemMidY - 0.035 * S, -L.rStemLow - 0.014 * S],
        [0, L.baseH + 0.035 * S, -L.rBase * 0.56],
        [0, L.footH + 0.012 * S, -L.rBase * 0.92]
    ], 0.0042 * S, 16, 8), matCloth);
    animGroup.add(cableClip, standCable);

    // --- 3. Sculpted U-Yoke & Trunnion Knobs ---
    const yokeHub = markNamedPart(makeMesh('mic_yoke_hub', makeLatheProfile([
        [0, L.yokeBaseY - 0.012 * S],
        [0.019 * S, L.yokeBaseY - 0.012 * S],
        [0.022 * S, L.yokeBaseY + 0.004 * S],
        [0.018 * S, L.yokeBaseY + 0.014 * S],
        [0, L.yokeBaseY + 0.014 * S]
    ], 16), matTrim));
    const yokeCrossbar = makeMesh('mic_yoke_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.0 + 0.014 * S, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.5)), matBody);
    yokeCrossbar.position.set(0, L.yokeBaseY + 0.008 * S, 0);
    animGroup.add(yokeHub, yokeCrossbar);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.016 * S, 0.004 * S], [0.016 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armCurve = [
            [sgn * (L.yokeHalfW - 0.004 * S), L.yokeBaseY + 0.006 * S, 0],
            [sgn * (L.yokeHalfW + 0.004 * S), L.yokeBaseY + 0.055 * S, 0],
            [sgn * L.yokeHalfW, L.tiltPivotY + 0.006 * S, 0]
        ];
        const yokeArm = markNamedPart(makeMesh(`mic_yoke_arm_${tag}`, makeTaperedTube(armCurve, [0.0085 * S, 0.0075 * S, 0.0080 * S], 12, 8, { profile: 'rect', aspect: 1.35 }), matBody));
        const thumbKnob = markNamedPart(makeMesh(`mic_thumb_knob_${tag}`, knobGeo, matTrim));
        thumbKnob.position.set(sgn * (L.yokeHalfW + 0.004 * S), L.tiltPivotY, 0);
        thumbKnob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(yokeArm, thumbKnob);
    }
    knobGeo.dispose();

    // --- 4. Articulated Tilt Pivot (`hinge_mechanism` zeroed rest pose) ---
    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', animGroup, [0, L.tiltPivotY, 0], {
        role: 'mic_tilt_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 48] }, defaultOpenRatio: micTilt
    }));
    const micTiltOff = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // --- 5. Spider Shock Mount Cage ---
    const makeRingPts = (rad, yVal, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, yVal, Math.sin(a) * rad]);
        }
        return pts;
    };
    const shockTopRing = markNamedPart(makeMesh('mic_shock_ring_top', makeTaperedTube(makeRingPts(L.rShockOuter, L.shockHalfH), 0.0055 * S, 28, 8, { closed: true }), matBody));
    const shockBotRing = markNamedPart(makeMesh('mic_shock_ring_bot', makeTaperedTube(makeRingPts(L.rShockOuter, -L.shockHalfH), 0.0055 * S, 28, 8, { closed: true }), matBody));
    const shockInnerCollar = makeMesh('mic_shock_inner_collar', makeLatheProfile([
        [0, -0.022 * S], [L.rBody + 0.006 * S, -0.022 * S], [L.rBody + 0.007 * S, 0.022 * S], [0, 0.022 * S]
    ], 22), matTrim);
    micTiltOff.add(shockTopRing, shockBotRing, shockInnerCollar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`mic_trunnion_axle_${tag}`, [sgn * (L.yokeHalfW + 0.006 * S), 0, 0], [sgn * (L.rShockOuter - 0.002 * S), 0, 0], 0.0055 * S, matTrim, { parent: micTiltOff, embed: 0.008 * S });
        makeStrutBetween(`mic_shock_side_bar_${tag}`, [sgn * L.rShockOuter, -L.shockHalfH, 0], [sgn * L.rShockOuter, L.shockHalfH, 0], 0.0050 * S, matBody, { parent: micTiltOff, embed: 0.006 * S });
    }
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ox = Math.cos(a) * L.rShockOuter;
        const oz = Math.sin(a) * L.rShockOuter;
        const ix = Math.cos(a) * (L.rBody + 0.004 * S);
        const iz = Math.sin(a) * (L.rBody + 0.004 * S);
        makeStrutBetween(`mic_shock_post_${i}`, [ox, -L.shockHalfH, oz], [ox, L.shockHalfH, oz], 0.0038 * S, matTrim, { parent: micTiltOff, embed: 0.005 * S });
        makeStrutBetween(`mic_elastic_up_${i}`, [ox, L.shockHalfH - 0.004 * S, oz], [ix, 0.012 * S, iz], 0.0024 * S, matCloth, { parent: micTiltOff, embed: 0.004 * S });
        makeStrutBetween(`mic_elastic_dn_${i}`, [ox, -L.shockHalfH + 0.004 * S, oz], [ix, -0.012 * S, iz], 0.0024 * S, matCloth, { parent: micTiltOff, embed: 0.004 * S });
    }

    // --- 6. Condenser Body, Switches, Decals & Acoustic Headbasket ---
    const micBody = markNamedPart(makeMesh('mic_body_shell', makeLatheProfile([
        [0, L.bodyBotY],
        [L.rBody * 0.72, L.bodyBotY],
        [L.rBody * 0.90, L.bodyBotY + 0.010 * S],
        [L.rBody, L.bodyBotY + 0.022 * S],
        [L.rBody * 1.03, 0.004 * S],
        [L.rBody * 1.01, L.bodyTopY - 0.008 * S],
        [L.rBody * 0.92, L.bodyTopY],
        [0, L.bodyTopY]
    ], 28), matBody));
    const micRingBot = makeMesh('mic_body_ring_bot', makeLatheProfile([
        [0, L.bodyBotY + 0.012 * S], [L.rBody * 1.05, L.bodyBotY + 0.013 * S], [L.rBody * 1.05, L.bodyBotY + 0.020 * S], [0, L.bodyBotY + 0.021 * S]
    ], 24), matTrim);
    const micRingTop = makeMesh('mic_body_ring_top', makeLatheProfile([
        [0, L.bodyTopY - 0.012 * S], [L.rBody * 1.07, L.bodyTopY - 0.011 * S], [L.rBody * 1.07, L.bodyTopY - 0.002 * S], [0, L.bodyTopY - 0.001 * S]
    ], 24), matTrim);
    const onAirRing = markNamedPart(makeMesh('mic_onair_ring', makeTaperedTube(makeRingPts(L.rBody * 1.045, L.bodyTopY - 0.018 * S, 24), 0.0028 * S, 24, 8, { closed: true }), matGlow, false));
    micTiltOff.add(micBody, micRingBot, micRingTop, onAirRing);

    const frontBadgePlate = markNamedPart(makeMesh('mic_front_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.008 * S, 0.0025 * S, 1, 2.5)), matTrim));
    frontBadgePlate.position.set(0, 0.010 * S, L.rBody * 0.94);
    micTiltOff.add(frontBadgePlate);
    mountSurfaceDecal('mic_front_badge_decal', frontBadgePlate, decalFrontBadge, [0.026 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearSwitchBay = markNamedPart(makeMesh('mic_rear_switch_bay', makeRecessedPanel(0.032 * S, 0.038 * S, 0.010 * S, 0.004 * S, 0.004 * S, 0.002 * S), matBody));
    rearSwitchBay.rotation.y = Math.PI;
    rearSwitchBay.position.set(0, 0.006 * S, -L.rBody * 0.94);
    const rearSwitchDecalHost = makeMesh('mic_rear_panel_plate', makeRoundedBox(0.026 * S, 0.030 * S, 0.004 * S, 0.0015 * S, 1, 2.5), matBase);
    rearSwitchDecalHost.position.set(0, 0.006 * S, -L.rBody * 1.04);
    const switchPad = makeMesh('mic_switch_pad', makeRoundedBox(0.008 * S, 0.004 * S, 0.007 * S, 0.001 * S, 1, 2.4), matTrim);
    switchPad.position.set(-0.006 * S, 0.016 * S, -L.rBody * 1.08);
    const switchHpf = makeMesh('mic_switch_hpf', makeRoundedBox(0.008 * S, 0.004 * S, 0.007 * S, 0.001 * S, 1, 2.4), matTrim);
    switchHpf.position.set(0.006 * S, 0.002 * S, -L.rBody * 1.08);
    const rearStatusLed = makeMesh('mic_rear_status_led', new THREE.SphereGeometry(0.0032 * S, 8, 6), matGlow, false);
    rearStatusLed.position.set(0, -0.008 * S, -L.rBody * 1.08);
    micTiltOff.add(rearSwitchBay, rearSwitchDecalHost, switchPad, switchHpf, rearStatusLed);
    mountSurfaceDecal('mic_rear_panel_decal', rearSwitchDecalHost, decalRearPanel, [0.024 * S, 0.026 * S], { face: '-z', surfaceOffset: 0.0045 });

    const grilleMesh = markNamedPart(makeMesh('mic_grille_mesh', makeLatheProfile([
        [0, L.bodyTopY - 0.004 * S],
        [L.rGrille * 0.94, L.bodyTopY - 0.004 * S],
        [L.rGrille, L.bodyTopY + 0.014 * S],
        [L.rGrille * 1.01, L.grilleTopY - 0.024 * S],
        [L.rGrille * 0.86, L.grilleTopY - 0.008 * S],
        [L.rGrille * 0.50, L.grilleTopY - 0.001 * S],
        [0, L.grilleTopY]
    ], 26), matGrille));
    const grilleArchPts = [];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const a = Math.PI * u;
        const rx = Math.cos(a) * (L.rGrille + 0.0025 * S);
        const ry = L.bodyTopY + 0.048 * S + Math.sin(a) * (L.grilleTopY - L.bodyTopY - 0.045 * S);
        grilleArchPts.push([rx, Math.max(L.bodyTopY - 0.002 * S, ry), 0]);
    }
    const grilleArch = markNamedPart(makeMesh('mic_grille_arch', makeTaperedTube([
        [L.rGrille + 0.0025 * S, L.bodyTopY - 0.002 * S, 0],
        ...grilleArchPts,
        [-(L.rGrille + 0.0025 * S), L.bodyTopY - 0.002 * S, 0]
    ], 0.0042 * S, 24, 8, { profile: 'rect', aspect: 1.25 }), matTrim));
    const grilleBandMid = makeMesh('mic_grille_band_mid', makeTaperedTube(makeRingPts(L.rGrille + 0.002 * S, L.bodyTopY + 0.042 * S, 24), 0.0028 * S, 24, 8, { closed: true }), matTrim);
    const grilleCrownCap = makeMesh('mic_grille_crown_cap', makeLatheProfile([
        [0, L.grilleTopY - 0.003 * S], [0.014 * S, L.grilleTopY - 0.002 * S], [0.011 * S, L.grilleTopY + 0.004 * S], [0, L.grilleTopY + 0.005 * S]
    ], 16), matTrim);
    micTiltOff.add(grilleMesh, grilleArch, grilleBandMid, grilleCrownCap);

    // Bottom XLR connector & strain relief tail
    const xlrPlug = markNamedPart(makeMesh('mic_xlr_plug', makeLatheProfile([
        [0, L.bodyBotY - 0.042 * S],
        [0.009 * S, L.bodyBotY - 0.042 * S],
        [0.013 * S, L.bodyBotY - 0.032 * S],
        [0.014 * S, L.bodyBotY - 0.006 * S],
        [0.015 * S, L.bodyBotY + 0.004 * S],
        [0, L.bodyBotY + 0.004 * S]
    ], 16), matBase));
    const xlrCollar = makeMesh('mic_xlr_collar', makeLatheProfile([
        [0, L.bodyBotY - 0.014 * S], [0.0155 * S, L.bodyBotY - 0.013 * S], [0.0155 * S, L.bodyBotY - 0.005 * S], [0, L.bodyBotY - 0.004 * S]
    ], 16), matTrim);
    micTiltOff.add(xlrPlug, xlrCollar);

    // --- 7. Optional Articulated Gooseneck Pop Filter (Structure Knob) ---
    if (hasPopFilter) {
        const popClamp = markNamedPart(makeMesh('mic_pop_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.5)), matBase));
        popClamp.position.set(0.006 * S, L.popClampY, 0);
        const popClampScrew = makeMesh('mic_pop_clamp_screw', makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
        ], 10), matTrim);
        popClampScrew.position.set(-0.012 * S, L.popClampY, 0);
        popClampScrew.rotation.z = Math.PI * 0.5;
        animGroup.add(popClamp, popClampScrew);

        const popPivot = markNamedPart(mountPivotAtLocal('pop_filter_pivot', animGroup, [0.022 * S, L.popClampY, 0], {
            role: 'pop_filter_arm', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'x'],
            limitsDeg: { y: [-40, 40], x: [-20, 20] }
        }));
        const popRelY = (L.tiltPivotY + L.capsuleCenterY) - L.popClampY;
        const neckPts = [
            [0, 0, 0],
            [0.068 * S, popRelY * 0.25, 0.035 * S],
            [0.072 * S, popRelY * 0.68, L.popZ * 0.78],
            [0.026 * S, popRelY - L.rPop * 0.92, L.popZ]
        ];
        const popGooseneck = markNamedPart(makeMesh('mic_pop_gooseneck', makeTaperedTube(neckPts, 0.0052 * S, 20, 8), matBase));
        const popHoopPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            popHoopPts.push([Math.cos(a) * L.rPop - 0.022 * S, popRelY + Math.sin(a) * L.rPop, L.popZ]);
        }
        const popHoop = markNamedPart(makeMesh('mic_pop_hoop', makeTaperedTube(popHoopPts, 0.0055 * S, 26, 8, { closed: true }), matBody));
        const popMeshDisc = makeMesh('mic_pop_screen', makeLatheProfile([
            [0, -0.0022 * S], [L.rPop * 0.95, -0.0022 * S], [L.rPop * 0.95, 0.0022 * S], [0, 0.0022 * S]
        ], 24), matCloth);
        popMeshDisc.rotation.x = Math.PI * 0.5;
        popMeshDisc.position.set(-0.022 * S, popRelY, L.popZ);
        popPivot.add(popGooseneck, popHoop, popMeshDisc);
    }

    // --- 8. Sockets & Analytical Colliders ---
    addSocket('top_stack', animGroup, [0, L.baseH, L.rBase * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('audio_capsule_front', micTiltOff, [0, L.capsuleCenterY, L.rGrille + 0.016 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('xlr_port', micTiltOff, [0, L.bodyBotY - 0.042 * S, 0], [Math.PI, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_mic_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(micTiltOff, { name: 'col_mic_capsule', type: 'capsule', parentNode: micTiltOff, axis: 'y', layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}