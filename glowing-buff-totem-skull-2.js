// Asset: glowing_buff_totem_skull | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi buff totem plinth + levitating horned rune skull + counter-rotating MASK rune rings.
// Zero-sort-flicker glTF 2.0 VFX (MASK alphaTest: 0.35 + single BLEND soul-core halo + daylight dark-backing).

export const meta = {
    id: 'glowing_buff_totem_skull',
    name: 'Glowing Buff Totem Skull',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['buff_totem', 'rotary_rune', 'night_beacon', 'world_signifier'],
    sceneTags: ['totem', 'skull', 'buff', 'vfx', 'rune', 'magic', 'dungeon', 'signifier', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soul_cyan', options: ['soul_cyan', 'fury_crimson', 'venom_emerald', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.10 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHornsAndVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Soulfire Buff Totem', values: { colorway: 'soul_cyan', accentColor: '', radius: 1.0, shardCount: 6, hasHornsAndVortex: true, nightMode: false } },
        compact_min: { label: 'Venom Shrine Totem', values: { colorway: 'venom_emerald', accentColor: '', radius: 0.75, shardCount: 4, hasHornsAndVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Fury War-Totem', values: { colorway: 'fury_crimson', accentColor: '', radius: 1.30, shardCount: 8, hasHornsAndVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'soul_cyan', accentColor: '#00E5FF', radius: 1.05, shardCount: 6, hasHornsAndVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Relic Pillar', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', radius: 1.15, shardCount: 8, hasHornsAndVortex: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soul_cyan', 'fury_crimson', 'venom_emerald', 'solar_amber'], 'soul_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.30, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasHornsAndVortex = options.hasHornsAndVortex !== undefined ? Boolean(options.hasHornsAndVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasHornsAndVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        soul_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12184A'],
            glow: '#00E5FF', stone: '#363E4D', bone: '#EAE2D0', horn: '#4A433D', metal: '#B88940'
        },
        fury_crimson: {
            ramp: ['#FFF2E6', '#FF784F', '#C81D2B', '#2E070D'],
            glow: '#FF3B6B', stone: '#3A2C33', bone: '#E6D8C8', horn: '#3E2B2A', metal: '#C98A3A'
        },
        venom_emerald: {
            ramp: ['#F2FFF5', '#7BFF9C', '#18A854', '#0A2E1A'],
            glow: '#2EFF7A', stone: '#313F3A', bone: '#E3E2CE', horn: '#364038', metal: '#9F8A48'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF1A3', '#F59B28', '#5E2D06'],
            glow: '#FF9E2C', stone: '#463F36', bone: '#EFE5D2', horn: '#524031', metal: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.soul_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBacking: radius * 0.98,
        rRingOuter: radius * 0.94,
        rRingInner: radius * 0.56,
        rPlinth: radius * 0.38,
        plinthH: radius * 0.48,
        skullY: radius * 1.12,
        rCranium: radius * 0.29,
        rCore: radius * 0.145,
        vortexH: radius * 1.05,
        shardCount,
        hasHornsAndVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_totem_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matBone = makeMat('mat_skull_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matSocketDark = makeMat('mat_skull_socket_dark', 'stone_mineral', {
        color: '#181A22', roughness: 0.92, metalness: 0.04
    });
    const matHorn = makeMat('mat_skull_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.56, metalness: 0.05, microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_totem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_totem_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBuffDecal = makeCanvasDecal('mat_totem_buff_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E28';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.04;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.74, h * 0.56);
        ctx.lineTo(w * 0.58, h * 0.56);
        ctx.lineTo(w * 0.58, h * 0.80);
        ctx.lineTo(w * 0.42, h * 0.80);
        ctx.lineTo(w * 0.42, h * 0.56);
        ctx.lineTo(w * 0.26, h * 0.56);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects.scrollUV || [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: 1.9, pulseAmpRange: [0.72, 1.36] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soul_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_skull_horn) matByName.mat_skull_horn.color.set(p.horn);
        if (matByName.mat_totem_metal) matByName.mat_totem_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.48],
            ['mat_vfx_core_solid', 1.05, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_totem_buff_decal', 0.75, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Ground Daylight Dark-Backing & Carved Stone Totem Plinth
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBacking, 0], [L.rBacking, 0.016 * L.S],
        [L.rBacking * 0.94, 0.022 * L.S], [L.rPlinth * 1.12, 0.022 * L.S], [0, 0.016 * L.S]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('totem_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.014 * L.S],
        [L.rPlinth * 1.18, 0.014 * L.S],
        [L.rPlinth * 1.12, 0.085 * L.S],
        [L.rPlinth * 0.94, 0.135 * L.S],
        [L.rPlinth * 0.76, 0.36 * L.S],
        [L.rPlinth * 0.96, 0.42 * L.S],
        [L.rPlinth * 0.88, L.plinthH],
        [L.rPlinth * 0.56, L.plinthH],
        [L.rPlinth * 0.48, L.plinthH - 0.055 * L.S],
        [0, L.plinthH - 0.055 * L.S]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('totem_pedestal_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brazierRingGeo = makeLatheProfile([
        [0, L.plinthH - 0.028 * L.S],
        [L.rPlinth * 0.92, L.plinthH - 0.028 * L.S],
        [L.rPlinth * 0.96, L.plinthH + 0.018 * L.S],
        [L.rPlinth * 0.72, L.plinthH + 0.032 * L.S],
        [L.rPlinth * 0.54, L.plinthH - 0.012 * L.S],
        [0, L.plinthH - 0.018 * L.S]
    ], 16);
    const brazierRing = markNamedPart(makeMesh('totem_brazier_collar', brazierRingGeo, matDarkIron));
    animGroup.add(brazierRing);
    brazierRingGeo.dispose();

    const brazierPoolGeo = makeLatheProfile([
        [0, L.plinthH - 0.045 * L.S], [L.rPlinth * 0.52, L.plinthH - 0.045 * L.S],
        [L.rPlinth * 0.48, L.plinthH - 0.008 * L.S], [0, L.plinthH + 0.006 * L.S]
    ], 12);
    const brazierPool = makeMesh('totem_brazier_glow_pool', brazierPoolGeo, matCoreSolid, false);
    animGroup.add(brazierPool);
    brazierPoolGeo.dispose();

    // 4 Radial Buttresses + Oversized Rivets (360-degree silhouette detail)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.30 * L.S, 0.16 * L.S, 0.02 * L.S, { segments: 2, smoothness: 2.35, taper: 0.72 }));
    const rivetGeo = new THREE.SphereGeometry(0.022 * L.S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const dist = L.rPlinth * 0.84;
        const buttress = makeMesh(`totem_buttress_${i + 1}`, buttressGeo, matStone);
        buttress.position.set(Math.sin(ang) * dist, 0.165 * L.S, Math.cos(ang) * dist);
        buttress.rotation.set(0, ang, 0);
        animGroup.add(buttress);

        const riv = makeMesh(`totem_buttress_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.sin(ang) * (dist + 0.072 * L.S), 0.24 * L.S, Math.cos(ang) * (dist + 0.072 * L.S));
        animGroup.add(riv);
    }
    buttressGeo.dispose();

    // Front & Back Buff Medallion Plaques with Circular Canvas Decals
    const plaqueGeo = makeLatheProfile([
        [0, -0.024 * L.S], [0.115 * L.S, -0.024 * L.S], [0.122 * L.S, 0.008 * L.S],
        [0.106 * L.S, 0.022 * L.S], [0, 0.022 * L.S]
    ], 16);
    plaqueGeo.rotateX(Math.PI * 0.5);
    const plaqueFront = markNamedPart(makeMesh('totem_front_plaque', plaqueGeo, matMetal));
    plaqueFront.position.set(0, 0.25 * L.S, L.rPlinth * 0.80);
    animGroup.add(plaqueFront);
    mountSurfaceDecal('totem_front_buff_decal', plaqueFront, matBuffDecal, [0.18 * L.S, 0.18 * L.S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    const plaqueBack = makeMesh('totem_back_plaque', plaqueGeo, matMetal);
    plaqueBack.position.set(0, 0.25 * L.S, -L.rPlinth * 0.80);
    plaqueBack.rotation.y = Math.PI;
    animGroup.add(plaqueBack);
    plaqueGeo.dispose();

    // 2. Counter-Rotating Ground & Mid-Air VFX Rune Rings
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.78, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('totem_ground_rune_ring', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.S], [0.052 * L.S, -0.05 * L.S], [0.068 * L.S, 0.04 * L.S],
        [0.036 * L.S, 0.13 * L.S], [0, 0.16 * L.S]
    ], 5)));
    const shardBandGeo = makeLatheProfile([
        [0, -0.018 * L.S], [0.072 * L.S, -0.018 * L.S], [0.072 * L.S, 0.018 * L.S], [0, 0.018 * L.S]
    ], 5);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.2;
        const sx = Math.cos(ang) * L.rRingOuter * 0.84;
        const sz = Math.sin(ang) * L.rRingOuter * 0.84;
        const sy = (0.34 + (i % 2) * 0.22) * L.S;
        const tiltX = (rand() - 0.5) * 0.16;
        const tiltZ = (rand() - 0.5) * 0.16;

        const sh = makeMesh(`totem_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(sx, sy, sz);
        sh.rotation.set(tiltX, -ang, tiltZ);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const sb = makeMesh(`totem_shard_inlay_${i + 1}`, shardBandGeo, matCoreSolid, false);
        sb.position.set(sx, sy + 0.015 * L.S, sz);
        sb.rotation.set(tiltX, -ang, tiltZ);
        sb.userData.allowFloat = true;
        ringOuterPivot.add(sb);
    }
    shardGeo.dispose();
    shardBandGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.52 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.80, L.rRingInner * 1.06, 0.13 * L.S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`totem_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (L.hasHornsAndVortex) {
        const vortexGeo = makeErodedVortexGeo(0.18 * L.S, 0.58 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.25
        });
        const vortexMesh = markNamedPart(makeMesh('totem_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.04 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 3. Levitating Sculpted Hero Totem Skull (float_pivot + core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.skullY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const addFloatPart = (name, geo, mat, pos, rot, shadow = true) => {
        const m = makeMesh(name, geo, mat, shadow);
        if (pos) m.position.set(pos[0], pos[1], pos[2]);
        if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
        m.userData.allowFloat = true;
        floatPivot.add(m);
        return m;
    };

    // Cranium Dome (sculpted anatomical silhouette)
    const craniumGeo = makeLatheProfile([
        [0, -0.20 * L.S],
        [0.16 * L.S, -0.18 * L.S],
        [0.24 * L.S, -0.07 * L.S],
        [L.rCranium, 0.07 * L.S],
        [L.rCranium * 0.92, 0.21 * L.S],
        [0.16 * L.S, 0.30 * L.S],
        [0, 0.33 * L.S]
    ], 18, [1.04, 1.0, 1.12]);
    const craniumMesh = markNamedPart(addFloatPart('skull_cranium', craniumGeo, matBone, [0, 0.06 * L.S, -0.02 * L.S]));
    craniumGeo.dispose();

    // Fierce Brow Ridge
    const browGeo = makeTaperedTube([
        [-0.22 * L.S, 0.08 * L.S, 0.16 * L.S],
        [-0.11 * L.S, 0.115 * L.S, 0.255 * L.S],
        [0, 0.072 * L.S, 0.285 * L.S],
        [0.11 * L.S, 0.115 * L.S, 0.255 * L.S],
        [0.22 * L.S, 0.08 * L.S, 0.16 * L.S]
    ], [0.036 * L.S, 0.052 * L.S, 0.044 * L.S, 0.052 * L.S, 0.036 * L.S], 16, 10);
    addFloatPart('skull_brow_ridge', browGeo, matBone);
    browGeo.dispose();

    // Sculpted Cheekbones (Left & Right)
    const cheekGeo = makeRoundedBox(0.14 * L.S, 0.13 * L.S, 0.17 * L.S, 0.038 * L.S, { segments: 2, smoothness: 2.35, taper: 0.88 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addFloatPart(`skull_cheek_${tag}`, cheekGeo, matBone, [sgn * 0.175 * L.S, -0.055 * L.S, 0.145 * L.S], [0.08, sgn * 0.36, -sgn * 0.14]);
    }
    cheekGeo.dispose();

    // Upper Jaw (Maxilla) + 4 Stylized Chunky Teeth
    const maxillaGeo = makeRoundedBox(0.26 * L.S, 0.12 * L.S, 0.21 * L.S, 0.034 * L.S, { segments: 2, smoothness: 2.30, taper: 1.06 });
    addFloatPart('skull_maxilla', maxillaGeo, matBone, [0, -0.14 * L.S, 0.145 * L.S]);
    maxillaGeo.dispose();

    const toothGeo = makeRoundedBox(0.044 * L.S, 0.076 * L.S, 0.042 * L.S, 0.014 * L.S, { segments: 2, smoothness: 2.25, taper: 0.85 });
    for (let t = 0; t < 4; t++) {
        const tx = (-0.084 + t * 0.056) * L.S;
        const tz = (0.232 - Math.abs(t - 1.5) * 0.014) * L.S;
        const tRotZ = (rand() - 0.5) * 0.08;
        addFloatPart(`skull_tooth_${t + 1}`, toothGeo, matBone, [tx, -0.215 * L.S, tz], [0.05, 0, tRotZ]);
    }
    toothGeo.dispose();

    // Lower Jaw (Mandible) framing glowing soul-fire maw
    const mandibleGeo = makeTaperedTube([
        [-0.17 * L.S, -0.09 * L.S, 0.02 * L.S],
        [-0.145 * L.S, -0.275 * L.S, 0.09 * L.S],
        [-0.08 * L.S, -0.325 * L.S, 0.205 * L.S],
        [0, -0.335 * L.S, 0.235 * L.S],
        [0.08 * L.S, -0.325 * L.S, 0.205 * L.S],
        [0.145 * L.S, -0.275 * L.S, 0.09 * L.S],
        [0.17 * L.S, -0.09 * L.S, 0.02 * L.S]
    ], [0.036 * L.S, 0.046 * L.S, 0.050 * L.S, 0.052 * L.S, 0.050 * L.S, 0.046 * L.S, 0.036 * L.S], 18, 10);
    markNamedPart(addFloatPart('skull_mandible', mandibleGeo, matBone));
    mandibleGeo.dispose();

    // Dark Recessed Eye Sockets + Glowing Soul-Fire Eyes + Nasal Cavity
    const socketGeo = makeLatheProfile([
        [0, -0.04 * L.S], [0.086 * L.S, -0.035 * L.S], [0.096 * L.S, 0.02 * L.S],
        [0.072 * L.S, 0.034 * L.S], [0, 0.015 * L.S]
    ], 14);
    socketGeo.rotateX(Math.PI * 0.5);
    const eyeGlowGeo = new THREE.SphereGeometry(0.052 * L.S, 12, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addFloatPart(`skull_eye_socket_${tag}`, socketGeo, matSocketDark, [sgn * 0.112 * L.S, 0.025 * L.S, 0.228 * L.S], [0.06, sgn * 0.24, 0]);
        addFloatPart(`skull_eye_glow_${tag}`, eyeGlowGeo, matCoreSolid, [sgn * 0.114 * L.S, 0.025 * L.S, 0.256 * L.S], null, false);
    }
    socketGeo.dispose();
    eyeGlowGeo.dispose();

    const noseGeo = makeFaceted(makeRoundedBox(0.068 * L.S, 0.095 * L.S, 0.075 * L.S, 0.018 * L.S, { segments: 1, smoothness: 2.4, taper: 0.45 }));
    addFloatPart('skull_nasal_cavity', noseGeo, matSocketDark, [0, -0.055 * L.S, 0.245 * L.S], [-0.14, 0, 0]);
    noseGeo.dispose();

    // Forehead Buff Diadem & Glowing Gem (Focal Accent)
    const diademGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * L.S, 0.11 * L.S, 0.055 * L.S, 0.018 * L.S, { segments: 2, smoothness: 2.35, taper: 0.76 }));
    addFloatPart('skull_forehead_diadem', diademGeo, matMetal, [0, 0.195 * L.S, 0.245 * L.S], [-0.28, 0, 0]);
    diademGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0));
    addFloatPart('skull_forehead_gem', gemGeo, matCoreSolid, [0, 0.198 * L.S, 0.278 * L.S], [0, Math.PI * 0.25, 0], false);
    gemGeo.dispose();

    // Back-3/4 & Top-Down Polish: Crown Crest Seam + Occipital Bronze Relic Clamp + Rivets
    const crownCrestGeo = makeTaperedTube([
        [0, 0.28 * L.S, 0.18 * L.S],
        [0, 0.385 * L.S, 0.03 * L.S],
        [0, 0.345 * L.S, -0.16 * L.S],
        [0, 0.17 * L.S, -0.30 * L.S]
    ], [0.022 * L.S, 0.038 * L.S, 0.036 * L.S, 0.024 * L.S], 14, 8, { profile: 'd_trim' });
    addFloatPart('skull_crown_crest', crownCrestGeo, matMetal);
    crownCrestGeo.dispose();

    const occPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * L.S, 0.22 * L.S, 0.08 * L.S, 0.022 * L.S, { segments: 2, smoothness: 2.35, taper: 0.85 }));
    addFloatPart('skull_occipital_clamp', occPlateGeo, matDarkIron, [0, 0.05 * L.S, -0.295 * L.S], [0.12, 0, 0]);
    occPlateGeo.dispose();

    for (let r = -1; r <= 1; r++) {
        addFloatPart(`skull_back_rivet_${r + 2}`, rivetGeo, matMetal, [r * 0.075 * L.S, 0.06 * L.S, -0.338 * L.S]);
    }
    rivetGeo.dispose();

    // Curved Ribbed Totem Horns + Bronze Ferrule Collars
    if (L.hasHornsAndVortex) {
        const collarGeo = makeLatheProfile([
            [0, -0.028 * L.S], [0.086 * L.S, -0.028 * L.S], [0.092 * L.S, 0.028 * L.S], [0, 0.028 * L.S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornGeo = makeTaperedTube([
                [sgn * 0.21 * L.S, 0.14 * L.S, 0.02 * L.S],
                [sgn * 0.37 * L.S, 0.20 * L.S, -0.02 * L.S],
                [sgn * 0.45 * L.S, 0.36 * L.S, 0.04 * L.S],
                [sgn * 0.37 * L.S, 0.52 * L.S, 0.14 * L.S],
                [sgn * 0.24 * L.S, 0.59 * L.S, 0.20 * L.S]
            ], [0.076 * L.S, 0.066 * L.S, 0.050 * L.S, 0.032 * L.S, 0.011 * L.S], 18, 10);
            markNamedPart(addFloatPart(`skull_horn_${tag}`, hornGeo, matHorn));
            hornGeo.dispose();

            addFloatPart(`skull_horn_collar_${tag}`, collarGeo, matMetal, [sgn * 0.245 * L.S, 0.155 * L.S, 0.01 * L.S], [0, 0, -sgn * 1.18]);
        }
        collarGeo.dispose();
    }

    // 4. Energy Core Node (Single BLEND Volumetric Shell Pair + Orbiting Soul Motes)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, -0.06 * L.S, 0.02 * L.S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('totem_soul_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.038 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`totem_soul_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.44 * L.S, (m % 2 === 0 ? 0.16 : -0.18) * L.S, Math.sin(ma) * 0.44 * L.S);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // Energy Tether Column connecting Brazier Pool to Floating Skull
    const tetherGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * L.S],
        [0.095 * L.S, L.plinthH - 0.01 * L.S],
        [0.052 * L.S, (L.plinthH + L.skullY) * 0.5],
        [0.088 * L.S, L.skullY - 0.24 * L.S],
        [0, L.skullY - 0.22 * L.S]
    ], 12);
    const tetherMesh = makeMesh('totem_energy_tether', tetherGeo, matGlyphMask, false);
    tetherMesh.userData.allowFloat = true;
    animGroup.add(tetherMesh);
    tetherGeo.dispose();

    // 5. Sockets & Physics Colliders
    addSocket('vfx_origin', animGroup, [0, L.skullY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', floatPivot, [0, 0.40 * L.S, 0], [0, 0, 0], { accepts: ['vfx_status', 'hat'] });

    addAutoCollider(animGroup, { name: 'col_totem_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_plinth_base', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], radius: L.rPlinth * 1.12, height: L.plinthH, axis: 'y', layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}