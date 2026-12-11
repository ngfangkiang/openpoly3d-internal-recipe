// Asset: translucent_energy_dome | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Translucent geodesic energy dome with counter-rotating MASK glyph bands, grounded emitter pylons & apex harmonic crown.
export const meta = {
    id: 'translucent_energy_dome',
    name: 'Translucent Energy Dome',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['energy_barrier', 'rotary_vfx', 'night_beacon'],
    sceneTags: ['vfx', 'dome', 'shield', 'energy', 'forcefield', 'scifi', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'solar_barrier', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.1, min: 0.8, max: 1.4, step: 0.15 },
        emitterCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHarmonicCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aegis Cyan Dome', values: { colorway: 'aegis_cyan', accentColor: '', radius: 1.1, emitterCount: 6, hasHarmonicCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Field Barrier', values: { colorway: 'solar_barrier', accentColor: '', radius: 0.8, emitterCount: 4, hasHarmonicCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Void Citadel Dome', values: { colorway: 'void_amethyst', accentColor: '', radius: 1.4, emitterCount: 8, hasHarmonicCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Overcharge Surge', values: { colorway: 'aegis_cyan', accentColor: '#00E5FF', radius: 1.25, emitterCount: 6, hasHarmonicCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Top Solar Ring', values: { colorway: 'solar_barrier', accentColor: '#FF9E2C', radius: 1.25, emitterCount: 8, hasHarmonicCrown: false, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'cyber_holo_beacon', 'plasma_shield_emitter', 'tactical_sensor_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'solar_barrier', 'void_amethyst'], 'aegis_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.4, 1.1);
    const emitterCount = clampInt(options.emitterCount, 4, 8, 6);
    const hasHarmonicCrown = options.hasHarmonicCrown !== undefined ? Boolean(options.hasHarmonicCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, emitterCount, hasHarmonicCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aegis_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0099FF', '#12224A'],
            glow: '#00E5FF', domeTint: '#7CEEFF', housing: '#3B4659', trim: '#B8C4D0', backing: '#181E28'
        },
        solar_barrier: {
            ramp: ['#FFFFFF', '#FFF1A8', '#FF9E2C', '#5C2C08'],
            glow: '#FF9E2C', domeTint: '#FFD27D', housing: '#4A4138', trim: '#D4A24C', backing: '#1F1B16'
        },
        void_amethyst: {
            ramp: ['#FFF0FF', '#E29EFF', '#9B3BFF', '#240B42'],
            glow: '#D26BFF', domeTint: '#D8A6FF', housing: '#39324A', trim: '#B8B4CC', backing: '#191524'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rDome: radius,
        domeBaseY: 0.042 * radius,
        rBaseOuter: radius * 1.09,
        rBaseInner: radius * 0.42,
        baseH: 0.052 * radius,
        rEmitterRing: radius * 1.01,
        emitterW: 0.17 * radius,
        emitterH: 0.24 * radius,
        emitterD: 0.21 * radius,
        rGlyphInner: radius * 0.84,
        rGlyphOuter: radius * 0.96,
        rCore: 0.18 * radius,
        coreY: 0.46 * radius,
        rCrown: 0.34 * radius,
        apexY: radius * 1.03,
        emitterCount,
        hasHarmonicCrown
    });

    const texCaustic = makeVfxAlphaGradient('voronoi_caustics', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArc = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_dome_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matHousing = makeMat('mat_dome_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_dome_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCoreSolid = makeMat('mat_dome_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_dome_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_dome_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_dome_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matDomeBlend = makeMat('mat_dome_shell_blend', 'glass_clear', {
        color: pal.domeTint, map: texCaustic,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
        roughness: 0.10, metalness: 0.12, clearcoat: 0.85, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.50,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.50, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPadDecal = makeCanvasDecal('mat_dome_center_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E28';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
            ctx.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHIELD', cx, cy - 10, w * 0.46);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ACTIVE', cx, cy + 16, w * 0.46);
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const baseFx = roleProfile.materialEffects || { scrollUV: [0.25, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.3] };
    registerMaterialEffect(matDomeBlend, { scrollUV: [0.06, -0.14], pulseHz: baseFx.pulseHz, pulseAmpRange: [0.78, 1.24] });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: baseFx.pulseHz * 1.1, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matArcMask, { scrollUV: [0, -1.6], pulseHz: 2.2, pulseAmpRange: [0.70, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_backing) matByName.mat_dome_backing.color.set(p.backing);
        if (matByName.mat_dome_housing) matByName.mat_dome_housing.color.set(p.housing);
        if (matByName.mat_dome_hardware) matByName.mat_dome_hardware.color.set(p.trim);
        if (matByName.mat_dome_shell_blend) matByName.mat_dome_shell_blend.color.set(p.domeTint);
        for (const [mName, dInt, nInt] of [
            ['mat_dome_core_solid', 0.90, 1.75],
            ['mat_dome_rune_mask', 0.78, 1.55],
            ['mat_dome_glyph_mask', 0.82, 1.60],
            ['mat_dome_arc_mask', 0.85, 1.65],
            ['mat_dome_shell_blend', 0.50, 1.15],
            ['mat_dome_center_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth & Center Pad (Grounded at y = 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseOuter, 0],
        [L.rBaseOuter, L.baseH * 0.55],
        [L.rBaseOuter * 0.96, L.baseH],
        [L.rBaseInner * 1.12, L.baseH],
        [L.rBaseInner, L.baseH * 0.65],
        [0, L.baseH * 0.65]
    ], lodSeg(32, 18));
    const plinthMesh = markNamedPart(makeMesh('dome_base_plinth', plinthGeo, matBacking));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, L.baseH * 0.55],
        [L.rDome * 1.035, L.baseH * 0.55],
        [L.rDome * 1.035, L.baseH * 1.38],
        [L.rDome * 0.975, L.baseH * 1.48],
        [L.rDome * 0.94, L.baseH * 1.05],
        [0, L.baseH * 0.95]
    ], lodSeg(32, 18));
    const bezelMesh = markNamedPart(makeMesh('dome_bezel_collar', bezelGeo, matHardware));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const centerPadGeo = makeLatheProfile([
        [0, L.baseH * 0.5],
        [L.rBaseInner * 0.92, L.baseH * 0.5],
        [L.rBaseInner * 0.92, L.baseH * 1.55],
        [L.rBaseInner * 0.84, L.baseH * 1.72],
        [0, L.baseH * 1.72]
    ], lodSeg(24, 14));
    const centerPad = markNamedPart(makeMesh('dome_center_pad', centerPadGeo, matHousing));
    animGroup.add(centerPad);
    centerPadGeo.dispose();

    const padDiam = L.rBaseInner * 1.54;
    mountSurfaceDecal('dome_status_decal', centerPad, matPadDecal, [padDiam, padDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Perimeter Emitter Pylons & Structural Meridian Ribs
    const emitterBodyGeo = makeRoundedBox(L.emitterW, L.emitterH, L.emitterD, 0.028 * L.rDome, { smoothness: 2.35, taper: 0.82 });
    const clampGeo = makeRoundedBox(L.emitterW * 1.16, L.emitterH * 0.24, L.emitterD * 0.72, 0.016 * L.rDome, { smoothness: 2.2 });
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rDome, 0)));

    for (let i = 0; i < L.emitterCount; i++) {
        const ang = (i / L.emitterCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const housing = makeMesh(`dome_emitter_housing_${i + 1}`, emitterBodyGeo, matHousing);
        housing.position.set(cosA * L.rEmitterRing, L.baseH * 0.45 + L.emitterH * 0.5, sinA * L.rEmitterRing);
        housing.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(housing);

        const clampMesh = makeMesh(`dome_emitter_clamp_${i + 1}`, clampGeo, matHardware);
        clampMesh.position.set(cosA * L.rEmitterRing, L.baseH * 0.55 + L.emitterH * 0.26, sinA * L.rEmitterRing);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);

        const lens = makeMesh(`dome_emitter_lens_${i + 1}`, lensGeo, matCoreSolid, false);
        lens.position.set(cosA * (L.rEmitterRing - L.emitterD * 0.34), L.baseH * 0.45 + L.emitterH * 0.74, sinA * (L.rEmitterRing - L.emitterD * 0.34));
        lens.rotation.y = -ang;
        animGroup.add(lens);

        const maxElev = L.hasHarmonicCrown ? Math.PI * 0.43 : Math.PI * 0.34;
        const ribPts = [];
        const ribRadii = [];
        const steps = 6;
        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const elev = 0.04 + t * (maxElev - 0.04);
            const rCur = (L.rDome * 1.015) * Math.cos(elev);
            const yCur = L.domeBaseY + (L.rDome * 1.015) * Math.sin(elev);
            ribPts.push([cosA * rCur, yCur, sinA * rCur]);
            ribRadii.push((0.024 - t * 0.012) * L.rDome);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', capEnds: true });
        const ribMesh = makeMesh(`dome_meridian_rib_${i + 1}`, ribGeo, matHardware);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }
    emitterBodyGeo.dispose();
    clampGeo.dispose();
    lensGeo.dispose();

    // 3. Counter-Rotating Ground Rune Ring & Equatorial Glyph Arcs (MASK Cutout = Zero Z-Sort Flicker)
    const spinBase = roleProfile.idleMotion?.spinRpm || 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const runeDiscGeo = new THREE.RingGeometry(L.rBaseInner * 1.02, L.rDome * 0.93, lodSeg(32, 20));
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('dome_ground_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.domeBaseY + L.rDome * 0.24, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -spinBase * 1.45, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.75 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rGlyphInner, L.rGlyphOuter, 0.14 * L.rDome, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, radialSeg: lodSeg(18, 12)
        });
        const arcMesh = makeMesh(`dome_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 4. Floating Central Energy Core (`float_pivot -> core_pivot`)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.85 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreCrystal = markNamedPart(makeMesh('dome_core_crystal', coreCrystalGeo, matCoreSolid, false));
    coreCrystal.scale.set(0.85, 1.32, 0.85);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const gyroRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.018 * L.rDome, 8, lodSeg(24, 14));
    const gyroA = makeMesh('dome_core_ring_1', gyroRingGeo, matHardware);
    gyroA.rotation.set(Math.PI * 0.34, 0, 0.28);
    gyroA.userData.allowFloat = true;
    corePivot.add(gyroA);

    const gyroB = makeMesh('dome_core_ring_2', gyroRingGeo, matHardware);
    gyroB.rotation.set(-Math.PI * 0.32, Math.PI * 0.45, -0.25);
    gyroB.userData.allowFloat = true;
    corePivot.add(gyroB);
    gyroRingGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rDome, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`dome_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 2.05, (m % 2 === 0 ? 0.11 : -0.11) * L.rDome, Math.sin(ma) * L.rCore * 2.05);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Upper Harmonic Crown & Branched Arc Filaments (Structure Knob)
    if (L.hasHarmonicCrown) {
        const crownPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.apexY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const apexHubGeo = makeLatheProfile([
            [0, -0.055 * L.rDome],
            [L.rCrown * 0.62, -0.04 * L.rDome],
            [L.rCrown * 0.72, 0.01 * L.rDome],
            [L.rCrown * 0.56, 0.065 * L.rDome],
            [0, 0.075 * L.rDome]
        ], lodSeg(20, 12));
        const apexHub = markNamedPart(makeMesh('dome_apex_hub', apexHubGeo, matHousing));
        apexHub.userData.allowFloat = true;
        crownPivot.add(apexHub);
        apexHubGeo.dispose();

        const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078 * L.rDome, 0)));
        const apexGem = makeMesh('dome_apex_crystal', apexGemGeo, matCoreSolid, false);
        apexGem.position.set(0, 0.12 * L.rDome, 0);
        apexGem.scale.set(0.85, 1.35, 0.85);
        apexGem.userData.allowFloat = true;
        crownPivot.add(apexGem);
        apexGemGeo.dispose();

        for (let c = 0; c < 3; c++) {
            const cArcGeo = makeShockwaveRingGeo(L.rCrown * 0.92, L.rCrown * 1.18, 0.08 * L.rDome, {
                arcDeg: 96, startDeg: c * 120, waveCount: 2, radialSeg: lodSeg(14, 10)
            });
            const cArc = makeMesh(`dome_crown_arc_${c + 1}`, cArcGeo, matGlyphMask, false);
            cArc.position.set(0, -0.02 * L.rDome, 0);
            cArc.userData.allowFloat = true;
            crownPivot.add(cArc);
            cArcGeo.dispose();
        }

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.25;
            const pStart = [Math.cos(ba) * L.rDome * 0.78, L.domeBaseY + L.rDome * 0.28, Math.sin(ba) * L.rDome * 0.78];
            const pEnd = [Math.cos(ba) * L.rCrown * 0.52, L.apexY - 0.04 * L.rDome, Math.sin(ba) * L.rCrown * 0.52];
            const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
                segments: 8, jaggedness: 0.055 * L.rDome, radius: 0.013 * L.rDome, branches: 1, seed: 31 + b * 17
            });
            const boltMesh = makeMesh(`dome_lightning_arc_${b + 1}`, boltGeo, matArcMask, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 6. Single Translucent Outer Energy Dome Shell (Strict Single-BLEND glTF Zero-Sort-Flicker Cap)
    const domeGeo = new THREE.SphereGeometry(L.rDome, lodSeg(30, 18), lodSeg(16, 10), 0, Math.PI * 2, 0, Math.PI * 0.5);
    const domeShell = markNamedPart(makeMesh('dome_translucent_shell', domeGeo, matDomeBlend, false));
    domeShell.position.set(0, L.domeBaseY, 0);
    domeShell.userData.allowFloat = true;
    animGroup.add(domeShell);
    domeGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_energy_dome', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}