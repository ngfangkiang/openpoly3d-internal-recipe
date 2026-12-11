// Asset: supermassive_black_hole | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric rotary black hole with zero-flicker MASK accretion disk, gravitational lensing arches, and relativistic jets.
export const meta = {
    id: 'supermassive_black_hole',
    name: 'Supermassive Black Hole',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_vortex', 'night_beacon'],
    sceneTags: ['vfx', 'space', 'black_hole', 'singularity', 'accretion_disk', 'cosmic', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gargantua_amber', options: ['gargantua_amber', 'quasar_cyan', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasPolarJets: { type: 'boolean', group: 'structure', default: true },
        hasLensingArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Gargantua Singularity', values: { colorway: 'gargantua_amber', accentColor: '', radius: 1.0, debrisCount: 6, hasPolarJets: true, hasLensingArch: true, nightMode: false } },
        compact_min: { label: 'Dormant Void Core', values: { colorway: 'void_violet', accentColor: '', radius: 0.75, debrisCount: 4, hasPolarJets: false, hasLensingArch: false, nightMode: false } },
        grand_max: { label: 'Supermassive Quasar', values: { colorway: 'quasar_cyan', accentColor: '', radius: 1.35, debrisCount: 10, hasPolarJets: true, hasLensingArch: true, nightMode: false } },
        night_or_state: { label: 'Event Horizon Surge', values: { colorway: 'gargantua_amber', accentColor: '#FF9E2C', radius: 1.05, debrisCount: 6, hasPolarJets: true, hasLensingArch: true, nightMode: true } },
        alt_silhouette: { label: 'Lensed Accretion Halo', values: { colorway: 'quasar_cyan', accentColor: '#00E5FF', radius: 1.20, debrisCount: 8, hasPolarJets: false, hasLensingArch: true, nightMode: false } }
    },
    relatedAssets: ['solar_nebula_vortex', 'warp_gate_portal', 'orbital_asteroid_cluster', 'plasma_pulsar_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSlashArcGeo, makeLightningBoltGeo,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gargantua_amber', 'quasar_cyan', 'void_violet'], 'gargantua_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 10, 6);
    const hasPolarJets = options.hasPolarJets !== undefined ? Boolean(options.hasPolarJets) : true;
    const hasLensingArch = options.hasLensingArch !== undefined ? Boolean(options.hasLensingArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, debrisCount, hasPolarJets, hasLensingArch, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        gargantua_amber: {
            ramp: ['#FFFFFF', '#FFE082', '#FF7B1A', '#5C1606'],
            jetRamp: ['#FFFFFF', '#FFD180', '#FF6D00', '#3E0D08'],
            glow: '#FF9E2C',
            rock: '#3E3836',
            rim: '#1B1D24'
        },
        quasar_cyan: {
            ramp: ['#FFFFFF', '#A6F4FF', '#0088FF', '#0B1B4A'],
            jetRamp: ['#FFFFFF', '#80E5FF', '#0055CC', '#071030'],
            glow: '#00E5FF',
            rock: '#323B48',
            rim: '#141A24'
        },
        void_violet: {
            ramp: ['#FFF0FF', '#E09EFF', '#8A2BE2', '#1C0636'],
            jetRamp: ['#FFFFFF', '#D18CFF', '#6A0DAD', '#140426'],
            glow: '#C44DFF',
            rock: '#383042',
            rim: '#181422'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gargantua_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rCore: 0.30 * radius,
        rPhoton: 0.36 * radius,
        rInner: 0.56 * radius,
        rMid: 0.84 * radius,
        rOuter: 1.18 * radius,
        rLensing: 0.58 * radius,
        rJetBot: 0.11 * radius,
        rJetTop: 0.34 * radius,
        jetH: 0.98 * radius,
        rDebrisBase: 0.068 * radius
    });

    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texJet = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.jetRamp });

    const matEventHorizon = makeMat('mat_event_horizon', 'primary_surface', {
        color: '#06070B', roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.10
    });
    const matVoidRim = makeMat('mat_void_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85, microKind: 'panel_lines'
    });
    const matDebrisRock = makeMat('mat_debris_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.06, microKind: 'stone'
    });
    const matHaloBlend = makeMat('mat_photon_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_photon_ring_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matAccretionInner = makeMat('mat_accretion_inner_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matAccretionOuter = makeMat('mat_accretion_outer_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matPlasmaRibbon = makeMat('mat_plasma_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matJetMask = makeMat('mat_polar_jet_mask', 'emissive_core', {
        color: '#FFFFFF', map: texJet, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    registerMaterialEffect(matAccretionInner, {
        scrollUV: [0.55, -0.40],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.8,
        pulseAmpRange: [0.80, 1.35]
    });
    registerMaterialEffect(matAccretionOuter, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.25,
        pulseAmpRange: [0.75, 1.25]
    });
    registerMaterialEffect(matPlasmaRibbon, { scrollUV: [0.85, 0], pulseHz: 1.5, pulseAmpRange: [0.78, 1.30] });
    registerMaterialEffect(matJetMask, { scrollUV: [0, -2.2], pulseHz: 2.2, pulseAmpRange: [0.82, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gargantua_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_debris_rock) matByName.mat_debris_rock.color.set(p.rock);
        if (matByName.mat_void_rim) matByName.mat_void_rim.color.set(p.rim);
        if (matByName.mat_photon_halo_blend) matByName.mat_photon_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_photon_halo_blend', 0.72, 1.45],
            ['mat_photon_ring_solid', 0.92, 1.75],
            ['mat_accretion_inner_mask', 0.85, 1.65],
            ['mat_accretion_outer_mask', 0.74, 1.48],
            ['mat_plasma_ribbon_mask', 0.78, 1.55],
            ['mat_polar_jet_mask', 0.88, 1.70]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Central Singularity & Volumetric Photon Halo (single BLEND halo shell cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.65 }
    }));
    const coreSphereGeo = new THREE.IcosahedronGeometry(L.rCore * 1.24, 3);
    const singularityPair = makeVolumetricShellPair('singularity_core', coreSphereGeo, matEventHorizon, matHaloBlend, {
        coreScale: 0.81, gltfSafeOpaqueCore: true
    });
    singularityPair.coreMesh.userData.allowFloat = true;
    singularityPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(singularityPair.group);
    coreSphereGeo.dispose();

    // Crisp equatorial photon bezel & dark daylight-contrast backing ring
    const photonBezelGeo = makeLatheProfile([
        [L.rCore * 0.98, -0.022 * L.S],
        [L.rPhoton * 1.02, -0.016 * L.S],
        [L.rPhoton * 1.07, 0],
        [L.rPhoton * 1.02, 0.016 * L.S],
        [L.rCore * 0.98, 0.022 * L.S],
        [L.rCore * 0.98, -0.022 * L.S]
    ], 32);
    const photonBezel = markNamedPart(makeMesh('photon_sphere_bezel', photonBezelGeo, matCoreSolid, false));
    photonBezel.userData.allowFloat = true;
    floatPivot.add(photonBezel);
    photonBezelGeo.dispose();

    const backingRingGeo = makeLatheProfile([
        [L.rPhoton * 1.08, -0.028 * L.S],
        [L.rInner * 0.96, -0.018 * L.S],
        [L.rInner * 1.02, 0],
        [L.rInner * 0.96, 0.018 * L.S],
        [L.rPhoton * 1.08, 0.028 * L.S],
        [L.rPhoton * 1.08, -0.028 * L.S]
    ], 32);
    const backingRing = markNamedPart(makeMesh('accretion_shadow_bezel', backingRingGeo, matVoidRim));
    backingRing.userData.allowFloat = true;
    floatPivot.add(backingRing);
    backingRingGeo.dispose();

    // 2. Inner Fast-Spinning Accretion Plasma Ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -34, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rInner * 0.86, L.rMid * 1.02, 0.08 * L.S, {
            arcDeg: 108, startDeg: a * 120, waveCount: 4, waveAmp: 0.022 * L.S, radialSeg: 18
        });
        const innerArc = makeMesh(`accretion_inner_arc_${a + 1}`, innerArcGeo, matAccretionInner, false);
        innerArc.position.set(0, -0.02 * L.S, 0);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    // Spiraling tidal plasma filaments feeding the photon ring
    for (let f = 0; f < 3; f++) {
        const baseAng = (f / 3) * Math.PI * 2;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const ang = baseAng + t * 2.15;
            const r = L.rOuter * (0.94 - t * 0.56);
            const y = Math.sin(t * Math.PI * 2 + f) * 0.055 * L.S * (1 - t * 0.5);
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
            rads.push((0.032 - t * 0.018) * L.S);
        }
        const filGeo = makeTaperedTube(pts, rads, 18, 6, {
            profile: 'ribbon', aspect: 2.3, normalHint: [0, 1, 0], vfxFadeEnds: true
        });
        const filMesh = makeMesh(`tidal_plasma_stream_${f + 1}`, filGeo, matPlasmaRibbon, false);
        filMesh.userData.allowFloat = true;
        ringInnerPivot.add(filMesh);
        filGeo.dispose();
    }

    // 3. Outer Counter-Spinning Accretion Disk & Orbiting Matter Debris
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let s = 0; s < 4; s++) {
        const slashGeo = makeSlashArcGeo(L.rMid * 0.88, L.rOuter * 1.04, {
            arcDeg: 82, radialSeg: 14, ringSeg: 4, archY: 0.025 * L.S
        });
        const slashOff = makeOffsetGroup(ringOuterPivot, `accretion_outer_arc_offset_${s + 1}`, {
            rot: [0, (s / 4) * Math.PI * 2, (s % 2 === 0 ? 0.04 : -0.04)]
        });
        const slashMesh = makeMesh(`accretion_outer_arc_${s + 1}`, slashGeo, matAccretionOuter, false);
        slashMesh.userData.allowFloat = true;
        slashOff.add(slashMesh);
        slashGeo.dispose();
    }

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rDebrisBase, 0)));
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rDebrisBase * 0.52, 0));
    for (let i = 0; i < debrisCount; i++) {
        const ang = (i / debrisCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const orbitR = L.rMid * 0.92 + (i % 3) * 0.14 * L.S + (rand() - 0.5) * 0.06 * L.S;
        const yOff = ((i % 2 === 0 ? 1 : -1) * (0.04 + rand() * 0.10)) * L.S;
        const sc = 0.72 + (i % 3) * 0.24;
        const hostPivot = i % 3 === 0 ? ringInnerPivot : ringOuterPivot;
        const rock = makeMesh(`orbital_debris_${i + 1}`, rockGeo, i % 4 === 0 ? matVoidRim : matDebrisRock);
        rock.position.set(Math.cos(ang) * orbitR, yOff, Math.sin(ang) * orbitR);
        rock.rotation.set(rand() * 2.2, ang, rand() * 1.8);
        rock.scale.set(sc * 1.18, sc * 0.82, sc * 0.96);
        rock.userData.allowFloat = true;
        hostPivot.add(rock);

        if (i % 2 === 0) {
            const trailAng = ang - 0.14;
            const ember = makeMesh(`tidal_ember_${i + 1}`, emberGeo, matCoreSolid, false);
            ember.position.set(Math.cos(trailAng) * (orbitR - 0.04 * L.S), yOff * 0.85, Math.sin(trailAng) * (orbitR - 0.04 * L.S));
            ember.rotation.set(0.3, trailAng, 0.4);
            ember.userData.allowFloat = true;
            hostPivot.add(ember);
        }
    }
    rockGeo.dispose();
    emberGeo.dispose();

    // 4. Gravitational Lensing Photon Arches (Upper & Lower Bent-Light Crescents)
    if (hasLensingArch) {
        const lensOffset = makeOffsetGroup(floatPivot, 'lensing_arch_offset', { rot: [0.14, 0.35, 0.06] });
        for (const [sgn, tag] of [[1, 'upper'], [-1, 'lower']]) {
            const archPts = [];
            const archRads = [];
            const rimPts = [];
            const rimRads = [];
            const steps = 12;
            for (let k = 0; k <= steps; k++) {
                const u = k / steps;
                const theta = (0.10 + u * 0.80) * Math.PI;
                const rArch = L.rLensing * (0.94 + Math.sin(u * Math.PI) * 0.10);
                const x = Math.cos(theta) * rArch;
                const y = sgn * Math.sin(theta) * rArch * 0.92;
                const z = -Math.sin(u * Math.PI) * 0.08 * L.S;
                archPts.push([x, y, z]);
                archRads.push((0.018 + Math.sin(u * Math.PI) * 0.036) * L.S);
                rimPts.push([x * 0.93, y * 0.93, z - 0.016 * L.S]);
                rimRads.push((0.012 + Math.sin(u * Math.PI) * 0.014) * L.S);
            }
            const archGeo = makeTaperedTube(archPts, archRads, 22, 6, {
                profile: 'ribbon', aspect: 2.4, normalHint: [0, 0, 1], vfxFadeEnds: true
            });
            const archMesh = markNamedPart(makeMesh(`lensing_arch_${tag}`, archGeo, matAccretionInner, false));
            archMesh.userData.allowFloat = true;
            lensOffset.add(archMesh);
            archGeo.dispose();

            const rimGeo = makeTaperedTube(rimPts, rimRads, 18, 6, {
                profile: 'round', capEnds: true
            });
            const rimMesh = makeMesh(`lensing_contrast_rim_${tag}`, rimGeo, matVoidRim);
            rimMesh.userData.allowFloat = true;
            lensOffset.add(rimMesh);
            rimGeo.dispose();

            const haloArcGeo = makeShockwaveRingGeo(L.rLensing * 0.84, L.rLensing * 1.12, 0.06 * L.S, {
                arcDeg: 130, startDeg: sgn > 0 ? 25 : 205, waveCount: 3, waveAmp: 0.015 * L.S
            });
            const haloArcOff = makeOffsetGroup(lensOffset, `lensing_halo_offset_${tag}`, {
                rot: [Math.PI * 0.5, 0, 0]
            });
            const haloArcMesh = makeMesh(`lensing_halo_arc_${tag}`, haloArcGeo, matPlasmaRibbon, false);
            haloArcMesh.userData.allowFloat = true;
            haloArcOff.add(haloArcMesh);
            haloArcGeo.dispose();
        }
    }

    // 5. Relativistic Polar Jets (Counter-Spinning Bipolar Quasar Beams)
    if (hasPolarJets) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const jetVortexGeo = makeErodedVortexGeo(L.rJetBot, L.rJetTop, L.jetH, {
            radialSeg: 18, heightSeg: 8, twistTurns: 1.45, waistPinch: 0.34
        });
        const jetCoreGeo = makeLatheProfile([
            [0, 0],
            [L.rJetBot * 0.62, 0.04 * L.jetH],
            [L.rJetBot * 0.38, 0.45 * L.jetH],
            [L.rJetBot * 0.55, 0.86 * L.jetH],
            [0, L.jetH]
        ], 14);

        for (const [sgn, tag] of [[1, 'north'], [-1, 'south']]) {
            const jetOff = makeOffsetGroup(rotorPivot, `polar_jet_offset_${tag}`, {
                rot: sgn > 0 ? [0, 0, 0] : [Math.PI, 0, 0],
                pos: [0, sgn * L.rCore * 0.92, 0]
            });
            const jetMesh = markNamedPart(makeMesh(`polar_jet_vortex_${tag}`, jetVortexGeo, matJetMask, false));
            jetMesh.userData.allowFloat = true;
            jetOff.add(jetMesh);

            const jetCore = makeMesh(`polar_jet_beam_${tag}`, jetCoreGeo, matCoreSolid, false);
            jetCore.userData.allowFloat = true;
            jetOff.add(jetCore);

            const boltGeo = makeLightningBoltGeo([0, 0.05 * L.S, 0], [0, L.jetH * 0.96, 0], {
                segments: 8, jaggedness: 0.065 * L.S, radius: 0.016 * L.S, branches: 2, seed: sgn > 0 ? 17 : 41
            });
            const boltMesh = makeMesh(`polar_jet_discharge_${tag}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            jetOff.add(boltMesh);
            boltGeo.dispose();
        }
        jetVortexGeo.dispose();
        jetCoreGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('core_anchor', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_black_hole_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_accretion_disk',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.rOuter * 1.05, L.rCore * 0.65, L.rOuter * 1.05],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}