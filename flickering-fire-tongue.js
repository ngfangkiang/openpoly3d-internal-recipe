// Asset: flickering_fire_tongue | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 3D flickering fire tongue VFX with charred volcanic hearth backing,
// flipbook-driven sculpted flame tongues, volumetric incandescent heart, and swirling ember vortex.

export const meta = {
    id: 'flickering_fire_tongue',
    name: 'Flickering Fire Tongue',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_flame', 'night_beacon'],
    sceneTags: ['vfx', 'fire', 'flame', 'tongue', 'ember', 'combat', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_blaze', options: ['ember_blaze', 'soul_azure', 'fel_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flameHeight: { type: 'number', group: 'proportion', default: 1.45, min: 0.95, max: 2.05, step: 0.25 },
        radius: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.86, step: 0.14 },
        lickCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasEmberVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Blazing Fire Tongue', values: { colorway: 'ember_blaze', accentColor: '', flameHeight: 1.45, radius: 0.62, lickCount: 5, hasEmberVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Hearth Flame', values: { colorway: 'ember_blaze', accentColor: '', flameHeight: 0.95, radius: 0.44, lickCount: 3, hasEmberVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Fel Inferno', values: { colorway: 'fel_emerald', accentColor: '', flameHeight: 2.05, radius: 0.86, lickCount: 7, hasEmberVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Soulfire Surge', values: { colorway: 'soul_azure', accentColor: '#00E5FF', flameHeight: 1.55, radius: 0.66, lickCount: 5, hasEmberVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Azure Spire', values: { colorway: 'soul_azure', accentColor: '#FF9E2C', flameHeight: 1.80, radius: 0.56, lickCount: 7, hasEmberVortex: false, nightMode: false } }
    },
    relatedAssets: ['molten_lava_geyser', 'ember_magic_circle', 'phoenix_fire_orb', 'volcanic_brazier_flame'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_blaze', 'soul_azure', 'fel_emerald'], 'ember_blaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flameHeight = clamp(options.flameHeight, 0.95, 2.05, 1.45);
    const radius = clamp(options.radius, 0.44, 0.86, 0.62);
    const lickCount = clampInt(options.lickCount, 3, 7, 5);
    const hasEmberVortex = options.hasEmberVortex !== undefined ? Boolean(options.hasEmberVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, flameHeight, radius, lickCount, hasEmberVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ember_blaze: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#7A0019'],
            glow: '#FF7B1C',
            coalGlow: '#FF4D00',
            stone: '#2E292B',
            char: '#1B1819'
        },
        soul_azure: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#181054'],
            glow: '#00D8FF',
            coalGlow: '#2998FF',
            stone: '#28313E',
            char: '#161C26'
        },
        fel_emerald: {
            ramp: ['#F7FFF0', '#B6FF5C', '#1DD15B', '#0B3D1F'],
            glow: '#38E86B',
            coalGlow: '#20B84E',
            stone: '#25332A',
            char: '#151E18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_blaze;
    const glowHex = resolveHex(accentColor, pal.glow);
    const coalHex = resolveHex(accentColor, pal.coalGlow);

    const L = strictLayout({
        H: flameHeight,
        rBase: radius,
        rBacking: radius * 1.12,
        rCollar: radius * 0.84,
        rHeart: radius * 0.34,
        heartH: flameHeight * 0.44,
        heartY: flameHeight * 0.32,
        vortexH: flameHeight * 0.86,
        lickCount,
        hasEmberVortex
    });

    const texFlameMask = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlipbook = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matCharBacking = makeMat('mat_fire_char_backing', 'stone_mineral', {
        color: pal.char, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBasalt = makeMat('mat_fire_basalt', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matCoal = makeMat('mat_fire_coal', 'emissive_core', {
        color: '#2B1612', roughness: 0.62, metalness: 0.04,
        emissive: coalHex, emissiveIntensity: nightMode ? 1.35 : 0.72,
        dayEmissive: coalHex, dayEmissiveIntensity: 0.72, nightEmissive: coalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlameFlipbook = makeMat('mat_fire_tongue_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_fire_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameMask, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_fire_heart_core', 'emissive_core', {
        color: '#FFFDF5', roughness: 0.10, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_fire_heart_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matFlameFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.35]
    });
    registerMaterialEffect(matFlameMask, {
        scrollUV: [0, -1.65],
        pulseHz: 1.9,
        pulseAmpRange: [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_blaze;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.coalGlow);
        if (matByName.mat_fire_char_backing) matByName.mat_fire_char_backing.color.set(p.char);
        if (matByName.mat_fire_basalt) matByName.mat_fire_basalt.color.set(p.stone);
        if (matByName.mat_fire_coal) {
            setDayEmissive(matByName.mat_fire_coal, c, 0.72);
            setNightEmissive(matByName.mat_fire_coal, c, 1.35);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_fire_tongue_flipbook', 0.92, 1.65],
            ['mat_fire_vortex_mask', 0.82, 1.50],
            ['mat_fire_heart_core', 1.05, 1.85],
            ['mat_fire_heart_halo', 0.68, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Charred Volcanic Daylight-Contrast Backing & Hearth Bed
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.96, 0.018],
        [L.rCollar, 0.028],
        [L.rCollar * 0.55, 0.022],
        [0, 0.016]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_scorch_backing', backingGeo, matCharBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.012],
        [L.rCollar * 1.02, 0.012],
        [L.rCollar * 0.92, 0.068],
        [L.rCollar * 0.68, 0.052],
        [0, 0.020]
    ], 14);
    const collarFaceted = bakeConvexEdgeHighlight(makeFaceted(collarGeo));
    const collarMesh = markNamedPart(makeMesh('vfx_hearth_collar', collarFaceted, matBasalt));
    animGroup.add(collarMesh);
    collarFaceted.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rBase * 0.19, 0)));
    const rockCount = 5;
    for (let i = 0; i < rockCount; i++) {
        const ang = (i / rockCount) * Math.PI * 2 + 0.28;
        const rDist = L.rCollar * (0.86 + (i % 2) * 0.12);
        const rock = makeMesh(`vfx_hearth_rock_${i + 1}`, rockGeo, matBasalt);
        const sx = 0.85 + (i % 3) * 0.22;
        const sy = 0.56 + (i % 2) * 0.18;
        const sz = 0.82 + ((i + 1) % 3) * 0.16;
        rock.scale.set(sx, sy, sz);
        rock.position.set(Math.cos(ang) * rDist, L.rBase * 0.055, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const coalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBase * 0.14, 0));
    for (let c = 0; c < 3; c++) {
        const cAng = (c / 3) * Math.PI * 2 + 0.7;
        const coal = makeMesh(`vfx_hearth_coal_${c + 1}`, coalGeo, matCoal);
        coal.scale.set(1.15, 0.52, 0.95);
        coal.position.set(Math.cos(cAng) * L.rBase * 0.34, 0.036, Math.sin(cAng) * L.rBase * 0.34);
        coal.rotation.set(0.12, cAng, -0.08);
        animGroup.add(coal);
    }
    coalGeo.dispose();

    // 2. Inner Flickering Flame Tongues (Counter-Rotating Rotary Core)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.04, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.6 }
    }));

    const primarySpine = [
        [0, 0.0, 0],
        [L.rBase * 0.12, L.H * 0.24, L.rBase * 0.08],
        [-L.rBase * 0.14, L.H * 0.52, L.rBase * 0.10],
        [L.rBase * 0.11, L.H * 0.78, -L.rBase * 0.08],
        [-L.rBase * 0.04, L.H * 0.98, L.rBase * 0.03]
    ];
    const primaryRadii = [L.rBase * 0.46, L.rBase * 0.40, L.rBase * 0.28, L.rBase * 0.14, L.rBase * 0.025];
    const primaryGeo = makeTaperedTube(primarySpine, primaryRadii, 16, 10, {
        profile: 'ribbon', aspect: 0.46, twistDeg: 68, vfxFadeEnds: true, normalHint: [0, 0, 1]
    });
    const primaryTongue = markNamedPart(makeMesh('vfx_primary_fire_tongue', primaryGeo, matFlameFlipbook, false));
    primaryTongue.userData.allowFloat = true;
    ringInnerPivot.add(primaryTongue);
    primaryGeo.dispose();

    const secondarySpine = [
        [0, 0.02, 0],
        [-L.rBase * 0.14, L.H * 0.22, -L.rBase * 0.10],
        [L.rBase * 0.16, L.H * 0.46, -L.rBase * 0.06],
        [-L.rBase * 0.09, L.H * 0.72, L.rBase * 0.11],
        [L.rBase * 0.06, L.H * 0.88, -L.rBase * 0.04]
    ];
    const secondaryRadii = [L.rBase * 0.36, L.rBase * 0.32, L.rBase * 0.22, L.rBase * 0.11, L.rBase * 0.02];
    const secondaryGeo = makeTaperedTube(secondarySpine, secondaryRadii, 14, 8, {
        profile: 'ribbon', aspect: 0.48, twistDeg: -58, vfxFadeEnds: true, normalHint: [1, 0, 0]
    });
    const secondaryTongue = markNamedPart(makeMesh('vfx_secondary_fire_tongue', secondaryGeo, matFlameMask, false));
    secondaryTongue.userData.allowFloat = true;
    ringInnerPivot.add(secondaryTongue);
    secondaryGeo.dispose();

    for (let i = 0; i < L.lickCount; i++) {
        const ang = (i / L.lickCount) * Math.PI * 2 + 0.18;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const tanX = -sinA;
        const tanZ = cosA;
        const hFactor = 0.56 + ((i * 37) % 10) * 0.032;
        const lickH = L.H * hFactor;
        const baseOff = L.rBase * (0.34 + (i % 2) * 0.12);
        const curlAmp = L.rBase * (0.14 + (i % 3) * 0.04);
        const pts = [
            [cosA * baseOff, 0.0, sinA * baseOff],
            [cosA * (baseOff * 1.18) + tanX * curlAmp * 0.45, lickH * 0.30, sinA * (baseOff * 1.18) + tanZ * curlAmp * 0.45],
            [cosA * (baseOff * 0.82) + tanX * curlAmp, lickH * 0.64, sinA * (baseOff * 0.82) + tanZ * curlAmp],
            [cosA * (baseOff * 0.42) + tanX * curlAmp * 0.55, lickH, sinA * (baseOff * 0.42) + tanZ * curlAmp * 0.55]
        ];
        const radii = [L.rBase * 0.24, L.rBase * 0.19, L.rBase * 0.11, L.rBase * 0.018];
        const lickGeo = makeTaperedTube(pts, radii, 12, 8, {
            profile: 'ribbon', aspect: 0.42, twistDeg: (i % 2 === 0 ? 42 : -42), vfxFadeEnds: true, normalHint: [cosA, 0, sinA]
        });
        const lickMat = i % 2 === 0 ? matFlameFlipbook : matFlameMask;
        const lickMesh = makeMesh(`vfx_flame_lick_${i + 1}`, lickGeo, lickMat, false);
        lickMesh.userData.allowFloat = true;
        ringInnerPivot.add(lickMesh);
        lickGeo.dispose();
    }

    // 3. Incandescent Volumetric Flame Heart & Rising Ember Motes (Y-Bobbing Pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.heartY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.4 }
    }));

    const heartGeo = makeLatheProfile([
        [0, -L.heartH * 0.42],
        [L.rHeart * 0.74, -L.heartH * 0.34],
        [L.rHeart, -L.heartH * 0.08],
        [L.rHeart * 0.84, L.heartH * 0.18],
        [L.rHeart * 0.40, L.heartH * 0.44],
        [0, L.heartH * 0.64]
    ], 16);
    const heartPair = makeVolumetricShellPair('vfx_flame_heart', heartGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    heartPair.coreMesh.userData.allowFloat = true;
    heartPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(heartPair.group);
    heartGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBase * 0.068, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.5;
        const mote = makeMesh(`vfx_rising_ember_${m + 1}`, emberGeo, matCoreSolid, false);
        mote.scale.set(0.75, 1.45, 0.75);
        mote.position.set(
            Math.cos(ma) * L.rBase * (0.48 + (m % 2) * 0.16),
            (0.14 + m * 0.16) * L.H - L.heartY * 0.45,
            Math.sin(ma) * L.rBase * (0.48 + (m % 2) * 0.16)
        );
        mote.rotation.set(0.22, ma, -0.18);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    emberGeo.dispose();

    // 4. Outer Swirling Heat-Flare Crown & Optional Ember Vortex Sheath
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.05, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.1 }
    }));

    for (let a = 0; a < 3; a++) {
        const flareGeo = makeShockwaveRingGeo(L.rBase * 0.56, L.rBase * 0.94, L.H * 0.16, {
            arcDeg: 102, startDeg: a * 120 + 14, waveCount: 3, waveAmp: 0.24
        });
        const flareMesh = makeMesh(`vfx_heat_flare_arc_${a + 1}`, flareGeo, matFlameMask, false);
        flareMesh.userData.allowFloat = true;
        ringOuterPivot.add(flareMesh);
        flareGeo.dispose();
    }

    if (L.hasEmberVortex) {
        const vortexGeo = makeErodedVortexGeo(L.rBase * 0.52, L.rBase * 0.78, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.34
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_ember_vortex', vortexGeo, matFlameMask, false));
        vortexMesh.position.set(0, 0.04, 0);
        vortexMesh.userData.allowFloat = true;
        ringOuterPivot.add(vortexMesh);
        vortexGeo.dispose();

        const cinderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBase * 0.095, 0)));
        for (let k = 0; k < 3; k++) {
            const ka = (k / 3) * Math.PI * 2 + 0.9;
            const cinder = makeMesh(`vfx_floating_cinder_${k + 1}`, cinderGeo, matBasalt);
            cinder.scale.set(0.85, 1.25, 0.65);
            cinder.position.set(
                Math.cos(ka) * L.rBase * 0.74,
                L.H * (0.34 + k * 0.18),
                Math.sin(ka) * L.rBase * 0.74
            );
            cinder.rotation.set(0.35 + k * 0.2, ka, -0.25);
            cinder.userData.allowFloat = true;
            ringOuterPivot.add(cinder);
        }
        cinderGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.heartY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_fire_tongue_bounds', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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