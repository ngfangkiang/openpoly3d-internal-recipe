// Asset: stygian_summoning_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: #8 vfx_signifier (ground_rune) | Rig: rotary_mechanism | glTF-Zero-Flicker MASK + Single-Halo BLEND
// Sculpted obsidian ritual dais, 512px Stygian sigil decal, perimeter obelisks, counter-rotating rune rings & floating rift core.

export const meta = {
    id: 'stygian_summoning_circle',
    name: 'Stygian Summoning Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summoning_portal', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'magic', 'summoning', 'stygian', 'arcane', 'dark_fantasy', 'vortex'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stygian_violet', options: ['stygian_violet', 'abyssal_emerald', 'hellfire_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.40, step: 0.15 },
        obeliskCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVortexPillar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Stygian Rift Summoning', values: { colorway: 'stygian_violet', accentColor: '', radius: 1.05, obeliskCount: 6, hasVortexPillar: true, nightMode: false } },
        compact_min: { label: 'Dormant Abyssal Seal', values: { colorway: 'abyssal_emerald', accentColor: '', radius: 0.80, obeliskCount: 4, hasVortexPillar: false, nightMode: false } },
        grand_max: { label: 'Grand Hellfire Maelstrom', values: { colorway: 'hellfire_crimson', accentColor: '', radius: 1.40, obeliskCount: 8, hasVortexPillar: true, nightMode: false } },
        night_or_state: { label: 'Midnight Void Surge', values: { colorway: 'stygian_violet', accentColor: '#C84BFF', radius: 1.10, obeliskCount: 6, hasVortexPillar: true, nightMode: true } },
        alt_silhouette: { label: 'Octagonal Emerald Coven', values: { colorway: 'abyssal_emerald', accentColor: '#2AF598', radius: 1.25, obeliskCount: 8, hasVortexPillar: false, nightMode: false } }
    },
    relatedAssets: ['stygian_ritual_brazier', 'abyssal_soul_lantern', 'necrotic_pillar_obelisk', 'eldritch_grimoire_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient, makeVfxFlipbookTexture,
        makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stygian_violet', 'abyssal_emerald', 'hellfire_crimson'], 'stygian_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.40, 1.05);
    const obeliskCount = clampInt(options.obeliskCount, 4, 8, 6);
    const hasVortexPillar = options.hasVortexPillar !== undefined ? Boolean(options.hasVortexPillar) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, obeliskCount, hasVortexPillar, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        stygian_violet: {
            ramp: ['#FFFFFF', '#E6B3FF', '#8A2BE2', '#1C0536'],
            glow: '#B84DFF',
            sigilInk: '#D98BFF',
            dais: '#171522',
            stone: '#2B273A',
            iron: '#3E394D',
            brass: '#B8955A'
        },
        abyssal_emerald: {
            ramp: ['#FFFFFF', '#A6FFE0', '#00C48C', '#072E26'],
            glow: '#2AF598',
            sigilInk: '#78FFD0',
            dais: '#131D20',
            stone: '#233236',
            iron: '#384A4D',
            brass: '#A89B62'
        },
        hellfire_crimson: {
            ramp: ['#FFF5E6', '#FF8552', '#C9182B', '#2B040A'],
            glow: '#FF3B5C',
            sigilInk: '#FF7A66',
            dais: '#1F1418',
            stone: '#36242A',
            iron: '#4B363C',
            brass: '#C98E4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stygian_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rInner: radius * 0.54,
        rOuter: radius * 0.96,
        rBacking: radius * 1.05,
        rObeliskRing: radius * 0.94,
        backingTopY: 0.022,
        curbTopY: 0.052,
        obeliskH: radius * 0.44,
        obeliskW: radius * 0.14,
        vortexH: radius * 1.48,
        coreY: hasVortexPillar ? radius * 0.84 : radius * 0.46,
        rCore: radius * (hasVortexPillar ? 0.21 : 0.17),
        rGimbal: radius * (hasVortexPillar ? 0.30 : 0.24),
        rShard: radius * 0.095,
        obeliskCount,
        hasVortexPillar
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_stygian_backing', 'stone_mineral', {
        color: pal.dais, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_stygian_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, weathering: 'subtle'
    });
    const matIron = makeMat('mat_stygian_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_stygian_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_stygian_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_stygian_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_stygian_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_stygian_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_stygian_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_stygian_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.47;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.sigilInk;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.52, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        for (let tri = 0; tri < 2; tri++) {
            const offset = tri * (Math.PI / 3);
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const a = offset + (k * Math.PI * 2) / 3 - Math.PI * 0.5;
                const px = cx + Math.cos(a) * rMax * 0.82;
                const py = cy + Math.sin(a) * rMax * 0.82;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        for (let t = 0; t < 24; t++) {
            const a = (t / 24) * Math.PI * 2;
            const rA = rMax * 0.88;
            const rB = rMax * (t % 2 === 0 ? 0.96 : 0.93);
            ctx.lineWidth = t % 4 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rA, cy + Math.sin(a) * rA);
            ctx.lineTo(cx + Math.cos(a) * rB, cy + Math.sin(a) * rB);
            ctx.stroke();
        }

        ctx.lineWidth = 4;
        for (let n = 0; n < 6; n++) {
            const a = (n / 6) * Math.PI * 2 - Math.PI * 0.5;
            const nx = cx + Math.cos(a) * rMax * 0.68;
            const ny = cy + Math.sin(a) * rMax * 0.68;
            ctx.beginPath();
            ctx.arc(nx, ny, rMax * 0.085, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(nx, ny, rMax * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.25,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const fxScroll = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0, -1.1];
    const fxPulse = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.6;
    const fxFps = roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 16;

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: fxFps,
        scrollUV: [0, fxScroll[1] || -1.1],
        pulseHz: fxPulse * 1.15,
        pulseAmpRange: [0.72, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stygian_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stygian_backing) matByName.mat_stygian_backing.color.set(p.dais);
        if (matByName.mat_stygian_stone) matByName.mat_stygian_stone.color.set(p.stone);
        if (matByName.mat_stygian_iron) matByName.mat_stygian_iron.color.set(p.iron);
        if (matByName.mat_stygian_brass) matByName.mat_stygian_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_stygian_rune_mask', 0.78, 1.55],
            ['mat_stygian_glyph_mask', 0.72, 1.50],
            ['mat_stygian_vortex_mask', 0.68, 1.48],
            ['mat_stygian_core_solid', 0.92, 1.75],
            ['mat_stygian_halo_blend', 0.60, 1.30],
            ['mat_stygian_sigil_decal', 0.65, 1.35]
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
        [L.rBacking * 0.99, L.backingTopY * 0.55],
        [L.rBacking * 0.96, L.backingTopY],
        [0, L.backingTopY]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const curbGeo = makeLatheProfile([
        [L.rOuter * 0.92, L.backingTopY - 0.008],
        [L.rBacking * 1.02, L.backingTopY - 0.008],
        [L.rBacking * 1.00, L.curbTopY],
        [L.rOuter * 0.94, L.curbTopY],
        [L.rOuter * 0.92, L.backingTopY - 0.008]
    ], 32);
    const curb = markNamedPart(makeMesh('vfx_outer_curb_ring', curbGeo, matStone));
    animGroup.add(curb);
    curbGeo.dispose();

    mountSurfaceDecal('vfx_sigil_decal', backing, matSigilDecal, [L.rOuter * 1.72, L.rOuter * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const obeliskShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.obeliskW, L.obeliskH, L.obeliskW * 0.86, 0.016 * L.R, { segments: 2, smoothness: 2.2, taper: 0.52, taperAnchor: 'bottom' })));
    const obeliskCollarGeo = makeRoundedBox(L.obeliskW * 1.18, 0.048 * L.R, L.obeliskW * 1.02, 0.012 * L.R, 2, 2.2);
    const obeliskCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.obeliskW * 0.34, 0)));

    for (let i = 0; i < L.obeliskCount; i++) {
        const ang = (i / L.obeliskCount) * Math.PI * 2;
        const ox = Math.cos(ang) * L.rObeliskRing;
        const oz = Math.sin(ang) * L.rObeliskRing;
        const tilt = (rand() - 0.5) * 0.06;

        const obelisk = makeMesh(`vfx_obelisk_${i + 1}`, obeliskShaftGeo, matStone);
        obelisk.position.set(ox, L.curbTopY - 0.014 + L.obeliskH * 0.5, oz);
        obelisk.rotation.set(tilt, -ang + Math.PI * 0.5, (i % 2 === 0 ? 0.04 : -0.04));
        animGroup.add(obelisk);

        const collar = makeMesh(`vfx_obelisk_collar_${i + 1}`, obeliskCollarGeo, matBrass);
        collar.position.set(ox, L.curbTopY + 0.036 * L.R, oz);
        collar.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(collar);

        const cap = makeMesh(`vfx_obelisk_cap_${i + 1}`, obeliskCapGeo, matCoreSolid, false);
        cap.position.set(ox, L.curbTopY - 0.014 + L.obeliskH + 0.02 * L.R, oz);
        cap.rotation.set(0.18, ang, 0.14);
        animGroup.add(cap);
    }
    obeliskShaftGeo.dispose();
    obeliskCollarGeo.dispose();
    obeliskCapGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingTopY + 0.016, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 11, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.68, L.rOuter * 0.90, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 1)));
    for (let i = 0; i < L.obeliskCount; i++) {
        const ang = ((i + 0.5) / L.obeliskCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(
            Math.cos(ang) * L.rOuter * 0.78,
            0.24 * L.R + (i % 2) * 0.18 * L.R,
            Math.sin(ang) * L.rOuter * 0.78
        );
        sh.scale.set(0.78, 1.45, 0.78);
        sh.rotation.set(0.22 + (rand() - 0.5) * 0.12, ang, 0.16);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.16 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -19, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.12, 0.14 * L.R, {
            radialSeg: 18,
            ringSeg: 4,
            waveCount: 3,
            waveAmp: 0.03 * L.R,
            arcDeg: 102,
            startDeg: a * 120,
            vfxFadeEnds: true
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasVortexPillar) {
        const vortexGeo = makeErodedVortexGeo(0.26 * L.R, 0.72 * L.R, L.vortexH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.35,
            waistPinch: 0.65,
            vfxFadeEnds: true
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02 * L.R, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.4;
            const pA = [Math.cos(ba) * L.rInner * 0.88, 0.02 * L.R, Math.sin(ba) * L.rInner * 0.88];
            const pB = [Math.cos(ba + 0.55) * L.rCore * 0.9, L.coreY - 0.16 * L.R, Math.sin(ba + 0.55) * L.rCore * 0.9];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 9,
                jaggedness: 0.12 * L.R,
                radius: 0.017 * L.R,
                branches: 1,
                seed: 37 + b * 19,
                vfxFadeEnds: true
            });
            const bolt = makeMesh(`vfx_arcane_bolt_${b + 1}`, boltGeo, matCoreSolid, false);
            bolt.userData.allowFloat = true;
            ringInnerPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_stygian_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const gimbalPts = [];
    for (let g = 0; g < 16; g++) {
        const ga = (g / 16) * Math.PI * 2;
        gimbalPts.push([Math.cos(ga) * L.rGimbal, Math.sin(ga) * L.rGimbal * 0.42, Math.sin(ga) * L.rGimbal]);
    }
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.018 * L.R, { closed: true, tubularSeg: 24, radialSeg: 8, profile: 'rect', aspect: 1.35 });
    const gimbalRing = markNamedPart(makeMesh('vfx_core_gimbal_ring', gimbalGeo, matIron));
    gimbalRing.userData.allowFloat = true;
    floatPivot.add(gimbalRing);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rGimbal * 1.18,
            (m % 2 === 0 ? 0.14 : -0.14) * L.R,
            Math.sin(ma) * L.rGimbal * 1.18
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('summon_anchor', animGroup, [0, L.backingTopY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_summoning_circle', type: 'box', parentNode: animGroup, layer: 'prop' });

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