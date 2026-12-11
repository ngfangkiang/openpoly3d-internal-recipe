// Asset: flying_cloth_ribbon | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted billowing celestial silk ribbons orbiting a daylight-contrasted brass & jade knot hub
// Zero-sort-pop glTF MASK wind-glyph arcs + single volumetric pearl core + pure-data idleMotion

export const meta = {
    id: 'flying_cloth_ribbon',
    name: 'Flying Cloth Ribbon',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_vfx', 'rotary_ribbon', 'night_beacon'],
    sceneTags: ['vfx', 'ribbon', 'cloth', 'silk', 'wind', 'celestial', 'fantasy', 'magic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_crimson', options: ['celestial_crimson', 'jade_wind', 'astral_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribbonSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        tailCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasAuraWisps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Celestial Crimson Streamer', values: { colorway: 'celestial_crimson', accentColor: '', ribbonSpan: 1.0, tailCount: 3, hasAuraWisps: true, nightMode: false } },
        compact_min: { label: 'Compact Jade Breeze', values: { colorway: 'jade_wind', accentColor: '', ribbonSpan: 0.75, tailCount: 2, hasAuraWisps: false, nightMode: false } },
        grand_max: { label: 'Grand Astral Tempest', values: { colorway: 'astral_cobalt', accentColor: '', ribbonSpan: 1.35, tailCount: 4, hasAuraWisps: true, nightMode: false } },
        night_or_state: { label: 'Night Lantern Ribbon', values: { colorway: 'celestial_crimson', accentColor: '#FF9E2C', ribbonSpan: 1.15, tailCount: 3, hasAuraWisps: true, nightMode: true } },
        alt_silhouette: { label: 'Four-Tail Wind Dance', values: { colorway: 'jade_wind', accentColor: '#00E5FF', ribbonSpan: 1.20, tailCount: 4, hasAuraWisps: false, nightMode: false } }
    },
    relatedAssets: ['celestial_wind_lantern', 'jade_cloud_medallion', 'arcane_gust_vortex', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_crimson', 'jade_wind', 'astral_cobalt'], 'celestial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribbonSpan = clamp(options.ribbonSpan, 0.75, 1.35, 1.0);
    const tailCount = clampInt(options.tailCount, 2, 4, 3);
    const hasAuraWisps = options.hasAuraWisps !== undefined ? Boolean(options.hasAuraWisps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ribbonSpan, tailCount, hasAuraWisps, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        celestial_crimson: {
            silk: '#C93B4B',
            lining: '#F5D076',
            brass: '#D4A24C',
            bezel: '#222630',
            gem: '#4CE0B3',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#7A1A14']
        },
        jade_wind: {
            silk: '#2E9E7A',
            lining: '#E9F5DB',
            brass: '#CFA85C',
            bezel: '#1D292A',
            gem: '#7EE8FA',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#B8FFF0', '#00D2B8', '#0E3B3B']
        },
        astral_cobalt: {
            silk: '#2F6FD6',
            lining: '#D8C7FF',
            brass: '#D8B46C',
            bezel: '#1A1F33',
            gem: '#FF8AD4',
            glow: '#7C6BFF',
            ramp: ['#FFFFFF', '#C6D4FF', '#5C6BFF', '#1A0B4E']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = ribbonSpan;
    const L = strictLayout({
        S,
        tailCount,
        hasAuraWisps,
        rHub: 0.16 * S,
        hubDepth: 0.075 * S,
        rCore: 0.082 * S,
        rLoop: 0.62 * S,
        rOuterOrbit: 0.92 * S,
        ribbonWidth: 0.135 * S,
        trimWidth: 0.024 * S,
        rWispInner: 0.44 * S,
        rWispOuter: 0.72 * S,
        rMote: 0.042 * S
    });

    const texWisp = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 128,
        wrap: 'repeat',
        steps: 4,
        colorRamp: pal.ramp
    });

    const matSilk = makeMat('mat_ribbon_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.56,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.35,
        side: THREE.DoubleSide,
        aoMode: 'warm'
    });
    const matLining = makeMat('mat_ribbon_lining', 'secondary_trim', {
        color: pal.lining,
        roughness: 0.44,
        metalness: 0.14,
        microTexture: true,
        microKind: 'cloth',
        normalScale: 0.22,
        side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_ribbon_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBezel = makeMat('mat_ribbon_bezel', 'stone_mineral', {
        color: pal.bezel,
        roughness: 0.86,
        metalness: 0.06
    });
    const matGem = makeMat('mat_ribbon_gem', 'glass_clear', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.18,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.16,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 0.55
    });
    const matWispMask = makeMat('mat_ribbon_wisp_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texWisp,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.22,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ribbon_core_solid', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.88,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.88,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ribbon_halo_blend', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.0,
        transparent: true,
        opacity: 0.32,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_ribbon_hub_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.bezel,
            primaryColor: pal.brass,
            accentColor: pal.lining,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.25
    });

    registerMaterialEffect(matWispMask, {
        scrollUV: [0.45, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ribbon_silk) matByName.mat_ribbon_silk.color.set(p.silk);
        if (matByName.mat_ribbon_lining) matByName.mat_ribbon_lining.color.set(p.lining);
        if (matByName.mat_ribbon_brass) matByName.mat_ribbon_brass.color.set(p.brass);
        if (matByName.mat_ribbon_bezel) matByName.mat_ribbon_bezel.color.set(p.bezel);
        if (matByName.mat_ribbon_gem) {
            matByName.mat_ribbon_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_ribbon_gem, p.gem, 0.16);
            setNightEmissive(matByName.mat_ribbon_gem, p.gem, 0.55);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_ribbon_wisp_mask', 0.72, 1.50],
            ['mat_ribbon_core_solid', 0.88, 1.75],
            ['mat_ribbon_halo_blend', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // ---- Rig Hierarchy: float_pivot -> (hub + core_pivot + ring_outer_pivot + ring_inner_pivot) ----
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * L.S, 0.08 * L.S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const hubGroup = makeGroup('ribbon_knot_hub');
    floatPivot.add(hubGroup);

    // Daylight-contrast dark medallion disc (16-sided extruded along Z for clean +Z / -Z decal faces)
    const bezelPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rHub, Math.sin(a) * L.rHub]);
    }
    const bezelGeo = makeBeveledExtrude(bezelPts, L.hubDepth, 0.014 * L.S, { axis: 'z', bevelSegments: 2 });
    const bezelMesh = markNamedPart(makeMesh('ribbon_hub_bezel', bezelGeo, matBezel));
    bezelMesh.userData.allowFloat = true;
    hubGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Front and back decorative motif decals on the central brooch
    const decalDiam = L.rHub * 1.56;
    const decalFront = mountSurfaceDecal('ribbon_hub_decal_front', bezelMesh, matHubDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: hubGroup
    });
    if (decalFront) decalFront.userData.allowFloat = true;
    const decalBack = mountSurfaceDecal('ribbon_hub_decal_back', bezelMesh, matHubDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: hubGroup
    });
    if (decalBack) decalBack.userData.allowFloat = true;

    // Brass outer rim collar + 4 chunky filigree clasp studs around the hub
    const rimRingGeo = new THREE.TorusGeometry(L.rHub * 1.03, 0.022 * L.S, 10, 24);
    const rimRing = markNamedPart(makeMesh('ribbon_hub_brass_rim', rimRingGeo, matBrass));
    rimRing.userData.allowFloat = true;
    hubGroup.add(rimRing);
    rimRingGeo.dispose();

    const studGeo = makeRoundedBox(0.044 * L.S, 0.044 * L.S, L.hubDepth * 1.32, 0.010 * L.S, 2);
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const stud = makeMesh(`ribbon_hub_stud_${s + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(sa) * L.rHub * 1.02, Math.sin(sa) * L.rHub * 1.02, 0);
        stud.rotation.z = sa;
        stud.userData.allowFloat = true;
        hubGroup.add(stud);
    }
    studGeo.dispose();

    // Central luminous pearl core (single volumetric shell pair under core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('ribbon_celestial_pearl', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreOrbGeo.dispose();

    // ---- Outer Rotary Pivot: Primary Billowing Flying Cloth Ribbons + Gold Trim + Brass Tassels ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const claspGeo = makeLatheProfile([
        [0, -0.024 * L.S],
        [0.036 * L.S, -0.022 * L.S],
        [0.046 * L.S, 0],
        [0.036 * L.S, 0.022 * L.S],
        [0, 0.024 * L.S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, -0.068 * L.S],
        [0.016 * L.S, -0.044 * L.S],
        [0.030 * L.S, -0.014 * L.S],
        [0.024 * L.S, 0.018 * L.S],
        [0.014 * L.S, 0.034 * L.S],
        [0, 0.038 * L.S]
    ], 12);
    const tasselDropGeo = makeLatheProfile([
        [0, -0.095 * L.S],
        [0.022 * L.S, -0.072 * L.S],
        [0.015 * L.S, -0.020 * L.S],
        [0.008 * L.S, 0.004 * L.S],
        [0, 0.008 * L.S]
    ], 10);

    for (let t = 0; t < L.tailCount; t++) {
        const baseAz = (t / L.tailCount) * Math.PI * 2 + 0.25;
        const heightSign = t % 2 === 0 ? 1 : -1;
        const wavePhase = t * 1.35;
        const ptsMain = [];
        const radiiMain = [];
        const ptsTrim = [];
        const radiiTrim = [];

        const sampleCount = 15;
        for (let k = 0; k < sampleCount; k++) {
            const u = k / (sampleCount - 1);
            const theta = baseAz + u * Math.PI * 1.48;
            const rRad = L.rHub * 0.92 + Math.pow(u, 0.82) * (L.rOuterOrbit - L.rHub * 0.65) + Math.sin(u * Math.PI * 2.2 + wavePhase) * 0.11 * L.S;
            const yWave = heightSign * Math.sin(u * Math.PI * 1.55) * 0.36 * L.S
                + Math.cos(u * Math.PI * 2.6 + wavePhase) * 0.12 * L.S
                + (u - 0.35) * 0.16 * L.S * heightSign;
            const px = Math.cos(theta) * rRad;
            const pz = Math.sin(theta) * rRad;
            ptsMain.push([px, yWave, pz]);

            // Wide flowing silk belly tapering smoothly at anchor and trailing tip
            const widthEnv = Math.sin(Math.min(1, u * 1.08) * Math.PI * 0.88) * 0.85 + 0.22;
            const tipTaper = u > 0.82 ? Math.max(0.18, 1 - (u - 0.82) / 0.22) : 1.0;
            radiiMain.push(L.ribbonWidth * widthEnv * tipTaper);

            // Offset gold-embroidered edge piping running slightly above/outside the silk fold
            ptsTrim.push([px * 1.018, yWave + 0.026 * L.S * heightSign, pz * 1.018]);
            radiiTrim.push(L.trimWidth * widthEnv * tipTaper);
        }

        const ribbonGeo = makeTaperedTube(ptsMain, radiiMain, 28, 10, {
            profile: 'ribbon',
            aspect: 0.15,
            edgePinch: 0.36,
            twistDeg: 55 * heightSign,
            capEnds: true,
            normalHint: [0, 1, 0]
        });
        const ribbonMesh = markNamedPart(makeMesh(`flying_ribbon_streamer_${t + 1}`, ribbonGeo, matSilk));
        ribbonMesh.userData.allowFloat = true;
        ringOuterPivot.add(ribbonMesh);
        ribbonGeo.dispose();

        const trimGeo = makeTaperedTube(ptsTrim, radiiTrim, 24, 6, {
            profile: 'ribbon',
            aspect: 0.35,
            capEnds: true,
            normalHint: [0, 1, 0]
        });
        const trimMesh = makeMesh(`flying_ribbon_gold_trim_${t + 1}`, trimGeo, matLining, false);
        trimMesh.userData.allowFloat = true;
        ringOuterPivot.add(trimMesh);
        trimGeo.dispose();

        // Sculpted brass mid-ribbon collar clasp at u ~ 0.36
        const midPt = ptsMain[5];
        const clasp = makeMesh(`flying_ribbon_clasp_${t + 1}`, claspGeo, matBrass);
        clasp.position.set(midPt[0], midPt[1], midPt[2]);
        clasp.rotation.set(0.25 * heightSign, baseAz + 0.8, 0.35);
        clasp.userData.allowFloat = true;
        ringOuterPivot.add(clasp);

        // Weighted brass finial + hanging silk tassel at the trailing ribbon tip
        const tipPt = ptsMain[ptsMain.length - 1];
        const finial = makeMesh(`flying_ribbon_finial_${t + 1}`, finialGeo, matBrass);
        finial.position.set(tipPt[0], tipPt[1], tipPt[2]);
        finial.rotation.set((rand() - 0.5) * 0.18, baseAz, (rand() - 0.5) * 0.18);
        finial.userData.allowFloat = true;
        ringOuterPivot.add(finial);

        const tassel = makeMesh(`flying_ribbon_tassel_${t + 1}`, tasselDropGeo, matLining);
        tassel.position.set(tipPt[0], tipPt[1] - 0.056 * L.S, tipPt[2]);
        tassel.rotation.set(0.12 * heightSign, baseAz, -0.10 * heightSign);
        tassel.userData.allowFloat = true;
        ringOuterPivot.add(tassel);
    }
    claspGeo.dispose();
    finialGeo.dispose();
    tasselDropGeo.dispose();

    // ---- Inner Counter-Rotating Pivot: Overhead Celestial Halo Ribbon + Wind Chimes + Aura Wisps ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    // Continuous tilted S-wave celestial halo sash arching over & under the core
    const loopPts = [];
    const loopRadii = [];
    const loopSegs = 24;
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        const rLocal = L.rLoop * (1.0 + 0.12 * Math.sin(a * 2));
        const lx = Math.cos(a) * rLocal;
        const lz = Math.sin(a) * rLocal;
        const ly = Math.sin(a) * 0.34 * L.S + Math.cos(a * 2) * 0.08 * L.S;
        loopPts.push([lx, ly, lz]);
        loopRadii.push(L.ribbonWidth * (0.58 + 0.18 * Math.cos(a * 2)));
    }
    const haloRibbonGeo = makeTaperedTube(loopPts, loopRadii, 32, 8, {
        profile: 'ribbon',
        aspect: 0.16,
        edgePinch: 0.32,
        closed: true,
        normalHint: [0, 1, 0]
    });
    const haloRibbonMesh = markNamedPart(makeMesh('flying_ribbon_halo_sash', haloRibbonGeo, matSilk));
    haloRibbonMesh.userData.allowFloat = true;
    ringInnerPivot.add(haloRibbonMesh);
    haloRibbonGeo.dispose();

    // Asymmetric gilded jade wind-charms riding opposite crests of the halo sash
    const charmRingGeo = new THREE.TorusGeometry(0.052 * L.S, 0.011 * L.S, 8, 16);
    const charmBeadGeo = makeLatheProfile([
        [0, -0.032 * L.S],
        [0.028 * L.S, -0.012 * L.S],
        [0.030 * L.S, 0.012 * L.S],
        [0, 0.032 * L.S]
    ], 12);
    for (let c = 0; c < 2; c++) {
        const idx = c === 0 ? 5 : 17;
        const cp = loopPts[idx];
        const cRing = makeMesh(`flying_ribbon_charm_ring_${c + 1}`, charmRingGeo, matBrass);
        cRing.position.set(cp[0], cp[1] - 0.03 * L.S, cp[2]);
        cRing.rotation.y = c * Math.PI * 0.5 + 0.4;
        cRing.userData.allowFloat = true;
        ringInnerPivot.add(cRing);

        const cBead = makeMesh(`flying_ribbon_charm_jade_${c + 1}`, charmBeadGeo, matGem);
        cBead.position.set(cp[0], cp[1] - 0.03 * L.S, cp[2]);
        cBead.userData.allowFloat = true;
        ringInnerPivot.add(cBead);
    }
    charmRingGeo.dispose();
    charmBeadGeo.dispose();

    if (L.hasAuraWisps) {
        // 3 sector-split MASK wind-glyph arcs (alphaTest: 0.35 -> zero glTF sort popping)
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rWispInner, L.rWispOuter, 0.14 * L.S, {
                arcDeg: 102,
                startDeg: a * 120 + 12,
                waveCount: 3,
                waveAmp: 0.045 * L.S
            });
            const arcMesh = makeMesh(`flying_ribbon_wind_arc_${a + 1}`, arcGeo, matWispMask, false);
            arcMesh.position.y = (a - 1) * 0.09 * L.S;
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        // 6 orbiting faceted light motes for crisp specular & emissive sparkle
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0)));
        for (let m = 0; m < 6; m++) {
            const ma = (m / 6) * Math.PI * 2 + 0.4;
            const mr = L.rLoop * (m % 2 === 0 ? 1.18 : 0.78);
            const my = (m % 2 === 0 ? 0.24 : -0.22) * L.S + (rand() - 0.5) * 0.08 * L.S;
            const mote = makeMesh(`flying_ribbon_spark_mote_${m + 1}`, moteGeo, matCoreSolid, false);
            mote.position.set(Math.cos(ma) * mr, my, Math.sin(ma) * mr);
            mote.rotation.set(0.35, ma, 0.25);
            mote.userData.allowFloat = true;
            ringInnerPivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flying_ribbon_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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