// Asset: comet | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Volumetric celestial ice comet with tumbling faceted basalt-ice nucleus, single-shell coma halo, and MASK-cutout dual tails.

export const meta = {
    id: 'comet',
    name: 'Celestial Ice Comet',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sky_vfx', 'celestial_comet', 'night_beacon'],
    sceneTags: ['vfx', 'comet', 'weather', 'sky', 'space', 'celestial', 'ice', 'meteor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ice_cyan', options: ['ice_cyan', 'solar_amber', 'nebula_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.15 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasDualIonTail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Halley Ice Comet',
            values: { colorway: 'ice_cyan', accentColor: '', tailLength: 1.0, scale: 1.0, debrisCount: 6, hasDualIonTail: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Meteoroid',
            values: { colorway: 'solar_amber', accentColor: '', tailLength: 0.7, scale: 0.8, debrisCount: 4, hasDualIonTail: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Nebula Comet',
            values: { colorway: 'nebula_violet', accentColor: '', tailLength: 1.35, scale: 1.25, debrisCount: 8, hasDualIonTail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Sky Streak',
            values: { colorway: 'ice_cyan', accentColor: '#00E5FF', tailLength: 1.15, scale: 1.0, debrisCount: 6, hasDualIonTail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Perihelion',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', tailLength: 1.15, scale: 1.1, debrisCount: 8, hasDualIonTail: false, nightMode: false }
        }
    },
    relatedAssets: ['meteor_shower_vfx', 'aurora_borealis_ribbon', 'solar_flare_orb', 'asteroid_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeErodedVortexGeo, makeLightningBoltGeo, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ice_cyan', 'solar_amber', 'nebula_violet'], 'ice_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.7, 1.35, 1.0);
    const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasDualIonTail = options.hasDualIonTail !== undefined ? Boolean(options.hasDualIonTail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tailLength, scale: scaleVal, debrisCount, hasDualIonTail, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'vfx_signifier', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ice_cyan: {
            rock: '#2E3644', crust: '#C8E6F8', crystal: '#8FD3F4', glow: '#00E5FF', ionGlow: '#4CA8FF',
            ramp: ['#FFFFFF', '#A8F5FF', '#0099FF', '#12224A'],
            ionRamp: ['#FFFFFF', '#C6EEFF', '#3A7BFF', '#161B52']
        },
        solar_amber: {
            rock: '#3D322E', crust: '#F4DFC0', crystal: '#FFD27D', glow: '#FF9E2C', ionGlow: '#FF5E3A',
            ramp: ['#FFFFFF', '#FFE88A', '#FF7A1A', '#5C1608'],
            ionRamp: ['#FFF5D6', '#FFB84D', '#E84A27', '#420F0A']
        },
        nebula_violet: {
            rock: '#2E293D', crust: '#E2D0FA', crystal: '#C49BFF', glow: '#D946EF', ionGlow: '#38BDF8',
            ramp: ['#FFFFFF', '#F0B8FF', '#9B30FF', '#220B45'],
            ionRamp: ['#FFFFFF', '#A5F3FC', '#6366F1', '#1E1B4B']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ice_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ionHex = resolveHex(accentColor, pal.ionGlow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rNucleus: 0.25 * S,
        rComa: 0.36 * S,
        tailLen: 1.55 * tailLength * S,
        rTailEnd: 0.44 * S,
        rIonEnd: 0.24 * S,
        headZ: 0.56 * tailLength * S,
        tailTipZ: (0.56 - 1.55) * tailLength * S,
        orbitRadius: 0.46 * S,
        debrisCount,
        hasDualIonTail: hasDualIonTail ? 1 : 0
    });

    const texDustTail = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texIonTail = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ionRamp });
    const texBowShock = makeVfxAlphaGradient('slash_crescent', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matRock = makeMat('mat_comet_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.06,
        microTexture: true, microKind: 'stone', aoAxis: 'radial', weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_comet_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.42, metalness: 0.08, aoAxis: 'radial'
    });
    const matCrystal = makeMat('mat_comet_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, aoAxis: 'radial'
    });
    const matCoreSolid = makeMat('mat_comet_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matComaHalo = makeMat('mat_comet_coma_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matTailMask = makeMat('mat_comet_tail_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDustTail, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matIonMask = makeMat('mat_comet_ion_mask', 'emissive_core', {
        color: '#FFFFFF', map: texIonTail, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: ionHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: ionHex, dayEmissiveIntensity: 0.85,
        nightEmissive: ionHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBowMask = makeMat('mat_comet_bow_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBowShock, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matTailMask, { scrollUV: [0, -1.6], pulseHz: 1.5, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matIonMask, { scrollUV: [0, -2.4], pulseHz: 2.1, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matBowMask, { scrollUV: [0.35, 0], pulseHz: 1.8, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ice_cyan;
        const g = rHex(applied.accentColor, p.glow);
        const ig = rHex(applied.accentColor, p.ionGlow);
        if (matByName.mat_comet_rock) matByName.mat_comet_rock.color.set(p.rock);
        if (matByName.mat_comet_crust) matByName.mat_comet_crust.color.set(p.crust);
        if (matByName.mat_comet_crystal) matByName.mat_comet_crystal.color.set(p.crystal);
        if (matByName.mat_comet_coma_halo) matByName.mat_comet_coma_halo.color.set(g);
        for (const [mName, hex, dInt, nInt] of [
            ['mat_comet_core_solid', g, 0.95, 1.85],
            ['mat_comet_coma_halo', g, 0.65, 1.30],
            ['mat_comet_tail_mask', g, 0.72, 1.45],
            ['mat_comet_ion_mask', ig, 0.85, 1.65],
            ['mat_comet_bow_mask', g, 0.78, 1.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], hex, dInt);
                setNightEmissive(matByName[mName], hex, nInt);
            }
        }
    });

    // Root bobbing pivot
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { bobAmpMeters: 0.05, bobHz: 0.85 }
    }));

    // 1. Tumbling Faceted Comet Nucleus & Single-Shell Coma Halo
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, L.headZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    }));

    const nucGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rNucleus, {
        wSeg: 14, hSeg: 10, amp: 0.22, freq: 2.6, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.18, seed: 101
    })));
    const nucMesh = markNamedPart(makeMesh('comet_nucleus_rock', nucGeo, matRock));
    nucMesh.userData.allowFloat = true;
    corePivot.add(nucMesh);
    nucGeo.dispose();

    const crustSpecs = [
        { pos: [0.09 * S, 0.08 * S, 0.07 * S], rot: [0.3, 0.5, -0.2], r: 0.145 * S, seed: 201 },
        { pos: [-0.11 * S, -0.05 * S, 0.04 * S], rot: [-0.4, 1.1, 0.3], r: 0.135 * S, seed: 202 },
        { pos: [0.02 * S, -0.09 * S, -0.10 * S], rot: [0.2, -0.8, 0.5], r: 0.130 * S, seed: 203 }
    ];
    for (let i = 0; i < crustSpecs.length; i++) {
        const cs = crustSpecs[i];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cs.r, {
            wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: cs.seed
        })));
        const cMesh = makeMesh(`comet_crust_lobe_${i + 1}`, cGeo, matCrust);
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        cMesh.userData.allowFloat = true;
        corePivot.add(cMesh);
        cGeo.dispose();
    }

    const spireSpecs = [
        { pos: [0.14 * S, 0.11 * S, -0.02 * S], rot: [-0.55, 0.25, -0.68], sx: 0.055 * S, sy: 0.16 * S, sz: 0.055 * S },
        { pos: [-0.15 * S, 0.07 * S, 0.05 * S], rot: [-0.35, -0.40, 0.82], sx: 0.048 * S, sy: 0.14 * S, sz: 0.048 * S },
        { pos: [0.04 * S, -0.14 * S, 0.06 * S], rot: [2.45, 0.30, 0.22], sx: 0.052 * S, sy: 0.15 * S, sz: 0.052 * S },
        { pos: [-0.07 * S, -0.08 * S, -0.14 * S], rot: [-1.15, -0.20, 0.45], sx: 0.050 * S, sy: 0.14 * S, sz: 0.050 * S }
    ];
    const baseSpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(1.0, 0)));
    for (let i = 0; i < spireSpecs.length; i++) {
        const sp = spireSpecs[i];
        const sMesh = makeMesh(`comet_ice_spire_${i + 1}`, baseSpireGeo, matCrystal);
        sMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        sMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        sMesh.scale.set(sp.sx, sp.sy, sp.sz);
        sMesh.userData.allowFloat = true;
        corePivot.add(sMesh);
    }
    baseSpireGeo.dispose();

    const ventGeo = makeFaceted(new THREE.IcosahedronGeometry(0.068 * S, 0));
    const ventOffsets = [
        [0.05 * S, 0.03 * S, 0.21 * S],
        [-0.12 * S, 0.09 * S, 0.11 * S],
        [0.10 * S, -0.10 * S, 0.09 * S]
    ];
    for (let i = 0; i < ventOffsets.length; i++) {
        const vMesh = makeMesh(`comet_fissure_vent_${i + 1}`, ventGeo, matCoreSolid, false);
        vMesh.position.set(ventOffsets[i][0], ventOffsets[i][1], ventOffsets[i][2]);
        vMesh.userData.allowFloat = true;
        corePivot.add(vMesh);
    }
    ventGeo.dispose();

    const comaGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rComa, 1));
    const comaShell = makeVolumetricShellPair('comet_coma_shell', comaGeo, matCoreSolid, matComaHalo, { coreScale: 0.56 });
    comaShell.coreMesh.userData.allowFloat = true;
    comaShell.haloMesh.userData.allowFloat = true;
    corePivot.add(comaShell.group);
    comaGeo.dispose();

    // 2. Outer Spinning Bow-Shock Arcs & Orbiting Meteoroid Debris
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, L.headZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z' }
    }));

    const bowOffset = makeOffsetGroup(ringOuterPivot, 'comet_bow_offset', { rot: [Math.PI * 0.5, 0, 0], pos: [0, 0, 0.05 * S] });
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rComa * 0.92, L.rComa * 1.28, 0.14 * S, {
            arcDeg: 102, startDeg: a * 120 + 15, waveCount: 3
        });
        const arcMesh = makeMesh(`comet_bow_arc_${a + 1}`, arcGeo, matBowMask, false);
        arcMesh.userData.allowFloat = true;
        bowOffset.add(arcMesh);
        arcGeo.dispose();
    }

    const debrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.062 * S, 0)));
    for (let i = 0; i < L.debrisCount; i++) {
        const ang = (i / L.debrisCount) * Math.PI * 2 + 0.28;
        const rad = L.orbitRadius * (0.88 + (i % 2) * 0.22);
        const zLag = -(0.08 + (i % 3) * 0.16) * S;
        const matChoice = i % 2 === 0 ? matRock : matCrust;
        const dMesh = makeMesh(`comet_debris_shard_${i + 1}`, debrisGeo, matChoice);
        dMesh.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, zLag);
        dMesh.rotation.set(rand() * 1.6, ang, rand() * 1.4);
        const ds = 0.72 + (i % 3) * 0.26;
        dMesh.scale.set(ds * 1.15, ds * 0.85, ds);
        dMesh.userData.allowFloat = true;
        ringOuterPivot.add(dMesh);
    }
    debrisGeo.dispose();

    // 3. Inner Counter-Rotating Dust Vortex Funnel, Swept Streamers & Optional Dual Ion Tail
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, L.headZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -30, spinAxis: 'z' }
    }));

    const dustOffset = makeOffsetGroup(ringInnerPivot, 'comet_dust_tail_offset', { rot: [-Math.PI * 0.5, 0, 0], pos: [0, 0, -0.06 * S] });
    const dustVortexGeo = makeErodedVortexGeo(L.rNucleus * 0.62, L.rTailEnd, L.tailLen, {
        radialSeg: 20, heightSeg: 10, twistTurns: 1.15, waistPinch: 0.14
    });
    const dustVortexMesh = markNamedPart(makeMesh('comet_dust_vortex', dustVortexGeo, matTailMask, false));
    dustVortexMesh.userData.allowFloat = true;
    dustOffset.add(dustVortexMesh);
    dustVortexGeo.dispose();

    for (let s = 0; s < 3; s++) {
        const baseAng = (s / 3) * Math.PI * 2 + 0.4;
        const pts = [];
        const rads = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const spiralAng = baseAng + t * 1.65;
            const rSpan = (0.19 + t * 0.24) * S;
            pts.push([Math.cos(spiralAng) * rSpan, Math.sin(spiralAng) * rSpan, -t * L.tailLen * 0.94]);
            rads.push((0.048 * (1 - t * 0.78)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 14, 6, { profile: 'ribbon', aspect: 2.1, vfxFadeEnds: true });
        const ribMesh = makeMesh(`comet_dust_streamer_${s + 1}`, ribGeo, matTailMask, false);
        ribMesh.userData.allowFloat = true;
        ringInnerPivot.add(ribMesh);
        ribGeo.dispose();
    }

    if (hasDualIonTail) {
        const ionOffset = makeOffsetGroup(ringInnerPivot, 'comet_ion_tail_offset', {
            rot: [-Math.PI * 0.5 + 0.11, 0, 0.14], pos: [0.04 * S, 0.03 * S, -0.04 * S]
        });
        const ionVortexGeo = makeErodedVortexGeo(L.rNucleus * 0.34, L.rIonEnd, L.tailLen * 1.08, {
            radialSeg: 16, heightSeg: 8, twistTurns: -0.85, waistPinch: 0.10
        });
        const ionVortexMesh = markNamedPart(makeMesh('comet_ion_plasma_tail', ionVortexGeo, matIonMask, false));
        ionVortexMesh.userData.allowFloat = true;
        ionOffset.add(ionVortexMesh);
        ionVortexGeo.dispose();

        const boltSpecs = [
            { a: [0.08 * S, 0.06 * S, -0.08 * S], b: [0.19 * S, 0.14 * S, -L.tailLen * 0.68], seed: 71 },
            { a: [-0.07 * S, -0.05 * S, -0.10 * S], b: [-0.15 * S, -0.12 * S, -L.tailLen * 0.62], seed: 72 }
        ];
        for (let b = 0; b < boltSpecs.length; b++) {
            const bs = boltSpecs[b];
            const boltGeo = makeLightningBoltGeo(bs.a, bs.b, {
                segments: 8, jaggedness: 0.065 * S, radius: 0.015 * S, branches: 1, seed: bs.seed
            });
            const boltMesh = makeMesh(`comet_ion_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 4. Trailing Micrometeorite Wake & Starlight Motes (Back-3/4 & Top-Down Readability)
    const crumbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
    for (let w = 0; w < 4; w++) {
        const frac = 0.28 + w * 0.19;
        const wz = L.headZ - frac * L.tailLen;
        const ang = w * 1.75 + 0.6;
        const rSpread = (0.22 + frac * 0.20) * S;

        const crumb = makeMesh(`comet_wake_crumb_${w + 1}`, crumbGeo, w % 2 === 0 ? matRock : matCrust);
        crumb.position.set(Math.cos(ang) * rSpread, Math.sin(ang) * rSpread * 0.85, wz);
        crumb.rotation.set(rand() * 2.0, rand() * 2.0, rand() * 1.5);
        crumb.userData.allowFloat = true;
        floatPivot.add(crumb);

        const mote = makeMesh(`comet_wake_mote_${w + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ang + 2.1) * rSpread * 0.9, Math.sin(ang + 2.1) * rSpread * 0.9, wz - 0.08 * S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    crumbGeo.dispose();
    moteGeo.dispose();

    // Sockets & Colliders
    addSocket('vfx_origin', floatPivot, [0, 0, L.headZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('tail_trail', floatPivot, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(corePivot, { name: 'col_comet_nucleus', type: 'sphere', parentNode: corePivot, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_comet_bounds', type: 'box', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}