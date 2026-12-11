// Asset: billowing_blast_cloud | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted volumetric blast cloud with scorched crater backing, 4-stop blackbody flipbook flame core, and counter-rotating shockwave arcs.

export const meta = {
    id: 'billowing_blast_cloud',
    name: 'Billowing Blast Cloud',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'explosion_cloud', 'rotary_shockwave', 'night_beacon'],
    sceneTags: ['vfx', 'explosion', 'blast', 'smoke', 'cloud', 'fire', 'combat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'thermite_orange', options: ['thermite_orange', 'plasma_cyan', 'toxic_acid'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        plumeTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShockwaveCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Thermite Blast Plume', values: { colorway: 'thermite_orange', accentColor: '', radius: 1.0, plumeTiers: 2, hasShockwaveCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Detonation Puff', values: { colorway: 'thermite_orange', accentColor: '', radius: 0.75, plumeTiers: 1, hasShockwaveCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Mushroom', values: { colorway: 'plasma_cyan', accentColor: '', radius: 1.35, plumeTiers: 3, hasShockwaveCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Incendiary Surge', values: { colorway: 'thermite_orange', accentColor: '#FF9E2C', radius: 1.05, plumeTiers: 2, hasShockwaveCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Toxic Anvil Cloud', values: { colorway: 'toxic_acid', accentColor: '#76FF03', radius: 1.15, plumeTiers: 3, hasShockwaveCrown: false, nightMode: false } }
    },
    relatedAssets: ['shockwave_impact_ring', 'molten_lava_geyser', 'tactical_frag_grenade', 'scorched_crater_decal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['thermite_orange', 'plasma_cyan', 'toxic_acid'], 'thermite_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const plumeTiers = clampInt(options.plumeTiers, 1, 3, 2);
    const hasShockwaveCrown = options.hasShockwaveCrown !== undefined ? Boolean(options.hasShockwaveCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, plumeTiers, hasShockwaveCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        thermite_orange: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#7A0019'],
            glow: '#FF7A1A',
            smokeTop: '#DCE1E8',
            smokeMid: '#727A88',
            smokeLow: '#424854',
            crater: '#1B1F27',
            debris: '#383C45'
        },
        plasma_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#1A0B4E'],
            glow: '#00E5FF',
            smokeTop: '#D8ECF8',
            smokeMid: '#5E748C',
            smokeLow: '#313E52',
            crater: '#151B26',
            debris: '#2D3748'
        },
        toxic_acid: {
            ramp: ['#F7FFE0', '#C6FF00', '#38B000', '#133A1B'],
            glow: '#76FF03',
            smokeTop: '#DCEAD0',
            smokeMid: '#687D60',
            smokeLow: '#374636',
            crater: '#182118',
            debris: '#333F32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.thermite_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rCrater: radius * 1.04,
        rOuter: radius * 0.94,
        rInner: radius * 0.56,
        rStemBot: radius * 0.28,
        rStemTop: radius * 0.62,
        rCore: radius * 0.25,
        rPuffBase: radius * 0.28,
        rPuffMid: radius * 0.34,
        rPuffCrown: radius * 0.42,
        rDebris: radius * 0.085,
        rSpark: radius * 0.048,
        stemH: radius * (0.95 + plumeTiers * 0.28),
        coreY: radius * 0.56,
        crownY: radius * (0.78 + plumeTiers * 0.22),
        plumeTiers,
        hasShockwaveCrown
    });

    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp
    });
    const texShockMask = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const texCraterRing = makeVfxAlphaGradient('rune_ring', {
        size: 128, steps: 4, colorRamp: pal.ramp
    });

    const matCrater = makeMat('mat_blast_crater', 'stone_mineral', {
        color: pal.crater, roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matDebris = makeMat('mat_blast_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.86, metalness: 0.06, microKind: 'stone'
    });
    const matSmokeLow = makeMat('mat_smoke_low', 'secondary_trim', {
        color: pal.smokeLow, roughness: 0.88, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.05
    });
    const matSmokeMid = makeMat('mat_smoke_mid', 'primary_surface', {
        color: pal.smokeMid, roughness: 0.85, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.06
    });
    const matSmokeTop = makeMat('mat_smoke_top', 'primary_surface', {
        color: pal.smokeTop, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matFlameFlip = makeMat('mat_blast_flame_flip', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_blast_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShockMask, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCraterEmber = makeMat('mat_blast_crater_ember', 'emissive_core', {
        color: '#FFFFFF', map: texCraterRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_blast_core_solid', 'emissive_core', {
        color: '#FFFDF5', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_blast_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matFlameFlip, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects?.flipbookFps || 18,
        scrollUV: [0, -0.85],
        pulseHz: 2.0,
        pulseAmpRange: [0.80, 1.35]
    });
    registerMaterialEffect(matShockMask, {
        scrollUV: [0.45, -0.35],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matCraterEmber, {
        pulseHz: 1.3,
        pulseAmpRange: [0.75, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.thermite_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blast_crater) matByName.mat_blast_crater.color.set(p.crater);
        if (matByName.mat_blast_debris) matByName.mat_blast_debris.color.set(p.debris);
        if (matByName.mat_smoke_low) matByName.mat_smoke_low.color.set(p.smokeLow);
        if (matByName.mat_smoke_mid) matByName.mat_smoke_mid.color.set(p.smokeMid);
        if (matByName.mat_smoke_top) matByName.mat_smoke_top.color.set(p.smokeTop);
        for (const [mName, dInt, nInt] of [
            ['mat_blast_flame_flip', 0.80, 1.55],
            ['mat_blast_shock_mask', 0.72, 1.45],
            ['mat_blast_crater_ember', 0.75, 1.40],
            ['mat_blast_core_solid', 0.95, 1.75],
            ['mat_blast_halo_blend', 0.65, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Scorched crater backing (ground anchor + daylight/snow contrast)
    const craterGeo = makeLatheProfile([
        [0, 0],
        [L.rCrater, 0],
        [L.rCrater * 0.98, 0.022 * L.S],
        [L.rCrater * 0.84, 0.048 * L.S],
        [L.rCrater * 0.66, 0.018 * L.S],
        [0, 0.012 * L.S]
    ], lodSeg(24, 14));
    const craterMesh = markNamedPart(makeMesh('vfx_blast_crater_backing', craterGeo, matCrater));
    animGroup.add(craterMesh);
    craterGeo.dispose();

    const emberDiscGeo = new THREE.RingGeometry(L.rInner * 0.35, L.rInner * 1.12, lodSeg(24, 14));
    emberDiscGeo.rotateX(-Math.PI * 0.5);
    const emberDisc = markNamedPart(makeMesh('vfx_crater_ember_ring', emberDiscGeo, matCraterEmber, false));
    emberDisc.position.set(0, 0.024 * L.S, 0);
    emberDisc.userData.allowFloat = true;
    animGroup.add(emberDisc);
    emberDiscGeo.dispose();

    // 2. Outer rolling blast apron & debris ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.04 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const basePuffCount = 6;
    for (let i = 0; i < basePuffCount; i++) {
        const ang = (i / basePuffCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const rOrb = L.rOuter * (0.60 + (i % 2) * 0.11);
        const puffGeo = makeSmoothBlob(L.rPuffBase * (0.86 + (i % 3) * 0.10), {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.16, freq: 2.3, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12,
            seed: 101 + i * 17
        });
        const puff = makeMesh(`vfx_base_smoke_puff_${i + 1}`, puffGeo, i % 2 === 0 ? matSmokeLow : matSmokeMid);
        puff.position.set(
            Math.cos(ang) * rOrb,
            L.rPuffBase * (0.64 + (i % 2) * 0.10),
            Math.sin(ang) * rOrb
        );
        puff.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        ringOuterPivot.add(puff);
        puffGeo.dispose();
    }

    const debrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rDebris, 0)));
    for (let d = 0; d < 6; d++) {
        const ang = (d / 6) * Math.PI * 2 + 0.32;
        const rDist = L.rOuter * (0.84 + (d % 2) * 0.18);
        const chunk = makeMesh(`vfx_scorched_debris_${d + 1}`, debrisGeo, matDebris);
        chunk.position.set(
            Math.cos(ang) * rDist,
            (0.24 + (d % 3) * 0.22) * L.S,
            Math.sin(ang) * rDist
        );
        chunk.rotation.set(0.45 * d, ang, 0.3 * d);
        chunk.scale.set(1.15, 0.72 + (d % 2) * 0.25, 0.95);
        chunk.userData.allowFloat = true;
        ringOuterPivot.add(chunk);
    }
    debrisGeo.dispose();

    // 3. Counter-rotating mid shockwave crown & outer blast ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.28 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.9 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rInner * 1.24, 0.16 * L.S, {
            radialSeg: lodSeg(16, 10), arcDeg: 108, startDeg: a * 120, waveCount: 3, waveAmp: 0.04 * L.S
        });
        const arcMesh = makeMesh(`vfx_mid_shockwave_arc_${a + 1}`, arcGeo, matShockMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasShockwaveCrown) {
        for (let b = 0; b < 3; b++) {
            const groundArcGeo = makeShockwaveRingGeo(L.rOuter * 0.92, L.rOuter * 1.26, 0.10 * L.S, {
                radialSeg: lodSeg(16, 10), arcDeg: 104, startDeg: b * 120 + 60, waveCount: 2, waveAmp: 0.025 * L.S
            });
            const groundArc = makeMesh(`vfx_outer_shockwave_arc_${b + 1}`, groundArcGeo, matShockMask, false);
            groundArc.position.set(0, -0.22 * L.S, 0);
            groundArc.userData.allowFloat = true;
            ringInnerPivot.add(groundArc);
            groundArcGeo.dispose();
        }
    }

    // 4. Rising fire stem, volumetric incandescent core & multi-tier billowing cloud crown
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 12,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion?.bobAmpMeters || 0.05,
            bobHz: roleProfile.idleMotion?.bobHz || 0.85
        }
    }));

    const vortexGeo = makeErodedVortexGeo(L.rStemBot, L.rStemTop, L.stemH, {
        radialSeg: lodSeg(18, 12), heightSeg: 8, twistTurns: 1.15, waistPinch: 0.72
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_blast_fire_column', vortexGeo, matFlameFlip, false));
    vortexMesh.position.set(0, -L.coreY + 0.04 * L.S, 0);
    vortexMesh.userData.allowFloat = true;
    floatPivot.add(vortexMesh);
    vortexGeo.dispose();

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_blast_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    // Tier 1 (always): Primary billowing mushroom dome + 4 chunky shoulder lobes
    const domeGeo = makeSmoothBlob(L.rPuffCrown, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8),
        amp: 0.15, freq: 2.2, scaleX: 1.16, scaleY: 0.88, scaleZ: 1.14, seed: 307
    });
    const domeMesh = markNamedPart(makeMesh('vfx_cloud_crown_dome', domeGeo, matSmokeTop));
    domeMesh.position.set(0, L.crownY - L.coreY, 0);
    floatPivot.add(domeMesh);
    domeGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + 0.4;
        const lobeGeo = makeSmoothBlob(L.rPuffMid * (0.90 + (s % 2) * 0.14), {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.16, freq: 2.4, scaleX: 1.10, scaleY: 0.92, scaleZ: 1.06, seed: 409 + s * 23
        });
        const lobe = makeMesh(`vfx_cloud_shoulder_puff_${s + 1}`, lobeGeo, s % 2 === 0 ? matSmokeTop : matSmokeMid);
        lobe.position.set(
            Math.cos(ang) * L.rStemTop * 0.74,
            L.crownY - L.coreY - 0.14 * L.S + (s % 2) * 0.08 * L.S,
            Math.sin(ang) * L.rStemTop * 0.74
        );
        lobe.rotation.set((rand() - 0.5) * 0.16, ang, (rand() - 0.5) * 0.16);
        floatPivot.add(lobe);
        lobeGeo.dispose();
    }

    // Tier 2: Mid billowing collar + asymmetric hero billow lobe
    if (L.plumeTiers >= 2) {
        for (let m = 0; m < 4; m++) {
            const ang = (m / 4) * Math.PI * 2 + 0.85;
            const midGeo = makeSmoothBlob(L.rPuffBase * 1.04, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6),
                amp: 0.17, freq: 2.5, scaleX: 1.14, scaleY: 0.86, scaleZ: 1.08, seed: 521 + m * 19
            });
            const midPuff = makeMesh(`vfx_cloud_mid_collar_${m + 1}`, midGeo, matSmokeMid);
            midPuff.position.set(
                Math.cos(ang) * L.rInner * 0.82,
                0.08 * L.S + (m % 2) * 0.09 * L.S,
                Math.sin(ang) * L.rInner * 0.82
            );
            floatPivot.add(midPuff);
            midGeo.dispose();
        }

        const heroLobeGeo = makeSmoothBlob(L.rPuffMid * 0.88, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.15, freq: 2.1, scaleX: 1.05, scaleY: 1.08, scaleZ: 1.02, seed: 613
        });
        const heroLobe = markNamedPart(makeMesh('vfx_cloud_asymmetric_peak', heroLobeGeo, matSmokeTop));
        heroLobe.position.set(0.24 * L.S, L.crownY - L.coreY + 0.24 * L.S, -0.18 * L.S);
        floatPivot.add(heroLobe);
        heroLobeGeo.dispose();
    }

    // Tier 3: Towering anvil cap + sculpted smoke-wisp curls
    if (L.plumeTiers >= 3) {
        for (let t = 0; t < 3; t++) {
            const ang = (t / 3) * Math.PI * 2 + 0.25;
            const anvilGeo = makeSmoothBlob(L.rPuffMid * 0.82, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6),
                amp: 0.14, freq: 2.2, scaleX: 1.24, scaleY: 0.78, scaleZ: 1.16, seed: 701 + t * 29
            });
            const anvil = makeMesh(`vfx_cloud_anvil_puff_${t + 1}`, anvilGeo, matSmokeTop);
            anvil.position.set(
                Math.cos(ang) * L.rStemTop * 0.56,
                L.crownY - L.coreY + 0.34 * L.S + (t === 0 ? 0.08 * L.S : 0),
                Math.sin(ang) * L.rStemTop * 0.56
            );
            floatPivot.add(anvil);
            anvilGeo.dispose();
        }

        for (let w = 0; w < 2; w++) {
            const sgn = w === 0 ? 1 : -1;
            const wispGeo = makeTaperedTube([
                [sgn * 0.32 * L.S, L.crownY - L.coreY + 0.08 * L.S, -sgn * 0.16 * L.S],
                [sgn * 0.58 * L.S, L.crownY - L.coreY + 0.18 * L.S, -sgn * 0.28 * L.S],
                [sgn * 0.72 * L.S, L.crownY - L.coreY + 0.02 * L.S, -sgn * 0.12 * L.S]
            ], [0.095 * L.S, 0.068 * L.S, 0.022 * L.S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
            const wisp = makeMesh(`vfx_smoke_wisp_curl_${w + 1}`, wispGeo, matSmokeMid);
            wisp.userData.allowFloat = true;
            floatPivot.add(wisp);
            wispGeo.dispose();
        }
    }

    // Energy blast arcs (when shockwave crown is active)
    if (L.hasShockwaveCrown) {
        const boltPairs = [
            [[0.08 * L.S, 0.02 * L.S, 0.06 * L.S], [0.58 * L.S, 0.42 * L.S, 0.34 * L.S]],
            [[-0.08 * L.S, 0.05 * L.S, -0.06 * L.S], [-0.54 * L.S, 0.48 * L.S, -0.36 * L.S]]
        ];
        for (let i = 0; i < boltPairs.length; i++) {
            const boltGeo = makeLightningBoltGeo(boltPairs[i][0], boltPairs[i][1], {
                segments: 7, jaggedness: 0.08 * L.S, radius: 0.026 * L.S, branches: 1, seed: 811 + i * 31
            });
            const boltMesh = makeMesh(`vfx_blast_arc_tendril_${i + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // Incandescent ember sparks
    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0));
    for (let e = 0; e < 4; e++) {
        const ea = (e / 4) * Math.PI * 2 + 0.6;
        const spark = makeMesh(`vfx_blast_ember_spark_${e + 1}`, sparkGeo, matCoreSolid, false);
        spark.position.set(
            Math.cos(ea) * L.rInner * 0.92,
            (e % 2 === 0 ? 0.24 : -0.14) * L.S,
            Math.sin(ea) * L.rInner * 0.92
        );
        spark.userData.allowFloat = true;
        floatPivot.add(spark);
    }
    sparkGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_blast_cloud', type: 'box', parentNode: animGroup, layer: 'prop' });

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