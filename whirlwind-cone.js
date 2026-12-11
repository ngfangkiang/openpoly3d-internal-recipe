// Asset: whirlwind_cone | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Counter-rotating cel-MASK whirlwind vortex cone with flipbook core, orbiting debris, and daylight backing.

export const meta = {
    id: 'whirlwind_cone',
    name: 'Whirlwind Cone',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'rotary_vortex', 'wind_funnel'],
    sceneTags: ['vfx', 'whirlwind', 'tornado', 'cone', 'wind', 'vortex', 'cyclone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gale_emerald', options: ['gale_emerald', 'tempest_cyan', 'sandstorm_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        height: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.45, step: 0.25 },
        coneSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOuterDraft: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Gale Funnel', values: { colorway: 'gale_emerald', accentColor: '', height: 1.85, coneSpread: 1.0, debrisCount: 6, hasOuterDraft: true, nightMode: false } },
        compact_min: { label: 'Compact Gust Eddy', values: { colorway: 'tempest_cyan', accentColor: '', height: 1.35, coneSpread: 0.75, debrisCount: 4, hasOuterDraft: false, nightMode: false } },
        grand_max: { label: 'Grand Tempest Cyclone', values: { colorway: 'tempest_cyan', accentColor: '', height: 2.45, coneSpread: 1.30, debrisCount: 8, hasOuterDraft: true, nightMode: false } },
        night_or_state: { label: 'Night Gale Surge', values: { colorway: 'gale_emerald', accentColor: '#48FFB8', height: 2.00, coneSpread: 1.05, debrisCount: 6, hasOuterDraft: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Dust Devil', values: { colorway: 'sandstorm_amber', accentColor: '#FFB84D', height: 1.60, coneSpread: 1.20, debrisCount: 8, hasOuterDraft: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'wind_slash_arc', 'storm_cloud_anvil', 'elemental_wind_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gale_emerald', 'tempest_cyan', 'sandstorm_amber'], 'gale_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const height = clamp(options.height, 1.35, 2.45, 1.85);
    const coneSpread = clamp(options.coneSpread, 0.75, 1.30, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasOuterDraft = options.hasOuterDraft !== undefined ? Boolean(options.hasOuterDraft) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, height, coneSpread, debrisCount, hasOuterDraft, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        gale_emerald: {
            ramp: ['#FFFFFF', '#B8FFE3', '#2FD49B', '#0E4D42'],
            glow: '#3DF5B0',
            stone: '#48545C',
            leaf: '#3B8C5A',
            backing: '#182422'
        },
        tempest_cyan: {
            ramp: ['#FFFFFF', '#A8F2FF', '#1F9DFF', '#142959'],
            glow: '#00E5FF',
            stone: '#424C5C',
            leaf: '#2F6FD6',
            backing: '#151E2E'
        },
        sandstorm_amber: {
            ramp: ['#FFFDF0', '#FFE39C', '#E09638', '#5E3410'],
            glow: '#FF9E2C',
            stone: '#6B5642',
            leaf: '#B57B3A',
            backing: '#2B2016'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gale_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        H: height,
        spread: coneSpread,
        rBot: 0.22 * coneSpread,
        rTop: 0.88 * coneSpread,
        rInnerBot: 0.12 * coneSpread,
        rInnerTop: 0.52 * coneSpread,
        rBacking: 0.68 * coneSpread,
        rBaseRing: 0.56 * coneSpread,
        rCrown: 0.94 * coneSpread,
        coreY: height * 0.54,
        rEye: 0.18 * coneSpread
    });

    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texWindBand = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_whirlwind_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matDebrisStone = makeMat('mat_whirlwind_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matDebrisLeaf = makeMat('mat_whirlwind_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02
    });
    const matVortexOuter = makeMat('mat_whirlwind_outer_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVortexInner = makeMat('mat_whirlwind_inner_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWindRibbon = makeMat('mat_whirlwind_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWindBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_whirlwind_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_whirlwind_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.58,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const fxScroll = (roleProfile && roleProfile.materialEffects && roleProfile.materialEffects.scrollUV) || [0.45, -2.2];
    const fxFps = (roleProfile && roleProfile.materialEffects && roleProfile.materialEffects.flipbookFps) || 18;
    registerMaterialEffect(matVortexOuter, { scrollUV: [0.40, fxScroll[1] || -2.2], pulseHz: 1.8, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matVortexInner, { flipbookGrid: [4, 4], flipbookFps: fxFps, pulseHz: 2.2, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matWindRibbon, { scrollUV: [0.65, -1.8], pulseHz: 1.6, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gale_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whirlwind_backing) matByName.mat_whirlwind_backing.color.set(p.backing);
        if (matByName.mat_whirlwind_stone) matByName.mat_whirlwind_stone.color.set(p.stone);
        if (matByName.mat_whirlwind_leaf) matByName.mat_whirlwind_leaf.color.set(p.leaf);
        if (matByName.mat_whirlwind_halo_blend) matByName.mat_whirlwind_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_whirlwind_outer_mask', 0.65, 1.45],
            ['mat_whirlwind_inner_mask', 0.80, 1.65],
            ['mat_whirlwind_ribbon_mask', 0.72, 1.50],
            ['mat_whirlwind_core_solid', 0.92, 1.80],
            ['mat_whirlwind_halo_blend', 0.58, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Daylight-contrast ground wind-scour backing disc
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.98, 0.014],
        [L.rBacking * 0.58, 0.022],
        [L.rBacking * 0.25, 0.012],
        [0, 0.008]
    ], lodSeg(24, 14));
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const scourRingGeo = makeShockwaveRingGeo(L.rBaseRing * 0.68, L.rBaseRing * 1.15, 0.14, {
        radialSeg: lodSeg(24, 14), ringSeg: 4, waveCount: 5, waveAmp: 0.045, arcDeg: 360
    });
    const scourRing = markNamedPart(makeMesh('vfx_ground_scour_ring', scourRingGeo, matWindRibbon, false));
    scourRing.position.set(0, 0.024, 0);
    scourRing.userData.allowFloat = true;
    animGroup.add(scourRing);
    scourRingGeo.dispose();

    // Primary outer rotary pivot (cone shell, base gust arcs, orbiting debris, outer spiral trails)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.03, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerConeGeo = makeErodedVortexGeo(L.rBot, L.rTop, L.H, {
        radialSeg: lodSeg(24, 14), heightSeg: lodSeg(10, 6), twistTurns: 1.35, waistPinch: 0.18
    });
    const outerConeMesh = markNamedPart(makeMesh('vfx_whirlwind_cone_outer', outerConeGeo, matVortexOuter, false));
    outerConeMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerConeMesh);
    outerConeGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const baseArcGeo = makeShockwaveRingGeo(L.rBaseRing * 0.74, L.rBaseRing * 1.24, 0.20, {
            radialSeg: lodSeg(12, 8), ringSeg: 4, waveCount: 3, waveAmp: 0.05,
            arcDeg: 105, startDeg: a * 120
        });
        const baseArcMesh = makeMesh(`vfx_base_gust_arc_${a + 1}`, baseArcGeo, matWindRibbon, false);
        baseArcMesh.position.set(0, 0.05 + a * 0.035, 0);
        baseArcMesh.userData.allowFloat = true;
        ringOuterPivot.add(baseArcMesh);
        baseArcGeo.dispose();
    }

    // Orbiting physical rock chips and wind-swept leaf shards along the cone spiral
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.068 * L.spread, 0)));
    const leafGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * L.spread, 0)));
    leafGeo.scale(1.65, 0.26, 0.72);
    for (let i = 0; i < debrisCount; i++) {
        const u = (i + 0.5) / debrisCount;
        const yPos = 0.16 + u * (L.H * 0.78);
        const coneR = L.rBot + (L.rTop - L.rBot) * Math.pow(u, 0.85);
        const ang = u * Math.PI * 3.4 + (rand() - 0.5) * 0.28;
        const rockR = coneR * (0.96 + (i % 2) * 0.16);
        const rock = makeMesh(`vfx_debris_rock_${i + 1}`, rockGeo, matDebrisStone);
        rock.position.set(Math.cos(ang) * rockR, yPos, Math.sin(ang) * rockR);
        rock.rotation.set(rand() * 2.2, ang + 0.4, rand() * 1.8);
        const rockScale = 0.78 + (i % 3) * 0.24;
        rock.scale.set(rockScale, rockScale * 0.82, rockScale * 1.12);
        rock.userData.allowFloat = true;
        ringOuterPivot.add(rock);

        const leafAng = ang + Math.PI / debrisCount + 0.55;
        const leafR = coneR * (1.08 + ((i + 1) % 2) * 0.14);
        const leaf = makeMesh(`vfx_debris_leaf_${i + 1}`, leafGeo, matDebrisLeaf, false);
        leaf.position.set(Math.cos(leafAng) * leafR, yPos + 0.08, Math.sin(leafAng) * leafR);
        leaf.rotation.set(0.45 + rand() * 0.5, -leafAng, 0.35 + (rand() - 0.5) * 0.4);
        leaf.userData.allowFloat = true;
        ringOuterPivot.add(leaf);
    }
    rockGeo.dispose();
    leafGeo.dispose();

    // Counter-rotating inner funnel pivot
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.08, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -52, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    const innerConeGeo = makeErodedVortexGeo(L.rInnerBot, L.rInnerTop, L.H * 0.90, {
        radialSeg: lodSeg(18, 12), heightSeg: lodSeg(8, 5), twistTurns: 1.85, waistPinch: 0.24
    });
    const innerConeMesh = markNamedPart(makeMesh('vfx_whirlwind_cone_inner', innerConeGeo, matVortexInner, false));
    innerConeMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerConeMesh);
    innerConeGeo.dispose();

    // Optional outer updraft spiral ribbons & crown shockwave arcs
    if (hasOuterDraft) {
        for (let r = 0; r < 3; r++) {
            const startAng = (r / 3) * Math.PI * 2;
            const pts = [];
            const radii = [];
            const steps = 9;
            for (let s = 0; s <= steps; s++) {
                const t = s / steps;
                const a = startAng + t * Math.PI * 1.45;
                const rad = (L.rBot + (L.rTop - L.rBot) * Math.pow(t, 0.85)) * 1.14;
                pts.push([Math.cos(a) * rad, 0.14 + t * (L.H * 0.86), Math.sin(a) * rad]);
                radii.push(0.025 + Math.sin(t * Math.PI) * 0.048 * L.spread);
            }
            const ribGeo = makeTaperedTube(pts, radii, lodSeg(16, 10), 4, {
                profile: 'ribbon', aspect: 2.4, vfxFadeEnds: true, normalHint: [0, 1, 0]
            });
            const ribMesh = makeMesh(`vfx_outer_draft_ribbon_${r + 1}`, ribGeo, matWindRibbon, false);
            ribMesh.userData.allowFloat = true;
            ringOuterPivot.add(ribMesh);
            ribGeo.dispose();

            const crownArcGeo = makeShockwaveRingGeo(L.rCrown * 0.72, L.rCrown * 1.08, 0.16, {
                radialSeg: lodSeg(12, 8), ringSeg: 4, waveCount: 3, waveAmp: 0.05,
                arcDeg: 102, startDeg: r * 120 + 25
            });
            const crownArcMesh = makeMesh(`vfx_crown_draft_arc_${r + 1}`, crownArcGeo, matVortexOuter, false);
            crownArcMesh.position.set(0, L.H * 0.84 + r * 0.03, 0);
            crownArcMesh.userData.allowFloat = true;
            ringInnerPivot.add(crownArcMesh);
            crownArcGeo.dispose();
        }
    }

    // Bobbing eye-of-the-storm core (single volumetric BLEND halo shell cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.25 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y']
    }));

    const eyeGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 1));
    eyeGeo.scale(0.86, 1.38, 0.86);
    const eyePair = makeVolumetricShellPair('vfx_eye_core', eyeGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    corePivot.add(eyePair.group);
    eyeGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.spread, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.28 * L.spread,
            (m % 2 === 0 ? 0.16 : -0.14) * L.spread,
            Math.sin(ma) * 0.28 * L.spread
        );
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_whirlwind_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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