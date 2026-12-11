// Asset: floating_arcane_sigil | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Floating multi-tier arcane sigil with daylight ground seal, counter-rotating rune rings,
// optional celestial astrolabe meridian, and glTF-safe MASK + single-shell volumetric core.

export const meta = {
    id: 'floating_arcane_sigil',
    name: 'Floating Arcane Sigil',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'arcane', 'sigil', 'rune', 'magic', 'floating', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_azure', options: ['arcane_azure', 'astral_gold', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAstrolabeRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Azure Arcane Sigil', values: { colorway: 'arcane_azure', accentColor: '', radius: 1.0, ringTiers: 2, shardCount: 6, hasAstrolabeRing: true, nightMode: false } },
        compact_min: { label: 'Compact Astral Seal', values: { colorway: 'astral_gold', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasAstrolabeRing: false, nightMode: false } },
        grand_max: { label: 'Grand Void Sanctum', values: { colorway: 'void_amethyst', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasAstrolabeRing: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_azure', accentColor: '#00E5FF', radius: 1.05, ringTiers: 2, shardCount: 6, hasAstrolabeRing: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Triple Halo', values: { colorway: 'astral_gold', accentColor: '#FF9E2C', radius: 1.15, ringTiers: 3, shardCount: 8, hasAstrolabeRing: false, nightMode: false } }
    },
    relatedAssets: ['arcane_teleport_circle', 'celestial_ward_barrier', 'levitating_spell_tome', 'rune_crystal_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeLightningBoltGeo,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_azure', 'astral_gold', 'void_amethyst'], 'arcane_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasAstrolabeRing = options.hasAstrolabeRing !== undefined ? Boolean(options.hasAstrolabeRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasAstrolabeRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        arcane_azure: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF',
            stone: '#333C4D',
            metal: '#D4A24C',
            sealBg: '#111827'
        },
        astral_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#463F36',
            metal: '#E0B45A',
            sealBg: '#1E1914'
        },
        void_amethyst: {
            ramp: ['#FFF0FF', '#E879F9', '#7E22CE', '#1E0836'],
            glow: '#D946EF',
            stone: '#332942',
            metal: '#B8C4D0',
            sealBg: '#171024'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        sigilY: radius * 0.96,
        rBacking: radius * 0.88,
        rOuter: radius * 0.98,
        rMid: radius * 0.68,
        rInner: radius * 0.44,
        rCore: radius * 0.20,
        tierOffsetY: radius * 0.42,
        ringTiers,
        shardCount,
        hasAstrolabeRing
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArc = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_sigil_backing', 'stone_mineral', { color: '#161B24', roughness: 0.90, metalness: 0.04 });
    const matStone = makeMat('mat_sigil_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone' });
    const matBrass = makeMat('mat_sigil_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, microTexture: true, microKind: 'metal' });

    const matRuneMask = makeMat('mat_sigil_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_sigil_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSwirlFlipbook = makeMat('mat_sigil_swirl_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_sigil_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_sigil_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_sigil_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGroundSeal = makeCanvasDecal('mat_sigil_ground_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        for (let t = 0; t < 2; t++) {
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const a = (k / 3) * Math.PI * 2 + (t === 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
                const px = cx + Math.cos(a) * rMax * 0.74;
                const py = cy + Math.sin(a) * rMax * 0.74;
                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.strokeStyle = pal.ramp[1];
        ctx.lineWidth = w * 0.008;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.79, cy + Math.sin(a) * rMax * 0.79);
            ctx.lineTo(cx + Math.cos(a) * rMax * 0.89, cy + Math.sin(a) * rMax * 0.89);
            ctx.stroke();
        }
    }, {
        size: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.45,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30], flipbookFps: 16 };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: fxPreset.pulseHz, pulseAmpRange: fxPreset.pulseAmpRange });
    registerMaterialEffect(matSwirlFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 16, pulseHz: 1.4, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matArcMask, { scrollUV: [0, -1.6], pulseHz: 2.2, pulseAmpRange: [0.70, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sigil_stone) matByName.mat_sigil_stone.color.set(p.stone);
        if (matByName.mat_sigil_metal) matByName.mat_sigil_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_sigil_rune_mask', 0.85, 1.65],
            ['mat_sigil_glyph_mask', 0.78, 1.55],
            ['mat_sigil_swirl_flipbook', 0.75, 1.50],
            ['mat_sigil_arc_mask', 0.90, 1.75],
            ['mat_sigil_core_solid', 0.98, 1.85],
            ['mat_sigil_halo_blend', 0.65, 1.35],
            ['mat_sigil_ground_seal', 0.25, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const makeRingLatheGeo = (rIn, rOut, halfH, segs) => {
        const bev = Math.min((rOut - rIn) * 0.25, halfH * 0.35);
        return makeLatheProfile([
            [rIn + bev, -halfH],
            [rOut - bev, -halfH],
            [rOut, -halfH + bev],
            [rOut, halfH - bev],
            [rOut - bev, halfH],
            [rIn + bev, halfH],
            [rIn, halfH - bev],
            [rIn, -halfH + bev],
            [rIn + bev, -halfH]
        ], segs);
    };

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking * 1.02, 0],
        [L.rBacking * 1.02, 0.012],
        [L.rBacking * 0.94, 0.022],
        [0, 0.022]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const groundBezelGeo = makeRingLatheGeo(L.rBacking * 0.91, L.rBacking * 1.01, 0.016, 28);
    const groundBezel = markNamedPart(makeMesh('vfx_ground_bezel_ring', groundBezelGeo, matBrass));
    groundBezel.position.set(0, 0.016, 0);
    animGroup.add(groundBezel);
    groundBezelGeo.dispose();

    mountSurfaceDecal('vfx_ground_seal_decal', backingMesh, matGroundSeal, [L.rBacking * 1.72, L.rBacking * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const spinBase = roleProfile.idleMotion?.spinRpm || 16;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.sigilY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.65 }
    }));

    const outerStoneGeo = makeRingLatheGeo(L.rOuter * 0.89, L.rOuter * 0.98, 0.024 * L.R, 28);
    const outerStoneRing = markNamedPart(makeMesh('vfx_outer_stone_ring', outerStoneGeo, matStone));
    outerStoneRing.userData.allowFloat = true;
    ringOuterPivot.add(outerStoneRing);
    outerStoneGeo.dispose();

    const outerBrassGeo = makeRingLatheGeo(L.rOuter * 0.985, L.rOuter * 1.03, 0.016 * L.R, 28);
    const outerBrassTrim = markNamedPart(makeMesh('vfx_outer_brass_trim', outerBrassGeo, matBrass));
    outerBrassTrim.userData.allowFloat = true;
    ringOuterPivot.add(outerBrassTrim);
    outerBrassGeo.dispose();

    const outerDiscGeo = new THREE.RingGeometry(L.rMid * 0.86, L.rOuter * 0.88, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rMid * 0.94, L.rOuter * 0.88, 0.14 * L.R, { arcDeg: 102, startDeg: a * 120, waveCount: 3 });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.set(0, 0.03 * L.R, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const shardBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.R],
        [0.055 * L.R, -0.02 * L.R],
        [0.068 * L.R, 0.05 * L.R],
        [0, 0.16 * L.R]
    ], 6)));
    const shardCapGeo = makeRingLatheGeo(0.032 * L.R, 0.076 * L.R, 0.014 * L.R, 6);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrb = L.rOuter * 1.09;
        const yOff = (i % 2 === 0 ? 0.09 : -0.09) * L.R;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardBodyGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrb, yOff, Math.sin(ang) * rOrb);
        sh.rotation.set(0.16, -ang, 0.12);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`vfx_shard_cap_${i + 1}`, shardCapGeo, matBrass);
        cap.position.set(Math.cos(ang) * rOrb, yOff + 0.03 * L.R, Math.sin(ang) * rOrb);
        cap.rotation.set(0.16, -ang, 0.12);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    shardBodyGeo.dispose();
    shardCapGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.sigilY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.round(spinBase * 1.45), spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    const buildTriRingGeo = (rOutTri, rInTri, depthY) => {
        const outerPts = [];
        const holePts = [];
        for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2 - Math.PI * 0.5;
            outerPts.push([Math.cos(a) * rOutTri, Math.sin(a) * rOutTri]);
        }
        for (let k = 2; k >= 0; k--) {
            const a = (k / 3) * Math.PI * 2 - Math.PI * 0.5;
            holePts.push([Math.cos(a) * rInTri, Math.sin(a) * rInTri]);
        }
        return makeBeveledExtrude(outerPts, depthY, 0.008 * L.R, { axis: 'y', bevelSegments: 2, holes: [holePts] });
    };

    const starFrameGeo = buildTriRingGeo(L.rMid * 0.94, L.rMid * 0.76, 0.020 * L.R);
    const starA = markNamedPart(makeMesh('vfx_star_frame_a', starFrameGeo, matBrass));
    starA.position.set(0, 0.018 * L.R, 0);
    starA.userData.allowFloat = true;
    ringInnerPivot.add(starA);

    const starB = markNamedPart(makeMesh('vfx_star_frame_b', starFrameGeo, matBrass));
    starB.position.set(0, -0.018 * L.R, 0);
    starB.rotation.set(0, Math.PI, 0);
    starB.userData.allowFloat = true;
    ringInnerPivot.add(starB);
    starFrameGeo.dispose();

    const swirlGeo = new THREE.RingGeometry(L.rCore * 1.15, L.rMid * 0.72, 24);
    swirlGeo.rotateX(-Math.PI * 0.5);
    const swirlDisc = markNamedPart(makeMesh('vfx_swirl_flipbook_disc', swirlGeo, matSwirlFlipbook, false));
    swirlDisc.position.set(0, -0.055 * L.R, 0);
    swirlDisc.userData.allowFloat = true;
    ringInnerPivot.add(swirlDisc);
    swirlGeo.dispose();

    if (L.hasAstrolabeRing) {
        const astroOffset = makeOffsetGroup(ringInnerPivot, 'astrolabe_tilt_offset', { rot: [0.46, 0.22, 0.28] });
        const astroBandGeo = makeRingLatheGeo(L.rMid * 0.88, L.rMid * 0.96, 0.018 * L.R, 28);
        const astroBand = markNamedPart(makeMesh('vfx_astrolabe_meridian', astroBandGeo, matBrass));
        astroBand.rotation.set(Math.PI * 0.5, 0, 0);
        astroBand.userData.allowFloat = true;
        astroOffset.add(astroBand);
        astroBandGeo.dispose();

        for (let v = 0; v < 2; v++) {
            const vArcGeo = makeShockwaveRingGeo(L.rInner * 0.92, L.rMid * 0.86, 0.08 * L.R, { arcDeg: 118, startDeg: v * 180 + 18, waveCount: 3 });
            const vArc = makeMesh(`vfx_astrolabe_arc_${v + 1}`, vArcGeo, matGlyphMask, false);
            vArc.rotation.set(Math.PI * 0.5, 0, 0);
            vArc.userData.allowFloat = true;
            astroOffset.add(vArc);
            vArcGeo.dispose();
        }

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0)));
        for (let n = 0; n < 4; n++) {
            const na = (n / 4) * Math.PI * 2;
            const nd = makeMesh(`vfx_astrolabe_node_${n + 1}`, nodeGeo, matCoreSolid, false);
            nd.position.set(Math.cos(na) * L.rMid * 0.92, Math.sin(na) * L.rMid * 0.92, 0);
            nd.userData.allowFloat = true;
            astroOffset.add(nd);
        }
        nodeGeo.dispose();
    }

    if (L.ringTiers >= 2) {
        const crownRingGeo = makeRingLatheGeo(L.rInner * 0.86, L.rInner * 0.98, 0.014 * L.R, 24);
        const crownRing = markNamedPart(makeMesh('vfx_upper_crown_bezel', crownRingGeo, matBrass));
        crownRing.position.set(0, L.tierOffsetY, 0);
        crownRing.userData.allowFloat = true;
        ringOuterPivot.add(crownRing);

        const lowerRing = markNamedPart(makeMesh('vfx_lower_sub_bezel', crownRingGeo, matBrass));
        lowerRing.position.set(0, -L.tierOffsetY, 0);
        lowerRing.userData.allowFloat = true;
        ringOuterPivot.add(lowerRing);
        crownRingGeo.dispose();

        const tierDiscGeo = new THREE.RingGeometry(L.rCore * 0.72, L.rInner * 0.84, 24);
        tierDiscGeo.rotateX(-Math.PI * 0.5);
        const upperDisc = makeMesh('vfx_upper_rune_disc', tierDiscGeo, matRuneMask, false);
        upperDisc.position.set(0, L.tierOffsetY, 0);
        upperDisc.userData.allowFloat = true;
        ringInnerPivot.add(upperDisc);

        const lowerDisc = makeMesh('vfx_lower_rune_disc', tierDiscGeo, matRuneMask, false);
        lowerDisc.position.set(0, -L.tierOffsetY, 0);
        lowerDisc.userData.allowFloat = true;
        ringInnerPivot.add(lowerDisc);
        tierDiscGeo.dispose();
    }

    if (L.ringTiers >= 3) {
        const boltCount = 4;
        for (let b = 0; b < boltCount; b++) {
            const ba = (b / boltCount) * Math.PI * 2 + 0.4;
            const pA = [Math.cos(ba) * L.rInner * 0.90, -L.tierOffsetY, Math.sin(ba) * L.rInner * 0.90];
            const pB = [Math.cos(ba + 0.55) * L.rInner * 0.90, L.tierOffsetY, Math.sin(ba + 0.55) * L.rInner * 0.90];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 7, jaggedness: 0.07 * L.R, radius: 0.015 * L.R, branches: 1, seed: 101 + b * 17 });
            const bolt = makeMesh(`vfx_arcane_arc_${b + 1}`, boltGeo, matArcMask, false);
            bolt.userData.allowFloat = true;
            ringInnerPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.sigilY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35],
        [L.rCore * 0.92, 0],
        [0, L.rCore * 1.35]
    ], 6));
    const corePair = makeVolumetricShellPair('vfx_sigil_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.055 * L.R, 0.025 * L.R],
        [0.028 * L.R, 0.095 * L.R],
        [0, 0.14 * L.R]
    ], 6)));
    const finialTop = markNamedPart(makeMesh('vfx_core_finial_top', finialGeo, matBrass));
    finialTop.position.set(0, L.rCore * 1.48, 0);
    finialTop.userData.allowFloat = true;
    floatPivot.add(finialTop);

    const finialBot = markNamedPart(makeMesh('vfx_core_finial_bot', finialGeo, matBrass));
    finialBot.position.set(0, -L.rCore * 1.48, 0);
    finialBot.rotation.set(Math.PI, 0, 0);
    finialBot.userData.allowFloat = true;
    floatPivot.add(finialBot);
    finialGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.sigilY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_sigil_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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