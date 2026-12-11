// Asset: black_hole_singularity | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric cosmic singularity with pitch-black event horizon, 4-stop blackbody accretion disk,
// gravitational lensing photon arches, orbiting tidal debris, and optional polar relativistic jets.

export const meta = {
    id: 'black_hole_singularity',
    name: 'Black Hole Singularity',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_vortex', 'gravity_well', 'night_beacon'],
    sceneTags: ['vfx', 'space', 'black_hole', 'singularity', 'cosmic', 'vortex', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gargantua_amber', options: ['gargantua_amber', 'quasar_cyan', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRelativisticJets: { type: 'boolean', group: 'structure', default: true },
        hasLensingArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Gargantua Horizon', values: { colorway: 'gargantua_amber', accentColor: '', radius: 1.0, debrisCount: 6, hasRelativisticJets: true, hasLensingArch: true, nightMode: false } },
        compact_min: { label: 'Compact Void Core', values: { colorway: 'void_violet', accentColor: '', radius: 0.75, debrisCount: 4, hasRelativisticJets: false, hasLensingArch: true, nightMode: false } },
        grand_max: { label: 'Grand Quasar Surge', values: { colorway: 'quasar_cyan', accentColor: '', radius: 1.35, debrisCount: 8, hasRelativisticJets: true, hasLensingArch: true, nightMode: false } },
        night_or_state: { label: 'Active Event Horizon', values: { colorway: 'gargantua_amber', accentColor: '#FF9E2C', radius: 1.05, debrisCount: 6, hasRelativisticJets: true, hasLensingArch: true, nightMode: true } },
        alt_silhouette: { label: 'Pulsar Disk Only', values: { colorway: 'quasar_cyan', accentColor: '#00E5FF', radius: 1.15, debrisCount: 8, hasRelativisticJets: true, hasLensingArch: false, nightMode: false } }
    },
    relatedAssets: ['wormhole_portal_gate', 'neutron_star_pulsar', 'orbital_research_station', 'void_crystal_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSlashArcGeo, makeLightningBoltGeo,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gargantua_amber', 'quasar_cyan', 'void_violet'], 'gargantua_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 8, 6);
    const hasRelativisticJets = options.hasRelativisticJets !== undefined ? Boolean(options.hasRelativisticJets) : true;
    const hasLensingArch = options.hasLensingArch !== undefined ? Boolean(options.hasLensingArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, debrisCount, hasRelativisticJets, hasLensingArch, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        gargantua_amber: {
            ramp: ['#FFFFFF', '#FFE49E', '#FF7B1A', '#5C1206'],
            glow: '#FF9E2C',
            rimGlow: '#FFD27D',
            debris: '#2D272B',
            core: '#07080D',
            bezel: '#171922'
        },
        quasar_cyan: {
            ramp: ['#FFFFFF', '#A8F9FF', '#0088FF', '#120A4A'],
            glow: '#00E5FF',
            rimGlow: '#8CEEFF',
            debris: '#252E3B',
            core: '#060912',
            bezel: '#141B29'
        },
        void_violet: {
            ramp: ['#FFFFFF', '#F2B8FF', '#9B30FF', '#22063B'],
            glow: '#C855FF',
            rimGlow: '#E6A8FF',
            debris: '#2C2336',
            core: '#090612',
            bezel: '#1B1426'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gargantua_amber;
    const glowHex = resolveHex(accentColor, pal.glow);
    const rimHex = resolveHex(accentColor, pal.rimGlow);

    const L = strictLayout({
        rScale: radius,
        rHorizon: radius * 0.30,
        rPhotonInner: radius * 0.34,
        rPhotonOuter: radius * 0.44,
        rDiskInner: radius * 0.44,
        rDiskMid: radius * 0.78,
        rDiskOuter: radius * 1.18,
        rLensArch: radius * 0.56,
        rDebrisOrbit: radius * 1.06,
        jetHeight: radius * 1.12,
        jetBaseR: radius * 0.11,
        jetTopR: radius * 0.34
    });

    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texDiskBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texJetFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texDissolve = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matEventHorizon = makeMat('mat_singularity_core', 'primary_surface', {
        color: pal.core, roughness: 0.08, metalness: 0.18, hdrMetalness: 0.35
    });
    const matShadowBezel = makeMat('mat_singularity_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.82
    });
    const matDebrisRock = makeMat('mat_tidal_debris', 'stone_mineral', {
        color: pal.debris, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matPhotonHalo = makeMat('mat_photon_halo_blend', 'emissive_core', {
        color: rimHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPhotonRing = makeMat('mat_photon_ring_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDissolve, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: rimHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: rimHex, dayEmissiveIntensity: 1.05, nightEmissive: rimHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matAccretionInner = makeMat('mat_accretion_inner_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matAccretionOuter = makeMat('mat_accretion_outer_mask', 'emissive_core', {
        color: '#FFFFFF', map: texDiskBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matJetPlasma = makeMat('mat_relativistic_jet_mask', 'emissive_core', {
        color: '#FFFFFF', map: texJetFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: rimHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: rimHex, dayEmissiveIntensity: 0.85, nightEmissive: rimHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matEmberMote = makeMat('mat_ember_mote', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerMaterialEffect(matAccretionInner, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 1.6,
        pulseAmpRange: [0.80, 1.28]
    });
    registerMaterialEffect(matAccretionOuter, {
        scrollUV: [0.45, 0],
        pulseHz: 1.1,
        pulseAmpRange: [0.75, 1.22]
    });
    registerMaterialEffect(matJetPlasma, {
        scrollUV: [0, -2.2],
        pulseHz: 2.1,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gargantua_amber;
        const g = rHex(applied.accentColor, p.glow);
        const r = rHex(applied.accentColor, p.rimGlow);
        if (matByName.mat_singularity_core) matByName.mat_singularity_core.color.set(p.core);
        if (matByName.mat_singularity_bezel) matByName.mat_singularity_bezel.color.set(p.bezel);
        if (matByName.mat_tidal_debris) matByName.mat_tidal_debris.color.set(p.debris);
        for (const [mName, col, dInt, nInt] of [
            ['mat_photon_halo_blend', g, 0.72, 1.45],
            ['mat_photon_ring_mask', r, 1.05, 1.85],
            ['mat_accretion_inner_mask', g, 0.90, 1.70],
            ['mat_accretion_outer_mask', g, 0.72, 1.45],
            ['mat_relativistic_jet_mask', r, 0.85, 1.65],
            ['mat_ember_mote', g, 0.95, 1.75]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], col, dInt);
                setNightEmissive(matByName[mName], col, nInt);
            }
        }
    });

    // 1. Central Event Horizon & Photon Sphere (single BLEND halo wrapping opaque pitch-black core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.65 }
    }));

    const horizonGeo = new THREE.IcosahedronGeometry(L.rHorizon * 1.24, 3);
    const horizonPair = makeVolumetricShellPair('singularity_event_horizon', horizonGeo, matEventHorizon, matPhotonHalo, { coreScale: 0.80 });
    horizonPair.coreMesh.userData.allowFloat = true;
    horizonPair.haloMesh.userData.allowFloat = true;
    corePivot.add(horizonPair.group);
    horizonGeo.dispose();

    const rRimIn = L.rHorizon * 1.01;
    const rRimOut = L.rHorizon * 1.15;
    const bezelGeo = makeLatheProfile([
        [rRimIn, -0.022 * L.rScale],
        [rRimOut, -0.012 * L.rScale],
        [rRimOut, 0.012 * L.rScale],
        [rRimIn, 0.022 * L.rScale],
        [rRimIn, -0.022 * L.rScale]
    ], lodSeg(28, 16));
    const shadowRim = markNamedPart(makeMesh('singularity_shadow_rim', bezelGeo, matShadowBezel));
    shadowRim.userData.allowFloat = true;
    corePivot.add(shadowRim);
    bezelGeo.dispose();

    for (let p = 0; p < 3; p++) {
        const photonArcGeo = makeShockwaveRingGeo(L.rPhotonInner, L.rPhotonOuter, 0.045 * L.rScale, {
            radialSeg: lodSeg(16, 10), ringSeg: 3, waveCount: 3, waveAmp: 0.012 * L.rScale, arcDeg: 110, startDeg: p * 120
        });
        const photonArc = makeMesh(`photon_ring_arc_${p + 1}`, photonArcGeo, matPhotonRing, false);
        photonArc.userData.allowFloat = true;
        corePivot.add(photonArc);
        photonArcGeo.dispose();
    }

    // 2. Inner High-Velocity Accretion Disk & Infalling Plasma Tendrils
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let i = 0; i < 3; i++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rDiskInner, L.rDiskMid, 0.065 * L.rScale, {
            radialSeg: lodSeg(18, 12), ringSeg: 4, waveCount: 4, waveAmp: 0.018 * L.rScale, arcDeg: 112, startDeg: i * 120 + 18
        });
        const innerArc = makeMesh(`accretion_inner_arc_${i + 1}`, innerArcGeo, matAccretionInner, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();

        const baseAng = (i / 3) * Math.PI * 2;
        const spiralPts = [];
        const spiralRadii = [];
        for (let s = 0; s <= 6; s++) {
            const u = s / 6;
            const ang = baseAng + u * 1.85;
            const rad = L.rDiskOuter * (0.94 - u * 0.54);
            const yLift = Math.sin(u * Math.PI) * 0.085 * L.rScale * (i % 2 === 0 ? 1 : -1);
            spiralPts.push([Math.cos(ang) * rad, yLift, Math.sin(ang) * rad]);
            spiralRadii.push((0.022 + Math.sin(u * Math.PI) * 0.028) * L.rScale);
        }
        const tendrilGeo = makeTaperedTube(spiralPts, spiralRadii, lodSeg(16, 10), 6, {
            profile: 'ribbon', aspect: 2.0, normalHint: [0, 1, 0], vfxFadeEnds: true
        });
        const tendril = makeMesh(`plasma_tendril_${i + 1}`, tendrilGeo, matPhotonRing, false);
        tendril.userData.allowFloat = true;
        ringInnerPivot.add(tendril);
        tendrilGeo.dispose();
    }

    // 3. Outer Accretion Disk & Orbiting Tidal Debris Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let o = 0; o < 3; o++) {
        const outerArcGeo = makeShockwaveRingGeo(L.rDiskMid * 0.94, L.rDiskOuter, 0.055 * L.rScale, {
            radialSeg: lodSeg(20, 12), ringSeg: 4, waveCount: 5, waveAmp: 0.022 * L.rScale, arcDeg: 114, startDeg: o * 120 + 42
        });
        const outerArc = makeMesh(`accretion_outer_arc_${o + 1}`, outerArcGeo, matAccretionOuter, false);
        outerArc.position.y = (o % 2 === 0 ? 0.010 : -0.010) * L.rScale;
        outerArc.userData.allowFloat = true;
        ringOuterPivot.add(outerArc);
        outerArcGeo.dispose();
    }

    const debrisGeoA = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.088 * L.rScale, 0)));
    const debrisGeoB = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * L.rScale, 0)));
    for (let d = 0; d < debrisCount; d++) {
        const ang = (d / debrisCount) * Math.PI * 2 + 0.28;
        const rOrbit = L.rDebrisOrbit * (0.86 + (d % 3) * 0.09);
        const yOff = ((d % 2 === 0 ? 1 : -1) * (0.08 + (d % 3) * 0.045)) * L.rScale;
        const shard = makeMesh(`tidal_debris_${d + 1}`, d % 2 === 0 ? debrisGeoA : debrisGeoB, matDebrisRock);
        shard.position.set(Math.cos(ang) * rOrbit, yOff, Math.sin(ang) * rOrbit);
        shard.rotation.set(0.35 + (rand() - 0.5) * 0.4, ang + 0.6, (rand() - 0.5) * 0.4);
        const stretch = 0.82 + (d % 3) * 0.24;
        shard.scale.set(stretch, 0.76, 1.15);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);
    }
    debrisGeoA.dispose();
    debrisGeoB.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.rScale, 0));
    const moteCount = Math.max(2, Math.floor(debrisCount * 0.5));
    for (let m = 0; m < moteCount; m++) {
        const ma = (m / moteCount) * Math.PI * 2 + 0.72;
        const mote = makeMesh(`ember_mote_${m + 1}`, moteGeo, matEmberMote, false);
        mote.position.set(
            Math.cos(ma) * L.rDiskMid * 0.92,
            (m % 2 === 0 ? 0.14 : -0.14) * L.rScale,
            Math.sin(ma) * L.rDiskMid * 0.92
        );
        mote.userData.allowFloat = true;
        ringOuterPivot.add(mote);
    }
    moteGeo.dispose();

    // 4. Gravitational Lensing Bent-Light Arches (Over & Under Event Horizon)
    if (hasLensingArch) {
        const lensingPivot = markNamedPart(mountPivotAtLocal('lensing_pivot', animGroup, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        for (const [tag, sgn] of [['top', 1], ['bot', -1]]) {
            const archPts = [];
            const archRadii = [];
            for (let k = 0; k <= 10; k++) {
                const u = k / 10;
                const theta = (u - 0.5) * Math.PI * 0.92;
                const xPos = Math.sin(theta) * L.rLensArch * 1.18;
                const yPos = sgn * Math.cos(theta) * L.rLensArch * 0.94;
                const zPos = -Math.cos(theta) * L.rLensArch * 0.22;
                archPts.push([xPos, yPos, zPos]);
                archRadii.push((0.020 + Math.sin(u * Math.PI) * 0.048) * L.rScale);
            }
            const archGeo = makeTaperedTube(archPts, archRadii, lodSeg(18, 12), 6, {
                profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1], vfxFadeEnds: true
            });
            const archMesh = makeMesh(`lensing_arch_${tag}`, archGeo, matPhotonRing, false);
            archMesh.userData.allowFloat = true;
            lensingPivot.add(archMesh);
            archGeo.dispose();
        }

        for (let c = 0; c < 2; c++) {
            const cGeo = makeSlashArcGeo(L.rHorizon * 1.24, L.rLensArch * 0.98, {
                arcDeg: 135, radialSeg: lodSeg(16, 10), ringSeg: 3, archY: 0.04 * L.rScale, vfxFadeEnds: true
            });
            const cMesh = makeMesh(`lensing_crescent_${c + 1}`, cGeo, matAccretionOuter, false);
            cMesh.rotation.set(Math.PI * 0.48, c * Math.PI, c === 0 ? 0.16 : -0.16);
            cMesh.userData.allowFloat = true;
            lensingPivot.add(cMesh);
            cGeo.dispose();
        }
    }

    // 5. Polar Relativistic Plasma Jets & Magnetic Field Arcs
    if (hasRelativisticJets) {
        const jetsPivot = markNamedPart(mountPivotAtLocal('jets_pivot', animGroup, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const jetGeoUp = makeErodedVortexGeo(L.jetBaseR, L.jetTopR, L.jetHeight, {
            radialSeg: lodSeg(16, 10), heightSeg: 8, twistTurns: 1.4, waistPinch: 0.32, vfxFadeEnds: true
        });
        const jetUp = markNamedPart(makeMesh('relativistic_jet_north', jetGeoUp, matJetPlasma, false));
        jetUp.position.y = L.rHorizon * 0.85;
        jetUp.userData.allowFloat = true;
        jetsPivot.add(jetUp);
        jetGeoUp.dispose();

        const jetGeoDown = makeErodedVortexGeo(L.jetBaseR, L.jetTopR, L.jetHeight, {
            radialSeg: lodSeg(16, 10), heightSeg: 8, twistTurns: 1.4, waistPinch: 0.32, vfxFadeEnds: true
        });
        const jetDown = markNamedPart(makeMesh('relativistic_jet_south', jetGeoDown, matJetPlasma, false));
        jetDown.position.y = -L.rHorizon * 0.85;
        jetDown.rotation.x = Math.PI;
        jetDown.userData.allowFloat = true;
        jetsPivot.add(jetDown);
        jetGeoDown.dispose();

        const boltUpGeo = makeLightningBoltGeo([0, L.rHorizon * 0.92, 0], [0, L.rHorizon * 0.85 + L.jetHeight * 0.92, 0], {
            segments: 8, jaggedness: 0.08 * L.rScale, radius: 0.018 * L.rScale, branches: 2, seed: 19, vfxFadeEnds: true
        });
        const boltUp = makeMesh('polar_magnetic_arc_north', boltUpGeo, matPhotonRing, false);
        boltUp.userData.allowFloat = true;
        jetsPivot.add(boltUp);
        boltUpGeo.dispose();

        const boltDownGeo = makeLightningBoltGeo([0, -L.rHorizon * 0.92, 0], [0, -(L.rHorizon * 0.85 + L.jetHeight * 0.92), 0], {
            segments: 8, jaggedness: 0.08 * L.rScale, radius: 0.018 * L.rScale, branches: 2, seed: 47, vfxFadeEnds: true
        });
        const boltDown = makeMesh('polar_magnetic_arc_south', boltDownGeo, matPhotonRing, false);
        boltDown.userData.allowFloat = true;
        jetsPivot.add(boltDown);
        boltDownGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_singularity_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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