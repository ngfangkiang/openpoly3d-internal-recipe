// Asset: swirling_warp_gate | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Standing sculpted arcane warp gate with counter-rotating MASK rune rings, flipbook vortex funnel, and volumetric singularity core.
// Zero-flicker glTF 2.0 MASK + single-BLEND-halo architecture with daylight contrast plinth.

export const meta = {
    id: 'swirling_warp_gate',
    name: 'Swirling Warp Gate',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'portal', 'warp', 'gate', 'vortex', 'arcane', 'fantasy', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_cyan', options: ['void_cyan', 'astral_violet', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.10 },
        pylonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVortexSpiral: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Void Cyan Warp Gate', values: { colorway: 'void_cyan', accentColor: '', gateRadius: 1.05, pylonCount: 6, hasVortexSpiral: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Portal', values: { colorway: 'solar_amber', accentColor: '', gateRadius: 0.85, pylonCount: 4, hasVortexSpiral: false, nightMode: false } },
        grand_max: { label: 'Grand Astral Maelstrom', values: { colorway: 'astral_violet', accentColor: '', gateRadius: 1.35, pylonCount: 8, hasVortexSpiral: true, nightMode: false } },
        night_or_state: { label: 'Night Warp Surge', values: { colorway: 'void_cyan', accentColor: '#00E5FF', gateRadius: 1.15, pylonCount: 6, hasVortexSpiral: true, nightMode: true } },
        alt_silhouette: { label: 'Astral Ring Frame', values: { colorway: 'astral_violet', accentColor: '#FF3B6B', gateRadius: 1.25, pylonCount: 8, hasVortexSpiral: false, nightMode: false } }
    },
    relatedAssets: ['arcane_waystone_obelisk', 'dimensional_rift_beacon', 'rune_teleporter_pad', 'celestial_portal_key'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_cyan', 'astral_violet', 'solar_amber'], 'void_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateRadius = clamp(options.gateRadius, 0.85, 1.35, 1.05);
    const pylonCount = clampInt(options.pylonCount, 4, 8, 6);
    const hasVortexSpiral = options.hasVortexSpiral !== undefined ? Boolean(options.hasVortexSpiral) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gateRadius, pylonCount, hasVortexSpiral, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        void_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF',
            stone: '#3A4252',
            backing: '#151A24',
            brass: '#C99B4A'
        },
        astral_violet: {
            ramp: ['#FFFFFF', '#F5B8FF', '#9B2CFF', '#230847'],
            glow: '#FF3B6B',
            stone: '#3E384D',
            backing: '#181424',
            brass: '#D4A85E'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C2608'],
            glow: '#FF9E2C',
            stone: '#4B443B',
            backing: '#1E1A16',
            brass: '#D8A248'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = gateRadius;
    const L = strictLayout({
        S,
        rPortal: 0.92 * S,
        rPortalInner: 0.72 * S,
        rBase: 1.24 * S,
        plinthH: 0.14 * S,
        archDepth: 0.24 * S,
        portalCenterY: 0.14 * S + 0.90 * S,
        rCore: 0.20 * S,
        vortexLen: 0.56 * S,
        pylonCount,
        hasVortexSpiral
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_gate_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlinthDecal = makeCanvasDecal('mat_gate_plinth_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * w * 0.35);
            ctx.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * w * 0.44);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(2, w * 0.010);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx.lineTo(cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * w * 0.33);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, { scrollUV: [0.15, 0], pulseHz: 1.1, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: roleProfile.materialEffects.pulseHz || 1.5, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        scrollUV: [0, -1.4],
        pulseHz: 1.8,
        pulseAmpRange: [0.72, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_backing) matByName.mat_gate_backing.color.set(p.backing);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.80, 1.60],
            ['mat_vfx_glyph_mask', 0.75, 1.55],
            ['mat_vfx_vortex_mask', 0.75, 1.55],
            ['mat_vfx_core_solid', 0.95, 1.80],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_gate_plinth_decal', 0.25, 0.65]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.plinthH * 0.52],
        [L.rBase * 0.91, L.plinthH * 0.64],
        [L.rBase * 0.87, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const brassRimGeo = makeLatheProfile([
        [L.rBase * 0.915, L.plinthH * 0.42],
        [L.rBase * 1.02, L.plinthH * 0.42],
        [L.rBase * 1.02, L.plinthH * 0.58],
        [L.rBase * 0.915, L.plinthH * 0.58]
    ], 24);
    const brassRim = markNamedPart(makeMesh('gate_plinth_brass_rim', brassRimGeo, matBrass));
    animGroup.add(brassRim);
    brassRimGeo.dispose();

    mountSurfaceDecal('gate_plinth_compass_decal', backingMesh, matPlinthDecal, [L.rBase * 1.48, L.rBase * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const archOuterPts = [];
    const archInnerPts = [];
    const ringSides = 16;
    for (let i = 0; i < ringSides; i++) {
        const a = (i / ringSides) * Math.PI * 2;
        archOuterPts.push([Math.cos(a) * L.rPortal, Math.sin(a) * L.rPortal]);
    }
    for (let i = ringSides - 1; i >= 0; i--) {
        const a = (i / ringSides) * Math.PI * 2;
        archInnerPts.push([Math.cos(a) * L.rPortalInner, Math.sin(a) * L.rPortalInner]);
    }
    const archGeo = makeBeveledExtrude(archOuterPts, L.archDepth, 0.028 * L.S, {
        axis: 'z', bevelSegments: 2, holes: [archInnerPts]
    });
    const archMesh = markNamedPart(makeMesh('gate_outer_arch', archGeo, matStone));
    archMesh.position.set(0, L.portalCenterY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const buttressGeo = makeRoundedBox(0.32 * L.S, 0.52 * L.S, 0.46 * L.S, 0.045 * L.S, { smoothness: 2.3, taper: 0.78 });
    const clampGeo = makeRoundedBox(0.36 * L.S, 0.12 * L.S, 0.34 * L.S, 0.025 * L.S, { smoothness: 2.2 });
    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.S, 0));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = sgn < 0 ? 'r' : 'l';
        const bx = sgn * (L.rPortal * 0.84);
        const buttress = markNamedPart(makeMesh(`gate_buttress_${sideTag}`, buttressGeo, matStone));
        buttress.position.set(bx, L.plinthH + 0.22 * L.S, 0);
        animGroup.add(buttress);

        const clampMesh = makeMesh(`gate_buttress_clamp_${sideTag}`, clampGeo, matBrass);
        clampMesh.position.set(bx, L.plinthH + 0.38 * L.S, 0);
        animGroup.add(clampMesh);

        for (const zSgn of [-1, 1]) {
            const rivet = makeMesh(`gate_buttress_rivet_${sideTag}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(bx, L.plinthH + 0.38 * L.S, zSgn * 0.175 * L.S);
            animGroup.add(rivet);
        }

        const collarX = sgn * (L.rPortal * 0.90);
        const collar = makeMesh(`gate_arch_collar_${idx + 1}`, clampGeo, matBrass);
        collar.position.set(collarX, L.portalCenterY, 0);
        collar.rotation.z = sgn * Math.PI * 0.5;
        animGroup.add(collar);
    }
    buttressGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();

    const keystoneGeo = makeRoundedBox(0.30 * L.S, 0.28 * L.S, L.archDepth + 0.07 * L.S, 0.04 * L.S, { smoothness: 2.3, taper: 1.18 });
    const keystone = markNamedPart(makeMesh('gate_keystone_crest', keystoneGeo, matBrass));
    keystone.position.set(0, L.portalCenterY + L.rPortal * 0.92, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.S, 0)));
    const keyGem = makeMesh('gate_keystone_gem', keyGemGeo, matCoreSolid);
    keyGem.position.set(0, L.portalCenterY + L.rPortal * 1.12, 0);
    keyGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(keyGem);
    keyGemGeo.dispose();

    const spireBasePos = [-L.rBase * 0.72, L.plinthH - 0.02 * L.S, 0.22 * L.S];
    const spireTipPos = [-L.rBase * 0.86, L.plinthH + 0.74 * L.S, 0.26 * L.S];
    makeStrutBetween('gate_stabilizer_spire', spireBasePos, spireTipPos, [0.065 * L.S, 0.026 * L.S], matBrass, { embed: 0.02 * L.S, parent: animGroup });
    const spireNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.S, 0)));
    const spireNode = markNamedPart(makeMesh('gate_stabilizer_crystal', spireNodeGeo, matCoreSolid));
    spireNode.position.set(spireTipPos[0], spireTipPos[1] + 0.07 * L.S, spireTipPos[2]);
    spireNode.rotation.set(0.2, 0.4, -0.18);
    animGroup.add(spireNode);
    spireNodeGeo.dispose();

    const groundRotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.plinthH + 0.024, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundRuneGeo = new THREE.RingGeometry(L.rBase * 0.42, L.rBase * 0.85, 28);
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRune = makeMesh('vfx_ground_rune_aura', groundRuneGeo, matRuneMask, false);
    groundRune.userData.allowFloat = true;
    groundRotorPivot.add(groundRune);
    groundRuneGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerGlyphGeo = new THREE.RingGeometry(L.rPortalInner * 0.84, L.rPortalInner * 1.02, 28);
    const outerGlyphMesh = makeMesh('vfx_portal_glyph_ring', outerGlyphGeo, matGlyphMask, false);
    outerGlyphMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerGlyphMesh);
    outerGlyphGeo.dispose();

    const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.092 * L.S, 0)));
    for (let i = 0; i < pylonCount; i++) {
        const ang = (i / pylonCount) * Math.PI * 2 + Math.PI / pylonCount;
        const rOrbit = L.rPortal * 1.06;
        const pylon = makeMesh(`vfx_orbit_chevron_${i + 1}`, pylonGeo, i % 2 === 0 ? matStone : matBrass);
        pylon.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, (i % 2 === 0 ? 0.04 : -0.04) * L.S);
        pylon.rotation.set(0.18, 0.24, ang);
        pylon.scale.set(0.75, 1.35, 0.72);
        pylon.userData.allowFloat = true;
        ringOuterPivot.add(pylon);
    }
    pylonGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rPortalInner * 0.56, L.rPortalInner * 0.82, 0.14 * L.S, {
            arcDeg: 108, startDeg: a * 120, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`vfx_swirl_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasVortexSpiral) {
        const funnelGeo = makeErodedVortexGeo(L.rCore * 0.85, L.rPortalInner * 0.76, L.vortexLen, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35
        });
        const frontFunnel = markNamedPart(makeMesh('vfx_vortex_funnel_front', funnelGeo, matVortexMask, false));
        frontFunnel.rotation.x = Math.PI * 0.5;
        frontFunnel.position.set(0, 0, 0.02 * L.S);
        frontFunnel.userData.allowFloat = true;
        ringInnerPivot.add(frontFunnel);

        const rearFunnel = makeMesh('vfx_vortex_funnel_rear', funnelGeo, matVortexMask, false);
        rearFunnel.rotation.x = -Math.PI * 0.5;
        rearFunnel.position.set(0, 0, -0.02 * L.S);
        rearFunnel.userData.allowFloat = true;
        ringInnerPivot.add(rearFunnel);
        funnelGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const angA = b * Math.PI + 0.45;
            const angB = angA + 2.15;
            const boltGeo = makeLightningBoltGeo(
                [Math.cos(angA) * L.rPortalInner * 0.88, Math.sin(angA) * L.rPortalInner * 0.88, (b === 0 ? 0.08 : -0.08) * L.S],
                [Math.cos(angB) * L.rPortalInner * 0.88, Math.sin(angB) * L.rPortalInner * 0.88, (b === 0 ? -0.06 : 0.06) * L.S],
                { segments: 10, jaggedness: 0.065 * L.S, radius: 0.016 * L.S, branches: 1, seed: 42 + b * 17 }
            );
            const boltMesh = makeMesh(`vfx_warp_arc_bolt_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_warp_singularity', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_warp_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rCore * 1.75,
            Math.sin(ma) * L.rCore * 1.75,
            (m % 2 === 0 ? 0.14 : -0.14) * L.S
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.portalCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_warp_gate_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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