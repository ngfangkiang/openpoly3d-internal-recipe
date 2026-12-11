// Asset: portal_vortex_mirror | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Standing arcane portal mirror with counter-rotating MASK rune rings, 3D spiral vortex & volumetric core.
// 4-view vinyl-chibi polish: beveled arch frame, obsidian daylight backing, rear buttress & brass seal.

export const meta = {
    id: 'portal_vortex_mirror',
    name: 'Portal Vortex Mirror',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'portal', 'vortex', 'mirror', 'arcane', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_cyan', options: ['astral_cyan', 'solar_amber', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVortexShell: { type: 'boolean', group: 'structure', default: true },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Astral Portal Mirror',
            values: { colorway: 'astral_cyan', accentColor: '', scale: 1.0, shardCount: 6, hasVortexShell: true, hasCrownCrest: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Dormant Mirror',
            values: { colorway: 'solar_amber', accentColor: '', scale: 0.75, shardCount: 4, hasVortexShell: false, hasCrownCrest: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Void Rift',
            values: { colorway: 'void_magenta', accentColor: '', scale: 1.35, shardCount: 8, hasVortexShell: true, hasCrownCrest: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Rift Surge',
            values: { colorway: 'astral_cyan', accentColor: '#00E5FF', scale: 1.05, shardCount: 6, hasVortexShell: true, hasCrownCrest: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Gate Ring',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', scale: 1.20, shardCount: 8, hasVortexShell: false, hasCrownCrest: true, nightMode: false }
        }
    },
    relatedAssets: ['arcane_waystone_pedestal', 'floating_rune_brazier', 'astral_spell_tome', 'dimension_rift_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_cyan', 'solar_amber', 'void_magenta'], 'astral_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasVortexShell = options.hasVortexShell !== undefined ? Boolean(options.hasVortexShell) : true;
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, shardCount, hasVortexShell, hasCrownCrest, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        astral_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF',
            stone: '#363E4E',
            slate: '#4C566A',
            brass: '#D4A24C',
            crystal: '#7DF3FF'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#484138',
            slate: '#635A4E',
            brass: '#E2B456',
            crystal: '#FFD27A'
        },
        void_magenta: {
            ramp: ['#FFF0FA', '#FF78C8', '#9D1CE0', '#24083B'],
            glow: '#FF3B6B',
            stone: '#322B3E',
            slate: '#4B405C',
            brass: '#C99A58',
            crystal: '#FF82C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        plinthW: 1.34 * S,
        plinthD: 0.68 * S,
        plinthH1: 0.12 * S,
        plinthH2: 0.10 * S,
        plinthTopY: 0.22 * S,
        rApertureX: 0.46 * S,
        rApertureY: 0.66 * S,
        frameBand: 0.14 * S,
        frameD: 0.18 * S,
        bezelBand: 0.045 * S,
        mirrorCenterY: 1.06 * S,
        pillarX: 0.56 * S,
        pillarH: 0.92 * S,
        rPillar: 0.085 * S,
        vortexZ: 0.02 * S,
        vortexDepth: 0.34 * S,
        rCore: 0.15 * S,
        rSeal: 0.19 * S,
        backRibZ: -0.105 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_portal_backing', 'stone_mineral', {
        color: '#141824', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSlate = makeMat('mat_portal_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.72, metalness: 0.08, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_portal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_portal_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_portal_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_portal_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_portal_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_portal_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_portal_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_portal_plaque_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#1A202C', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_portal_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: '#232836', primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        scrollUV: [0, -1.15],
        pulseHz: 1.8,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_slate) matByName.mat_portal_slate.color.set(p.slate);
        if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
        if (matByName.mat_portal_crystal) matByName.mat_portal_crystal.color.set(p.crystal);
        if (matByName.mat_portal_halo_blend) matByName.mat_portal_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_portal_crystal', 0.35, 0.95],
            ['mat_portal_rune_mask', 0.85, 1.60],
            ['mat_portal_glyph_mask', 0.75, 1.50],
            ['mat_portal_vortex_mask', 0.78, 1.55],
            ['mat_portal_core_solid', 0.95, 1.75],
            ['mat_portal_halo_blend', 0.65, 1.30],
            ['mat_portal_plaque_decal', 0.25, 0.75],
            ['mat_portal_seal_decal', 0.20, 0.65]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const archContour = (rx, ry, segs, clockwise = false) => {
        const pts = [];
        const botCut = -ry * 0.80;
        for (let i = 0; i < segs; i++) {
            const idx = clockwise ? (segs - 1 - i) : i;
            const t = (idx / segs) * Math.PI * 2;
            const x = Math.cos(t) * rx;
            let y = Math.sin(t) * ry;
            if (y > 0) y += Math.pow(Math.sin(t), 3) * (ry * 0.14);
            if (y < botCut) y = botCut;
            pts.push([x, y]);
        }
        return pts;
    };

    // 1. Ground daylight-contrast apron & stepped plinth
    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.plinthW * 0.62, 0],
        [L.plinthW * 0.62, 0.014 * S],
        [L.plinthW * 0.56, 0.018 * S],
        [0, 0.016 * S]
    ], 24, [1, 1, 0.64]);
    const apronMesh = markNamedPart(makeMesh('vfx_daylight_apron', apronGeo, matBacking));
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const plinthLowGeo = makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.03 * S, { segments: 3, smoothness: 2.35, taper: 0.95 });
    const plinthLow = markNamedPart(makeMesh('mirror_plinth_lower', plinthLowGeo, matStone));
    plinthLow.position.set(0, L.plinthH1 * 0.5 + 0.008 * S, 0);
    animGroup.add(plinthLow);
    plinthLowGeo.dispose();

    const plinthHighGeo = makeRoundedBox(L.plinthW * 0.84, L.plinthH2, L.plinthD * 0.78, 0.025 * S, { segments: 3, smoothness: 2.35, taper: 0.94 });
    const plinthHigh = markNamedPart(makeMesh('mirror_plinth_upper', plinthHighGeo, matSlate));
    plinthHigh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthHigh);
    plinthHighGeo.dispose();

    const clawGeo = makeRoundedBox(0.16 * S, 0.07 * S, 0.18 * S, 0.025 * S, { segments: 2, smoothness: 2.3, taper: 0.86 });
    for (const [si, sx] of [-1, 1].entries()) {
        for (const [zi, sz] of [-1, 1].entries()) {
            const claw = makeMesh(`plinth_foot_${si}_${zi}`, clawGeo, matBrass);
            claw.position.set(sx * (L.plinthW * 0.44), 0.038 * S, sz * (L.plinthD * 0.40));
            animGroup.add(claw);
        }
    }
    clawGeo.dispose();

    const plaqueGeo = makeRecessedPanel(0.42 * S, 0.11 * S, 0.045 * S, 0.024 * S, 0.014 * S, 0.008 * S, { face: '+z' });
    const plaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, L.plinthH1 * 0.92, L.plinthD * 0.39 + 0.012 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('plinth_plaque_glyphs', plaque, matPlaqueDecal, [0.34 * S, 0.068 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045
    });

    // 2. Primary arched mirror frame, gilded inner bezel & dark abyssal backing
    const outerPts = archContour(L.rApertureX + L.frameBand, L.rApertureY + L.frameBand, 28, false);
    const innerPts = archContour(L.rApertureX, L.rApertureY, 28, true);
    const frameGeo = makeBeveledExtrude(outerPts, L.frameD, 0.022 * S, {
        holes: [innerPts], bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    });
    const frameMesh = markNamedPart(makeMesh('mirror_arch_frame', frameGeo, matStone));
    frameMesh.position.set(0, L.mirrorCenterY, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const bezelOuter = archContour(L.rApertureX + L.bezelBand, L.rApertureY + L.bezelBand, 28, false);
    const bezelInner = archContour(L.rApertureX - 0.012 * S, L.rApertureY - 0.012 * S, 28, true);
    const bezelGeo = makeBeveledExtrude(bezelOuter, L.frameD + 0.024 * S, 0.012 * S, {
        holes: [bezelInner], bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.18
    });
    const bezelMesh = markNamedPart(makeMesh('mirror_inner_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.mirrorCenterY, 0.004 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const backPlatePts = archContour(L.rApertureX + 0.025 * S, L.rApertureY + 0.025 * S, 24, false);
    const backPlateGeo = makeBeveledExtrude(backPlatePts, 0.045 * S, 0.01 * S, { bevelSegments: 2, smoothBevel: true });
    const backPlate = markNamedPart(makeMesh('mirror_abyssal_backing', backPlateGeo, matBacking));
    backPlate.position.set(0, L.mirrorCenterY, -L.frameD * 0.34);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // 3. Twin side pilasters, rivets & rear structural buttresses (4-view detail)
    const pillarGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 1.18, 0],
        [L.rPillar * 1.18, 0.09 * S],
        [L.rPillar * 0.92, 0.14 * S],
        [L.rPillar * 0.86, L.pillarH - 0.14 * S],
        [L.rPillar * 1.15, L.pillarH - 0.06 * S],
        [L.rPillar * 1.10, L.pillarH],
        [0, L.pillarH]
    ], 12);
    const capOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    for (const [si, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const pillar = markNamedPart(makeMesh(`mirror_pillar_${tag}`, pillarGeo, matSlate));
        pillar.position.set(sx * L.pillarX, L.plinthTopY - 0.02 * S, 0);
        animGroup.add(pillar);

        const capOrb = makeMesh(`pillar_finial_${tag}`, capOrbGeo, matBrass);
        capOrb.position.set(sx * L.pillarX, L.plinthTopY + L.pillarH + 0.045 * S, 0);
        capOrb.rotation.y = Math.PI * 0.25;
        animGroup.add(capOrb);

        makeStrutBetween(
            `rear_buttress_${tag}`,
            [sx * (L.plinthW * 0.34), L.plinthTopY - 0.02 * S, -L.plinthD * 0.34],
            [sx * (L.rApertureX * 0.68), L.mirrorCenterY + 0.16 * S, L.backRibZ],
            [0.036 * S, 0.028 * S],
            matBrass,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    pillarGeo.dispose();
    capOrbGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let r = 0; r < 8; r++) {
        const ang = (r / 8) * Math.PI * 2 + Math.PI / 8;
        const rx = Math.cos(ang) * (L.rApertureX + L.frameBand * 0.56);
        let ry = Math.sin(ang) * (L.rApertureY + L.frameBand * 0.56);
        if (ry > 0) ry += Math.pow(Math.sin(ang), 3) * (L.rApertureY * 0.13);
        if (ry < -L.rApertureY * 0.72) continue;
        const riv = makeMesh(`frame_rivet_${r + 1}`, rivetGeo, matBrass);
        riv.position.set(rx, L.mirrorCenterY + ry, L.frameD * 0.49);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Rear central spine & circular brass seal medallion
    const spineGeo = makeRoundedBox(0.11 * S, L.rApertureY * 1.45, 0.055 * S, 0.018 * S, { segments: 2, smoothness: 2.3 });
    const spineMesh = markNamedPart(makeMesh('mirror_rear_spine', spineGeo, matSlate));
    spineMesh.position.set(0, L.mirrorCenterY - 0.04 * S, L.backRibZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const sealGeo = makeLatheProfile([
        [0, 0],
        [L.rSeal, 0],
        [L.rSeal, 0.028 * S],
        [L.rSeal * 0.88, 0.042 * S],
        [0, 0.042 * S]
    ], 20);
    sealGeo.rotateX(-Math.PI * 0.5);
    const sealMesh = markNamedPart(makeMesh('mirror_rear_seal', sealGeo, matBrass));
    sealMesh.position.set(0, L.mirrorCenterY, L.backRibZ - 0.022 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();
    mountSurfaceDecal('mirror_rear_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.62, L.rSeal * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4. Optional Crown Crest Finial (structure knob)
    if (hasCrownCrest) {
        const crownY = L.mirrorCenterY + L.rApertureY * 1.14 + L.frameBand;
        const crestPts = [
            [-0.22 * S, -0.05 * S], [0.22 * S, -0.05 * S],
            [0.28 * S, 0.08 * S], [0.12 * S, 0.14 * S],
            [0, 0.28 * S], [-0.12 * S, 0.14 * S], [-0.28 * S, 0.08 * S]
        ];
        const crestGeo = makeBeveledExtrude(crestPts, 0.09 * S, 0.014 * S, { bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.18 });
        const crestMesh = markNamedPart(makeMesh('mirror_crown_crest', crestGeo, matBrass));
        crestMesh.position.set(0, crownY, 0.01 * S);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
        const gemMesh = markNamedPart(makeMesh('crown_keystone_gem', gemGeo, matCrystal));
        gemMesh.position.set(0, crownY + 0.08 * S, 0.052 * S);
        gemMesh.scale.set(0.75, 1.35, 0.65);
        animGroup.add(gemMesh);
        gemGeo.dispose();

        for (const [hi, sx] of [-1, 1].entries()) {
            const hornGeo = makeTaperedTube([
                [sx * 0.16 * S, crownY - 0.02 * S, 0.01 * S],
                [sx * 0.34 * S, crownY + 0.07 * S, 0.02 * S],
                [sx * 0.42 * S, crownY + 0.20 * S, 0.0]
            ], [0.036 * S, 0.024 * S, 0.009 * S], 10, 8, { capEnds: true });
            const horn = makeMesh(`crown_scroll_horn_${hi}`, hornGeo, matBrass);
            animGroup.add(horn);
            hornGeo.dispose();
        }
    }

    // 5. Asymmetric Hero Accents (left arcane lantern charm + right crystal cluster)
    const hookGeo = makeTaperedTube([
        [L.pillarX + 0.04 * S, L.plinthTopY + L.pillarH - 0.12 * S, 0.02 * S],
        [L.pillarX + 0.16 * S, L.plinthTopY + L.pillarH - 0.10 * S, 0.04 * S],
        [L.pillarX + 0.18 * S, L.plinthTopY + L.pillarH - 0.19 * S, 0.04 * S]
    ], [0.022 * S, 0.018 * S, 0.014 * S], 8, 6, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('asymmetric_lantern_hook', hookGeo, matBrass));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const charmGeo = makeLatheProfile([
        [0, 0], [0.05 * S, 0.02 * S], [0.068 * S, 0.08 * S],
        [0.05 * S, 0.14 * S], [0.022 * S, 0.17 * S], [0, 0.18 * S]
    ], 8);
    const charmMesh = markNamedPart(makeMesh('asymmetric_arcane_lantern', charmGeo, matCrystal));
    charmMesh.position.set(L.pillarX + 0.18 * S, L.plinthTopY + L.pillarH - 0.36 * S, 0.04 * S);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    const clusterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    for (let c = 0; c < 3; c++) {
        const cry = makeMesh(`asymmetric_crystal_${c + 1}`, clusterGeo, matCrystal);
        cry.position.set(
            -L.pillarX - (0.04 + c * 0.045) * S,
            L.plinthTopY + (0.08 + (c === 1 ? 0.08 : 0.02)) * S,
            (0.08 - c * 0.04) * S
        );
        cry.scale.set(0.55, 1.45 - c * 0.22, 0.55);
        cry.rotation.set(0.18 * (c - 1), c * 0.7, 0.35 + c * 0.18);
        animGroup.add(cry);
    }
    clusterGeo.dispose();

    // 6. Rotary Portal Vortex Mechanism (glTF Zero-Sort-Flicker MASK + 1 BLEND halo cap)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.mirrorCenterY, L.vortexZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rApertureX * 0.42, L.rApertureX * 0.94, 28);
    const outerDisc = makeMesh('vfx_portal_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.scale.set(1, L.rApertureY / L.rApertureX, 1);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(
            Math.cos(ang) * (L.rApertureX * 0.84),
            Math.sin(ang) * (L.rApertureY * 0.80),
            (0.055 + (i % 2) * 0.035) * S
        );
        sh.rotation.set(0.3, ang, 0.22);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.mirrorCenterY, L.vortexZ + 0.028 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rApertureX * 0.48, L.rApertureX * 0.78, 0.07 * S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`vfx_glyph_sector_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasVortexShell) {
        const vortexGeo = makeErodedVortexGeo(L.rApertureX * 0.16, L.rApertureX * 0.84, L.vortexDepth, {
            radialSeg: 22, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.22
        });
        vortexGeo.rotateX(Math.PI * 0.5);
        const vortexMesh = markNamedPart(makeMesh('vfx_portal_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0, -0.04 * S);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const sgn = b === 0 ? 1 : -1;
            const boltGeo = makeLightningBoltGeo(
                [sgn * L.rApertureX * 0.72, sgn * L.rApertureY * 0.25, 0.04 * S],
                [-sgn * L.rApertureX * 0.18, sgn * L.rApertureY * 0.62, 0.14 * S],
                { segments: 7, jaggedness: 0.04 * S, radius: 0.011 * S, branches: 1, seed: 41 + b * 17 }
            );
            const boltMesh = makeMesh(`vfx_portal_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 7. Y-bobbing volumetric core (strictly 1 BLEND halo shell via makeVolumetricShellPair)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.mirrorCenterY, L.vortexZ + 0.08 * S], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.9 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_portal_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_portal_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.25 * S, Math.sin(ma) * 0.30 * S, (m % 2 === 0 ? 0.06 : -0.02) * S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 8. Standard socket & analytical colliders
    addSocket('vfx_origin', animGroup, [0, L.mirrorCenterY, L.vortexZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthLow, plinthHigh], { name: 'col_mirror_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frameMesh, backPlate], { name: 'col_mirror_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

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