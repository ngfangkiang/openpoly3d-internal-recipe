// Asset: arena_recall_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground teleportation & recall magic circle with dark slate backing, 512px compass decal, counter-rotating MASK rune rings, and ascending flipbook vortex.
export const meta = {
    id: 'arena_recall_circle',
    name: 'Arena Recall Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'recall_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'arena', 'recall', 'teleport', 'rune', 'magic', 'circle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_recall', options: ['azure_recall', 'solar_aegis', 'emerald_sanctum', 'crimson_duel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRecallBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Azure Recall Seal', values: { colorway: 'azure_recall', accentColor: '', radius: 1.15, pylonCount: 6, hasRecallBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Sanctum Pad', values: { colorway: 'emerald_sanctum', accentColor: '', radius: 0.85, pylonCount: 4, hasRecallBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Gate', values: { colorway: 'solar_aegis', accentColor: '', radius: 1.45, pylonCount: 8, hasRecallBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Recall Surge', values: { colorway: 'azure_recall', accentColor: '#00E5FF', radius: 1.20, pylonCount: 6, hasRecallBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Crimson Duel Ring', values: { colorway: 'crimson_duel', accentColor: '#FF3B6B', radius: 1.30, pylonCount: 8, hasRecallBeam: false, nightMode: false } }
    },
    relatedAssets: ['arena_respawn_obelisk', 'arcane_ward_beacon', 'victory_portal_gate', 'healing_fountain_aura'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_recall', 'solar_aegis', 'emerald_sanctum', 'crimson_duel'], 'azure_recall');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.45, 1.15);
    const pylonCount = clampInt(options.pylonCount, 4, 8, 6);
    const hasRecallBeam = options.hasRecallBeam !== undefined ? Boolean(options.hasRecallBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasRecallBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        azure_recall: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#141B52'],
            glow: '#00E5FF', stone: '#363F4F', brass: '#D4A24C', decalBg: '#111722'
        },
        solar_aegis: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C', stone: '#4B443B', brass: '#E2B45A', decalBg: '#1D1812'
        },
        emerald_sanctum: {
            ramp: ['#FFFFFF', '#A6FFD9', '#19B86B', '#0B3B28'],
            glow: '#2EFF9E', stone: '#344640', brass: '#C9A255', decalBg: '#101D18'
        },
        crimson_duel: {
            ramp: ['#FFF0E6', '#FF785A', '#C91E32', '#2D0910'],
            glow: '#FF3B6B', stone: '#423138', brass: '#C78E48', decalBg: '#1E1116'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_recall;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBacking: radius * 1.06,
        rOuter: radius * 0.96,
        rInner: radius * 0.56,
        rCore: radius * 0.17,
        baseH: 0.022,
        bezelH: 0.036,
        vortexH: radius * 1.48,
        coreY: hasRecallBeam ? radius * 0.78 : radius * 0.42,
        pylonCount,
        hasRecallBeam: hasRecallBeam ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_recall_backing', 'stone_mineral', {
        color: '#171C26', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_recall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_recall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_recall_iron', 'secondary_trim', {
        color: '#2E3540', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82
    });
    const matRuneMask = makeMat('mat_recall_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_recall_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_recall_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_recall_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_recall_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_recall_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, pal.decalBg);
        grad.addColorStop(0.78, '#10151E');
        grad.addColorStop(1, 'rgba(16,21,30,0.92)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.ramp[1];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * rMax * 0.50;
            const y1 = cy + Math.sin(a) * rMax * 0.50;
            const x2 = cx + Math.cos(a) * rMax * 0.92;
            const y2 = cy + Math.sin(a) * rMax * 0.92;
            ctx.strokeStyle = i % 2 === 0 ? glowHex : pal.brass;
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }

        ctx.strokeStyle = pal.ramp[0];
        ctx.lineWidth = 4;
        for (let sq = 0; sq < 2; sq++) {
            const off = sq * (Math.PI * 0.25);
            ctx.beginPath();
            for (let k = 0; k <= 4; k++) {
                const a = off + (k / 4) * Math.PI * 2;
                const px = cx + Math.cos(a) * rMax * 0.48;
                const py = cy + Math.sin(a) * rMax * 0.48;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }

        for (let t = 0; t < 24; t++) {
            const a = (t / 24) * Math.PI * 2;
            ctx.strokeStyle = t % 3 === 0 ? glowHex : pal.brass;
            ctx.lineWidth = t % 3 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.81, cy + Math.sin(a) * rMax * 0.81);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.89, cy + Math.sin(a) * rMax * 0.89);
            ctx.stroke();
        }

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, transparent: true, alphaTest: 0.25, roughness: 0.42, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        scrollUV: [0, -1.35],
        pulseHz: 1.8,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_recall;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_recall_stone) matByName.mat_recall_stone.color.set(p.stone);
        if (matByName.mat_recall_brass) matByName.mat_recall_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_recall_rune_mask', 0.80, 1.55],
            ['mat_recall_glyph_mask', 0.75, 1.50],
            ['mat_recall_vortex_mask', 0.72, 1.45],
            ['mat_recall_core_solid', 0.92, 1.75],
            ['mat_recall_halo_blend', 0.62, 1.30],
            ['mat_recall_seal_decal', 0.35, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.99, L.baseH * 0.65],
        [L.rBacking * 0.95, L.baseH],
        [0, L.baseH]
    ], 32);
    const backing = markNamedPart(makeMesh('recall_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rOuter * 0.96, L.baseH - 0.008],
        [L.rBacking * 1.01, L.baseH - 0.008],
        [L.rBacking * 1.00, L.bezelH],
        [L.rOuter * 0.98, L.bezelH + 0.008],
        [L.rOuter * 0.95, L.baseH + 0.004],
        [L.rOuter * 0.96, L.baseH - 0.008]
    ], 32);
    const outerBezel = markNamedPart(makeMesh('recall_brass_bezel', bezelGeo, matBrass));
    animGroup.add(outerBezel);
    bezelGeo.dispose();

    const innerRimGeo = makeLatheProfile([
        [L.rInner * 0.88, L.baseH - 0.006],
        [L.rInner * 0.98, L.baseH - 0.006],
        [L.rInner * 0.96, L.baseH + 0.014],
        [L.rInner * 0.90, L.baseH + 0.014],
        [L.rInner * 0.88, L.baseH - 0.006]
    ], 28);
    const innerRim = markNamedPart(makeMesh('recall_iron_inner_rim', innerRimGeo, matIron));
    animGroup.add(innerRim);
    innerRimGeo.dispose();

    mountSurfaceDecal('recall_compass_decal', backing, matSealDecal, [L.rOuter * 1.82, L.rOuter * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const anchorGeo = makeRoundedBox(0.14 * L.R, 0.055, 0.16 * L.R, 0.016, { segments: 2, smoothness: 2.3, taper: 0.84 });
    const clampGeo = makeRoundedBox(0.065 * L.R, 0.028, 0.08 * L.R, 0.008, { segments: 2, smoothness: 2.2 });
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2;
        const px = Math.cos(ang) * L.rOuter * 0.99;
        const pz = Math.sin(ang) * L.rOuter * 0.99;
        const anchor = makeMesh(`recall_anchor_plinth_${i + 1}`, anchorGeo, matStone);
        anchor.position.set(px, 0.022, pz);
        anchor.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(anchor);

        const clampMesh = makeMesh(`recall_anchor_clasp_${i + 1}`, clampGeo, matBrass);
        clampMesh.position.set(Math.cos(ang) * L.rOuter * 0.95, 0.048, Math.sin(ang) * L.rOuter * 0.95);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    anchorGeo.dispose();
    clampGeo.dispose();

    const crestGeo = makeRoundedBox(0.18 * L.R, 0.075, 0.12 * L.R, 0.018, { segments: 2, smoothness: 2.35, taper: 0.78 });
    const frontCrest = markNamedPart(makeMesh('recall_cardinal_crest', crestGeo, matBrass));
    frontCrest.position.set(0, 0.032, L.rBacking * 0.98);
    animGroup.add(frontCrest);
    crestGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.014, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.78, L.rOuter * 0.96, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('recall_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 4; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOuter * 0.80, L.rOuter * 1.00, 0.13 * L.R, {
            arcDeg: 72, startDeg: a * 90 + 8, waveCount: 3, waveAmp: 0.018 * L.R
        });
        const arcMesh = makeMesh(`recall_outer_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.y = 0.025;
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const pylonBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.048 * L.R, 0.08 * L.R],
        [0.068 * L.R, 0.22 * L.R],
        [0.056 * L.R, 0.34 * L.R],
        [0, 0.42 * L.R]
    ], 6)));
    const pylonBandGeo = makeLatheProfile([
        [0.058 * L.R, 0.16 * L.R],
        [0.078 * L.R, 0.18 * L.R],
        [0.078 * L.R, 0.24 * L.R],
        [0.060 * L.R, 0.26 * L.R]
    ], 6);
    const pylonGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.R, 0));

    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.88;
        const liftY = (0.18 + (i % 2) * 0.14) * L.R;
        const tiltX = (rand() - 0.5) * 0.08;
        const tiltZ = (rand() - 0.5) * 0.08;

        const pylonStone = makeMesh(`recall_rune_pylon_${i + 1}`, pylonBodyGeo, matStone);
        pylonStone.position.set(Math.cos(ang) * rOrbit, liftY, Math.sin(ang) * rOrbit);
        pylonStone.rotation.set(tiltX, -ang, tiltZ);
        pylonStone.userData.allowFloat = true;
        ringOuterPivot.add(pylonStone);

        const pylonBand = makeMesh(`recall_pylon_band_${i + 1}`, pylonBandGeo, matBrass);
        pylonBand.position.copy(pylonStone.position);
        pylonBand.rotation.copy(pylonStone.rotation);
        pylonBand.userData.allowFloat = true;
        ringOuterPivot.add(pylonBand);

        const pylonGem = makeMesh(`recall_pylon_gem_${i + 1}`, pylonGemGeo, matCoreSolid, false);
        pylonGem.position.set(Math.cos(ang) * rOrbit, liftY + 0.45 * L.R, Math.sin(ang) * rOrbit);
        pylonGem.rotation.set(0.2, ang, 0.15);
        pylonGem.userData.allowFloat = true;
        ringOuterPivot.add(pylonGem);
    }
    pylonBodyGeo.dispose();
    pylonBandGeo.dispose();
    pylonGemGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.16 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rInner * 0.74, L.rInner * 1.04, 0.17 * L.R, {
            arcDeg: 100, startDeg: a * 120, waveCount: 4, waveAmp: 0.02 * L.R
        });
        const innerArc = makeMesh(`recall_inner_glyph_arc_${a + 1}`, innerArcGeo, matGlyphMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    if (hasRecallBeam) {
        const vortexGeo = makeErodedVortexGeo(L.rInner * 0.56, L.rOuter * 0.72, L.vortexH, {
            radialSeg: 24, heightSeg: 10, twistTurns: 1.35, waistPinch: 0.72
        });
        const vortexMesh = markNamedPart(makeMesh('recall_vortex_column', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.06 * L.R, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let c = 0; c < 3; c++) {
            const crownGeo = makeShockwaveRingGeo(L.rInner * 0.52, L.rInner * 0.82, 0.11 * L.R, {
                arcDeg: 95, startDeg: c * 120 + 30, waveCount: 2, waveAmp: 0.015 * L.R
            });
            const crownArc = makeMesh(`recall_upper_crown_arc_${c + 1}`, crownGeo, matRuneMask, false);
            crownArc.position.y = L.vortexH * 0.70;
            crownArc.userData.allowFloat = true;
            ringInnerPivot.add(crownArc);
            crownGeo.dispose();
        }

        for (let r = 0; r < 3; r++) {
            const pts = [];
            const startAng = (r / 3) * Math.PI * 2;
            for (let s = 0; s <= 10; s++) {
                const t = s / 10;
                const a = startAng + t * Math.PI * 1.65;
                const rad = L.rInner * (0.68 + 0.28 * Math.sin(t * Math.PI));
                pts.push([Math.cos(a) * rad, t * L.vortexH * 0.88, Math.sin(a) * rad]);
            }
            const ribGeo = makeTaperedTube(pts, [0.012 * L.R, 0.042 * L.R, 0.010 * L.R], 18, 6, {
                profile: 'ribbon', aspect: 1.6, vfxFadeEnds: true
            });
            const ribMesh = makeMesh(`recall_helix_ribbon_${r + 1}`, ribGeo, matGlyphMask, false);
            ribMesh.userData.allowFloat = true;
            ringInnerPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    coreGeo.scale(0.86, 1.38, 0.86);
    const shellPair = makeVolumetricShellPair('recall_beacon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const gimbalOffset = makeOffsetGroup(floatPivot, 'recall_gimbal_offset', { rot: [0.24, 0, 0.18] });
    const gimbalGeo = makeLatheProfile([
        [L.rCore * 1.48, -0.016 * L.R],
        [L.rCore * 1.66, -0.010 * L.R],
        [L.rCore * 1.66, 0.010 * L.R],
        [L.rCore * 1.48, 0.016 * L.R],
        [L.rCore * 1.48, -0.016 * L.R]
    ], 24);
    const gimbalMesh = markNamedPart(makeMesh('recall_core_gimbal', gimbalGeo, matBrass));
    gimbalMesh.userData.allowFloat = true;
    gimbalOffset.add(gimbalMesh);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`recall_orbit_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasRecallBeam) {
        for (let b = 0; b < 2; b++) {
            const sgn = b === 0 ? 1 : -1;
            const boltGeo = makeLightningBoltGeo(
                [sgn * 0.24 * L.R, -0.44 * L.R, sgn * 0.14 * L.R],
                [-sgn * 0.18 * L.R, 0.46 * L.R, -sgn * 0.16 * L.R],
                { segments: 8, jaggedness: 0.07 * L.R, radius: 0.015 * L.R, branches: 1, seed: 31 + b * 17 }
            );
            const boltMesh = makeMesh(`recall_beam_spark_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_recall_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_recall_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}