// Asset: minimap_totem | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Grounded wayfinder minimap totem with daylight backing, carved compass pillar,
// counter-rotating MASK rune/glyph rings, and a volumetric floating map-pin core.

export const meta = {
    id: 'minimap_totem',
    name: 'Minimap Totem',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'minimap_beacon', 'rotary_rune', 'night_beacon'],
    sceneTags: ['minimap', 'totem', 'waypoint', 'compass', 'signifier', 'beacon', 'rpg'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'wayfinder_cyan',
            options: ['wayfinder_cyan', 'sunstone_gold', 'verdant_grove', 'obsidian_crimson']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pillarHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.15 },
        pipCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasArmillaryRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Wayfinder Cyan Totem',
            values: { colorway: 'wayfinder_cyan', accentColor: '', totemScale: 1.0, pillarHeight: 1.15, pipCount: 6, hasArmillaryRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Grove Marker',
            values: { colorway: 'verdant_grove', accentColor: '', totemScale: 0.75, pillarHeight: 0.85, pipCount: 4, hasArmillaryRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sunstone Spire',
            values: { colorway: 'sunstone_gold', accentColor: '', totemScale: 1.35, pillarHeight: 1.55, pipCount: 8, hasArmillaryRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Pulse',
            values: { colorway: 'wayfinder_cyan', accentColor: '#00E5FF', totemScale: 1.05, pillarHeight: 1.25, pipCount: 6, hasArmillaryRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Frontier Totem',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', totemScale: 1.15, pillarHeight: 1.0, pipCount: 8, hasArmillaryRing: false, nightMode: false }
        }
    },
    relatedAssets: ['quest_waypoint_pillar', 'compass_fast_travel_pad', 'fog_of_war_brazier', 'objective_holo_flag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(
        options.colorway,
        ['wayfinder_cyan', 'sunstone_gold', 'verdant_grove', 'obsidian_crimson'],
        'wayfinder_cyan'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemScale = clamp(options.totemScale, 0.75, 1.35, 1.0);
    const pillarHeight = clamp(options.pillarHeight, 0.85, 1.55, 1.15);
    const pipCount = clampInt(options.pipCount, 4, 8, 6);
    const hasArmillaryRing = options.hasArmillaryRing !== undefined ? Boolean(options.hasArmillaryRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, totemScale, pillarHeight, pipCount, hasArmillaryRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        wayfinder_cyan: {
            stone: '#5E6878',
            trim: '#363E4B',
            metal: '#D4A24C',
            wood: '#7D5430',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#14234E']
        },
        sunstone_gold: {
            stone: '#7E7260',
            trim: '#4A4034',
            metal: '#E0B254',
            wood: '#8A5B32',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        verdant_grove: {
            stone: '#5A695E',
            trim: '#35423A',
            metal: '#C7A258',
            wood: '#6E4A2A',
            glow: '#4CF59B',
            ramp: ['#FFFFFF', '#A8FFCE', '#27B873', '#103D2A']
        },
        obsidian_crimson: {
            stone: '#3E3A44',
            trim: '#25222B',
            metal: '#C98F49',
            wood: '#5A3A28',
            glow: '#FF3B6B',
            ramp: ['#FFF2F0', '#FF7A8A', '#C81D4E', '#330A18']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wayfinder_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = totemScale;

    const L = strictLayout({
        S,
        baseR: 0.94 * S,
        plinthR: 0.50 * S,
        plinthH: 0.24 * S,
        ringInnerR: 0.56 * S,
        ringOuterR: 0.90 * S,
        colW: 0.34 * S,
        colD: 0.34 * S,
        colH: pillarHeight * S,
        colBaseY: 0.20 * S,
        colTopY: (0.20 + pillarHeight) * S,
        cradleH: 0.34 * S,
        orbY: (0.20 + pillarHeight + 0.42) * S,
        rOrb: 0.17 * S,
        pinY: (0.20 + pillarHeight + 0.78) * S,
        rMedallion: 0.115 * S,
        armillaryR: 0.31 * S,
        pipCount,
        hasArmillaryRing
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_totem_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04
    });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_totem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_totem_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_totem_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_totem_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_totem_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_totem_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#1B2230';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.fillStyle = i === 0 ? glowHex : pal.metal;
            ctx.beginPath();
            ctx.moveTo(cx + Math.sin(a) * rMax * 0.80, cy - Math.cos(a) * rMax * 0.80);
            ctx.lineTo(cx + Math.sin(a + 0.35) * rMax * 0.22, cy - Math.cos(a + 0.35) * rMax * 0.22);
            ctx.lineTo(cx + Math.sin(a - 0.35) * rMax * 0.22, cy - Math.cos(a - 0.35) * rMax * 0.22);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rMax * 0.72, w * 0.24);
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects?.scrollUV || [0.35, -0.45],
        pulseHz: roleProfile.materialEffects?.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects?.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        scrollUV: [0.12, 0],
        pulseHz: 1.1,
        pulseAmpRange: [0.80, 1.22]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wayfinder_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_totem_rune_mask', 0.78, 1.55],
            ['mat_totem_glyph_mask', 0.72, 1.50],
            ['mat_totem_core_solid', 0.90, 1.75],
            ['mat_totem_halo_blend', 0.60, 1.30],
            ['mat_totem_compass_decal', 0.32, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // ---- 1. Grounded Plinth & Daylight Dark-Backing ----
    const plinthGroup = makeGroup('totem_plinth_group');
    animGroup.add(plinthGroup);

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.baseR, 0],
        [L.baseR, 0.018 * S],
        [L.baseR * 0.96, 0.028 * S],
        [L.plinthR * 0.70, 0.028 * S],
        [0, 0.022 * S]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('totem_daylight_backing', backingGeo, matBacking));
    plinthGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, 0.015 * S],
        [L.plinthR, 0.015 * S],
        [L.plinthR, 0.095 * S],
        [L.plinthR * 0.88, 0.125 * S],
        [L.plinthR * 0.84, 0.205 * S],
        [L.plinthR * 0.76, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinthMesh = markNamedPart(makeMesh('totem_plinth_pedestal', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimGeo = makeLatheProfile([
        [0, 0.090 * S],
        [L.plinthR * 0.94, 0.090 * S],
        [L.plinthR * 0.94, 0.122 * S],
        [L.plinthR * 0.85, 0.122 * S],
        [0, 0.118 * S]
    ], 8);
    const rimMesh = makeMesh('totem_plinth_brass_rim', rimGeo, matBrass);
    rimMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(rimMesh);
    rimGeo.dispose();

    const lugGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.022 * S, { segments: 2, smoothness: 2.3 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const lug = makeMesh(`totem_cardinal_lug_${i + 1}`, lugGeo, i === 0 ? matBrass : matTrim);
        lug.position.set(Math.sin(ang) * L.plinthR * 0.82, 0.085 * S, Math.cos(ang) * L.plinthR * 0.82);
        lug.rotation.y = ang;
        plinthGroup.add(lug);
    }
    lugGeo.dispose();

    const northArrowPts = [
        [0, 0.13 * S],
        [0.085 * S, -0.05 * S],
        [0, -0.015 * S],
        [-0.085 * S, -0.05 * S]
    ];
    const northGeo = makeBeveledExtrude(northArrowPts, 0.036 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 });
    const northPtr = markNamedPart(makeMesh('totem_north_pointer', northGeo, matBrass));
    northPtr.position.set(0, 0.042 * S, L.plinthR * 0.98);
    plinthGroup.add(northPtr);
    northGeo.dispose();

    // ---- 2. Carved Totem Column, Collars, Medallions & Cradle Prongs ----
    const columnGroup = makeGroup('totem_column_group');
    animGroup.add(columnGroup);

    const shaftGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.048 * S, {
        segments: 2, smoothness: 2.35, taper: 0.80, taperAnchor: 'bottom'
    });
    const shaftMesh = markNamedPart(makeMesh('totem_column_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.colBaseY + L.colH * 0.5, 0);
    columnGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarBotGeo = makeRoundedBox(L.colW * 1.18, 0.10 * S, L.colD * 1.18, 0.025 * S, { segments: 2, smoothness: 2.25 });
    const collarBot = markNamedPart(makeMesh('totem_collar_lower', collarBotGeo, matTrim));
    collarBot.position.set(0, L.colBaseY + 0.08 * S, 0);
    columnGroup.add(collarBot);
    collarBotGeo.dispose();

    const collarTopGeo = makeRoundedBox(L.colW * 1.08, 0.11 * S, L.colD * 1.08, 0.026 * S, { segments: 2, smoothness: 2.25 });
    const collarTop = markNamedPart(makeMesh('totem_collar_upper', collarTopGeo, matBrass));
    collarTop.position.set(0, L.colTopY - 0.03 * S, 0);
    columnGroup.add(collarTop);
    collarTopGeo.dispose();

    const midBandGeo = makeRoundedBox(L.colW * 0.98, 0.055 * S, L.colD * 0.98, 0.015 * S, { segments: 2, smoothness: 2.2 });
    const midBand = makeMesh('totem_wood_band', midBandGeo, matWood);
    midBand.position.set(0, L.colBaseY + L.colH * 0.42, 0);
    columnGroup.add(midBand);
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rv = makeMesh(`totem_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(sx * L.colW * 0.48, L.colTopY - 0.03 * S, sz * L.colD * 0.48);
            columnGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const sideBayGeo = makeRecessedPanel(0.06 * S, L.colH * 0.42, L.colD * 0.46, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('totem_side_recess_l', sideBayGeo, matTrim);
    sideBayL.position.set(L.colW * 0.44, L.colBaseY + L.colH * 0.62, 0);
    columnGroup.add(sideBayL);
    sideBayGeo.dispose();

    const sideBayRGeo = makeRecessedPanel(0.06 * S, L.colH * 0.42, L.colD * 0.46, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('totem_side_recess_r', sideBayRGeo, matTrim);
    sideBayR.position.set(-L.colW * 0.44, L.colBaseY + L.colH * 0.62, 0);
    columnGroup.add(sideBayR);
    sideBayRGeo.dispose();

    // Unobstructed front (+Z) & back (-Z) circular compass medallions with procedural canvas decals
    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = makeBeveledExtrude(medPts, 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 });
    const medY = L.colBaseY + L.colH * 0.64;
    const medZ = L.colD * 0.455;

    const medFront = markNamedPart(makeMesh('totem_compass_medallion_front', medGeo, matBrass));
    medFront.position.set(0, medY, medZ);
    columnGroup.add(medFront);
    mountSurfaceDecal('totem_compass_decal_front', medFront, matCompassDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const medBack = markNamedPart(makeMesh('totem_compass_medallion_back', medGeo, matBrass));
    medBack.position.set(0, medY, -medZ);
    columnGroup.add(medBack);
    mountSurfaceDecal('totem_compass_decal_back', medBack, matCompassDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    medGeo.dispose();

    // Asymmetric side wayfinder scroll-tube & brass bracket (+X) for hero silhouette contrast
    const bracketY = L.colBaseY + L.colH * 0.28;
    const scrollArm = makeStrutBetween(
        'totem_scroll_bracket',
        [L.colW * 0.36, bracketY, 0.03 * S],
        [L.colW * 0.66, bracketY + 0.04 * S, 0.03 * S],
        [0.022 * S, 0.018 * S],
        matBrass,
        { embed: 0.02 * S, parent: columnGroup }
    );
    markNamedPart(scrollArm);

    const scrollGeo = makeLatheProfile([
        [0, -0.11 * S],
        [0.044 * S, -0.11 * S],
        [0.048 * S, -0.09 * S],
        [0.038 * S, -0.08 * S],
        [0.038 * S, 0.08 * S],
        [0.048 * S, 0.09 * S],
        [0.044 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 12);
    const scrollCase = markNamedPart(makeMesh('totem_map_scroll_case', scrollGeo, matWood));
    scrollCase.position.set(L.colW * 0.68, bracketY + 0.04 * S, 0.03 * S);
    scrollCase.rotation.set(0.14, 0, -0.22);
    columnGroup.add(scrollCase);
    scrollGeo.dispose();

    // 4 curved cradle prongs framing the levitating minimap core
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const prongPts = [
            [c * 0.12 * S, L.colTopY - 0.06 * S, s * 0.12 * S],
            [c * 0.24 * S, L.colTopY + 0.08 * S, s * 0.24 * S],
            [c * 0.28 * S, L.colTopY + 0.22 * S, s * 0.28 * S],
            [c * 0.22 * S, L.colTopY + L.cradleH, s * 0.22 * S]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.042 * S, 0.036 * S, 0.028 * S, 0.016 * S], 10, 6, { capEnds: true });
        const prong = makeMesh(`totem_cradle_prong_${p + 1}`, prongGeo, p % 2 === 0 ? matBrass : matTrim);
        columnGroup.add(prong);
        prongGeo.dispose();
    }

    // ---- 3. Counter-Rotating Ground Rune & Aerial Glyph Rings ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.042 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.ringInnerR * 0.88, L.ringOuterR, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('totem_ground_rune_disc', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const pipStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));
    for (let i = 0; i < L.pipCount; i++) {
        const ang = (i / L.pipCount) * Math.PI * 2;
        const pip = makeMesh(`totem_waypoint_pip_${i + 1}`, pipStoneGeo, i % 2 === 0 ? matStone : matBrass);
        pip.position.set(
            Math.cos(ang) * L.ringOuterR * 0.90,
            (0.18 + (i % 2) * 0.14) * S,
            Math.sin(ang) * L.ringOuterR * 0.90
        );
        pip.rotation.set((rand() - 0.5) * 0.28, ang, (rand() - 0.5) * 0.28);
        pip.scale.set(0.85, 1.45, 0.85);
        pip.userData.allowFloat = true;
        ringOuterPivot.add(pip);
    }
    pipStoneGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: -(roleProfile.idleMotion?.spinRpm || 20),
            spinAxis: 'y',
            bobAmpMeters: 0.03,
            bobHz: 0.75
        }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(0.24 * S, 0.36 * S, 0.09 * S, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`totem_radar_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const scanGeo = makeErodedVortexGeo(0.16 * S, 0.34 * S, 0.58 * S, {
        radialSeg: 18, heightSeg: 6, twistTurns: 0.85
    });
    const scanFunnel = markNamedPart(makeMesh('totem_beacon_scan_beam', scanGeo, matGlyphMask, false));
    scanFunnel.position.set(0, -0.22 * S, 0);
    scanFunnel.userData.allowFloat = true;
    ringInnerPivot.add(scanFunnel);
    scanGeo.dispose();

    if (L.hasArmillaryRing) {
        const armGeo = new THREE.TorusGeometry(L.armillaryR, 0.020 * S, 8, 28);
        const armRing = markNamedPart(makeMesh('totem_armillary_ring', armGeo, matBrass));
        armRing.rotation.set(0.42, 0, 0.26);
        armRing.userData.allowFloat = true;
        ringInnerPivot.add(armRing);
        armGeo.dispose();

        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
        for (let k = 0; k < 4; k++) {
            const ka = (k * Math.PI) * 0.5;
            const stud = makeMesh(`totem_armillary_stud_${k + 1}`, studGeo, matCoreSolid, false);
            const pt = new THREE.Vector3(Math.cos(ka) * L.armillaryR, Math.sin(ka) * L.armillaryR, 0);
            pt.applyEuler(armRing.rotation);
            stud.position.copy(pt);
            stud.userData.allowFloat = true;
            ringInnerPivot.add(stud);
        }
        studGeo.dispose();
    }

    // ---- 4. Levitating Volumetric Core & Iconic Minimap Pin Crown ----
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: {
            spinRpm: 16,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion?.bobAmpMeters || 0.05,
            bobHz: roleProfile.idleMotion?.bobHz || 0.85
        }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1));
    const shellPair = makeVolumetricShellPair('totem_minimap_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const pinOffsetY = L.pinY - L.orbY;
    const pinGeo = makeLatheProfile([
        [0, -0.15 * S],
        [0.032 * S, -0.09 * S],
        [0.092 * S, 0.02 * S],
        [0.105 * S, 0.09 * S],
        [0.072 * S, 0.16 * S],
        [0, 0.19 * S]
    ], 8);
    const mapPin = markNamedPart(makeMesh('totem_minimap_pin_crown', pinGeo, matBrass));
    mapPin.position.set(0, pinOffsetY, 0);
    mapPin.userData.allowFloat = true;
    floatPivot.add(mapPin);
    pinGeo.dispose();

    const pinGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0));
    const pinGem = markNamedPart(makeMesh('totem_pin_finial_gem', pinGemGeo, matCoreSolid, false));
    pinGem.position.set(0, pinOffsetY + 0.07 * S, 0.088 * S);
    pinGem.scale.set(0.85, 1.15, 0.55);
    pinGem.userData.allowFloat = true;
    floatPivot.add(pinGem);
    pinGemGeo.dispose();

    const pinGemBack = makeMesh('totem_pin_finial_gem_back', pinGemGeo, matCoreSolid, false);
    pinGemBack.position.set(0, pinOffsetY + 0.07 * S, -0.088 * S);
    pinGemBack.scale.set(0.85, 1.15, 0.55);
    pinGemBack.userData.allowFloat = true;
    floatPivot.add(pinGemBack);

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('vfx_origin', animGroup, [0, L.orbY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthGroup, { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(columnGroup, { name: 'col_totem_pillar', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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