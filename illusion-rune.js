// Asset: illusion_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground illusion rune seal with counter-rotating arcane glyph tiers, floating runestone obelisks,
// procedural All-Seeing Mirage Eye decal, swirling flipbook veil, and dual-shell volumetric core.

export const meta = {
    id: 'illusion_rune',
    name: 'Illusion Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.2,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['ground_vfx', 'rotary_rune', 'illusion_seal', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'illusion', 'magic', 'mirage', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 36, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'phantom_violet',
            options: ['phantom_violet', 'astral_cyan', 'gilded_mirage']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasMirageVeil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Phantom Mirage Seal',
            values: { colorway: 'phantom_violet', accentColor: '', radius: 1.0, ringTiers: 2, shardCount: 6, hasMirageVeil: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Astral Glyph',
            values: { colorway: 'astral_cyan', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasMirageVeil: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Phantasmal Vortex',
            values: { colorway: 'phantom_violet', accentColor: '#FF3B6B', radius: 1.35, ringTiers: 3, shardCount: 8, hasMirageVeil: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Astral Surge',
            values: { colorway: 'astral_cyan', accentColor: '#00E5FF', radius: 1.05, ringTiers: 2, shardCount: 6, hasMirageVeil: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Gilded Mirage Crown',
            values: { colorway: 'gilded_mirage', accentColor: '#FF9E2C', radius: 1.2, ringTiers: 3, shardCount: 8, hasMirageVeil: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_portal_gate', 'crystal_scrying_orb', 'spellbook_pedestal', 'mage_staff_illusion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['phantom_violet', 'astral_cyan', 'gilded_mirage'], 'phantom_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasMirageVeil = options.hasMirageVeil !== undefined ? Boolean(options.hasMirageVeil) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasMirageVeil, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        phantom_violet: {
            ramp: ['#FFFFFF', '#F3B8FF', '#B833FF', '#280A4D'],
            glow: '#E040FB',
            secondary: '#7C4DFF',
            stone: '#2E2B3D',
            backing: '#151221',
            metal: '#C4BDD6'
        },
        astral_cyan: {
            ramp: ['#FFFFFF', '#A8F9FF', '#1494FF', '#121048'],
            glow: '#00E5FF',
            secondary: '#536DFE',
            stone: '#2A3546',
            backing: '#121824',
            metal: '#B8C8D8'
        },
        gilded_mirage: {
            ramp: ['#FFFFFF', '#FFF1A8', '#F5A623', '#522C08'],
            glow: '#FF9E2C',
            secondary: '#FF3B6B',
            stone: '#3E3630',
            backing: '#1D1814',
            metal: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.phantom_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBacking: radius * 1.02,
        rBezelInner: radius * 0.90,
        rBezelOuter: radius * 1.06,
        rSealDecal: radius * 0.62,
        rOuterRingIn: radius * 0.66,
        rOuterRingOut: radius * 0.94,
        rInnerRingIn: radius * 0.44,
        rInnerRingOut: radius * 0.62,
        rUpperRingIn: radius * 0.34,
        rUpperRingOut: radius * 0.48,
        rShardOrbit: radius * 0.86,
        rCore: radius * 0.19,
        rGimbal: radius * 0.30,
        coreY: radius * (0.68 + (ringTiers - 1) * 0.08),
        veilH: radius * (1.22 + (ringTiers - 1) * 0.14),
        backingH: 0.018,
        bezelH: 0.028
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: pal.backing,
        roughness: 0.90,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.84,
        metalness: 0.06,
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_vfx_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texRune,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.20,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.88,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texGlyph,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.20,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matVeilFlipbook = makeMat('mat_vfx_veil_flipbook', 'emissive_core', {
        color: '#FFFFFF',
        map: texSwirl,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.22,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 1.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 1.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.0,
        transparent: true,
        opacity: 0.34,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_vfx_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;

        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.008;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        for (let k = 0; k < 2; k++) {
            const offset = k * (Math.PI / 3);
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                const ang = offset + (i * Math.PI * 2) / 3 - Math.PI * 0.5;
                const px = cx + Math.cos(ang) * r * 0.78;
                const py = cy + Math.sin(ang) * r * 0.78;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const px = cx + Math.cos(ang) * r * 0.86;
            const py = cy + Math.sin(ang) * r * 0.86;
            ctx.beginPath();
            ctx.arc(px, py, w * (i % 3 === 0 ? 0.014 : 0.007), 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.28, cx + r * 0.36, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.28, cx - r * 0.36, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.035, r * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        alphaTest: 0.25,
        transparent: false,
        roughness: 0.22,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.82,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: [0.75, 1.32]
    });
    registerMaterialEffect(matVeilFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.6,
        pulseAmpRange: [0.72, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.phantom_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_backing) matByName.mat_vfx_backing.color.set(p.backing);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_metal) matByName.mat_vfx_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.88, 1.65],
            ['mat_vfx_glyph_mask', 0.80, 1.55],
            ['mat_vfx_veil_flipbook', 0.72, 1.45],
            ['mat_vfx_core_solid', 1.00, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_vfx_seal_decal', 0.82, 1.50]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary Ground Plinth & Daylight Dark-Backing Bezel
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.65],
        [L.rBacking * 0.96, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBezelInner, 0],
        [L.rBezelOuter, 0],
        [L.rBezelOuter, L.bezelH * 0.72],
        [L.rBezelOuter - 0.025 * L.rBase, L.bezelH],
        [L.rBezelInner + 0.02 * L.rBase, L.bezelH],
        [L.rBezelInner, L.backingH * 0.8],
        [L.rBezelInner, 0]
    ], 32);
    const bezel = markNamedPart(makeMesh('vfx_backing_bezel', bezelGeo, matStone));
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal(
        'vfx_illusion_seal_decal',
        backing,
        matSealDecal,
        [L.rSealDecal * 2, L.rSealDecal * 2],
        { face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup }
    );

    const claspCount = Math.max(4, shardCount);
    const claspGeo = makeRoundedBox(0.068 * L.rBase, 0.036, 0.14 * L.rBase, 0.012, 2, 2.3);
    for (let c = 0; c < claspCount; c++) {
        const ang = (c / claspCount) * Math.PI * 2;
        const clasp = makeMesh(`vfx_plinth_clasp_${c + 1}`, claspGeo, matMetal);
        const rMid = (L.rBezelInner + L.rBezelOuter) * 0.5;
        clasp.position.set(Math.sin(ang) * rMid, L.bezelH * 0.64, Math.cos(ang) * rMid);
        clasp.rotation.set(0, ang, 0);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // Outer Counter-Rotating Ground Rune Ring & Floating Carved Runestones
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rOuterRingIn, L.rOuterRingOut, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_ring', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardBaseGeo = makeLatheProfile([
        [0, -0.15 * L.rBase],
        [0.055 * L.rBase, -0.04 * L.rBase],
        [0.068 * L.rBase, 0.06 * L.rBase],
        [0.032 * L.rBase, 0.16 * L.rBase],
        [0, 0.21 * L.rBase]
    ], 5);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardBaseGeo));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.rBase, 0));

    const shardAnchors = [];
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const hLift = (0.26 + (i % 2) * 0.16 + (rand() - 0.5) * 0.04) * L.rBase;
        const px = Math.cos(ang) * L.rShardOrbit;
        const pz = Math.sin(ang) * L.rShardOrbit;
        const tiltX = (rand() - 0.5) * 0.12;
        const tiltZ = (rand() - 0.5) * 0.12;

        const sh = makeMesh(`vfx_runestone_obelisk_${i + 1}`, shardGeo, matStone);
        sh.position.set(px, hLift, pz);
        sh.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const gem = makeMesh(`vfx_runestone_gem_${i + 1}`, gemGeo, matCoreSolid, false);
        gem.position.set(
            px - Math.cos(ang) * 0.055 * L.rBase,
            hLift + 0.03 * L.rBase,
            pz - Math.sin(ang) * 0.055 * L.rBase
        );
        gem.rotation.set(0.2, ang, 0.2);
        gem.userData.allowFloat = true;
        ringOuterPivot.add(gem);

        shardAnchors.push([px, hLift + 0.026, pz]);
    }
    shardGeo.dispose();
    gemGeo.dispose();

    // Inner Counter-Rotating Multi-Tier Glyph Arcs & Optional Flipbook Mirage Veil
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.16 * L.rBase, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRingIn, L.rInnerRingOut, 0.13 * L.rBase, {
            arcDeg: 102,
            startDeg: a * 120,
            waveCount: 3,
            waveAmp: 0.018 * L.rBase
        });
        const arcM = makeMesh(`vfx_glyph_tier1_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (ringTiers >= 2) {
        const tier2Offset = makeOffsetGroup(ringInnerPivot, 'tier2_tilt_offset', {
            rot: [0.14, 0.52, -0.10],
            pos: [0, 0.28 * L.rBase, 0]
        });
        for (let a = 0; a < 3; a++) {
            const arc2Geo = makeShockwaveRingGeo(L.rUpperRingIn, L.rUpperRingOut, 0.10 * L.rBase, {
                arcDeg: 96,
                startDeg: a * 120 + 40,
                waveCount: 2,
                waveAmp: 0.014 * L.rBase
            });
            const arc2M = makeMesh(`vfx_glyph_tier2_arc_${a + 1}`, arc2Geo, matGlyphMask, false);
            arc2M.userData.allowFloat = true;
            tier2Offset.add(arc2M);
            arc2Geo.dispose();
        }
    }

    if (ringTiers >= 3) {
        const tier3Offset = makeOffsetGroup(ringInnerPivot, 'tier3_crown_offset', {
            rot: [-0.12, 1.05, 0.14],
            pos: [0, 0.62 * L.rBase, 0]
        });
        for (let a = 0; a < 3; a++) {
            const arc3Geo = makeShockwaveRingGeo(L.rUpperRingIn * 0.78, L.rUpperRingOut * 0.82, 0.085 * L.rBase, {
                arcDeg: 92,
                startDeg: a * 120 + 20,
                waveCount: 2,
                waveAmp: 0.012 * L.rBase
            });
            const arc3M = makeMesh(`vfx_glyph_tier3_arc_${a + 1}`, arc3Geo, matGlyphMask, false);
            arc3M.userData.allowFloat = true;
            tier3Offset.add(arc3M);
            arc3Geo.dispose();
        }
    }

    if (hasMirageVeil) {
        const veilGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.66 * L.rBase, L.veilH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.35,
            waistPinch: 0.28
        });
        const veilMesh = markNamedPart(makeMesh('vfx_mirage_veil', veilGeo, matVeilFlipbook, false));
        veilMesh.position.set(0, 0.02, 0);
        veilMesh.userData.allowFloat = true;
        ringInnerPivot.add(veilMesh);
        veilGeo.dispose();
    }

    // Y-Bobbing Central Illusion Core (Single BLEND Halo + Astrolabe Gimbal + Phantom Motes)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalRawGeo = makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.92, 0],
        [0, L.rCore * 1.45]
    ], 6);
    const crystalGeo = makeFaceted(crystalRawGeo);
    const shellPair = makeVolumetricShellPair('vfx_illusion_core', crystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    crystalGeo.dispose();

    const gimbalPts = [];
    for (let s = 0; s < 16; s++) {
        const ang = (s / 16) * Math.PI * 2;
        gimbalPts.push([Math.cos(ang) * L.rGimbal, 0, Math.sin(ang) * L.rGimbal]);
    }
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.018 * L.rBase, 24, 8, { closed: true, profile: 'd_trim' });
    const gimbalOffset = makeOffsetGroup(floatPivot, 'gimbal_tilt_offset', { rot: [0.42, 0, 0.28], pos: [0, 0, 0] });
    const gimbalMesh = markNamedPart(makeMesh('vfx_astrolabe_gimbal', gimbalGeo, matMetal));
    gimbalMesh.userData.allowFloat = true;
    gimbalOffset.add(gimbalMesh);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_phantom_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.40 * L.rBase,
            (m % 2 === 0 ? 0.16 : -0.14) * L.rBase,
            Math.sin(ma) * 0.40 * L.rBase
        );
        mote.rotation.set(0.3, ma, 0.2);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasMirageVeil) {
        const boltCount = Math.min(3, shardAnchors.length);
        for (let b = 0; b < boltCount; b++) {
            const idx = Math.floor((b * shardAnchors.length) / boltCount);
            const target = shardAnchors[idx];
            const boltGeo = makeLightningBoltGeo(
                [0, L.coreY, 0],
                [target[0] * 0.88, target[1] + 0.04 * L.rBase, target[2] * 0.88],
                { segments: 7, jaggedness: 0.075 * L.rBase, radius: 0.014 * L.rBase, branches: 1, seed: 41 + b * 17 }
            );
            const boltMesh = makeMesh(`vfx_illusion_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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