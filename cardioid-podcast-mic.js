// Asset: cardioid_podcast_mic | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated desktop cardioid broadcast microphone with yoke tilt, clutch lever, optional shock mount & gooseneck pop filter.

export const meta = {
    id: 'cardioid_podcast_mic',
    name: 'Cardioid Podcast Mic',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['broadcast_microphone', 'articulated_yoke', 'studio_audio_capture'],
    sceneTags: ['podcast', 'microphone', 'cardioid', 'creator_studio', 'broadcast', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'studio_silver', 'crimson_broadcast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        rigStyle: { type: 'select', group: 'structure', default: 'full_broadcast', options: ['full_broadcast', 'shock_only', 'compact_yoke'] },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Broadcast Rig', values: { colorway: 'obsidian_brass', accentColor: '', standHeight: 0.18, rigStyle: 'full_broadcast', openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Yoke', values: { colorway: 'studio_silver', accentColor: '', standHeight: 0.12, rigStyle: 'compact_yoke', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Crimson Studio', values: { colorway: 'crimson_broadcast', accentColor: '', standHeight: 0.26, rigStyle: 'full_broadcast', openAmount: 0.8, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'On-Air Night Session', values: { colorway: 'obsidian_brass', accentColor: '#FF3B6B', standHeight: 0.20, rigStyle: 'full_broadcast', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Shock Mount', values: { colorway: 'studio_silver', accentColor: '#00E5FF', standHeight: 0.16, rigStyle: 'shock_only', openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_boom_arm_desk', 'audio_interface_mixer', 'studio_monitor_speaker', 'creator_ring_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'studio_silver', 'crimson_broadcast'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.12, 0.26, 0.18);
    const rigStyle = pick(options.rigStyle, ['full_broadcast', 'shock_only', 'compact_yoke'], 'full_broadcast');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, rigStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const hasShockMount = rigStyle === 'full_broadcast' || rigStyle === 'shock_only';
    const hasPopFilter = rigStyle === 'full_broadcast';

    const PALETTES = {
        obsidian_brass: {
            body: '#2C323B', frame: '#3A414A', trim: '#D4A24C',
            grille: '#8F9AA8', foam: '#23272E', rubber: '#1F2329',
            elastic: '#C93B4B', glow: '#00E5FF', onAir: '#FF3B6B'
        },
        studio_silver: {
            body: '#C6D0DA', frame: '#4C5563', trim: '#E0E8F0',
            grille: '#A6B4C2', foam: '#323842', rubber: '#262B33',
            elastic: '#2F6FD6', glow: '#00E5FF', onAir: '#FF9E2C'
        },
        crimson_broadcast: {
            body: '#B83242', frame: '#2E333B', trim: '#D4A24C',
            grille: '#B8C4D0', foam: '#22262C', rubber: '#1D2026',
            elastic: '#D4A24C', glow: '#FF9E2C', onAir: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, nightMode ? pal.onAir : pal.glow);

    const baseH = 0.032 * S;
    const stemH = standHeight * S;
    const yokeHubY = baseH + stemH;
    const yokeArmH = (hasShockMount ? 0.135 : 0.118) * S;
    const yokeHalfW = (hasShockMount ? 0.088 : 0.064) * S;
    const trunnionY = yokeHubY + yokeArmH;

    const L = strictLayout({
        S,
        rBase: 0.095 * S,
        baseH,
        stemH,
        rStemLow: 0.015 * S,
        rStemUp: 0.011 * S,
        clutchY: baseH + stemH * 0.56,
        yokeHubY,
        yokeArmH,
        yokeHalfW,
        trunnionY,
        rBody: 0.036 * S,
        bodyH: 0.135 * S,
        rGrille: 0.038 * S,
        grilleH: 0.082 * S,
        rShock: 0.068 * S,
        rThumb: 0.019 * S,
        rPop: 0.064 * S,
        yokeTiltRad: (openAmount - 0.35) * 0.62,
        popSwingRad: (openAmount - 0.2) * 0.55,
        leverOpenRad: -openAmount * 0.65,
        hasShockMount: hasShockMount ? 1 : 0,
        hasPopFilter: hasPopFilter ? 1 : 0
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_mic_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_mic_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'woven_basket'
    });
    const matFoam = makeMat('mat_mic_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matElastic = makeMat('mat_mic_elastic', 'cloth_accent', {
        color: pal.elastic, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPopScreen = makeMat('mat_pop_screen', 'glass_clear', {
        color: '#202630', roughness: 0.48, metalness: 0.04,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('decal_cardioid_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.round(w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        // Cardioid polar symbol
        ctx.save();
        ctx.translate(w * 0.5, h * 0.40);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.round(w * 0.032);
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const r = w * 0.13 * (1 - Math.sin(a));
            const px = Math.cos(a) * r;
            const py = -Math.sin(a) * r + w * 0.08;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARDIOID PRO', w * 0.5, h * 0.74, w * 0.80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.10)}px monospace`;
        ctx.fillText('48kHz · XLR/USB', w * 0.5, h * 0.88, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const gDay = rHex(applied.accentColor, p.glow);
        const gNight = rHex(applied.accentColor, p.onAir);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_frame) matByName.mat_mic_frame.color.set(p.frame);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_elastic) matByName.mat_mic_elastic.color.set(p.elastic);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(applied.nightMode ? gNight : gDay);
            setDayEmissive(matByName.mat_mic_glow, gDay, 0.45);
            setNightEmissive(matByName.mat_mic_glow, gNight, 1.65);
        }
    });

    const segLathe = lodSeg(18, 12);
    const segSmall = lodSeg(12, 8);

    // 1. Weighted Desktop Base Plinth (seated cleanly at y = 0, stepped tiers to avoid coplanar Z-fighting)
    const rubberFootGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.95, 0.008 * S], [0, 0.008 * S]
    ], segLathe);
    const baseRubber = markNamedPart(makeMesh('mic_base_rubber_pad', rubberFootGeo, matRubber));
    animGroup.add(baseRubber);
    rubberFootGeo.dispose();

    const basePlinthGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rBase, 0.006 * S], [L.rBase, 0.018 * S],
        [L.rBase * 0.88, L.baseH], [0, L.baseH]
    ], segLathe);
    const basePlinth = markNamedPart(makeMesh('mic_base_plinth', bakeConvexEdgeHighlight(basePlinthGeo), matFrame));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const baseTrimGeo = makeLatheProfile([
        [0, L.baseH - 0.004 * S], [L.rBase * 0.62, L.baseH - 0.004 * S],
        [L.rBase * 0.56, L.baseH + 0.006 * S], [0, L.baseH + 0.006 * S]
    ], segLathe);
    const baseTrim = makeMesh('mic_base_trim_ring', baseTrimGeo, matTrim);
    animGroup.add(baseTrim);
    baseTrimGeo.dispose();

    const baseLedBar = makeMesh('mic_base_led_bar', makeRoundedBox(0.056 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    baseLedBar.position.set(0, 0.018 * S, L.rBase * 0.92);
    animGroup.add(baseLedBar);

    const baseCableGrommet = makeMesh('mic_base_cable_grommet', makeRoundedBox(0.032 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4), matRubber);
    baseCableGrommet.position.set(0, 0.016 * S, -L.rBase * 0.88);
    animGroup.add(baseCableGrommet);

    // 2. Telescoping Riser Stem + Knurled Clutch + Hinged Locking Lever
    const stemLowGeo = makeLatheProfile([
        [0, L.baseH - 0.005 * S], [L.rStemLow * 1.45, L.baseH - 0.005 * S],
        [L.rStemLow * 1.35, L.baseH + 0.018 * S], [L.rStemLow, L.baseH + 0.022 * S],
        [L.rStemLow, L.clutchY], [0, L.clutchY]
    ], segSmall);
    const stemLow = markNamedPart(makeMesh('mic_stem_lower', stemLowGeo, matFrame));
    animGroup.add(stemLow);
    stemLowGeo.dispose();

    const clutchGeo = makeLatheProfile([
        [0, L.clutchY - 0.014 * S], [L.rStemLow * 1.36, L.clutchY - 0.014 * S],
        [L.rStemLow * 1.42, L.clutchY], [L.rStemLow * 1.36, L.clutchY + 0.016 * S],
        [0, L.clutchY + 0.016 * S]
    ], segSmall);
    const clutchCollar = markNamedPart(makeMesh('mic_clutch_collar', bakeConvexEdgeHighlight(clutchGeo), matTrim));
    animGroup.add(clutchCollar);
    clutchGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.clutchY, -L.rStemLow * 1.35], {
        role: 'clutch_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [L.leverOpenRad, 0, 0] });
    const leverArm = makeMesh('mic_clutch_lever', makeRoundedBox(0.012 * S, 0.010 * S, 0.038 * S, 0.004 * S, 1, 2.4), matFrame);
    leverArm.position.set(0, 0, -0.016 * S);
    const leverTip = makeMesh('mic_clutch_lever_tip', makeRoundedBox(0.016 * S, 0.013 * S, 0.014 * S, 0.005 * S, 1, 2.4), matTrim);
    leverTip.position.set(0, 0, -0.036 * S);
    leverOff.add(leverArm, leverTip);

    const stemUpGeo = makeLatheProfile([
        [0, L.clutchY], [L.rStemUp, L.clutchY],
        [L.rStemUp, L.yokeHubY + 0.010 * S], [0, L.yokeHubY + 0.010 * S]
    ], segSmall);
    const stemUp = markNamedPart(makeMesh('mic_stem_upper', stemUpGeo, matTrim));
    animGroup.add(stemUp);
    stemUpGeo.dispose();

    // 3. Sculpted U-Yoke Cradle & Chunky Tension Thumbscrews
    const yokeHub = markNamedPart(makeMesh('mic_yoke_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.036 * S, 0.009 * S, 2, 2.4)), matFrame));
    yokeHub.position.set(0, L.yokeHubY + 0.006 * S, 0);
    const yokeBridge = markNamedPart(makeMesh('mic_yoke_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.04, 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.4)), matFrame));
    yokeBridge.position.set(0, L.yokeHubY + 0.012 * S, 0);
    animGroup.add(yokeHub, yokeBridge);

    const thumbGeo = makeLatheProfile([
        [0, 0], [L.rThumb * 0.55, 0], [L.rThumb * 0.55, 0.010 * S],
        [L.rThumb, 0.012 * S], [L.rThumb, 0.026 * S], [L.rThumb * 0.85, 0.030 * S], [0, 0.030 * S]
    ], segSmall);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`mic_yoke_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.yokeArmH + 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4)), matFrame));
        arm.position.set(sgn * L.yokeHalfW, L.yokeHubY + L.yokeArmH * 0.5 + 0.008 * S, 0);
        const thumb = markNamedPart(makeMesh(`mic_thumbscrew_${tag}`, thumbGeo, matTrim));
        thumb.position.set(sgn * (L.yokeHalfW + 0.005 * S), L.trunnionY, 0);
        thumb.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(arm, thumb);
    }
    thumbGeo.dispose();

    // 4. Articulated Mic Yoke Pitch Pivot (strictly zeroed; preview tilt sunk into makeOffsetGroup)
    const micYokePivot = markNamedPart(mountPivotAtLocal('mic_yoke_pivot', animGroup, [0, L.trunnionY, 0], {
        role: 'yoke_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
    }));
    const micYokeOff = makeOffsetGroup(micYokePivot, 'mic_yoke_offset', { rot: [L.yokeTiltRad, 0, 0] });

    // Mechanical bridge pins from yoke arms into mic body / shock ring
    const bridgeTargetX = hasShockMount ? L.rShock - 0.006 * S : L.rBody - 0.008 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `mic_trunnion_pin_${tag}`,
            [sgn * (L.yokeHalfW + 0.004 * S), 0, 0],
            [sgn * bridgeTargetX, 0, 0],
            0.007 * S, matTrim, { parent: micYokeOff, embed: 0.006 * S }
        );
    }

    // Optional Spider Shock Mount (rigStyle === 'full_broadcast' | 'shock_only')
    if (hasShockMount) {
        const ringPts = [];
        const ringSegs = 24;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rShock, 0, Math.sin(a) * L.rShock]);
        }
        const shockOuterTop = markNamedPart(makeMesh('mic_shock_ring_top', makeTaperedTube(ringPts, 0.0065 * S, 24, 8, { closed: true }), matFrame));
        shockOuterTop.position.y = 0.022 * S;
        const shockOuterBot = markNamedPart(makeMesh('mic_shock_ring_bot', makeTaperedTube(ringPts, 0.0065 * S, 24, 8, { closed: true }), matFrame));
        shockOuterBot.position.y = -0.022 * S;
        micYokeOff.add(shockOuterTop, shockOuterBot);

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const ca = Math.cos(a), sa = Math.sin(a);
            makeStrutBetween(
                `mic_shock_post_${i + 1}`,
                [ca * L.rShock, -0.022 * S, sa * L.rShock],
                [ca * L.rShock, 0.022 * S, sa * L.rShock],
                0.005 * S, matTrim, { parent: micYokeOff, embed: 0.004 * S }
            );
            makeStrutBetween(
                `mic_shock_elastic_a_${i + 1}`,
                [ca * L.rShock, 0.020 * S, sa * L.rShock],
                [ca * (L.rBody - 0.004 * S), -0.016 * S, sa * (L.rBody - 0.004 * S)],
                0.0032 * S, matElastic, { parent: micYokeOff, embed: 0.004 * S }
            );
            makeStrutBetween(
                `mic_shock_elastic_b_${i + 1}`,
                [ca * L.rShock, -0.020 * S, sa * L.rShock],
                [ca * (L.rBody - 0.004 * S), 0.016 * S, sa * (L.rBody - 0.004 * S)],
                0.0032 * S, matElastic, { parent: micYokeOff, embed: 0.004 * S }
            );
        }
    }

    // 5. Cardioid Broadcast Microphone Barrel (watertight lathe + stepped collars + front/rear bays)
    const bodyBotY = -L.bodyH * 0.52;
    const bodyTopY = L.bodyH * 0.48;
    const bodyGeo = makeLatheProfile([
        [0, bodyBotY],
        [L.rBody * 0.72, bodyBotY],
        [L.rBody * 0.94, bodyBotY + 0.012 * S],
        [L.rBody, bodyBotY + 0.028 * S],
        [L.rBody, bodyTopY - 0.014 * S],
        [L.rBody * 0.92, bodyTopY],
        [0, bodyTopY]
    ], segLathe);
    const micBody = markNamedPart(makeMesh('mic_body_shell', bakeConvexEdgeHighlight(bodyGeo), matBody));
    micYokeOff.add(micBody);
    bodyGeo.dispose();

    const collarBotGeo = makeLatheProfile([
        [0, bodyBotY + 0.010 * S], [L.rBody * 1.05, bodyBotY + 0.010 * S],
        [L.rBody * 1.05, bodyBotY + 0.022 * S], [0, bodyBotY + 0.022 * S]
    ], segLathe);
    const collarBot = makeMesh('mic_body_collar_bot', collarBotGeo, matTrim);
    const collarTopGeo = makeLatheProfile([
        [0, bodyTopY - 0.016 * S], [L.rBody * 1.08, bodyTopY - 0.016 * S],
        [L.rBody * 1.08, bodyTopY + 0.006 * S], [0, bodyTopY + 0.006 * S]
    ], segLathe);
    const collarTop = markNamedPart(makeMesh('mic_body_collar_top', collarTopGeo, matTrim));
    micYokeOff.add(collarBot, collarTop);
    collarBotGeo.dispose();
    collarTopGeo.dispose();

    // Front (+Z) Recessed Studio Control Bay + Polar Badge Decal + Rotary Gain Dial + Mute LED
    const frontBay = markNamedPart(makeMesh('mic_front_control_bay', makeRecessedPanel(0.044 * S, 0.088 * S, 0.014 * S, 0.005 * S, 0.006 * S, 0.003 * S), matFrame));
    frontBay.position.set(0, 0.002 * S, L.rBody * 0.88);
    micYokeOff.add(frontBay);

    mountSurfaceDecal('mic_polar_badge', frontBay, decalBadgeMat, [0.032 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.022 * S], conformToSurface: 'auto', parent: micYokeOff
    });

    const gainDialPivot = markNamedPart(mountPivotAtLocal('gain_dial_pivot', micYokeOff, [0, -0.014 * S, L.rBody * 1.05], {
        role: 'gain_dial', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-135, 135] }
    }));
    const gainDialOff = makeOffsetGroup(gainDialPivot, 'gain_dial_offset', { rot: [0, 0, -0.45] });
    const dialKnobGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.009 * S, 0.013 * S], [0, 0.013 * S]
    ], segSmall);
    const dialKnob = markNamedPart(makeMesh('mic_gain_dial', dialKnobGeo, matTrim));
    dialKnob.rotation.x = Math.PI * 0.5;
    const dialNotch = makeMesh('mic_gain_dial_notch', makeRoundedBox(0.003 * S, 0.007 * S, 0.004 * S, 0.001 * S, 1, 2.2), matGlow, false);
    dialNotch.position.set(0, 0.004 * S, 0.013 * S);
    gainDialOff.add(dialKnob, dialNotch);
    dialKnobGeo.dispose();

    const muteRingGeo = makeLatheProfile([
        [0.006 * S, 0], [0.010 * S, 0], [0.010 * S, 0.005 * S], [0.006 * S, 0.005 * S], [0.006 * S, 0]
    ], segSmall);
    const muteLedRing = markNamedPart(makeMesh('mic_mute_led_ring', muteRingGeo, matGlow, false));
    muteLedRing.rotation.x = Math.PI * 0.5;
    muteLedRing.position.set(0, -0.036 * S, L.rBody * 1.04);
    const muteBtn = makeMesh('mic_mute_button', makeRoundedBox(0.011 * S, 0.011 * S, 0.008 * S, 0.004 * S, 1, 2.4), matRubber);
    muteBtn.position.set(0, -0.036 * S, L.rBody * 1.06);
    micYokeOff.add(muteLedRing, muteBtn);
    muteRingGeo.dispose();

    // Rear (-Z) Broadcast I/O Bay: EQ Toggles, 3-Pin XLR Port & 3.5mm Monitor Jack
    const rearBay = markNamedPart(makeMesh('mic_rear_io_bay', makeRecessedPanel(0.042 * S, 0.074 * S, 0.014 * S, 0.005 * S, 0.006 * S, 0.003 * S), matFrame));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, -0.008 * S, -L.rBody * 0.88);
    micYokeOff.add(rearBay);

    for (let i = 0; i < 2; i++) {
        const sw = makeMesh(`mic_eq_switch_${i + 1}`, makeRoundedBox(0.014 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), matTrim);
        sw.position.set((i === 0 ? -0.009 : 0.009) * S, 0.012 * S, -L.rBody * 1.02);
        micYokeOff.add(sw);
    }

    const xlrGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.016 * S], [0, 0.012 * S]
    ], segSmall);
    const xlrHousing = markNamedPart(makeMesh('mic_xlr_housing', xlrGeo, matFrame));
    xlrHousing.rotation.x = -Math.PI * 0.5;
    xlrHousing.position.set(0, -0.024 * S, -L.rBody * 0.96);
    micYokeOff.add(xlrHousing);
    xlrGeo.dispose();

    const pinOffsets = [[-0.004 * S, 0.002 * S], [0.004 * S, 0.002 * S], [0, -0.004 * S]];
    for (let i = 0; i < pinOffsets.length; i++) {
        const pin = makeMesh(`mic_xlr_pin_${i + 1}`, new THREE.CylinderGeometry(0.0014 * S, 0.0014 * S, 0.010 * S, 6), matTrim, false);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(pinOffsets[i][0], -0.024 * S + pinOffsets[i][1], -L.rBody * 1.12);
        micYokeOff.add(pin);
    }

    const jackMesh = makeMesh('mic_headphone_jack', makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4), matTrim);
    jackMesh.position.set(0, -0.005 * S, -L.rBody * 1.01);
    micYokeOff.add(jackMesh);

    // 6. Sculpted Cardioid Capsule Grille Head + Acoustic Foam Core + Protective Ribs + Crown Cap
    const foamCoreGeo = makeLatheProfile([
        [0, bodyTopY], [L.rGrille * 0.84, bodyTopY],
        [L.rGrille * 0.86, bodyTopY + L.grilleH * 0.62],
        [L.rGrille * 0.60, bodyTopY + L.grilleH * 0.86],
        [0, bodyTopY + L.grilleH * 0.92]
    ], segLathe);
    const foamCore = markNamedPart(makeMesh('mic_grille_foam_core', foamCoreGeo, matFoam));
    micYokeOff.add(foamCore);
    foamCoreGeo.dispose();

    const grilleGeo = makeLatheProfile([
        [0, bodyTopY + 0.003 * S], [L.rGrille, bodyTopY + 0.003 * S],
        [L.rGrille * 1.03, bodyTopY + L.grilleH * 0.45],
        [L.rGrille * 0.92, bodyTopY + L.grilleH * 0.78],
        [L.rGrille * 0.54, bodyTopY + L.grilleH * 0.96],
        [0, bodyTopY + L.grilleH]
    ], segLathe);
    const grilleDome = markNamedPart(makeMesh('mic_grille_dome', bakeConvexEdgeHighlight(grilleGeo), matGrille));
    micYokeOff.add(grilleDome);
    grilleGeo.dispose();

    const eqBandGeo = makeLatheProfile([
        [0, bodyTopY + L.grilleH * 0.42], [L.rGrille * 1.09, bodyTopY + L.grilleH * 0.42],
        [L.rGrille * 1.09, bodyTopY + L.grilleH * 0.50], [0, bodyTopY + L.grilleH * 0.50]
    ], segLathe);
    const eqBand = markNamedPart(makeMesh('mic_grille_band', eqBandGeo, matTrim));
    micYokeOff.add(eqBand);
    eqBandGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(a), sa = Math.sin(a);
        const ribPts = [
            [ca * L.rGrille * 1.02, bodyTopY + 0.004 * S, sa * L.rGrille * 1.02],
            [ca * L.rGrille * 1.06, bodyTopY + L.grilleH * 0.48, sa * L.rGrille * 1.06],
            [ca * L.rGrille * 0.88, bodyTopY + L.grilleH * 0.84, sa * L.rGrille * 0.88],
            [ca * L.rGrille * 0.28, bodyTopY + L.grilleH * 1.01, sa * L.rGrille * 0.28]
        ];
        const rib = makeMesh(`mic_grille_rib_${i + 1}`, makeTaperedTube(ribPts, 0.0032 * S, 10, 6), matTrim);
        micYokeOff.add(rib);
    }

    const crownGeo = makeLatheProfile([
        [0, bodyTopY + L.grilleH - 0.002 * S], [L.rGrille * 0.36, bodyTopY + L.grilleH - 0.002 * S],
        [L.rGrille * 0.30, bodyTopY + L.grilleH + 0.006 * S], [0, bodyTopY + L.grilleH + 0.006 * S]
    ], segSmall);
    const crownCap = markNamedPart(makeMesh('mic_grille_crown', crownGeo, matTrim));
    micYokeOff.add(crownCap);
    crownGeo.dispose();

    // 7. Optional Articulated Gooseneck Pop Filter (rigStyle === 'full_broadcast')
    if (hasPopFilter) {
        const popPivot = markNamedPart(mountPivotAtLocal('pop_filter_pivot', animGroup, [0, L.clutchY + 0.022 * S, 0], {
            role: 'pop_filter_swivel', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-60, 45] }, defaultOpenRatio: openAmount
        }));
        const popOff = makeOffsetGroup(popPivot, 'pop_filter_offset', { rot: [0, L.popSwingRad, 0] });

        const clampBlock = markNamedPart(makeMesh('pop_clamp_block', makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4), matFrame));
        clampBlock.position.set(0.012 * S, 0, 0);
        popOff.add(clampBlock);

        const targetY = L.trunnionY - (L.clutchY + 0.022 * S) + 0.055 * S;
        const neckPts = [
            [0.024 * S, 0, 0.004 * S],
            [0.095 * S, targetY * 0.25, 0.035 * S],
            [0.105 * S, targetY * 0.68, 0.088 * S],
            [0.058 * S, targetY * 0.94, 0.118 * S],
            [0.044 * S, targetY, 0.118 * S]
        ];
        const gooseneck = markNamedPart(makeMesh('pop_gooseneck_arm', makeTaperedTube(neckPts, 0.0055 * S, 18, 8), matFrame));
        popOff.add(gooseneck);

        const popRingPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            popRingPts.push([Math.cos(a) * L.rPop, Math.sin(a) * L.rPop, 0]);
        }
        const popFrame = markNamedPart(makeMesh('pop_filter_ring', makeTaperedTube(popRingPts, 0.0055 * S, 24, 8, { closed: true }), matFrame));
        popFrame.position.set(0, targetY, 0.118 * S);
        popOff.add(popFrame);

        const screenGeo = makeLatheProfile([
            [0, -0.0018 * S], [L.rPop * 0.96, -0.0018 * S],
            [L.rPop * 0.96, 0.0018 * S], [0, 0.0018 * S]
        ], segLathe);
        const popScreen = markNamedPart(makeMesh('pop_filter_screen', screenGeo, matPopScreen, false));
        popScreen.rotation.x = Math.PI * 0.5;
        popScreen.position.set(0, targetY, 0.118 * S);
        popOff.add(popScreen);
        screenGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('top_stack', micYokeOff, [0, bodyTopY + L.grilleH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', micYokeOff, [0, -0.024 * S, -L.rBody * 1.18], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.baseH + 0.006 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_mic_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(micYokeOff, { name: 'col_mic_capsule', type: 'capsule', parentNode: micYokeOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}