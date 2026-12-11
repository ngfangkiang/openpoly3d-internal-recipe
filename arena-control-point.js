// Asset: arena_control_point | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical arena capture pad with perimeter pylons, counter-rotating holo rings, and bobbing energy beacon.
// Zero-flicker glTF 2.0 MASK cutout VFX + single volumetric core halo + daylight dark-plinth contrast.

export const meta = {
    id: 'arena_control_point',
    name: 'Arena Control Point',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'capture_zone'],
    sceneTags: ['arena', 'control_point', 'capture_zone', 'scifi', 'waypoint', 'beacon', 'vfx', 'signifier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'team_cyan', options: ['team_cyan', 'team_crimson', 'contested_amber', 'neutral_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasHologramColumn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyan Capture Zone', values: { colorway: 'team_cyan', accentColor: '', radius: 1.15, pylonCount: 4, hasHologramColumn: true, nightMode: false } },
        compact_min: { label: 'Compact Neutral Pad', values: { colorway: 'neutral_slate', accentColor: '', radius: 0.85, pylonCount: 3, hasHologramColumn: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Citadel', values: { colorway: 'team_crimson', accentColor: '', radius: 1.45, pylonCount: 6, hasHologramColumn: true, nightMode: false } },
        night_or_state: { label: 'Night Contested Surge', values: { colorway: 'contested_amber', accentColor: '#FF9E2C', radius: 1.25, pylonCount: 4, hasHologramColumn: true, nightMode: true } },
        alt_silhouette: { label: 'Pentagon Low Beacon', values: { colorway: 'team_cyan', accentColor: '#00E5FF', radius: 1.30, pylonCount: 5, hasHologramColumn: false, nightMode: false } }
    },
    relatedAssets: ['arena_spawn_pad', 'tactical_waypoint_beacon', 'capture_flag_stand', 'shield_generator_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['team_cyan', 'team_crimson', 'contested_amber', 'neutral_slate'], 'team_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.45, 1.15);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasHologramColumn = options.hasHologramColumn !== undefined ? Boolean(options.hasHologramColumn) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasHologramColumn, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        team_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0095FF', '#12224A'],
            glow: '#00E5FF',
            armor: '#324256',
            trim: '#2F6FD6',
            deck: '#A4B2C2',
            plinth: '#1D232E',
            brass: '#D4A24C',
            code: 'ZONE-A'
        },
        team_crimson: {
            ramp: ['#FFF2EA', '#FF8570', '#E02847', '#3B0A18'],
            glow: '#FF3B6B',
            armor: '#4A3038',
            trim: '#C93B4B',
            deck: '#B2AAB0',
            plinth: '#221A20',
            brass: '#D4A24C',
            code: 'ZONE-B'
        },
        contested_amber: {
            ramp: ['#FFFFFF', '#FFF099', '#FF9E2C', '#5C2608'],
            glow: '#FF9E2C',
            armor: '#4B4135',
            trim: '#D97B1E',
            deck: '#B5AEA2',
            plinth: '#211E1A',
            brass: '#E2B45A',
            code: 'ALERT'
        },
        neutral_slate: {
            ramp: ['#FFFFFF', '#D8F1FF', '#7BA4C9', '#233042'],
            glow: '#7CE8FF',
            armor: '#444C58',
            trim: '#6B7787',
            deck: '#B4BCC6',
            plinth: '#20252E',
            brass: '#C4A05A',
            code: 'CTRL-0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.team_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rScale = radius / 1.15;
    const L = strictLayout({
        rOuter: radius,
        rScale,
        rDeck: radius * 0.78,
        rDeckFlat: radius * 0.72,
        rWell: radius * 0.28,
        rPylon: radius * 0.87,
        rRingOuter: radius * 0.70,
        rRingInner: radius * 0.44,
        plinthH: 0.085 * rScale,
        deckTopY: 0.115 * rScale,
        wellTopY: 0.155 * rScale,
        pylonH: 0.48 * rScale,
        pylonW: 0.16 * rScale,
        pylonD: 0.19 * rScale,
        coreY: 0.86 * rScale,
        columnH: 1.52 * rScale,
        pylonCount,
        hasHologramColumn
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texColumn = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matPlinthDark = makeMat('mat_ctrl_plinth_dark', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matArmorSlate = makeMat('mat_ctrl_armor_slate', 'primary_surface', {
        color: pal.armor, roughness: 0.62, metalness: 0.24, microTexture: true, microKind: 'panel_lines'
    });
    const matPylonTrim = makeMat('mat_ctrl_pylon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.18
    });
    const matSteelPlate = makeMat('mat_ctrl_steel_plate', 'metal_hardware', {
        color: pal.deck, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
    });
    const matBrassTrim = makeMat('mat_ctrl_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLensDark = makeMat('mat_ctrl_lens_dark', 'glass_clear', {
        color: '#192F40', roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matStatusBar = makeMat('mat_ctrl_status_bar', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_ctrl_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ctrl_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matColumnMask = makeMat('mat_ctrl_column_mask', 'emissive_core', {
        color: '#FFFFFF', map: texColumn, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ctrl_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ctrl_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('decal_ctrl_tactical_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.47;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(22, 28, 38, 0.88)';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        for (let q = 0; q < 4; q++) {
            const a0 = q * Math.PI * 0.5 + 0.14;
            const a1 = (q + 1) * Math.PI * 0.5 - 0.14;
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * 0.89, a0, a1);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.lineWidth = w * 0.008;
        for (let t = 0; t < 24; t++) {
            const a = (t / 24) * Math.PI * 2;
            const r0 = rMax * (t % 3 === 0 ? 0.68 : 0.75);
            const r1 = rMax * 0.82;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(184, 196, 208, 0.55)';
        ctx.lineWidth = w * 0.007;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.58, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.075)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, cx, cy + rMax * 0.44, rMax * 0.72);
        ctx.fillText('CAPTURE', cx, cy - rMax * 0.44, rMax * 0.72);
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matJunctionDecal = makeCanvasDecal('decal_ctrl_junction_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#232832';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A823';
        for (let x = -h; x < w + h; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 18, 0);
            ctx.lineTo(x - 10, 42);
            ctx.lineTo(x - 28, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9AA8B8';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 54, w - 24, h - 66);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-CORE', w * 0.5, h * 0.64, w - 48);
    }, { size: 256, transparent: false, roughness: 0.52, metalness: 0.15 });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matColumnMask, {
        scrollUV: [0, -1.35],
        pulseHz: 1.75,
        pulseAmpRange: [0.72, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.team_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ctrl_plinth_dark) matByName.mat_ctrl_plinth_dark.color.set(p.plinth);
        if (matByName.mat_ctrl_armor_slate) matByName.mat_ctrl_armor_slate.color.set(p.armor);
        if (matByName.mat_ctrl_pylon_trim) matByName.mat_ctrl_pylon_trim.color.set(p.trim);
        if (matByName.mat_ctrl_steel_plate) matByName.mat_ctrl_steel_plate.color.set(p.deck);
        if (matByName.mat_ctrl_brass_trim) matByName.mat_ctrl_brass_trim.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_ctrl_lens_dark', 0.35, 0.85],
            ['mat_ctrl_status_bar', 0.85, 1.65],
            ['mat_ctrl_rune_mask', 0.78, 1.55],
            ['mat_ctrl_glyph_mask', 0.72, 1.50],
            ['mat_ctrl_column_mask', 0.68, 1.45],
            ['mat_ctrl_core_solid', 0.95, 1.80],
            ['mat_ctrl_halo_blend', 0.60, 1.30],
            ['decal_ctrl_tactical_dial', 0.25, 0.75]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary Massing: Dark chamfered plinth + stepped steel deck + recessed emitter well
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.03, 0],
        [L.rOuter * 1.03, L.plinthH * 0.42],
        [L.rOuter * 0.96, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const padPlinth = markNamedPart(makeMesh('pad_outer_plinth', plinthGeo, matPlinthDark));
    animGroup.add(padPlinth);
    plinthGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, L.plinthH - 0.012 * L.rScale],
        [L.rDeck, L.plinthH - 0.012 * L.rScale],
        [L.rDeck, L.deckTopY - 0.014 * L.rScale],
        [L.rDeckFlat, L.deckTopY],
        [0, L.deckTopY]
    ], 24);
    const padInnerDeck = markNamedPart(makeMesh('pad_inner_deck', deckGeo, matSteelPlate));
    animGroup.add(padInnerDeck);
    deckGeo.dispose();

    mountSurfaceDecal('pad_tactical_dial_decal', padInnerDeck, matDialDecal, [L.rDeckFlat * 1.72, L.rDeckFlat * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    const wellGeo = makeLatheProfile([
        [0, L.deckTopY - 0.014 * L.rScale],
        [L.rWell * 1.18, L.deckTopY - 0.014 * L.rScale],
        [L.rWell * 1.08, L.wellTopY],
        [L.rWell * 0.86, L.wellTopY],
        [L.rWell * 0.78, L.deckTopY + 0.016 * L.rScale],
        [0, L.deckTopY + 0.016 * L.rScale]
    ], 20);
    const padEmitterWell = markNamedPart(makeMesh('pad_emitter_well', wellGeo, matArmorSlate));
    animGroup.add(padEmitterWell);
    wellGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.wellTopY - 0.010 * L.rScale],
        [L.rWell * 0.96, L.wellTopY - 0.010 * L.rScale],
        [L.rWell * 0.98, L.wellTopY + 0.016 * L.rScale],
        [L.rWell * 0.82, L.wellTopY + 0.016 * L.rScale],
        [L.rWell * 0.80, L.wellTopY - 0.010 * L.rScale],
        [0, L.wellTopY - 0.010 * L.rScale]
    ], 20);
    const padEmitterCollar = makeMesh('pad_emitter_collar', collarGeo, matBrassTrim);
    animGroup.add(padEmitterCollar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.deckTopY + 0.008 * L.rScale],
        [L.rWell * 0.74, L.deckTopY + 0.008 * L.rScale],
        [L.rWell * 0.70, L.wellTopY + 0.004 * L.rScale],
        [0, L.wellTopY + 0.022 * L.rScale]
    ], 18);
    const padEmitterLens = makeMesh('pad_emitter_lens', lensGeo, matLensDark);
    animGroup.add(padEmitterLens);
    lensGeo.dispose();

    // Secondary Massing: Perimeter capture pylons + power conduits + light strips
    const footGeo = makeRoundedBox(L.pylonW * 1.24, 0.08 * L.rScale, L.pylonD * 1.18, 0.018 * L.rScale, { segments: 2, smoothness: 2.35 });
    const pylonBodyGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * L.rScale, { segments: 2, smoothness: 2.35, taper: 0.74 });
    const pylonCapGeo = makeRoundedBox(L.pylonW * 0.88, 0.055 * L.rScale, L.pylonD * 0.92, 0.014 * L.rScale, { segments: 2, smoothness: 2.30 });
    const stripGeo = makeRoundedBox(L.pylonW * 0.34, L.pylonH * 0.66, 0.032 * L.rScale, 0.008 * L.rScale, { segments: 2, smoothness: 2.2 });

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPylon;
        const pz = Math.sin(ang) * L.rPylon;
        const yawToCenter = Math.atan2(-px, -pz);

        const pFoot = makeMesh(`pylon_foot_${i + 1}`, footGeo, matArmorSlate);
        pFoot.position.set(px, L.plinthH + 0.018 * L.rScale, pz);
        pFoot.rotation.y = yawToCenter;
        animGroup.add(pFoot);

        const pBody = markNamedPart(makeMesh(`pylon_body_${i + 1}`, pylonBodyGeo, matArmorSlate));
        pBody.position.set(px * 0.97, L.plinthH + L.pylonH * 0.50, pz * 0.97);
        pBody.rotation.set(0, yawToCenter, 0);
        pBody.rotateX(0.16);
        animGroup.add(pBody);

        const pCap = makeMesh(`pylon_cap_${i + 1}`, pylonCapGeo, matPylonTrim);
        pCap.position.set(px * 0.92, L.plinthH + L.pylonH * 0.98, pz * 0.92);
        pCap.rotation.set(0, yawToCenter, 0);
        pCap.rotateX(0.16);
        animGroup.add(pCap);

        const pStrip = makeMesh(`pylon_light_${i + 1}`, stripGeo, matStatusBar, false);
        pStrip.position.set(px * 0.885, L.plinthH + L.pylonH * 0.54, pz * 0.885);
        pStrip.rotation.set(0, yawToCenter, 0);
        pStrip.rotateX(0.16);
        animGroup.add(pStrip);

        makeStrutBetween(
            `pylon_conduit_${i + 1}`,
            [px * 0.82, L.deckTopY + 0.018 * L.rScale, pz * 0.82],
            [Math.cos(ang) * L.rWell * 0.96, L.deckTopY + 0.024 * L.rScale, Math.sin(ang) * L.rWell * 0.96],
            [0.022 * L.rScale, 0.018 * L.rScale],
            matBrassTrim,
            { embed: 0.02 * L.rScale, radialSeg: 8, parent: animGroup }
        );
    }
    footGeo.dispose();
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();
    stripGeo.dispose();

    // Hero Asymmetry: Comms antenna mast (+X/+Z edge, outside ring sweep) + Rear-left HV junction box
    const mastAng = Math.PI * 0.08;
    const mx = Math.cos(mastAng) * L.rOuter * 0.93;
    const mz = Math.sin(mastAng) * L.rOuter * 0.93;
    const mastBaseGeo = makeRoundedBox(0.11 * L.rScale, 0.14 * L.rScale, 0.11 * L.rScale, 0.016 * L.rScale, { segments: 2, smoothness: 2.3 });
    const mastBase = markNamedPart(makeMesh('comms_mast_base', mastBaseGeo, matArmorSlate));
    mastBase.position.set(mx, L.plinthH + 0.05 * L.rScale, mz);
    animGroup.add(mastBase);
    mastBaseGeo.dispose();

    makeStrutBetween(
        'comms_mast_rod',
        [mx, L.plinthH + 0.10 * L.rScale, mz],
        [mx, L.plinthH + 0.72 * L.rScale, mz],
        [0.018 * L.rScale, 0.010 * L.rScale],
        matSteelPlate,
        { embed: 0.02 * L.rScale, radialSeg: 8, parent: animGroup }
    );

    const mastTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.rScale, 0));
    const mastTip = makeMesh('comms_mast_tip', mastTipGeo, matStatusBar, false);
    mastTip.position.set(mx, L.plinthH + 0.73 * L.rScale, mz);
    animGroup.add(mastTip);
    mastTipGeo.dispose();

    const juncAng = -Math.PI * 0.78;
    const jx = Math.cos(juncAng) * L.rOuter * 0.90;
    const jz = Math.sin(juncAng) * L.rOuter * 0.90;
    const juncGeo = makeRoundedBox(0.24 * L.rScale, 0.16 * L.rScale, 0.18 * L.rScale, 0.02 * L.rScale, { segments: 2, smoothness: 2.35 });
    const powerJunctionBox = markNamedPart(makeMesh('power_junction_box', juncGeo, matArmorSlate));
    powerJunctionBox.position.set(jx, L.plinthH + 0.062 * L.rScale, jz);
    powerJunctionBox.rotation.y = Math.atan2(-jx, -jz);
    animGroup.add(powerJunctionBox);
    juncGeo.dispose();

    mountSurfaceDecal('junction_hazard_decal', powerJunctionBox, matJunctionDecal, [0.18 * L.rScale, 0.13 * L.rScale], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.CylinderGeometry(0.016 * L.rScale, 0.018 * L.rScale, 0.018 * L.rScale, 8);
    for (const [ri, sgn] of [-1, 1].entries()) {
        const rv = makeMesh(`junction_rivet_${ri + 1}`, rivetGeo, matBrassTrim);
        rv.position.set(jx + sgn * 0.075 * L.rScale, L.plinthH + 0.145 * L.rScale, jz);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Rotary VFX Layer: Counter-rotating MASK capture rings + optional holographic column
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.deckTopY + 0.028 * L.rScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const outerArcGeo = makeShockwaveRingGeo(L.rRingOuter * 0.84, L.rRingOuter, 0.095 * L.rScale, {
            arcDeg: 96, startDeg: a * 120, waveCount: 2
        });
        const outerArc = makeMesh(`holo_outer_arc_${a + 1}`, outerArcGeo, matGlyphMask, false);
        outerArc.userData.allowFloat = true;
        ringOuterPivot.add(outerArc);
        outerArcGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.deckTopY + 0.14 * L.rScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rRingInner * 0.78, L.rRingInner, 0.075 * L.rScale, {
            arcDeg: 102, startDeg: a * 120 + 25, waveCount: 3
        });
        const innerArc = makeMesh(`holo_inner_arc_${a + 1}`, innerArcGeo, matRuneMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    if (L.hasHologramColumn) {
        const colGeo = makeErodedVortexGeo(0.24 * L.rScale, 0.56 * L.rScale, L.columnH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.05
        });
        const holoCol = markNamedPart(makeMesh('holo_capture_column', colGeo, matColumnMask, false));
        holoCol.position.set(0, 0.02 * L.rScale, 0);
        holoCol.userData.allowFloat = true;
        ringInnerPivot.add(holoCol);
        colGeo.dispose();

        const chevGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.rScale, 0)));
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2;
            const chev = makeMesh(`holo_chevron_${c + 1}`, chevGeo, matPylonTrim);
            chev.position.set(Math.cos(ca) * 0.52 * L.rScale, L.columnH * 0.76, Math.sin(ca) * 0.52 * L.rScale);
            chev.scale.set(0.65, 1.45, 0.65);
            chev.rotation.y = ca;
            chev.userData.allowFloat = true;
            ringInnerPivot.add(chev);
        }
        chevGeo.dispose();
    }

    // Floating Beacon Diamond: float_pivot (prismatic_slide) -> core_pivot (energy_core)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const diamondGeo = makeFaceted(new THREE.OctahedronGeometry(0.19 * L.rScale, 0));
    diamondGeo.scale(0.86, 1.38, 0.86);
    const corePair = makeVolumetricShellPair('beacon_energy_core', diamondGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    diamondGeo.dispose();

    const gimbalGeo = makeLatheProfile([
        [0.21 * L.rScale, -0.022 * L.rScale],
        [0.25 * L.rScale, -0.022 * L.rScale],
        [0.26 * L.rScale, 0],
        [0.25 * L.rScale, 0.022 * L.rScale],
        [0.21 * L.rScale, 0.022 * L.rScale],
        [0.21 * L.rScale, -0.022 * L.rScale]
    ], 16);
    const gimbalRing = markNamedPart(makeMesh('beacon_gimbal_ring', gimbalGeo, matSteelPlate));
    gimbalRing.userData.allowFloat = true;
    corePivot.add(gimbalRing);
    gimbalGeo.dispose();

    const clawGeo = makeRoundedBox(0.042 * L.rScale, 0.14 * L.rScale, 0.042 * L.rScale, 0.008 * L.rScale, { segments: 2, smoothness: 2.2 });
    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2;
        const claw = makeMesh(`beacon_gimbal_claw_${k + 1}`, clawGeo, matBrassTrim);
        claw.position.set(Math.cos(ka) * 0.235 * L.rScale, 0, Math.sin(ka) * 0.235 * L.rScale);
        claw.rotation.y = ka;
        claw.userData.allowFloat = true;
        corePivot.add(claw);
    }
    clawGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`beacon_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.rScale, (m % 2 === 0 ? 0.15 : -0.15) * L.rScale, Math.sin(ma) * 0.34 * L.rScale);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(padPlinth, { name: 'col_control_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_control_beacon', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}