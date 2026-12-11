// Asset: tornado_vortex_funnel | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (combat_burst_vortex / weather_sky) | Rig: rotary_mechanism
// glTF-Safe MASK Cutout Vortex + Single-Shell BLEND Eye + Sculpted Anvil Cloud Crown

export const meta = {
    id: 'tornado_vortex_funnel',
    name: 'Tornado Vortex Funnel',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'rotary_vortex', 'hazard_zone'],
    sceneTags: ['vfx', 'tornado', 'vortex', 'funnel', 'storm', 'weather', 'wind', 'cyclone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_slate', options: ['storm_slate', 'dust_devil', 'arcane_tempest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasLightningArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Supercell Tornado', values: { colorway: 'storm_slate', accentColor: '', radius: 1.0, debrisCount: 8, hasLightningArcs: true, nightMode: false } },
        compact_min: { label: 'Desert Dust Devil', values: { colorway: 'dust_devil', accentColor: '', radius: 0.75, debrisCount: 4, hasLightningArcs: false, nightMode: false } },
        grand_max: { label: 'EF5 Colossus Funnel', values: { colorway: 'storm_slate', accentColor: '', radius: 1.35, debrisCount: 12, hasLightningArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Tempest', values: { colorway: 'arcane_tempest', accentColor: '#00E5FF', radius: 1.05, debrisCount: 10, hasLightningArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Canyon Sand Spout', values: { colorway: 'dust_devil', accentColor: '#FF9E2C', radius: 1.20, debrisCount: 6, hasLightningArcs: false, nightMode: false } }
    },
    relatedAssets: ['storm_anvil_cloud', 'lightning_strike_pillar', 'wind_gust_slash_arc', 'whirlpool_water_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeTaperedTube, makeSmoothBlob, makeLatheProfile, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_slate', 'dust_devil', 'arcane_tempest'], 'storm_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const debrisCount = clampInt(options.debrisCount, 4, 12, 8);
    const hasLightningArcs = options.hasLightningArcs !== undefined ? Boolean(options.hasLightningArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, debrisCount, hasLightningArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_slate: {
            ramp: ['#EBF4FA', '#9BB0C4', '#4B5B6E', '#1E2633'],
            boltRamp: ['#FFFFFF', '#B8F2FF', '#38B6FF', '#183C6E'],
            glow: '#5CE1FF',
            cloud: '#6F7D8E',
            scour: '#1C2028',
            rock: '#525964',
            wood: '#7E5432'
        },
        dust_devil: {
            ramp: ['#FFF2D6', '#DFB67E', '#A87644', '#4A311B'],
            boltRamp: ['#FFF8E0', '#FFD166', '#FF9E2C', '#7A3E0A'],
            glow: '#FF9E2C',
            cloud: '#C9A274',
            scour: '#2D2118',
            rock: '#7B644D',
            wood: '#8A5B36'
        },
        arcane_tempest: {
            ramp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#1B0E45'],
            boltRamp: ['#FFFFFF', '#E0B3FF', '#00E5FF', '#220B5E'],
            glow: '#00E5FF',
            cloud: '#4A4E78',
            scour: '#161726',
            rock: '#3D4259',
            wood: '#5E4252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rScour: radius * 0.72,
        rFunnelBot: radius * 0.22,
        rFunnelTop: radius * 0.88,
        funnelH: radius * 2.15,
        rInnerBot: radius * 0.13,
        rInnerTop: radius * 0.56,
        innerH: radius * 1.98,
        cloudY: radius * 2.12,
        rCloudRing: radius * 0.74,
        eyeY: radius * 1.48,
        rEye: radius * 0.21,
        debrisCount,
        hasLightningArcs
    });

    const texVortexFlip = makeVfxFlipbookTexture('magic_swirl', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, seed: 17, colorRamp: pal.ramp
    });
    const texWindNoise = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, seed: 31, colorRamp: pal.ramp
    });
    const texBoltCore = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'repeat', steps: 4, seed: 47, colorRamp: pal.boltRamp
    });

    const matScourBase = makeMat('mat_tornado_scour', 'stone_mineral', {
        color: pal.scour, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matDebrisRock = makeMat('mat_tornado_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matDebrisWood = makeMat('mat_tornado_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matCloudAnvil = makeMat('mat_tornado_cloud', 'primary_surface', {
        color: pal.cloud, roughness: 0.82, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.62, aoTop: 1.06
    });
    const matOuterVortex = makeMat('mat_tornado_outer_mask', 'cloth_accent', {
        color: '#FFFFFF', map: texVortexFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.62, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matInnerVortex = makeMat('mat_tornado_inner_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWindNoise, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.38, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matWindRibbon = makeMat('mat_tornado_ribbon_mask', 'secondary_trim', {
        color: '#FFFFFF', map: texWindNoise, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.50, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matLightning = makeMat('mat_tornado_lightning', 'emissive_core', {
        color: '#FFFFFF', map: texBoltCore, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.14, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matEyeSolid = makeMat('mat_tornado_eye_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matEyeHalo = makeMat('mat_tornado_eye_halo', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matOuterVortex, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 16,
        scrollUV: [0.25, -1.6],
        pulseHz: 1.4,
        pulseAmpRange: [0.80, 1.22]
    });
    registerMaterialEffect(matInnerVortex, {
        scrollUV: [-0.4, -2.4],
        pulseHz: 1.9,
        pulseAmpRange: [0.75, 1.32]
    });
    registerMaterialEffect(matWindRibbon, {
        scrollUV: [0, -2.1],
        pulseHz: 1.2,
        pulseAmpRange: [0.85, 1.20]
    });
    registerMaterialEffect(matLightning, {
        scrollUV: [0, -3.2],
        pulseHz: 3.4,
        pulseAmpRange: [0.65, 1.55]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tornado_scour) matByName.mat_tornado_scour.color.set(p.scour);
        if (matByName.mat_tornado_rock) matByName.mat_tornado_rock.color.set(p.rock);
        if (matByName.mat_tornado_wood) matByName.mat_tornado_wood.color.set(p.wood);
        if (matByName.mat_tornado_cloud) matByName.mat_tornado_cloud.color.set(p.cloud);
        if (matByName.mat_tornado_eye_halo) matByName.mat_tornado_eye_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_tornado_outer_mask', 0.10, 0.35],
            ['mat_tornado_inner_mask', 0.35, 0.95],
            ['mat_tornado_ribbon_mask', 0.18, 0.55],
            ['mat_tornado_lightning', 1.05, 1.85],
            ['mat_tornado_eye_solid', 0.90, 1.75],
            ['mat_tornado_eye_halo', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const scourGeo = makeLatheProfile([
        [0, 0],
        [L.rScour, 0],
        [L.rScour * 0.96, 0.018 * L.S],
        [L.rScour * 0.55, 0.026 * L.S],
        [L.rFunnelBot * 1.05, 0.014 * L.S],
        [0, 0.012 * L.S]
    ], 24);
    const scourDisc = markNamedPart(makeMesh('vfx_touchdown_scour_disc', scourGeo, matScourBase));
    animGroup.add(scourDisc);
    scourGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.02 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.02 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.9 }
    }));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.cloudY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.55 }
    }));

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.1 }
    }));

    const innerVortexGeo = makeErodedVortexGeo(L.rInnerBot, L.rInnerTop, L.innerH, {
        radialSeg: 20, heightSeg: 10, twistTurns: 1.65, waistPinch: 0.34, vfxFadeEnds: true
    });
    const innerVortex = markNamedPart(makeMesh('vfx_inner_funnel_core', innerVortexGeo, matInnerVortex, false));
    innerVortex.position.set(0, 0.02 * L.S, 0);
    innerVortex.userData.allowFloat = true;
    ringInnerPivot.add(innerVortex);
    innerVortexGeo.dispose();

    const outerVortexGeo = makeErodedVortexGeo(L.rFunnelBot, L.rFunnelTop, L.funnelH, {
        radialSeg: 24, heightSeg: 12, twistTurns: 1.35, waistPinch: 0.42, vfxFadeEnds: true
    });
    const outerVortex = markNamedPart(makeMesh('vfx_outer_vortex_shroud', outerVortexGeo, matOuterVortex, false));
    outerVortex.position.set(0, 0.01 * L.S, 0);
    outerVortex.userData.allowFloat = true;
    ringOuterPivot.add(outerVortex);
    outerVortexGeo.dispose();

    const gustSpecs = [
        { y: 0.06 * L.S, rIn: L.rScour * 0.46, rOut: L.rScour * 0.94, h: 0.18 * L.S, startDeg: 0, wave: 4 },
        { y: 0.78 * L.S, rIn: L.rFunnelBot * 1.45, rOut: L.rFunnelBot * 2.45, h: 0.22 * L.S, startDeg: 120, wave: 3 },
        { y: 1.56 * L.S, rIn: L.rFunnelTop * 0.62, rOut: L.rFunnelTop * 1.02, h: 0.24 * L.S, startDeg: 240, wave: 4 }
    ];
    for (let g = 0; g < gustSpecs.length; g++) {
        const gs = gustSpecs[g];
        const gustGeo = makeShockwaveRingGeo(gs.rIn, gs.rOut, gs.h, {
            radialSeg: 16, ringSeg: 4, waveCount: gs.wave, waveAmp: 0.05 * L.S,
            arcDeg: 118, startDeg: gs.startDeg, vfxFadeEnds: true
        });
        const gustMesh = makeMesh(`vfx_gust_collar_${g + 1}`, gustGeo, matInnerVortex, false);
        gustMesh.position.set(0, gs.y, 0);
        gustMesh.userData.allowFloat = true;
        ringInnerPivot.add(gustMesh);
        gustGeo.dispose();
    }

    for (let r = 0; r < 3; r++) {
        const baseAng = (r / 3) * Math.PI * 2;
        const pts = [];
        const rads = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const ang = baseAng + t * Math.PI * 2.15;
            const rad = (L.rFunnelBot * 1.35 + (L.rFunnelTop * 1.08 - L.rFunnelBot * 1.35) * Math.pow(t, 1.35)) * (1.0 + 0.06 * Math.sin(t * Math.PI * 3));
            const y = 0.08 * L.S + t * (L.funnelH * 0.90);
            pts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
            rads.push((0.028 + 0.042 * Math.sin(t * Math.PI)) * L.S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 20, 6, {
            profile: 'ribbon', aspect: 0.35, openEnded: true, vfxFadeEnds: true, twistDeg: 95
        });
        const ribMesh = makeMesh(`vfx_wind_ribbon_${r + 1}`, ribGeo, matWindRibbon, false);
        ribMesh.userData.allowFloat = true;
        ringOuterPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const cloudSpecs = [
        { ang: 0.15, dist: L.rCloudRing * 0.82, y: 0.08 * L.S, r: 0.44 * L.S, sx: 1.28, sy: 0.62, sz: 1.12, seed: 11 },
        { ang: 1.35, dist: L.rCloudRing * 0.92, y: 0.14 * L.S, r: 0.48 * L.S, sx: 1.32, sy: 0.66, sz: 1.08, seed: 23 },
        { ang: 2.65, dist: L.rCloudRing * 0.78, y: 0.06 * L.S, r: 0.42 * L.S, sx: 1.24, sy: 0.58, sz: 1.15, seed: 37 },
        { ang: 3.95, dist: L.rCloudRing * 0.88, y: 0.11 * L.S, r: 0.46 * L.S, sx: 1.26, sy: 0.64, sz: 1.10, seed: 53 },
        { ang: 5.20, dist: L.rCloudRing * 0.66, y: 0.24 * L.S, r: 0.52 * L.S, sx: 1.36, sy: 0.56, sz: 1.22, seed: 71 }
    ];
    for (let c = 0; c < cloudSpecs.length; c++) {
        const cs = cloudSpecs[c];
        const cGeo = makeSmoothBlob(cs.r, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.3,
            scaleX: cs.sx, scaleY: cs.sy, scaleZ: cs.sz, seed: cs.seed
        });
        const cMesh = makeMesh(`vfx_anvil_cloud_${c + 1}`, cGeo, matCloudAnvil);
        cMesh.position.set(Math.cos(cs.ang) * cs.dist, cs.y, Math.sin(cs.ang) * cs.dist);
        cMesh.rotation.set((rand() - 0.5) * 0.12, cs.ang, (rand() - 0.5) * 0.12);
        cMesh.userData.allowFloat = true;
        rotorPivot.add(cMesh);
        cGeo.dispose();
    }

    const eyeGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 1));
    const eyePair = makeVolumetricShellPair('vfx_eye_core', eyeGeo, matEyeSolid, matEyeHalo, { coreScale: 0.68 });
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(eyePair.group);
    eyeGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * L.S, 0)));
    const plankGeo = makeRoundedBox(0.24 * L.S, 0.036 * L.S, 0.075 * L.S, 0.008 * L.S, 2);
    for (let i = 0; i < L.debrisCount; i++) {
        const u = (i + 0.5) / L.debrisCount;
        const ang = u * Math.PI * 4.0 + (i % 2) * 0.42;
        const hY = (0.18 + u * 1.62) * L.S;
        const orbitR = (L.rFunnelBot * 1.48 + (L.rFunnelTop * 1.02 - L.rFunnelBot * 1.48) * Math.pow(u, 1.22)) + (i % 3) * 0.06 * L.S;
        const isPlank = i % 3 === 1;
        const dMesh = makeMesh(`vfx_debris_shard_${i + 1}`, isPlank ? plankGeo : rockGeo, isPlank ? matDebrisWood : matDebrisRock);
        dMesh.position.set(Math.cos(ang) * orbitR, hY, Math.sin(ang) * orbitR);
        dMesh.rotation.set(0.35 + rand() * 0.9, ang + 0.6, 0.25 + rand() * 0.8);
        dMesh.userData.allowFloat = true;
        ringOuterPivot.add(dMesh);
    }
    rockGeo.dispose();
    plankGeo.dispose();

    if (L.hasLightningArcs) {
        for (let b = 0; b < 3; b++) {
            const angA = (b / 3) * Math.PI * 2 + 0.25;
            const angB = angA + 0.85;
            const pTop = [Math.cos(angA) * L.rFunnelTop * 0.78, L.funnelH * 0.94, Math.sin(angA) * L.rFunnelTop * 0.78];
            const pBot = [Math.cos(angB) * L.rFunnelBot * 1.85, (0.28 + b * 0.22) * L.S, Math.sin(angB) * L.rFunnelBot * 1.85];
            const boltGeo = makeLightningBoltGeo(pTop, pBot, {
                segments: 9, jaggedness: 0.14 * L.S, radius: 0.022 * L.S,
                branches: 1, seed: 101 + b * 29, vfxFadeEnds: true
            });
            const boltMesh = makeMesh(`vfx_lightning_bolt_${b + 1}`, boltGeo, matLightning, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
        for (let a = 0; a < 2; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rCloudRing * 0.72, L.rCloudRing * 1.12, 0.14 * L.S, {
                radialSeg: 14, ringSeg: 3, waveCount: 3, waveAmp: 0.04 * L.S,
                arcDeg: 112, startDeg: a * 180 + 30, vfxFadeEnds: true
            });
            const arcMesh = makeMesh(`vfx_cloud_rim_arc_${a + 1}`, arcGeo, matLightning, false);
            arcMesh.position.set(0, -0.06 * L.S, 0);
            arcMesh.userData.allowFloat = true;
            rotorPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.eyeY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact'],
        provides: 'vfx_trail'
    });
    addAutoCollider(animGroup, { name: 'col_tornado_bounds', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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