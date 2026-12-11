// Asset: summoning_glyph_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Counter-rotating summoning glyph circle with carved basalt plinth, 512px arcane seal decal,
// tiered MASK rune bands, levitating obelisks, volumetric core, and optional spiraling summon beam.

export const meta = {
    id: 'summoning_glyph_circle',
    name: 'Summoning Glyph Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summoning_portal', 'night_beacon'],
    sceneTags: ['vfx', 'summoning', 'glyph', 'circle', 'rune', 'arcane', 'magic', 'ritual', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_violet', options: ['arcane_violet', 'astral_cyan', 'infernal_ember', 'celestial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.10 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        pillarCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSummonBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcane Summoning Circle',
            values: { colorway: 'arcane_violet', accentColor: '', radius: 1.15, ringTiers: 2, pillarCount: 6, hasSummonBeam: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Astral Seal',
            values: { colorway: 'astral_cyan', accentColor: '', radius: 0.85, ringTiers: 1, pillarCount: 4, hasSummonBeam: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Infernal Gate',
            values: { colorway: 'infernal_ember', accentColor: '', radius: 1.55, ringTiers: 3, pillarCount: 8, hasSummonBeam: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Ritual Surge',
            values: { colorway: 'arcane_violet', accentColor: '#C066FF', radius: 1.25, ringTiers: 2, pillarCount: 6, hasSummonBeam: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Celestial Sanctuary Halo',
            values: { colorway: 'celestial_gold', accentColor: '#FFCC4D', radius: 1.35, ringTiers: 3, pillarCount: 8, hasSummonBeam: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_portal_arch', 'rune_obelisk_pylon', 'astral_mage_staff', 'ethereal_familiar_wisp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_violet', 'astral_cyan', 'infernal_ember', 'celestial_gold'], 'arcane_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.55, 1.15);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const pillarCount = clampInt(options.pillarCount, 4, 8, 6);
    const hasSummonBeam = options.hasSummonBeam !== undefined ? Boolean(options.hasSummonBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, pillarCount, hasSummonBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_violet: {
            ramp: ['#FFFFFF', '#E6B3FF', '#9933FF', '#220842'],
            glow: '#B84DFF',
            stone: '#363248',
            backing: '#15141E',
            metal: '#A68853'
        },
        astral_cyan: {
            ramp: ['#FFFFFF', '#A3F7FF', '#0088FF', '#0E1C4A'],
            glow: '#00E5FF',
            stone: '#333F4F',
            backing: '#131922',
            metal: '#8FA4B8'
        },
        infernal_ember: {
            ramp: ['#FFF5E0', '#FFB347', '#E63917', '#3B080A'],
            glow: '#FF5522',
            stone: '#3D2E2E',
            backing: '#1B1414',
            metal: '#B57B45'
        },
        celestial_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FFAE2B',
            stone: '#48433A',
            backing: '#1C1A16',
            metal: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rOuter: radius * 0.98,
        rSeal: radius * 0.86,
        rBezelIn: radius * 0.87,
        rBezelOut: radius * 0.97,
        rInner: radius * 0.56,
        rCore: radius * 0.18,
        rOrbit: radius * 0.91,
        plinthH: 0.022,
        vortexH: radius * 1.48,
        coreY: radius * (hasSummonBeam ? 0.72 : 0.56),
        tierCount: ringTiers,
        pillars: pillarCount,
        beamActive: hasSummonBeam ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArc = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_vfx_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGem = makeMat('mat_vfx_gem', 'secondary_trim', {
        color: glowHex, roughness: 0.12, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_vfx_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_vfx_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(14, 15, 24, 0.82)';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.02, 0, Math.PI * 2);
        ctx.fill();

        const strokeGlow = pal.ramp[1];
        const strokeHot = pal.ramp[0];
        const strokeDeep = pal.ramp[2];

        ctx.strokeStyle = strokeDeep;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.96, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = strokeGlow;
        ctx.lineWidth = w * 0.010;
        for (const frac of [0.96, 0.80, 0.56, 0.28]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * frac, 0, Math.PI * 2);
            ctx.stroke();
        }

        const drawPoly = (sides, rad, rotOff, lw, col) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = lw;
            ctx.beginPath();
            for (let i = 0; i <= sides; i++) {
                const a = rotOff + (i / sides) * Math.PI * 2;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        };

        drawPoly(3, r * 0.79, -Math.PI * 0.5, w * 0.014, strokeHot);
        drawPoly(3, r * 0.79, Math.PI * 0.5, w * 0.014, strokeHot);
        drawPoly(6, r * 0.56, 0, w * 0.008, strokeGlow);

        const glyphCount = 24;
        ctx.strokeStyle = strokeHot;
        ctx.lineWidth = w * 0.007;
        for (let i = 0; i < glyphCount; i++) {
            const a = (i / glyphCount) * Math.PI * 2;
            const rA = r * 0.83;
            const rB = r * 0.93;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rA, cy + Math.sin(a) * rA);
            ctx.lineTo(cx + Math.cos(a) * rB, cy + Math.sin(a) * rB);
            if (i % 2 === 0) {
                const a2 = a + 0.07;
                ctx.lineTo(cx + Math.cos(a2) * (r * 0.88), cy + Math.sin(a2) * (r * 0.88));
            }
            ctx.stroke();
        }

        ctx.fillStyle = strokeHot;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const nx = cx + Math.cos(a) * (r * 0.79);
            const ny = cy + Math.sin(a) * (r * 0.79);
            ctx.beginPath();
            ctx.arc(nx, ny, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = strokeHot;
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.05,
        alphaTest: 0.25,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || {};
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.32, 0],
        pulseHz: fxPreset.pulseHz || 1.4,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: fxPreset.scrollUV || [0, -1.15],
        pulseHz: 1.75,
        pulseAmpRange: [0.72, 1.35]
    });
    registerMaterialEffect(matArcMask, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.40]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_backing) matByName.mat_vfx_backing.color.set(p.backing);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_metal) matByName.mat_vfx_metal.color.set(p.metal);
        if (matByName.mat_vfx_gem) matByName.mat_vfx_gem.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_gem', 0.45, 1.15],
            ['mat_vfx_rune_mask', 0.80, 1.55],
            ['mat_vfx_glyph_mask', 0.75, 1.50],
            ['mat_vfx_vortex_mask', 0.70, 1.45],
            ['mat_vfx_arc_mask', 0.85, 1.65],
            ['mat_vfx_core_solid', 0.90, 1.75],
            ['mat_vfx_halo_blend', 0.60, 1.30],
            ['mat_vfx_seal_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const ringSeg = lodSeg(32, 20);
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.06, 0],
        [L.rOuter * 1.08, 0.008],
        [L.rOuter * 1.04, 0.018],
        [L.rSeal * 1.04, L.plinthH],
        [0, L.plinthH]
    ], ringSeg);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    mountSurfaceDecal('vfx_summon_seal_decal', backingMesh, matSealDecal, [L.rSeal * 1.80, L.rSeal * 1.80], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    const bezelGeo = makeLatheProfile([
        [L.rBezelIn, 0.014],
        [L.rBezelOut, 0.014],
        [L.rBezelOut + 0.014, 0.025],
        [L.rBezelOut - 0.008, 0.038],
        [L.rBezelIn + 0.010, 0.038],
        [L.rBezelIn, 0.027],
        [L.rBezelIn, 0.014]
    ], ringSeg);
    const bezelMesh = markNamedPart(makeMesh('vfx_outer_bezel', bezelGeo, matMetal));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const cleatGeo = makeRoundedBox(0.11 * L.rBase, 0.052, 0.16 * L.rBase, 0.012, 2, 2.3);
    const cleatCapGeo = makeRoundedBox(0.065 * L.rBase, 0.018, 0.095 * L.rBase, 0.006, 2, 2.2);
    for (let i = 0; i < pillarCount; i++) {
        const ang = (i / pillarCount) * Math.PI * 2;
        const cleat = makeMesh(`vfx_plinth_cleat_${i + 1}`, cleatGeo, matStone);
        cleat.position.set(Math.cos(ang) * L.rBezelOut * 1.02, 0.026, Math.sin(ang) * L.rBezelOut * 1.02);
        cleat.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cleat);

        const cap = makeMesh(`vfx_cleat_rivet_${i + 1}`, cleatCapGeo, matMetal);
        cap.position.set(Math.cos(ang) * L.rBezelOut * 1.02, 0.054, Math.sin(ang) * L.rBezelOut * 1.02);
        cap.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cap);
    }
    cleatGeo.dispose();
    cleatCapGeo.dispose();

    const baseSpinRpm = (roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.044, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: baseSpinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRuneGeo = new THREE.RingGeometry(L.rInner * 0.78, L.rSeal * 0.99, ringSeg);
    outerRuneGeo.rotateX(-Math.PI * 0.5);
    const outerRuneDisc = makeMesh('vfx_ground_rune_disc', outerRuneGeo, matRuneMask, false);
    outerRuneDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerRuneDisc);
    outerRuneGeo.dispose();

    const obeliskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.rBase, 0.34 * L.rBase, 0.08 * L.rBase, 0.014, 2, 2.35, 0.74));
    const obeliskBandGeo = makeRoundedBox(0.124 * L.rBase, 0.042 * L.rBase, 0.094 * L.rBase, 0.008, 2, 2.2);
    const obeliskGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * L.rBase, 0)));
    const pillarAnchors = [];

    for (let i = 0; i < pillarCount; i++) {
        const ang = (i / pillarCount) * Math.PI * 2;
        const px = Math.cos(ang) * L.rOrbit;
        const pz = Math.sin(ang) * L.rOrbit;
        const py = (0.28 + (i % 2) * 0.14) * L.rBase;
        const tiltX = (rand() - 0.5) * 0.12;
        const tiltZ = (rand() - 0.5) * 0.12;

        const obelisk = makeMesh(`vfx_rune_obelisk_${i + 1}`, obeliskGeo, matStone);
        obelisk.position.set(px, py, pz);
        obelisk.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        obelisk.userData.allowFloat = true;
        ringOuterPivot.add(obelisk);

        const band = makeMesh(`vfx_obelisk_collar_${i + 1}`, obeliskBandGeo, matMetal);
        band.position.set(px, py + 0.05 * L.rBase, pz);
        band.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        band.userData.allowFloat = true;
        ringOuterPivot.add(band);

        const tip = makeMesh(`vfx_obelisk_crystal_${i + 1}`, obeliskGemGeo, matGem, false);
        tip.position.set(px, py + 0.21 * L.rBase, pz);
        tip.rotation.set(0.2, ang, 0.15);
        tip.userData.allowFloat = true;
        ringOuterPivot.add(tip);

        pillarAnchors.push([px, py + 0.21 * L.rBase + 0.044, pz]);
    }
    obeliskGeo.dispose();
    obeliskBandGeo.dispose();
    obeliskGemGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.15, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.round(baseSpinRpm * 1.5), spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.86, L.rInner * 1.12, 0.13 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, radialSeg: lodSeg(14, 10)
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_t1_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (ringTiers >= 2) {
        for (let a = 0; a < 3; a++) {
            const arcGeo2 = makeShockwaveRingGeo(L.rInner * 1.18, L.rInner * 1.38, 0.11 * L.rBase, {
                arcDeg: 96, startDeg: a * 120 + 48, waveCount: 2, radialSeg: lodSeg(12, 8)
            });
            const arcMesh2 = makeMesh(`vfx_glyph_arc_t2_${a + 1}`, arcGeo2, matGlyphMask, false);
            arcMesh2.position.y = 0.24 * L.rBase;
            arcMesh2.userData.allowFloat = true;
            ringOuterPivot.add(arcMesh2);
            arcGeo2.dispose();
        }
    }

    if (ringTiers >= 3) {
        const ringUpperPivot = markNamedPart(mountPivotAtLocal('ring_upper_pivot', animGroup, [0, L.vortexH * 0.66, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: Math.round(baseSpinRpm * 1.8), spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.95 }
        }));
        for (let a = 0; a < 3; a++) {
            const arcGeo3 = makeShockwaveRingGeo(L.rInner * 0.68, L.rInner * 0.92, 0.10 * L.rBase, {
                arcDeg: 100, startDeg: a * 120 + 20, waveCount: 3, radialSeg: lodSeg(12, 8)
            });
            const arcMesh3 = makeMesh(`vfx_glyph_arc_t3_${a + 1}`, arcGeo3, matRuneMask, false);
            arcMesh3.userData.allowFloat = true;
            ringUpperPivot.add(arcMesh3);
            arcGeo3.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.90 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_summon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const makeAstrolabePts = (rLoop, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rLoop, Math.sin(a) * rLoop, 0]);
        }
        return pts;
    };
    const gimbalPts = makeAstrolabePts(L.rCore * 1.62, lodSeg(18, 12));
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.015 * L.rBase, { closed: true, profile: 'd_trim', radialSeg: 8 });
    const gimbalA = makeMesh('vfx_astrolabe_ring_a', gimbalGeo, matMetal);
    gimbalA.rotation.set(0.55, 0.35, 0.25);
    gimbalA.userData.allowFloat = true;
    floatPivot.add(gimbalA);

    const gimbalB = makeMesh('vfx_astrolabe_ring_b', gimbalGeo, matMetal);
    gimbalB.rotation.set(-0.62, 1.15, -0.40);
    gimbalB.scale.setScalar(1.18);
    gimbalB.userData.allowFloat = true;
    floatPivot.add(gimbalB);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.34 * L.rBase,
            (m % 2 === 0 ? 0.13 : -0.13) * L.rBase,
            Math.sin(ma) * 0.34 * L.rBase
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasSummonBeam) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.72 * L.rBase, L.vortexH, {
            radialSeg: lodSeg(20, 14), heightSeg: 8, twistTurns: 1.35, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_summon_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.y = 0.04;
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const boltCount = Math.min(3, pillarAnchors.length);
        const step = Math.max(1, Math.floor(pillarAnchors.length / boltCount));
        for (let b = 0; b < boltCount; b++) {
            const pStart = pillarAnchors[(b * step) % pillarAnchors.length];
            const pEnd = [0, L.coreY, 0];
            const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
                segments: 8, jaggedness: 0.08 * L.rBase, radius: 0.016 * L.rBase, branches: 1, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_arcane_conduit_${b + 1}`, boltGeo, matArcMask, false);
            boltMesh.userData.allowFloat = true;
            ringOuterPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('portal_ground', animGroup, [0, 0.025, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(backingMesh, { name: 'col_summon_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_summon_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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