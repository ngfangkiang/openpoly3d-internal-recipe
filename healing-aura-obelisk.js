// Asset: healing_aura_obelisk | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (#8) | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Sculpted sanctuary obelisk with daylight-backed counter-rotating healing aura rings, faceted rune shards, and dual-shell levitating crystal core.

export const meta = {
    id: 'healing_aura_obelisk',
    name: 'Healing Aura Obelisk',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'healing_aura', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'healing', 'aura', 'obelisk', 'holy', 'shrine', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_vitality', options: ['emerald_vitality', 'solar_sanctuary', 'celestial_aqua'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.15 },
        pillarHeight: { type: 'number', group: 'proportion', default: 1.90, min: 1.45, max: 2.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAuraVeil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Sanctuary Obelisk', values: { colorway: 'emerald_vitality', accentColor: '', radius: 1.05, pillarHeight: 1.90, shardCount: 6, hasAuraVeil: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Shrine', values: { colorway: 'solar_sanctuary', accentColor: '', radius: 0.80, pillarHeight: 1.45, shardCount: 4, hasAuraVeil: false, nightMode: false } },
        grand_max: { label: 'Grand Celestial Spire', values: { colorway: 'celestial_aqua', accentColor: '', radius: 1.35, pillarHeight: 2.35, shardCount: 8, hasAuraVeil: true, nightMode: false } },
        night_or_state: { label: 'Night Vitality Surge', values: { colorway: 'emerald_vitality', accentColor: '#2EF2A0', radius: 1.10, pillarHeight: 2.05, shardCount: 6, hasAuraVeil: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Beacon Monolith', values: { colorway: 'solar_sanctuary', accentColor: '#FFD166', radius: 1.20, pillarHeight: 1.75, shardCount: 8, hasAuraVeil: false, nightMode: false } }
    },
    relatedAssets: ['sanctuary_healing_fountain', 'paladin_aegis_banner', 'mana_well_crystal', 'holy_ward_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_vitality', 'solar_sanctuary', 'celestial_aqua'], 'emerald_vitality');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.35, 1.05);
    const pillarHeight = clamp(options.pillarHeight, 1.45, 2.35, 1.90);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasAuraVeil = options.hasAuraVeil !== undefined ? Boolean(options.hasAuraVeil) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pillarHeight, shardCount, hasAuraVeil, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_vitality: {
            ramp: ['#FFFFFF', '#B8FFD9', '#22D38A', '#0A4D36'],
            glow: '#2EF2A0', stone: '#6E7A7C', trim: '#39454B', brass: '#D4A24C', sealBg: '#162825'
        },
        solar_sanctuary: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FFB636', stone: '#847C70', trim: '#4B4338', brass: '#D8A64A', sealBg: '#2B2114'
        },
        celestial_aqua: {
            ramp: ['#FFFFFF', '#B5F8FF', '#1FA8F2', '#122E5C'],
            glow: '#38E4FF', stone: '#6D7A8A', trim: '#354052', brass: '#CBB47C', sealBg: '#142236'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_vitality;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = pillarHeight / 1.90;
    const L = strictLayout({
        rAura: radius,
        rRingInner: radius * 0.56,
        rRingOuter: radius * 0.96,
        rPlinthBot: Math.min(0.42 * hScale, radius * 0.44),
        rPlinthTop: Math.min(0.32 * hScale, radius * 0.34),
        plinthBotH: 0.14 * hScale,
        plinthTopH: 0.12 * hScale,
        shaftW: 0.38 * hScale,
        shaftLowerH: 0.74 * hScale,
        collarH: 0.11 * hScale,
        shaftUpperH: 0.44 * hScale,
        crownProngH: 0.30 * hScale,
        coreY: 1.66 * hScale,
        rCore: 0.155 * hScale,
        veilH: 1.38 * hScale
    });

    const plinthTopY = L.plinthBotH + L.plinthTopH;
    const lowerShaftCenterY = plinthTopY + L.shaftLowerH * 0.5 - 0.025;
    const collarCenterY = plinthTopY + L.shaftLowerH - 0.025 + L.collarH * 0.35;
    const upperShaftCenterY = collarCenterY + L.collarH * 0.35 + L.shaftUpperH * 0.5 - 0.02;
    const upperShaftTopY = upperShaftCenterY + L.shaftUpperH * 0.5;

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVeil = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_obelisk_backing', 'stone_mineral', {
        color: '#171D26', roughness: 0.90, metalness: 0.04, aoBottom: 0.72, aoTop: 1.0
    });
    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_obelisk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneInlay = makeMat('mat_obelisk_rune_inlay', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matAuraRuneMask = makeMat('mat_aura_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matAuraGlyphMask = makeMat('mat_aura_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matAuraVeilMask = makeMat('mat_aura_veil_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVeil, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreHalo = makeMat('mat_core_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHealSeal = makeCanvasDecal('mat_heal_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        const armL = r * 0.54;
        const armW = r * 0.22;
        ctx.fillRect(cx - armW * 0.5, cy - armL, armW, armL * 2);
        ctx.fillRect(cx - armL, cy - armW * 0.5, armL * 2, armW);

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matAuraGlyphMask, {
        scrollUV: [0.32, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.3,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.76, 1.28]
    });
    registerMaterialEffect(matAuraVeilMask, {
        scrollUV: [0, -0.95],
        pulseHz: 1.6,
        pulseAmpRange: [0.72, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_vitality;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_brass) matByName.mat_obelisk_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_obelisk_rune_inlay', 0.85, 1.70],
            ['mat_aura_rune_mask', 0.80, 1.60],
            ['mat_aura_glyph_mask', 0.72, 1.50],
            ['mat_aura_veil_mask', 0.68, 1.45],
            ['mat_core_solid', 0.95, 1.85],
            ['mat_core_halo', 0.62, 1.35],
            ['mat_heal_seal_decal', 0.35, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Ground Disc (ensures snow/sand contrast)
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rRingOuter * 1.04, 0], [L.rRingOuter * 1.04, 0.012],
        [L.rRingInner * 0.62, 0.014], [0, 0.010]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    // 2. Two-Tier Octagonal Stepped Pedestal
    const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.95, L.plinthBotH], [0, L.plinthBotH]
    ], 8)));
    const plinthBot = markNamedPart(makeMesh('obelisk_plinth_lower', plinthBotGeo, matTrim));
    plinthBot.rotation.y = Math.PI / 8;
    animGroup.add(plinthBot);
    plinthBotGeo.dispose();

    const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthTop, 0], [L.rPlinthTop * 0.90, L.plinthTopH], [0, L.plinthTopH]
    ], 8)));
    const plinthTop = markNamedPart(makeMesh('obelisk_plinth_upper', plinthTopGeo, matStone));
    plinthTop.position.set(0, L.plinthBotH - 0.012, 0);
    plinthTop.rotation.y = Math.PI / 8;
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    // 3. Tapered Carved Obelisk Shaft + Brass Mid-Collar + Split Crown Cradle
    const shaftLowerGeo = makeRoundedBox(L.shaftW, L.shaftLowerH, L.shaftW, 0.032 * hScale, {
        segments: 3, smoothness: 2.3, taper: 0.78, taperAnchor: 'bottom'
    });
    const shaftLower = markNamedPart(makeMesh('obelisk_shaft_lower', shaftLowerGeo, matStone));
    shaftLower.position.set(0, lowerShaftCenterY, 0);
    animGroup.add(shaftLower);
    shaftLowerGeo.dispose();

    const sealDiam = L.shaftW * 0.56;
    mountSurfaceDecal('obelisk_seal_front', shaftLower, matHealSeal, [sealDiam, sealDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * hScale]
    });
    mountSurfaceDecal('obelisk_seal_back', shaftLower, matHealSeal, [sealDiam, sealDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * hScale]
    });

    // 4 Corner Gilded Buttresses embedding plinth to lower shaft
    const buttressGeo = makeBeveledExtrude([
        [0, 0], [0.15 * hScale, 0], [0.12 * hScale, 0.14 * hScale],
        [0.05 * hScale, 0.36 * hScale], [0, 0.40 * hScale]
    ], 0.065 * hScale, 0.010 * hScale, { axis: 'z', bevelSegments: 2 });
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
        const bt = makeMesh(`obelisk_buttress_${b + 1}`, buttressGeo, matBrass);
        bt.position.set(Math.cos(ang) * L.shaftW * 0.42, L.plinthBotH * 0.65, Math.sin(ang) * L.shaftW * 0.42);
        bt.rotation.y = -ang;
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    // Localized Healing Rune Channels on +/-X sides of lower shaft
    const runeVGeo = makeRoundedBox(0.018 * hScale, L.shaftLowerH * 0.56, 0.036 * hScale, 0.005 * hScale, { segments: 2 });
    const runeHGeo = makeRoundedBox(0.018 * hScale, 0.036 * hScale, 0.14 * hScale, 0.005 * hScale, { segments: 2 });
    for (const [idx, sgn] of [-1, 1].entries()) {
        const xPos = sgn * (L.shaftW * 0.445);
        const rv = makeMesh(`obelisk_rune_v_${idx + 1}`, runeVGeo, matRuneInlay, false);
        rv.position.set(xPos, lowerShaftCenterY + 0.02 * hScale, 0);
        rv.rotation.z = sgn * 0.055;
        animGroup.add(rv);

        const rh = makeMesh(`obelisk_rune_h_${idx + 1}`, runeHGeo, matRuneInlay, false);
        rh.position.set(xPos, lowerShaftCenterY + 0.11 * hScale, 0);
        rh.rotation.z = sgn * 0.055;
        animGroup.add(rh);
    }
    runeVGeo.dispose();
    runeHGeo.dispose();

    // Mid-Shaft Sculpted Brass & Dark-Trim Collar with Chunky Rivets
    const collarW = L.shaftW * 0.86;
    const collarGeo = makeRoundedBox(collarW, L.collarH, collarW, 0.024 * hScale, { segments: 2, smoothness: 2.2 });
    const midCollar = markNamedPart(makeMesh('obelisk_mid_collar', collarGeo, matTrim));
    midCollar.position.set(0, collarCenterY, 0);
    animGroup.add(midCollar);
    collarGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.022 * hScale, 0.022 * hScale, 0.026 * hScale, 8);
    for (let r = 0; r < 4; r++) {
        const ang = (r * Math.PI) * 0.5;
        const rv = makeMesh(`obelisk_collar_rivet_${r + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.sin(ang) * (collarW * 0.50 + 0.006), collarCenterY, Math.cos(ang) * (collarW * 0.50 + 0.006));
        rv.rotation.x = Math.PI * 0.5;
        rv.rotation.z = -ang;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Upper Tapered Monolith Segment
    const upperW = L.shaftW * 0.72;
    const shaftUpperGeo = makeRoundedBox(upperW, L.shaftUpperH, upperW, 0.026 * hScale, {
        segments: 3, smoothness: 2.3, taper: 0.74, taperAnchor: 'bottom'
    });
    const shaftUpper = markNamedPart(makeMesh('obelisk_shaft_upper', shaftUpperGeo, matStone));
    shaftUpper.position.set(0, upperShaftCenterY, 0);
    animGroup.add(shaftUpper);
    shaftUpperGeo.dispose();

    // 4 Split Crown Prongs framing the levitating healing crystal
    const prongGeo = makeBeveledExtrude([
        [-0.032 * hScale, 0], [0.036 * hScale, 0], [0.068 * hScale, L.crownProngH * 0.62],
        [0.012 * hScale, L.crownProngH], [-0.022 * hScale, L.crownProngH * 0.72]
    ], 0.048 * hScale, 0.008 * hScale, { axis: 'z', bevelSegments: 2 });
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
        const pr = makeMesh(`obelisk_crown_prong_${p + 1}`, prongGeo, matBrass);
        pr.position.set(Math.cos(ang) * upperW * 0.34, upperShaftTopY - 0.035 * hScale, Math.sin(ang) * upperW * 0.34);
        pr.rotation.y = -ang;
        animGroup.add(pr);
    }
    prongGeo.dispose();

    // 4. Counter-Rotating Ground Aura Rings (MASK cutout = zero glTF sort-popping)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.68, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matAuraRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Orbiting Faceted Rune Monolith Shards with Brass Caps
    const shardBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.rAura], [0.075 * L.rAura, -0.04 * L.rAura],
        [0.062 * L.rAura, 0.09 * L.rAura], [0, 0.16 * L.rAura]
    ], 6)));
    const shardCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.066 * L.rAura, 0], [0.042 * L.rAura, 0.045 * L.rAura], [0, 0.055 * L.rAura]
    ], 6)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const rOrb = L.rRingOuter * 0.88;
        const yOrb = 0.24 + (i % 2) * 0.20 * hScale;
        const tiltX = (rand() - 0.5) * 0.12;
        const tiltZ = (rand() - 0.5) * 0.12;

        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardBodyGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        sh.rotation.set(tiltX, ang, tiltZ);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`vfx_shard_cap_${i + 1}`, shardCapGeo, matBrass);
        cap.position.set(0, 0.075 * L.rAura, 0);
        cap.userData.allowFloat = true;
        sh.add(cap);
    }
    shardBodyGeo.dispose();
    shardCapGeo.dispose();

    // Inner Counter-Rotating Sector-Split Healing Wave Arcs + Optional Rising Aura Veil
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.80 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.80, L.rRingInner * 1.12, 0.13 * hScale, {
            arcDeg: 105, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_healing_arc_${a + 1}`, arcGeo, matAuraGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasAuraVeil) {
        const veilGeo = makeErodedVortexGeo(L.rRingInner * 0.72, L.rRingOuter * 0.86, L.veilH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.10, waistPinch: 0.16
        });
        const veilMesh = markNamedPart(makeMesh('vfx_healing_veil', veilGeo, matAuraVeilMask, false));
        veilMesh.position.set(0, 0.02, 0);
        veilMesh.userData.allowFloat = true;
        ringInnerPivot.add(veilMesh);
        veilGeo.dispose();
    }

    // 5. Levitating Healing Crystal Core (float_pivot -> core_pivot, single BLEND halo cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: {
            spinRpm: 0, spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.055,
            bobHz: roleProfile.idleMotion.bobHz || 0.85
        }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45], [L.rCore * 0.92, -L.rCore * 0.25],
        [L.rCore * 0.92, L.rCore * 0.25], [0, L.rCore * 1.45]
    ], 6));
    const corePair = makeVolumetricShellPair('vfx_healing_core', crystalGeo, matCoreSolid, matCoreHalo, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rCore * 1.55, 0.016 * hScale, 8, 24);
    const haloRing = makeMesh('vfx_core_brass_ring', haloRingGeo, matBrass);
    haloRing.rotation.set(Math.PI * 0.32, 0, Math.PI * 0.14);
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * hScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_healing_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rCore * 1.95,
            (m % 2 === 0 ? 0.11 : -0.11) * hScale,
            Math.sin(ma) * L.rCore * 1.95
        );
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('core_mount', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBot, plinthTop], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([shaftLower, midCollar, shaftUpper], { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}