// Asset: magic_barrier_crystal | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Grounded hexagonal stone-and-brass plinth channeling a floating faceted barrier crystal with counter-rotating MASK rune rings, ward pylons, and optional Voronoi barrier dome.

export const meta = {
    id: 'magic_barrier_crystal',
    name: 'Magic Barrier Crystal',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'barrier_shield', 'night_beacon'],
    sceneTags: ['vfx', 'barrier', 'crystal', 'magic', 'shield', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'solar_sanctuary', 'amethyst_ward'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasBarrierDome: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aegis Barrier Crystal', values: { colorway: 'aegis_cyan', accentColor: '', radius: 1.05, pylonCount: 6, hasBarrierDome: true, nightMode: false } },
        compact_min: { label: 'Compact Ward Core', values: { colorway: 'solar_sanctuary', accentColor: '', radius: 0.80, pylonCount: 4, hasBarrierDome: false, nightMode: false } },
        grand_max: { label: 'Grand Amethyst Sanctuary', values: { colorway: 'amethyst_ward', accentColor: '', radius: 1.35, pylonCount: 8, hasBarrierDome: true, nightMode: false } },
        night_or_state: { label: 'Night Aegis Surge', values: { colorway: 'aegis_cyan', accentColor: '#00E5FF', radius: 1.10, pylonCount: 6, hasBarrierDome: true, nightMode: true } },
        alt_silhouette: { label: 'Open Solar Pylon Ring', values: { colorway: 'solar_sanctuary', accentColor: '#FF9E2C', radius: 1.20, pylonCount: 8, hasBarrierDome: false, nightMode: false } }
    },
    relatedAssets: ['arcane_mana_well', 'sanctuary_ward_obelisk', 'runic_teleport_pad', 'crystal_sentinel_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'solar_sanctuary', 'amethyst_ward'], 'aegis_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.35, 1.05);
    const pylonCount = clampInt(options.pylonCount, 4, 8, 6);
    const hasBarrierDome = options.hasBarrierDome !== undefined ? Boolean(options.hasBarrierDome) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasBarrierDome, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aegis_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#13164A'],
            glow: '#00E5FF',
            stone: '#3A4354',
            backing: '#151A24',
            brass: '#D4A24C',
            crystal: '#DDFBFF'
        },
        solar_sanctuary: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3208'],
            glow: '#FF9E2C',
            stone: '#4D453B',
            backing: '#1F1B17',
            brass: '#E0B254',
            crystal: '#FFF8DE'
        },
        amethyst_ward: {
            ramp: ['#FFFFFF', '#F3B8FF', '#A83BFF', '#2A0B4D'],
            glow: '#D15CFF',
            stone: '#3E364D',
            backing: '#181424',
            brass: '#C9A462',
            crystal: '#F7E6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBase: radius * 0.44,
        baseH: radius * 0.24,
        rRingInner: radius * 0.60,
        rRingOuter: radius * 1.00,
        crystalY: radius * 0.88,
        crystalH: radius * 0.84,
        rCrystal: radius * 0.21,
        rDome: radius * 0.90,
        pylonCount,
        hasBarrierDome: hasBarrierDome ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBarrier = makeVfxAlphaGradient('voronoi_caustics', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_barrier_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, aoMode: 'cool'
    });
    const matStone = makeMat('mat_barrier_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_barrier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matCrystalSolid = makeMat('mat_barrier_crystal_solid', 'emissive_core', {
        color: pal.crystal, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCrystalHalo = makeMat('mat_barrier_crystal_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_barrier_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_barrier_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matDomeMask = makeMat('mat_barrier_dome_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBarrier, alphaTest: 0.36, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_barrier_arc_mask', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.16, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    const matPlinthDecal = makeCanvasDecal('mat_barrier_plinth_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E2B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(3, w * 0.018);
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            const a1 = ((i + 2) / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rOut * 0.84, cy + Math.sin(a0) * rOut * 0.84);
            ctx.lineTo(cx + Math.cos(a1) * rOut * 0.84, cy + Math.sin(a1) * rOut * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.25, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.4, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matDomeMask, { scrollUV: [0.08, -0.36], pulseHz: 1.15, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matArcMask, { pulseHz: 2.2, pulseAmpRange: [0.65, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barrier_backing) matByName.mat_barrier_backing.color.set(p.backing);
        if (matByName.mat_barrier_stone) matByName.mat_barrier_stone.color.set(p.stone);
        if (matByName.mat_barrier_brass) matByName.mat_barrier_brass.color.set(p.brass);
        if (matByName.mat_barrier_crystal_solid) matByName.mat_barrier_crystal_solid.color.set(p.crystal);
        if (matByName.mat_barrier_crystal_halo) matByName.mat_barrier_crystal_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_barrier_crystal_solid', 0.95, 1.75],
            ['mat_barrier_crystal_halo', 0.62, 1.30],
            ['mat_barrier_rune_mask', 0.82, 1.55],
            ['mat_barrier_glyph_mask', 0.78, 1.50],
            ['mat_barrier_dome_mask', 0.68, 1.40],
            ['mat_barrier_arc_mask', 0.90, 1.70],
            ['mat_barrier_plinth_decal', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-safe dark backing ring & grounded stone-and-brass plinth
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rRingOuter * 1.04, 0], [L.rRingOuter * 1.04, 0.014],
        [L.rBase * 0.98, 0.016], [0, 0.014]
    ], lodSeg(24, 16));
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthGroup = makeGroup('barrier_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.008],
        [L.rBase, 0.008],
        [L.rBase, L.baseH * 0.34],
        [L.rBase * 0.84, L.baseH * 0.44],
        [L.rBase * 0.78, L.baseH * 0.88],
        [L.rBase * 0.68, L.baseH],
        [0, L.baseH]
    ], 6)));
    const plinthMesh = markNamedPart(makeMesh('barrier_plinth_base', plinthGeo, matStone));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.baseH * 0.38],
        [L.rBase * 0.92, L.baseH * 0.38],
        [L.rBase * 0.94, L.baseH * 0.48],
        [L.rBase * 0.82, L.baseH * 0.56],
        [0, L.baseH * 0.56]
    ], 6);
    const collarMesh = markNamedPart(makeMesh('barrier_plinth_collar', collarGeo, matBrass));
    plinthGroup.add(collarMesh);
    collarGeo.dispose();

    const cradleGeo = makeLatheProfile([
        [L.rBase * 0.48, L.baseH - 0.012],
        [L.rBase * 0.64, L.baseH - 0.012],
        [L.rBase * 0.62, L.baseH + 0.036 * L.R],
        [L.rBase * 0.52, L.baseH + 0.036 * L.R],
        [L.rBase * 0.48, L.baseH - 0.012]
    ], 12);
    const cradleMesh = markNamedPart(makeMesh('barrier_cradle_rim', cradleGeo, matBrass));
    plinthGroup.add(cradleMesh);
    cradleGeo.dispose();

    const sealDiam = L.rBase * 0.92;
    mountSurfaceDecal('barrier_plinth_decal', plinthMesh, matPlinthDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: plinthGroup
    });

    const prongTips = [];
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const p0 = [ca * L.rBase * 0.70, L.baseH * 0.52, sa * L.rBase * 0.70];
        const p1 = [ca * L.rBase * 0.88, L.baseH + 0.14 * L.R, sa * L.rBase * 0.88];
        const p2 = [ca * L.rBase * 0.66, L.baseH + 0.34 * L.R, sa * L.rBase * 0.66];
        prongTips.push(p2);
        const prongGeo = makeTaperedTube([p0, p1, p2], [0.038 * L.R, 0.030 * L.R, 0.014 * L.R], {
            tubularSeg: 10, radialSeg: 6, profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
        });
        const prongMesh = makeMesh(`barrier_prong_${i + 1}`, prongGeo, matBrass);
        plinthGroup.add(prongMesh);
        prongGeo.dispose();
    }

    // 2. Counter-rotating outer rune disc & floating ward pylons
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.78, L.rRingOuter, lodSeg(28, 18));
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const pylonBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.R],
        [0.055 * L.R, -0.05 * L.R],
        [0.068 * L.R, 0.09 * L.R],
        [0.044 * L.R, 0.18 * L.R],
        [0, 0.22 * L.R]
    ], 6)));
    const pylonBandGeo = makeLatheProfile([
        [0.064 * L.R, 0.02 * L.R],
        [0.078 * L.R, 0.02 * L.R],
        [0.078 * L.R, 0.065 * L.R],
        [0.064 * L.R, 0.065 * L.R]
    ], 6);
    const pylonGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.R, 0));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2;
        const rOrb = L.rRingOuter * 0.88;
        const py = (0.28 + (i % 2) * 0.15) * L.R;
        const tiltX = (rand() - 0.5) * 0.10;
        const tiltZ = (rand() - 0.5) * 0.10;

        const pylonHost = makeGroup(`vfx_ward_pylon_group_${i + 1}`);
        pylonHost.position.set(Math.cos(ang) * rOrb, py, Math.sin(ang) * rOrb);
        pylonHost.rotation.set(tiltX, -ang, tiltZ);
        ringOuterPivot.add(pylonHost);

        const bodyM = makeMesh(`vfx_ward_pylon_${i + 1}`, pylonBodyGeo, matStone);
        bodyM.userData.allowFloat = true;
        pylonHost.add(bodyM);

        const bandM = makeMesh(`vfx_ward_pylon_band_${i + 1}`, pylonBandGeo, matBrass);
        bandM.userData.allowFloat = true;
        pylonHost.add(bandM);

        const gemM = makeMesh(`vfx_ward_pylon_gem_${i + 1}`, pylonGemGeo, matCrystalSolid, false);
        gemM.position.set(0, 0.255 * L.R, 0);
        gemM.userData.allowFloat = true;
        pylonHost.add(gemM);
    }
    pylonBodyGeo.dispose();
    pylonBandGeo.dispose();
    pylonGemGeo.dispose();

    // 3. Inner counter-rotating arcane glyph arcs, tethers & optional Voronoi barrier dome
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.baseH + 0.06 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.80 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.86, L.rRingInner * 1.12, 0.11 * L.R, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3, radialSeg: 14
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const tip = prongTips[i];
        const boltGeo = makeLightningBoltGeo(
            [tip[0], tip[1] - (L.baseH + 0.06 * L.R), tip[2]],
            [tip[0] * 0.24, L.crystalY - (L.baseH + 0.06 * L.R) - L.crystalH * 0.28, tip[2] * 0.24],
            { segments: 8, jaggedness: 0.045 * L.R, radius: 0.011 * L.R, branches: 1, seed: 31 + i * 17 }
        );
        const boltMesh = makeMesh(`vfx_tether_arc_${i + 1}`, boltGeo, matArcMask, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    if (hasBarrierDome) {
        const domeGeo = new THREE.SphereGeometry(L.rDome, lodSeg(20, 14), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.58);
        const domeMesh = markNamedPart(makeMesh('vfx_barrier_dome_shell', domeGeo, matDomeMask, false));
        domeMesh.position.set(0, L.crystalY - (L.baseH + 0.06 * L.R) - L.rDome * 0.22, 0);
        domeMesh.userData.allowFloat = true;
        ringInnerPivot.add(domeMesh);
        domeGeo.dispose();

        const crownGeo = makeShockwaveRingGeo(L.rDome * 0.24, L.rDome * 0.36, 0.05 * L.R, {
            arcDeg: 360, waveCount: 6, radialSeg: 20
        });
        const crownMesh = markNamedPart(makeMesh('vfx_dome_crown_ring', crownGeo, matGlyphMask, false));
        crownMesh.position.set(0, L.crystalY - (L.baseH + 0.06 * L.R) + L.rDome * 0.72, 0);
        crownMesh.userData.allowFloat = true;
        ringInnerPivot.add(crownMesh);
        crownGeo.dispose();
    }

    // 4. Floating hero barrier crystal (float_pivot -> core_pivot, single BLEND halo cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.crystalY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfH = L.crystalH * 0.5;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH],
        [L.rCrystal * 0.82, -halfH * 0.42],
        [L.rCrystal, 0],
        [L.rCrystal * 0.86, halfH * 0.44],
        [0, halfH]
    ], 6)));
    const crystalPair = makeVolumetricShellPair('vfx_barrier_crystal_core', crystalGeo, matCrystalSolid, matCrystalHalo, {
        coreScale: 0.80
    });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    corePivot.add(crystalPair.group);
    crystalGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCrystal * 1.12, 0.018 * L.R, 8, lodSeg(18, 12));
    gimbalGeo.rotateX(Math.PI * 0.5);
    const gimbalMesh = markNamedPart(makeMesh('barrier_crystal_gimbal', gimbalGeo, matBrass));
    gimbalMesh.userData.allowFloat = true;
    corePivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * L.R, 0)));
    for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2;
        const clasp = makeMesh(`barrier_gimbal_clasp_${c + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(ca) * L.rCrystal * 1.12, 0, Math.sin(ca) * L.rCrystal * 1.12);
        clasp.scale.set(0.85, 1.45, 0.85);
        clasp.userData.allowFloat = true;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    // Asymmetric flanking crystal splinters + orbiting motes
    const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.R],
        [0.052 * L.R, -0.02 * L.R],
        [0.042 * L.R, 0.08 * L.R],
        [0, 0.18 * L.R]
    ], 5)));
    const splinter1 = makeMesh('vfx_crystal_splinter_1', splinterGeo, matCrystalSolid, false);
    splinter1.position.set(L.rCrystal * 1.38, 0.14 * L.R, 0.08 * L.R);
    splinter1.rotation.set(0.18, 0.4, -0.26);
    splinter1.userData.allowFloat = true;
    corePivot.add(splinter1);

    const splinter2 = makeMesh('vfx_crystal_splinter_2', splinterGeo, matCrystalSolid, false);
    splinter2.position.set(-L.rCrystal * 1.26, -0.12 * L.R, -0.10 * L.R);
    splinter2.rotation.set(-0.22, -0.5, 0.30);
    splinter2.scale.set(0.78, 0.82, 0.78);
    splinter2.userData.allowFloat = true;
    corePivot.add(splinter2);
    splinterGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.45;
        const mote = makeMesh(`vfx_crystal_mote_${m + 1}`, moteGeo, matCrystalSolid, false);
        mote.position.set(Math.cos(ma) * 0.42 * L.R, (m % 2 === 0 ? 0.22 : -0.18) * L.R, Math.sin(ma) * 0.42 * L.R);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Sockets & analytical colliders
    addSocket('vfx_origin', animGroup, [0, L.crystalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(plinthGroup, { name: 'col_barrier_plinth', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_barrier_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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