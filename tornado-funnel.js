// Asset: tornado_funnel | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Sculptural tornado vortex with counter-rotating MASK wind sheaths, orbiting debris, and optional anvil storm cloud.

export const meta = {
    id: 'tornado_funnel',
    name: 'Tornado Funnel',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['weather_vfx', 'rotary_vortex', 'environmental_hazard'],
    sceneTags: ['vfx', 'weather', 'tornado', 'vortex', 'storm', 'wind', 'cyclone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_slate', options: ['storm_slate', 'dust_devil', 'tempest_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.9, min: 0.65, max: 1.15, step: 0.1 },
        funnelHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.5, step: 0.15 },
        debrisCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasStormCloud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Supercell Twister',
            values: { colorway: 'storm_slate', accentColor: '', radius: 0.9, funnelHeight: 2.1, debrisCount: 8, hasStormCloud: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Dust Devil',
            values: { colorway: 'dust_devil', accentColor: '', radius: 0.65, funnelHeight: 1.6, debrisCount: 4, hasStormCloud: false, nightMode: false }
        },
        grand_max: {
            label: 'EF5 Grand Cyclone',
            values: { colorway: 'storm_slate', accentColor: '', radius: 1.15, funnelHeight: 2.5, debrisCount: 12, hasStormCloud: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Tempest Surge',
            values: { colorway: 'tempest_arcane', accentColor: '#00E5FF', radius: 0.95, funnelHeight: 2.2, debrisCount: 10, hasStormCloud: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Sandspout',
            values: { colorway: 'dust_devil', accentColor: '#FF9E2C', radius: 1.05, funnelHeight: 1.75, debrisCount: 10, hasStormCloud: false, nightMode: false }
        }
    },
    relatedAssets: ['storm_anvil_cloud', 'lightning_strike_pillar', 'wind_gust_ribbons', 'rain_squall_sheet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_slate', 'dust_devil', 'tempest_arcane'], 'storm_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.15, 0.9);
    const funnelHeight = clamp(options.funnelHeight, 1.6, 2.5, 2.1);
    const debrisCount = clampInt(options.debrisCount, 4, 12, 8);
    const hasStormCloud = options.hasStormCloud !== undefined ? Boolean(options.hasStormCloud) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, funnelHeight, debrisCount, hasStormCloud, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_slate: {
            funnelRamp: ['#E8EFF5', '#9EB0C2', '#526273', '#222B36'],
            ribbonRamp: ['#F5FAFF', '#B7CADB', '#687C91', '#2B3542'],
            coreBody: '#5D6C7C',
            dustCollar: '#7A746C',
            cloud: '#3A4350',
            backing: '#25282E',
            rock: '#5E636B',
            wood: '#8A5D36',
            metal: '#8A98A8',
            glow: '#7CE4FF',
            funnelDayEmissive: 0.04,
            funnelNightEmissive: 0.22
        },
        dust_devil: {
            funnelRamp: ['#FFF0D4', '#E2B97F', '#B67B43', '#5C3718'],
            ribbonRamp: ['#FFF6E5', '#E8C58E', '#C48A4E', '#6B421E'],
            coreBody: '#C48F56',
            dustCollar: '#D4A872',
            cloud: '#8C6A4A',
            backing: '#4A3623',
            rock: '#8C6D52',
            wood: '#7A5230',
            metal: '#B89358',
            glow: '#FF9E2C',
            funnelDayEmissive: 0.03,
            funnelNightEmissive: 0.18
        },
        tempest_arcane: {
            funnelRamp: ['#E6FBFF', '#7CD6F5', '#3B4D9B', '#18143B'],
            ribbonRamp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#1A0B4E'],
            coreBody: '#3A4478',
            dustCollar: '#4B4A6E',
            cloud: '#24274A',
            backing: '#181A2B',
            rock: '#3C4059',
            wood: '#5E4B63',
            metal: '#9BB0D4',
            glow: '#00E5FF',
            funnelDayEmissive: 0.12,
            funnelNightEmissive: 0.36
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius * 0.42,
        rWaist: radius * 0.26,
        rTop: radius * 0.88,
        rCrater: radius * 0.62,
        rCloud: radius * 1.02,
        rEye: radius * 0.20,
        vortexH: funnelHeight,
        cloudY: funnelHeight * 0.96,
        eyeY: funnelHeight * 0.72,
        scaleFactor: radius / 0.9
    });

    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.funnelRamp });
    const texRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ribbonRamp });

    const matBacking = makeMat('mat_tornado_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.92, metalness: 0.02, aoMode: 'cool'
    });
    const matCoreBody = makeMat('mat_tornado_core_body', 'primary_surface', {
        color: pal.coreBody, roughness: 0.72, metalness: 0.02, aoMode: 'cool', aoBottom: 0.68, aoTop: 1.02
    });
    const matDust = makeMat('mat_tornado_dust', 'secondary_trim', {
        color: pal.dustCollar, roughness: 0.86, metalness: 0.0, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matCloud = makeMat('mat_tornado_cloud', 'primary_surface', {
        color: pal.cloud, roughness: 0.90, metalness: 0.0, aoMode: 'cool', aoBottom: 0.56, aoTop: 1.06
    });
    const matRock = makeMat('mat_debris_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04
    });
    const matWood = makeMat('mat_debris_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_debris_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54
    });
    const matVortexMask = makeMat('mat_tornado_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.45, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? pal.funnelNightEmissive : pal.funnelDayEmissive,
        dayEmissive: glowHex, dayEmissiveIntensity: pal.funnelDayEmissive,
        nightEmissive: glowHex, nightEmissiveIntensity: pal.funnelNightEmissive,
        nightUseAccent: true
    });
    const matWindRibbonMask = makeMat('mat_tornado_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.36, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? pal.funnelNightEmissive * 1.2 : pal.funnelDayEmissive,
        dayEmissive: glowHex, dayEmissiveIntensity: pal.funnelDayEmissive,
        nightEmissive: glowHex, nightEmissiveIntensity: pal.funnelNightEmissive * 1.2,
        nightUseAccent: true
    });
    const matGustStreak = makeMat('mat_tornado_gust_streak', 'secondary_trim', {
        color: pal.ribbonRamp[1], roughness: 0.38, metalness: 0.02,
        vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matLightning = makeMat('mat_tornado_lightning', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.04,
        vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matEyeSolid = makeMat('mat_tornado_eye_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matEyeHalo = makeMat('mat_tornado_eye_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const fxScroll = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0.42, -1.65];
    registerMaterialEffect(matVortexMask, { scrollUV: [0.45, fxScroll[1] || -1.65], pulseHz: 1.4, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matWindRibbonMask, { scrollUV: [-0.55, -1.35], pulseHz: 1.9, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matLightning, { pulseHz: 3.4, pulseAmpRange: [0.45, 1.65] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tornado_backing) matByName.mat_tornado_backing.color.set(p.backing);
        if (matByName.mat_tornado_core_body) matByName.mat_tornado_core_body.color.set(p.coreBody);
        if (matByName.mat_tornado_dust) matByName.mat_tornado_dust.color.set(p.dustCollar);
        if (matByName.mat_tornado_cloud) matByName.mat_tornado_cloud.color.set(p.cloud);
        if (matByName.mat_debris_rock) matByName.mat_debris_rock.color.set(p.rock);
        if (matByName.mat_debris_wood) matByName.mat_debris_wood.color.set(p.wood);
        if (matByName.mat_debris_metal) matByName.mat_debris_metal.color.set(p.metal);
        if (matByName.mat_tornado_gust_streak) matByName.mat_tornado_gust_streak.color.set(p.ribbonRamp[1]);
        if (matByName.mat_tornado_eye_halo) matByName.mat_tornado_eye_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_tornado_vortex_mask', p.funnelDayEmissive, p.funnelNightEmissive],
            ['mat_tornado_ribbon_mask', p.funnelDayEmissive, p.funnelNightEmissive * 1.2],
            ['mat_tornado_gust_streak', 0.08, 0.55],
            ['mat_tornado_lightning', 0.95, 1.85],
            ['mat_tornado_eye_solid', 0.85, 1.75],
            ['mat_tornado_eye_halo', 0.55, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Ground Impact Crater & Daylight Contrast Backing (watertight lathe)
    const craterGeo = makeLatheProfile([
        [0, 0],
        [L.rCrater * 1.18, 0],
        [L.rCrater * 1.12, 0.022],
        [L.rCrater * 0.84, 0.036],
        [L.rCrater * 0.55, 0.018],
        [0, 0.012]
    ], 24);
    const craterMesh = markNamedPart(makeMesh('vfx_ground_crater_backing', craterGeo, matBacking));
    animGroup.add(craterMesh);
    craterGeo.dispose();

    // 2. Inner Fast-Spinning Funnel Core Pivot
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.015, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreProfile = [
        [0, 0.0],
        [L.rBase * 0.56, 0.0],
        [L.rWaist * 0.72, L.vortexH * 0.14],
        [L.rWaist * 0.82, L.vortexH * 0.32],
        [L.rBase * 0.96, L.vortexH * 0.54],
        [L.rTop * 0.58, L.vortexH * 0.76],
        [L.rTop * 0.76, L.vortexH * 0.92],
        [L.rTop * 0.64, L.vortexH * 0.98],
        [0, L.vortexH * 0.99]
    ];
    const coreColGeo = makeLatheProfile(coreProfile, 20);
    const coreColMesh = markNamedPart(makeMesh('tornado_inner_column', coreColGeo, matCoreBody));
    ringInnerPivot.add(coreColMesh);
    coreColGeo.dispose();

    const mainVortexGeo = makeErodedVortexGeo(L.rBase * 0.72, L.rTop * 0.96, L.vortexH * 0.98, {
        radialSeg: 24, heightSeg: 10, twistTurns: 1.55, waistPinch: 0.36
    });
    const mainVortexMesh = markNamedPart(makeMesh('tornado_primary_vortex', mainVortexGeo, matVortexMask, false));
    mainVortexMesh.position.set(0, 0.02, 0);
    mainVortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(mainVortexMesh);
    mainVortexGeo.dispose();

    // 3. Outer Counter-Rotating Wind Sheath, Dust Collar & Orbiting Debris Pivot
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.02, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.75 }
    }));

    const outerVortexGeo = makeErodedVortexGeo(L.rBase * 0.98, L.rTop * 1.12, L.vortexH * 0.86, {
        radialSeg: 20, heightSeg: 8, twistTurns: -1.15, waistPinch: 0.44
    });
    const outerVortexMesh = markNamedPart(makeMesh('tornado_outer_sheath', outerVortexGeo, matWindRibbonMask, false));
    outerVortexMesh.position.set(0, 0.06, 0);
    outerVortexMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerVortexMesh);
    outerVortexGeo.dispose();

    // Sector-split crowned ground wind-shear arcs (zero 360° centroid overlap)
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rCrater * 0.72, L.rCrater * 1.24, 0.22 * L.scaleFactor, {
            radialSeg: 14, ringSeg: 4, arcDeg: 108, startDeg: a * 120 + 10, waveCount: 3, waveAmp: 0.18
        });
        const arcMesh = makeMesh(`tornado_base_shear_arc_${a + 1}`, arcGeo, matWindRibbonMask, false);
        arcMesh.position.set(0, 0.015, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // Chunky sculpted ground dust puffs embedded at touchdown collar
    for (let d = 0; d < 6; d++) {
        const ang = (d / 6) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const rPuff = (0.14 + rand() * 0.05) * L.scaleFactor;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.16, freq: 2.3,
            scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 31 + d * 17
        });
        const puff = makeMesh(`tornado_dust_puff_${d + 1}`, puffGeo, matDust);
        const dist = L.rCrater * (0.72 + (d % 2) * 0.18);
        puff.position.set(Math.cos(ang) * dist, rPuff * 0.52, Math.sin(ang) * dist);
        puff.rotation.set((rand() - 0.5) * 0.2, ang, (rand() - 0.5) * 0.2);
        ringOuterPivot.add(puff);
        puffGeo.dispose();
    }

    // Orbiting 3D Debris Field (rocks, timber planks, sheet metal shards)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * L.scaleFactor, 0)));
    const plankGeo = makeRoundedBox(0.24 * L.scaleFactor, 0.032 * L.scaleFactor, 0.082 * L.scaleFactor, 0.008 * L.scaleFactor, 2, 2.2);
    const metalGeo = makeRoundedBox(0.16 * L.scaleFactor, 0.018 * L.scaleFactor, 0.13 * L.scaleFactor, 0.005 * L.scaleFactor, 2, 2.1);

    for (let i = 0; i < debrisCount; i++) {
        const tH = 0.14 + (i / Math.max(1, debrisCount - 1)) * 0.72;
        const ang = i * 2.39996 + 0.4;
        const funnelR = L.rBase + (L.rTop - L.rBase) * Math.pow(tH, 1.35);
        const orbitR = funnelR * (1.16 + (i % 3) * 0.12);
        const yPos = tH * L.vortexH;
        const kind = i % 3;
        const geo = kind === 0 ? rockGeo : (kind === 1 ? plankGeo : metalGeo);
        const mat = kind === 0 ? matRock : (kind === 1 ? matWood : matMetal);
        const deb = makeMesh(`tornado_debris_${i + 1}`, geo, mat);
        deb.position.set(Math.cos(ang) * orbitR, yPos, Math.sin(ang) * orbitR);
        deb.rotation.set(0.35 + (rand() - 0.5) * 0.9, -ang + 0.4, (rand() - 0.5) * 0.8);
        deb.userData.allowFloat = true;
        ringOuterPivot.add(deb);
    }
    rockGeo.dispose();
    plankGeo.dispose();
    metalGeo.dispose();

    // 4. Mid-Speed Sculpted 3D Wind Gust Ribbons Pivot
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0.05, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let g = 0; g < 3; g++) {
        const baseAng = (g / 3) * Math.PI * 2;
        const pts = [];
        const radii = [];
        const steps = 10;
        for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const yU = 0.08 + u * 0.78;
            const theta = baseAng + u * Math.PI * 2.15;
            const rEnv = (L.rBase + (L.rTop - L.rBase) * Math.pow(yU, 1.28)) * (1.14 + Math.sin(u * Math.PI) * 0.14);
            pts.push([Math.cos(theta) * rEnv, yU * L.vortexH, Math.sin(theta) * rEnv]);
            radii.push((0.014 + Math.sin(u * Math.PI) * 0.042) * L.scaleFactor);
        }
        const gustGeo = makeTaperedTube(pts, radii, 20, 6, {
            profile: 'ribbon', aspect: 0.32, vfxFadeEnds: true, normalHint: [0, 1, 0]
        });
        const gustMesh = markNamedPart(makeMesh(`tornado_wind_gust_${g + 1}`, gustGeo, matGustStreak, false));
        gustMesh.userData.allowFloat = true;
        rotorPivot.add(gustMesh);
        gustGeo.dispose();
    }

    // 5. Floating Upper Storm Core & Optional Anvil Storm Cloud Crown
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.65 }
    }));

    // Single Volumetric Shell Pair (strictly 1 BLEND halo in entire asset)
    const eyeGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 1));
    const eyePair = makeVolumetricShellPair('vfx_storm_eye_core', eyeGeo, matEyeSolid, matEyeHalo, { coreScale: 0.70 });
    eyePair.coreMesh.userData.allowFloat = true;
    eyePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(eyePair.group);
    eyeGeo.dispose();

    if (hasStormCloud) {
        const cloudRelY = L.cloudY - L.eyeY;
        const lobeSpecs = [
            { pos: [0, cloudRelY + 0.12 * L.scaleFactor, 0], r: L.rCloud * 0.62, sx: 1.45, sy: 0.58, sz: 1.35, seed: 101 },
            { pos: [L.rCloud * 0.56, cloudRelY + 0.04 * L.scaleFactor, L.rCloud * 0.24], r: L.rCloud * 0.46, sx: 1.25, sy: 0.66, sz: 1.15, seed: 137 },
            { pos: [-L.rCloud * 0.52, cloudRelY + 0.08 * L.scaleFactor, L.rCloud * 0.30], r: L.rCloud * 0.48, sx: 1.20, sy: 0.70, sz: 1.18, seed: 173 },
            { pos: [-L.rCloud * 0.36, cloudRelY + 0.02 * L.scaleFactor, -L.rCloud * 0.50], r: L.rCloud * 0.44, sx: 1.32, sy: 0.62, sz: 1.15, seed: 211 },
            { pos: [L.rCloud * 0.42, cloudRelY + 0.16 * L.scaleFactor, -L.rCloud * 0.42], r: L.rCloud * 0.50, sx: 1.18, sy: 0.74, sz: 1.22, seed: 251 }
        ];
        for (let c = 0; c < lobeSpecs.length; c++) {
            const lb = lobeSpecs[c];
            const lobeGeo = makeSmoothBlob(lb.r, {
                wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.2,
                scaleX: lb.sx, scaleY: lb.sy, scaleZ: lb.sz, seed: lb.seed
            });
            const lobeMesh = markNamedPart(makeMesh(`tornado_storm_cloud_${c + 1}`, lobeGeo, matCloud));
            lobeMesh.position.set(lb.pos[0], lb.pos[1], lb.pos[2]);
            lobeMesh.userData.allowFloat = true;
            floatPivot.add(lobeMesh);
            lobeGeo.dispose();
        }

        // Branched 3D Lightning Bolts arcing from cloud belly around upper funnel
        const boltPairs = [
            {
                a: [L.rTop * 0.78, cloudRelY - 0.08 * L.scaleFactor, L.rTop * 0.36],
                b: [L.rTop * 0.52, -0.34 * L.scaleFactor, L.rTop * 0.46],
                seed: 401
            },
            {
                a: [-L.rTop * 0.72, cloudRelY - 0.06 * L.scaleFactor, -L.rTop * 0.42],
                b: [-L.rTop * 0.48, -0.28 * L.scaleFactor, -L.rTop * 0.38],
                seed: 457
            },
            {
                a: [L.rTop * 0.24, cloudRelY - 0.05 * L.scaleFactor, -L.rTop * 0.80],
                b: [L.rTop * 0.38, -0.22 * L.scaleFactor, -L.rTop * 0.44],
                seed: 509
            }
        ];
        for (let b = 0; b < boltPairs.length; b++) {
            const bp = boltPairs[b];
            const boltGeo = makeLightningBoltGeo(bp.a, bp.b, {
                segments: 7, jaggedness: 0.14 * L.scaleFactor, radius: 0.022 * L.scaleFactor, branches: 2, seed: bp.seed
            });
            const boltMesh = markNamedPart(makeMesh(`tornado_lightning_arc_${b + 1}`, boltGeo, matLightning, false));
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.eyeY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_tornado_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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