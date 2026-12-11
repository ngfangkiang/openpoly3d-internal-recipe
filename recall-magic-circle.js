// Asset: recall_magic_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground-projected recall magic circle with dark obsidian/brass plinth, 512px procedural hexagram seal,
// counter-rotating MASK glyph tiers, floating runestone monoliths, ascending vortex beam, and astrolabe recall core.

export const meta = {
    id: 'recall_magic_circle',
    name: 'Recall Magic Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'teleport_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'magic_circle', 'recall', 'teleport', 'rune', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_azure', options: ['celestial_azure', 'sanctuary_gold', 'astral_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        pillarCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRecallBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Celestial Recall Seal', values: { colorway: 'celestial_azure', accentColor: '', radius: 1.15, ringTiers: 3, pillarCount: 6, hasRecallBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Hearth Ring', values: { colorway: 'sanctuary_gold', accentColor: '', radius: 0.85, ringTiers: 2, pillarCount: 4, hasRecallBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Astral Conduit', values: { colorway: 'astral_violet', accentColor: '', radius: 1.45, ringTiers: 4, pillarCount: 8, hasRecallBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Recall Surge', values: { colorway: 'celestial_azure', accentColor: '#00E5FF', radius: 1.15, ringTiers: 4, pillarCount: 6, hasRecallBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Sanctuary Ground Sigil', values: { colorway: 'sanctuary_gold', accentColor: '#FF9E2C', radius: 1.30, ringTiers: 3, pillarCount: 8, hasRecallBeam: false, nightMode: false } }
    },
    relatedAssets: ['arcane_teleport_obelisk', 'healing_sanctuary_aura', 'portal_waypoint_stone', 'celestial_recall_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_azure', 'sanctuary_gold', 'astral_violet'], 'celestial_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.45, 1.15);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const pillarCount = clampInt(options.pillarCount, 4, 8, 6);
    const hasRecallBeam = options.hasRecallBeam !== undefined ? Boolean(options.hasRecallBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, pillarCount, hasRecallBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        celestial_azure: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#141B52'],
            glow: '#00E5FF',
            sealInk: '#7DF9FF',
            stone: '#2E3646',
            backing: '#131822',
            metal: '#C9A24B'
        },
        sanctuary_gold: {
            ramp: ['#FFFFFF', '#FFF3B0', '#F2A93B', '#5C3808'],
            glow: '#FFAE38',
            sealInk: '#FFE484',
            stone: '#423C34',
            backing: '#1B1712',
            metal: '#D9A74A'
        },
        astral_violet: {
            ramp: ['#FFF0FF', '#E29EFF', '#8C3BFF', '#240B4E'],
            glow: '#C46BFF',
            sealInk: '#EAB8FF',
            stone: '#332C44',
            backing: '#161124',
            metal: '#B8C4D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius / 1.15;
    const L = strictLayout({
        S,
        rOuter: radius,
        rBezelInner: radius * 0.94,
        rBezelOuter: radius * 1.05,
        rSealCap: radius * 0.92,
        rInner: radius * 0.56,
        rPillarOrbit: radius * 0.88,
        hBacking: 0.024 * S,
        hBezel: 0.036 * S,
        hVortex: radius * 1.55,
        yCore: radius * 0.78,
        rCore: 0.19 * S,
        ringTiers,
        pillarCount,
        hasRecallBeam
    });

    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_recall_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_recall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_recall_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlyphMask = makeMat('mat_recall_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_recall_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.74,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.74, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_recall_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_recall_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_recall_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_recall_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.sealInk;
        ctx.fillStyle = pal.sealInk;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.30, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = i % 2 === 0 ? r * 0.87 : r * 0.90;
            const r1 = r * 0.98;
            ctx.lineWidth = i % 4 === 0 ? 4.5 : 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        const drawTri = (rotOffset) => {
            ctx.lineWidth = 5.5;
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const a = rotOffset + (k / 3) * Math.PI * 2;
                const px = cx + Math.cos(a) * (r * 0.64);
                const py = cy + Math.sin(a) * (r * 0.64);
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        };
        drawTri(-Math.PI * 0.5);
        drawTri(Math.PI * 0.5);

        for (let k = 0; k < 6; k++) {
            const a = -Math.PI * 0.5 + (k / 6) * Math.PI * 2;
            const nx = cx + Math.cos(a) * (r * 0.75);
            const ny = cy + Math.sin(a) * (r * 0.75);
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(nx, ny, r * 0.065, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(nx, ny, r * 0.025, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            const rad = k % 2 === 0 ? r * 0.26 : r * 0.11;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.24,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const fxPresets = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects : {
        scrollUV: [0, -1.25], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30], flipbookFps: 16
    };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: fxPresets.pulseHz, pulseAmpRange: fxPresets.pulseAmpRange });
    registerMaterialEffect(matSwirlMask, { flipbookGrid: [4, 4], flipbookFps: fxPresets.flipbookFps, pulseHz: 1.4, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matVortexMask, { scrollUV: fxPresets.scrollUV, pulseHz: 1.8, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_recall_backing) matByName.mat_recall_backing.color.set(p.backing);
        if (matByName.mat_recall_stone) matByName.mat_recall_stone.color.set(p.stone);
        if (matByName.mat_recall_metal) matByName.mat_recall_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_recall_seal_decal', 0.85, 1.65],
            ['mat_recall_glyph_mask', 0.78, 1.55],
            ['mat_recall_swirl_mask', 0.74, 1.50],
            ['mat_recall_vortex_mask', 0.72, 1.50],
            ['mat_recall_core_solid', 0.95, 1.80],
            ['mat_recall_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBezelInner, 0],
        [L.rBezelInner, L.hBacking * 0.65],
        [L.rSealCap, L.hBacking],
        [0, L.hBacking]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBezelInner + 0.008 * S, 0],
        [L.rBezelOuter, 0],
        [L.rBezelOuter, L.hBezel * 0.70],
        [L.rBezelOuter - 0.025 * S, L.hBezel],
        [L.rBezelInner + 0.020 * S, L.hBezel],
        [L.rBezelInner + 0.008 * S, L.hBezel * 0.65],
        [L.rBezelInner + 0.008 * S, 0]
    ], 32);
    const brassBezel = markNamedPart(makeMesh('vfx_brass_bezel_ring', bezelGeo, matMetal));
    animGroup.add(brassBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('vfx_recall_seal_decal', backing, matSealDecal, [L.rSealCap * 1.80, L.rSealCap * 1.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const anchorBaseGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.14 * S, 0.015 * S, 2, 2.3);
    const anchorGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2;
        const rAnc = (L.rBezelInner + L.rBezelOuter) * 0.5;
        const anc = makeMesh(`vfx_ground_anchor_${i + 1}`, anchorBaseGeo, matMetal);
        anc.position.set(Math.cos(ang) * rAnc, L.hBezel * 0.62, Math.sin(ang) * rAnc);
        anc.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(anc);

        const gem = makeMesh(`vfx_anchor_gem_${i + 1}`, anchorGemGeo, matCoreSolid, false);
        gem.position.set(Math.cos(ang) * rAnc, L.hBezel + 0.022 * S, Math.sin(ang) * rAnc);
        animGroup.add(gem);
    }
    anchorBaseGeo.dispose();
    anchorGemGeo.dispose();

    const spinCfg = roleProfile && roleProfile.idleMotion ? roleProfile.idleMotion : { spinRpm: 12, bobAmpMeters: 0.05, bobHz: 0.85 };
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.hBezel + 0.022 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinCfg.spinRpm || 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const outerArcGeo = makeShockwaveRingGeo(L.rOuter * 0.78, L.rOuter * 0.96, 0.11 * S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.025 * S
        });
        const outerArc = makeMesh(`vfx_outer_rune_arc_${a + 1}`, outerArcGeo, matGlyphMask, false);
        outerArc.userData.allowFloat = true;
        ringOuterPivot.add(outerArc);
        outerArcGeo.dispose();
    }

    const monolithGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [0.052 * S, -0.08 * S],
        [0.072 * S, 0.02 * S],
        [0.058 * S, 0.12 * S],
        [0, 0.19 * S]
    ], 6)));
    const collarGeo = makeLatheProfile([
        [0.055 * S, -0.022 * S],
        [0.078 * S, -0.016 * S],
        [0.078 * S, 0.016 * S],
        [0.055 * S, 0.022 * S],
        [0.055 * S, -0.022 * S]
    ], 6);

    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI / L.pillarCount;
        const yMono = (0.28 + (i % 2) * 0.18) * S;
        const px = Math.cos(ang) * L.rPillarOrbit;
        const pz = Math.sin(ang) * L.rPillarOrbit;
        const tiltX = (rand() - 0.5) * 0.10;
        const tiltZ = (rand() - 0.5) * 0.10;

        const stone = makeMesh(`vfx_rune_monolith_${i + 1}`, monolithGeo, matStone);
        stone.position.set(px, yMono, pz);
        stone.rotation.set(tiltX, -ang, tiltZ);
        stone.userData.allowFloat = true;
        ringOuterPivot.add(stone);

        const collar = makeMesh(`vfx_monolith_collar_${i + 1}`, collarGeo, matMetal);
        collar.position.set(px, yMono + 0.01 * S, pz);
        collar.rotation.set(tiltX, -ang, tiltZ);
        collar.userData.allowFloat = true;
        ringOuterPivot.add(collar);
    }
    monolithGeo.dispose();
    collarGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.12 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -(Math.abs(spinCfg.spinRpm || 16) + 6), spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let t = 0; t < L.ringTiers; t++) {
        const frac = L.ringTiers > 1 ? t / (L.ringTiers - 1) : 0;
        const rTierInner = L.rInner * (1.02 - frac * 0.26);
        const rTierOuter = rTierInner + 0.16 * S;
        const yTier = t * 0.34 * S;
        const tierMat = t % 2 === 0 ? matGlyphMask : matSwirlMask;

        for (let a = 0; a < 3; a++) {
            const tierArcGeo = makeShockwaveRingGeo(rTierInner, rTierOuter, 0.10 * S, {
                arcDeg: 96, startDeg: a * 120 + t * 42, waveCount: 3, waveAmp: 0.02 * S
            });
            const tierArc = makeMesh(`vfx_tier_${t + 1}_arc_${a + 1}`, tierArcGeo, tierMat, false);
            tierArc.position.y = yTier;
            tierArc.userData.allowFloat = true;
            ringInnerPivot.add(tierArc);
            tierArcGeo.dispose();
        }
    }

    if (L.hasRecallBeam) {
        const vortexGeo = makeErodedVortexGeo(L.rInner * 0.48, L.rOuter * 0.68, L.hVortex, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.72
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_recall_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.y = 0.02 * S;
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.4;
            const pA = [Math.cos(ba) * L.rPillarOrbit * 0.84, 0.16 * S, Math.sin(ba) * L.rPillarOrbit * 0.84];
            const pB = [Math.cos(ba + 0.5) * L.rCore * 1.25, L.yCore - 0.10 * S, Math.sin(ba + 0.5) * L.rCore * 1.25];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.08 * S, radius: 0.014 * S, branches: 1, seed: 31 + b * 17 });
            const boltMesh = makeMesh(`vfx_recall_tether_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.yCore, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: spinCfg.bobAmpMeters || 0.06, bobHz: spinCfg.bobHz || 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35],
        [L.rCore * 0.78, -L.rCore * 0.25],
        [L.rCore * 0.92, 0.02 * S],
        [L.rCore * 0.74, L.rCore * 0.35],
        [0, L.rCore * 1.40]
    ], 6));
    const corePair = makeVolumetricShellPair('vfx_recall_core', crystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const makeGimbalRingPts = (rRing) => {
        const pts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            pts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
        }
        return pts;
    };
    const gimbalPts1 = makeGimbalRingPts(L.rCore * 1.48);
    const gimbalGeo1 = makeTaperedTube(gimbalPts1, 0.016 * S, 24, 6, { closed: true, profile: 'rect', aspect: 1.4 });
    const gimbal1 = markNamedPart(makeMesh('vfx_astrolabe_ring_a', gimbalGeo1, matMetal));
    gimbal1.rotation.set(0.55, 0.35, 0);
    gimbal1.userData.allowFloat = true;
    floatPivot.add(gimbal1);
    gimbalGeo1.dispose();

    const gimbalPts2 = makeGimbalRingPts(L.rCore * 1.72);
    const gimbalGeo2 = makeTaperedTube(gimbalPts2, 0.013 * S, 24, 6, { closed: true, profile: 'rect', aspect: 1.4 });
    const gimbal2 = markNamedPart(makeMesh('vfx_astrolabe_ring_b', gimbalGeo2, matMetal));
    gimbal2.rotation.set(-0.62, 1.15, 0.25);
    gimbal2.userData.allowFloat = true;
    floatPivot.add(gimbal2);
    gimbalGeo2.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_star_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 2.15, (m % 2 === 0 ? 0.16 : -0.14) * S, Math.sin(ma) * L.rCore * 2.15);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.yCore, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_rune_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_vfx_envelope', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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