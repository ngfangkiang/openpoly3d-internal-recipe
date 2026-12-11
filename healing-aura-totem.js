// Asset: healing_aura_totem | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted sanctuary wood-and-stone healing totem with daylight dark-backing plinth,
// counter-rotating MASK rune rings, orbiting ward stones, and a single-halo levitating healing crystal.

export const meta = {
    id: 'healing_aura_totem',
    name: 'Healing Aura Totem',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'healing_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'totem', 'healing', 'aura', 'magic', 'rune', 'fantasy', 'sanctuary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_life', options: ['emerald_life', 'solar_sanctuary', 'celestial_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasAuraCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Life Totem', values: { colorway: 'emerald_life', accentColor: '', radius: 1.0, pillarCount: 4, hasAuraCanopy: true, nightMode: false } },
        compact_min: { label: 'Compact Field Ward', values: { colorway: 'solar_sanctuary', accentColor: '', radius: 0.75, pillarCount: 3, hasAuraCanopy: false, nightMode: false } },
        grand_max: { label: 'Grand Sanctuary Spire', values: { colorway: 'celestial_teal', accentColor: '', radius: 1.35, pillarCount: 6, hasAuraCanopy: true, nightMode: false } },
        night_or_state: { label: 'Night Sanctuary Pulse', values: { colorway: 'emerald_life', accentColor: '#4DFFB8', radius: 1.05, pillarCount: 4, hasAuraCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Rune Shrine', values: { colorway: 'solar_sanctuary', accentColor: '#FFD166', radius: 1.20, pillarCount: 5, hasAuraCanopy: false, nightMode: false } }
    },
    relatedAssets: ['sanctuary_revive_rune', 'spirit_ward_lantern', 'druid_healing_staff', 'emerald_mana_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_life', 'solar_sanctuary', 'celestial_teal'], 'emerald_life');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
    const hasAuraCanopy = options.hasAuraCanopy !== undefined ? Boolean(options.hasAuraCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pillarCount, hasAuraCanopy, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_life: {
            ramp: ['#FFFFFF', '#B8FFD9', '#2EE68A', '#0B4D32'],
            glow: '#38F29A',
            stone: '#6B747E',
            wood: '#8F623B',
            cloth: '#2E7D54',
            brass: '#D4A24C'
        },
        solar_sanctuary: {
            ramp: ['#FFFFFF', '#FFF3B0', '#F5B041', '#5E3A0B'],
            glow: '#FFC857',
            stone: '#7D766B',
            wood: '#9C6B3F',
            cloth: '#C94A38',
            brass: '#DFB15B'
        },
        celestial_teal: {
            ramp: ['#FFFFFF', '#B8F6FF', '#22C7E8', '#0D3B5E'],
            glow: '#2CE6FF',
            stone: '#5E6B7B',
            wood: '#725238',
            cloth: '#2C6EA8',
            brass: '#C9B27C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_life;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBacking: radius * 1.04,
        rRingOuter: radius * 0.96,
        rRingInner: radius * 0.56,
        rPlinth: radius * 0.34,
        plinthH: radius * 0.16,
        shaftBotY: radius * 0.12,
        shaftTopY: radius * 1.08,
        rShaftBase: radius * 0.21,
        rShaftWaist: radius * 0.145,
        rShaftCrown: radius * 0.22,
        coreY: radius * 1.46,
        auraH: radius * 1.62,
        pillarCount,
        hasAuraCanopy
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_totem_backing', 'stone_mineral', {
        color: '#192026', roughness: 0.90, metalness: 0.04, aoAxis: 'radial'
    });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matAuraFlip = makeMat('mat_vfx_aura_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_totem_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E272E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        const armW = w * 0.16;
        const armL = w * 0.50;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.25,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const basePulseHz = (roleProfile.materialEffects && roleProfile.materialEffects.pulseHz) || 1.35;
    const basePulseAmp = (roleProfile.materialEffects && roleProfile.materialEffects.pulseAmpRange) || [0.78, 1.28];
    const baseFlipFps = (roleProfile.materialEffects && roleProfile.materialEffects.flipbookFps) || 16;

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: basePulseHz, pulseAmpRange: basePulseAmp });
    registerMaterialEffect(matAuraFlip, { flipbookGrid: [4, 4], flipbookFps: baseFlipFps, scrollUV: [0, -0.85], pulseHz: basePulseHz * 1.15, pulseAmpRange: [0.75, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_life;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.60],
            ['mat_vfx_glyph_mask', 0.75, 1.50],
            ['mat_vfx_aura_flipbook', 0.70, 1.45],
            ['mat_vfx_core_solid', 0.95, 1.75],
            ['mat_vfx_halo_blend', 0.62, 1.30],
            ['mat_totem_sigil_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Ground Disc (ensures contrast on snow/sand)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, 0.012 * L.R],
        [L.rBacking * 0.95, 0.018 * L.R],
        [L.rPlinth * 1.18, 0.018 * L.R],
        [0, 0.016 * L.R]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    // 2. Sculpted Sanctuary Totem Body (Plinth -> Carved Wood Shaft -> Cradle Cap)
    const totemGroup = markNamedPart(makeGroup('totem_body_group'));
    animGroup.add(totemGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0.008 * L.R],
        [L.rPlinth, 0.008 * L.R],
        [L.rPlinth, L.plinthH * 0.52],
        [L.rPlinth * 0.86, L.plinthH * 0.76],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
    totemGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.012 * L.R],
        [L.rPlinth * 0.72, L.plinthH - 0.012 * L.R],
        [L.rPlinth * 0.72, L.plinthH + 0.048 * L.R],
        [L.rShaftBase * 1.06, L.plinthH + 0.068 * L.R],
        [0, L.plinthH + 0.068 * L.R]
    ], 16);
    const collarMesh = makeMesh('totem_brass_collar', collarGeo, matBrass);
    totemGroup.add(collarMesh);
    collarGeo.dispose();

    const claspGeo = makeRoundedBox(0.068 * L.R, 0.095 * L.R, 0.055 * L.R, 0.014 * L.R, 2, 2.35);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const clasp = makeMesh(`totem_plinth_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ang) * L.rPlinth * 0.88, L.plinthH * 0.56, Math.sin(ang) * L.rPlinth * 0.88);
        clasp.rotation.y = -ang + Math.PI * 0.5;
        totemGroup.add(clasp);
    }
    claspGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaftBase, L.shaftBotY],
        [L.rShaftBase * 0.96, L.shaftBotY + 0.22 * L.R],
        [L.rShaftWaist, L.shaftBotY + 0.48 * L.R],
        [L.rShaftWaist * 1.12, L.shaftBotY + 0.70 * L.R],
        [L.rShaftCrown, L.shaftTopY - 0.08 * L.R],
        [L.rShaftCrown * 0.88, L.shaftTopY],
        [0, L.shaftTopY]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('totem_wood_shaft', shaftGeo, matWood));
    totemGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Carved Front & Back Recessed Rune Niches
    const nicheGeo = makeRecessedPanel(0.18 * L.R, 0.28 * L.R, 0.055 * L.R, 0.028 * L.R, 0.022 * L.R, 0.008 * L.R, { upAxis: '+z' });
    const frontNiche = makeMesh('totem_front_niche', nicheGeo, matStone);
    frontNiche.position.set(0, L.shaftBotY + 0.48 * L.R, L.rShaftWaist * 0.92);
    totemGroup.add(frontNiche);

    const backNiche = makeMesh('totem_back_niche', nicheGeo, matStone);
    backNiche.position.set(0, L.shaftBotY + 0.48 * L.R, -L.rShaftWaist * 0.92);
    backNiche.rotation.y = Math.PI;
    totemGroup.add(backNiche);
    nicheGeo.dispose();

    // Unobstructed Front Circular Medallion + Healing Sigil Decal
    const medGeo = makeRoundedBox(0.16 * L.R, 0.16 * L.R, 0.036 * L.R, 0.018 * L.R, 2, 2.4);
    const frontMedallion = makeMesh('totem_front_medallion', medGeo, matBrass);
    frontMedallion.position.set(0, L.shaftTopY - 0.18 * L.R, L.rShaftCrown * 0.86);
    totemGroup.add(frontMedallion);
    mountSurfaceDecal('totem_healing_sigil', frontMedallion, matMedallionDecal, [0.135 * L.R, 0.135 * L.R], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: totemGroup
    });
    medGeo.dispose();

    // Back Spirit Crest (back_34 polish)
    const crestPts = [
        [0, 0.12 * L.R],
        [0.085 * L.R, 0.04 * L.R],
        [0.06 * L.R, -0.10 * L.R],
        [0, -0.14 * L.R],
        [-0.06 * L.R, -0.10 * L.R],
        [-0.085 * L.R, 0.04 * L.R]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.042 * L.R, 0.010 * L.R, { axis: 'z', bevelSegments: 2 });
    const backCrest = makeMesh('totem_back_crest', crestGeo, matBrass);
    backCrest.position.set(0, L.shaftTopY - 0.18 * L.R, -L.rShaftCrown * 0.84);
    totemGroup.add(backCrest);
    crestGeo.dispose();

    // Sculpted Totem Side Spirit Wings + Chunky Brass Rivets
    const wingPts = [
        [0, -0.12 * L.R],
        [0.24 * L.R, -0.02 * L.R],
        [0.34 * L.R, 0.16 * L.R],
        [0.22 * L.R, 0.25 * L.R],
        [0.08 * L.R, 0.18 * L.R],
        [0, 0.10 * L.R]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.068 * L.R, 0.016 * L.R, { axis: 'z', bevelSegments: 2 });
    const rivetGeo = new THREE.SphereGeometry(0.020 * L.R, 8, 6);
    for (const [idx, sgn] of [1, -1].entries()) {
        const wing = makeMesh(sgn > 0 ? 'totem_wing_l' : 'totem_wing_r', wingGeo, matWood);
        wing.position.set(sgn * (L.rShaftCrown * 0.68), L.shaftTopY - 0.20 * L.R, 0);
        if (sgn < 0) wing.rotation.y = Math.PI;
        wing.rotation.z = sgn * 0.08;
        totemGroup.add(wing);

        for (let rv = 0; rv < 2; rv++) {
            const riv = makeMesh(`totem_wing_rivet_${idx * 2 + rv + 1}`, rivetGeo, matBrass);
            riv.position.set(sgn * (L.rShaftCrown * 0.94 + rv * 0.08 * L.R), L.shaftTopY - 0.14 * L.R + rv * 0.07 * L.R, 0.032 * L.R);
            totemGroup.add(riv);
        }
    }
    wingGeo.dispose();
    rivetGeo.dispose();

    // Asymmetric Herbal Sash & Sanctuary Bell Charm (right side, keeps root balanced)
    const sashPts = [
        [-L.rShaftCrown * 0.72, L.shaftTopY - 0.24 * L.R, 0.05 * L.R],
        [-L.rShaftCrown * 0.95, L.shaftTopY - 0.36 * L.R, 0.09 * L.R],
        [-L.rShaftCrown * 0.88, L.shaftTopY - 0.56 * L.R, 0.06 * L.R]
    ];
    const sashGeo = makeTaperedTube(sashPts, [0.026 * L.R, 0.032 * L.R, 0.020 * L.R], 12, 8, { profile: 'strap', aspect: 0.45 });
    const sashMesh = makeMesh('totem_herbal_sash', sashGeo, matCloth);
    totemGroup.add(sashMesh);
    sashGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.044 * L.R, 0],
        [0.036 * L.R, 0.045 * L.R],
        [0.024 * L.R, 0.078 * L.R],
        [0, 0.085 * L.R]
    ], 12);
    const bellMesh = makeMesh('totem_sanctuary_bell', bellGeo, matBrass);
    bellMesh.position.set(-L.rShaftCrown * 0.88, L.shaftTopY - 0.63 * L.R, 0.06 * L.R);
    totemGroup.add(bellMesh);
    bellGeo.dispose();

    // Upper Stone Crown Cap + 4 Curved Brass Cradle Prongs
    const capGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.02 * L.R],
        [L.rShaftCrown * 1.14, L.shaftTopY - 0.02 * L.R],
        [L.rShaftCrown * 1.20, L.shaftTopY + 0.05 * L.R],
        [L.rShaftCrown * 0.94, L.shaftTopY + 0.11 * L.R],
        [0, L.shaftTopY + 0.09 * L.R]
    ], 8);
    const capMesh = markNamedPart(makeMesh('totem_crown_cap', capGeo, matStone));
    totemGroup.add(capMesh);
    capGeo.dispose();

    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [
            [c * L.rShaftCrown * 0.88, L.shaftTopY + 0.04 * L.R, s * L.rShaftCrown * 0.88],
            [c * L.rShaftCrown * 1.24, L.shaftTopY + 0.22 * L.R, s * L.rShaftCrown * 1.24],
            [c * L.rShaftCrown * 0.96, L.shaftTopY + 0.42 * L.R, s * L.rShaftCrown * 0.96]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.028 * L.R, 0.022 * L.R, 0.011 * L.R], 12, 8);
        const prong = makeMesh(`totem_cradle_prong_${p + 1}`, prongGeo, matBrass);
        totemGroup.add(prong);
        prongGeo.dispose();
    }

    // 3. Outer Counter-Rotating Ground Rune Ring + Orbiting Carved Ward Stones
    const spinBase = (roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) || 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026 * L.R, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.70, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const wardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * L.R, 0)));
    wardGeo.scale(0.75, 1.55, 0.75);
    const wardTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.R, 0));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2;
        const wy = (0.28 + (i % 2) * 0.16) * L.R;
        const wx = Math.cos(ang) * L.rRingOuter * 0.88;
        const wz = Math.sin(ang) * L.rRingOuter * 0.88;

        const ward = makeMesh(`vfx_ward_stone_${i + 1}`, wardGeo, matStone);
        ward.position.set(wx, wy, wz);
        ward.rotation.set((rand() - 0.5) * 0.14, -ang, (rand() - 0.5) * 0.14);
        ward.userData.allowFloat = true;
        ringOuterPivot.add(ward);

        const tip = makeMesh(`vfx_ward_crystal_${i + 1}`, wardTipGeo, matCoreSolid, false);
        tip.position.set(wx, wy + 0.18 * L.R, wz);
        tip.rotation.y = ang;
        tip.userData.allowFloat = true;
        ringOuterPivot.add(tip);
    }
    wardGeo.dispose();
    wardTipGeo.dispose();

    // 4. Inner Counter-Rotating Sector-Split Glyph Arcs + Optional Healing Aura Canopy
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.22 * L.R, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -Math.round(spinBase * 1.45), spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.84, L.rRingInner * 1.12, 0.13 * L.R, {
            arcDeg: 108,
            startDeg: a * 120,
            waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasAuraCanopy) {
        const auraGeo = makeErodedVortexGeo(0.32 * L.R, 0.82 * L.R, L.auraH, {
            radialSeg: 22,
            heightSeg: 8,
            twistTurns: 1.15,
            waistPinch: 0.22
        });
        const auraMesh = markNamedPart(makeMesh('vfx_healing_aura_canopy', auraGeo, matAuraFlip, false));
        auraMesh.position.set(0, 0.02 * L.R, 0);
        auraMesh.userData.allowFloat = true;
        ringInnerPivot.add(auraMesh);
        auraGeo.dispose();

        for (let c = 0; c < 2; c++) {
            const crownWaveGeo = makeShockwaveRingGeo(0.46 * L.R, 0.68 * L.R, 0.10 * L.R, {
                arcDeg: 130,
                startDeg: c * 180 + 25,
                waveCount: 4
            });
            const crownWave = makeMesh(`vfx_aura_crown_arc_${c + 1}`, crownWaveGeo, matGlyphMask, false);
            crownWave.position.set(0, L.auraH * 0.74, 0);
            crownWave.userData.allowFloat = true;
            ringInnerPivot.add(crownWave);
            crownWaveGeo.dispose();
        }
    }

    // 5. Levitating Healing Crystal Core & Iconic 3D Healing Cross (`float_pivot` -> `core_pivot`)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * L.R, 0.08 * L.R] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.175 * L.R, 1));
    crystalGeo.scale(0.84, 1.42, 0.84);
    const shellPair = makeVolumetricShellPair('vfx_healing_core', crystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    crystalGeo.dispose();

    const crossVGeo = makeRoundedBox(0.064 * L.R, 0.22 * L.R, 0.048 * L.R, 0.014 * L.R, 2, 2.35);
    const crossHGeo = makeRoundedBox(0.22 * L.R, 0.064 * L.R, 0.048 * L.R, 0.014 * L.R, 2, 2.35);
    const crossBezelGeo = makeRoundedBox(0.105 * L.R, 0.105 * L.R, 0.056 * L.R, 0.020 * L.R, 2, 2.35);
    const crossY = 0.38 * L.R;
    const crossV = markNamedPart(makeMesh('vfx_healing_cross_v', crossVGeo, matCoreSolid, false));
    crossV.position.set(0, crossY, 0);
    crossV.userData.allowFloat = true;
    corePivot.add(crossV);
    const crossH = makeMesh('vfx_healing_cross_h', crossHGeo, matCoreSolid, false);
    crossH.position.set(0, crossY, 0);
    crossH.userData.allowFloat = true;
    corePivot.add(crossH);
    const crossBezel = makeMesh('vfx_healing_cross_bezel', crossBezelGeo, matBrass, false);
    crossBezel.position.set(0, crossY, 0);
    crossBezel.userData.allowFloat = true;
    corePivot.add(crossBezel);
    crossVGeo.dispose();
    crossHGeo.dispose();
    crossBezelGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_heal_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.12 : -0.14) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.rotation.set(0.3, ma, 0.25);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('core_anchor', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(totemGroup, { name: 'col_totem_pillar', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backing, { name: 'col_totem_base', type: 'box', parentNode: animGroup, layer: 'prop' });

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