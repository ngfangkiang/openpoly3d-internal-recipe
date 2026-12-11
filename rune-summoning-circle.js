// Asset: rune_summoning_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (ground_rune) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rune_summoning_circle',
    name: 'Rune Summoning Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summoning_portal', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'summoning', 'circle', 'magic', 'arcane', 'ritual', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_indigo', options: ['arcane_indigo', 'celestial_gold', 'abyssal_crimson', 'emerald_fae'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.10 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        pillarCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSummonVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcane Summoning Circle',
            values: { colorway: 'arcane_indigo', accentColor: '', radius: 1.15, ringTiers: 2, pillarCount: 6, hasSummonVortex: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Fae Seal',
            values: { colorway: 'emerald_fae', accentColor: '', radius: 0.85, ringTiers: 1, pillarCount: 4, hasSummonVortex: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abyssal Ritual',
            values: { colorway: 'abyssal_crimson', accentColor: '', radius: 1.55, ringTiers: 3, pillarCount: 8, hasSummonVortex: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Arcane Surge',
            values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', radius: 1.25, ringTiers: 2, pillarCount: 6, hasSummonVortex: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Celestial Sun Sanctuary',
            values: { colorway: 'celestial_gold', accentColor: '#FF9E2C', radius: 1.35, ringTiers: 3, pillarCount: 8, hasSummonVortex: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_ritual_brazier', 'floating_grimoire_lectern', 'crystalline_mana_obelisk', 'summoned_familiar_wisp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_indigo', 'celestial_gold', 'abyssal_crimson', 'emerald_fae'], 'arcane_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.55, 1.15);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const pillarCount = clampInt(options.pillarCount, 4, 8, 6);
    const hasSummonVortex = options.hasSummonVortex !== undefined ? Boolean(options.hasSummonVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, pillarCount, hasSummonVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_indigo: {
            ramp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#1A0B4E'],
            glow: '#00E5FF',
            sigilStroke: '#7CEEFF',
            dais: '#1C2230',
            stone: '#485266',
            metal: '#C9A258'
        },
        celestial_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            sigilStroke: '#FFE08A',
            dais: '#231F1B',
            stone: '#6B6256',
            metal: '#D4A24C'
        },
        abyssal_crimson: {
            ramp: ['#FFF0E6', '#FF6B6B', '#B81D38', '#2B0814'],
            glow: '#FF3B6B',
            sigilStroke: '#FF85A1',
            dais: '#1E161C',
            stone: '#46363F',
            metal: '#8A6F5E'
        },
        emerald_fae: {
            ramp: ['#F2FFF5', '#8BFFB0', '#24A86B', '#0B3324'],
            glow: '#38F29A',
            sigilStroke: '#8CFFC8',
            dais: '#162420',
            stone: '#465B53',
            metal: '#C7A96B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBezel: radius * 0.96,
        rPillarRing: radius * 0.87,
        rOuterRing: radius * 0.78,
        rInnerRing: radius * 0.50,
        daisH: 0.026,
        bezelH: 0.036,
        pillarH: radius * 0.34,
        pillarW: radius * 0.115,
        pillarD: radius * 0.075,
        coreY: radius * (hasSummonVortex ? 0.62 : 0.44),
        rCore: radius * 0.145,
        vortexH: radius * 1.18,
        ringTiers,
        pillarCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matDais = makeMat('mat_rune_dais', 'stone_mineral', {
        color: pal.dais, roughness: 0.89, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_rune_iron', 'metal_hardware', {
        color: '#2E3440', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.80
    });
    const matRuneMask = makeMat('mat_rune_ring_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_rune_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_rune_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_rune_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_rune_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_rune_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(10, 14, 24, 0.88)';
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.sigilStroke;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (const [rFrac, lw] of [[0.96, 6], [0.88, 3], [0.68, 5], [0.62, 2.5], [0.34, 4]]) {
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.arc(cx, cy, maxR * rFrac, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.lineWidth = 4;
        for (let tri = 0; tri < 2; tri++) {
            const offset = tri * (Math.PI / 3);
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const ang = offset + (k * Math.PI * 2) / 3 - Math.PI * 0.5;
                const px = cx + Math.cos(ang) * maxR * 0.66;
                const py = cy + Math.sin(ang) * maxR * 0.66;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.lineWidth = 3.5;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const x0 = cx + Math.cos(a) * maxR * 0.72;
            const y0 = cy + Math.sin(a) * maxR * 0.72;
            const x1 = cx + Math.cos(a) * maxR * 0.84;
            const y1 = cy + Math.sin(a) * maxR * 0.84;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            const perp = a + Math.PI * 0.5;
            const xm = cx + Math.cos(a) * maxR * 0.78;
            const ym = cy + Math.sin(a) * maxR * 0.78;
            ctx.moveTo(xm - Math.cos(perp) * 10, ym - Math.sin(perp) * 10);
            ctx.lineTo(xm + Math.cos(perp) * 10, ym + Math.sin(perp) * 10);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * maxR * 0.66, cy + Math.sin(a) * maxR * 0.66, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.25,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.40 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, { pulseHz: 1.1, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: 1.8, pulseAmpRange: [0.72, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_dais) matByName.mat_rune_dais.color.set(p.dais);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_rune_ring_mask', 0.82, 1.65],
            ['mat_rune_glyph_mask', 0.76, 1.55],
            ['mat_rune_vortex_mask', 0.72, 1.50],
            ['mat_rune_core_solid', 0.95, 1.85],
            ['mat_rune_halo_blend', 0.62, 1.30],
            ['mat_rune_sigil_decal', 0.65, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const daisGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.daisH * 0.58],
        [L.rBase * 0.97, L.daisH],
        [0, L.daisH]
    ], 28);
    const daisMesh = markNamedPart(makeMesh('rune_stone_dais', daisGeo, matDais));
    animGroup.add(daisMesh);
    daisGeo.dispose();

    const sigilSize = L.rOuterRing * 1.84;
    mountSurfaceDecal('rune_ground_sigil', daisMesh, matSigilDecal, [sigilSize, sigilSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    const bezelGeo = makeLatheProfile([
        [L.rBezel * 0.90, L.daisH - 0.006],
        [L.rBezel, L.daisH - 0.006],
        [L.rBezel, L.bezelH],
        [L.rBezel * 0.97, L.bezelH + 0.006],
        [L.rBezel * 0.92, L.bezelH + 0.006],
        [L.rBezel * 0.90, L.daisH]
    ], 28);
    const bezelMesh = markNamedPart(makeMesh('rune_brass_bezel', bezelGeo, matMetal));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const plinthGeo = makeRoundedBox(L.pillarW * 1.48, 0.055, L.pillarD * 1.55, 0.012, { segments: 2, taper: 0.88 });
    const obeliskPts = [
        [-L.pillarW * 0.50, 0],
        [L.pillarW * 0.50, 0],
        [L.pillarW * 0.38, L.pillarH * 0.80],
        [0, L.pillarH],
        [-L.pillarW * 0.38, L.pillarH * 0.80]
    ];
    const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(obeliskPts, L.pillarD, 0.010, { axis: 'z', bevelSegments: 2 })));
    const clampGeo = makeRoundedBox(L.pillarW * 1.18, 0.032, L.pillarD * 1.24, 0.006, 2);
    const inlayGeo = makeFaceted(new THREE.OctahedronGeometry(L.pillarW * 0.26, 0));
    const pillarAnchors = [];

    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI / L.pillarCount;
        const px = Math.cos(ang) * L.rPillarRing;
        const pz = Math.sin(ang) * L.rPillarRing;
        const faceCenterYaw = Math.atan2(-px, -pz);

        const plinth = makeMesh(`rune_pillar_plinth_${i + 1}`, plinthGeo, matDarkIron);
        plinth.position.set(px, L.daisH + 0.016, pz);
        plinth.rotation.y = faceCenterYaw;
        animGroup.add(plinth);

        const stele = makeMesh(`rune_pillar_stele_${i + 1}`, obeliskGeo, matStone);
        stele.position.set(px, L.daisH + 0.028, pz);
        stele.rotation.set(-0.08 + (rand() - 0.5) * 0.05, faceCenterYaw, (rand() - 0.5) * 0.04);
        animGroup.add(stele);

        const clampMesh = makeMesh(`rune_pillar_collar_${i + 1}`, clampGeo, matMetal);
        clampMesh.position.set(px, L.daisH + 0.068, pz);
        clampMesh.rotation.y = faceCenterYaw;
        animGroup.add(clampMesh);

        const inlay = makeMesh(`rune_pillar_crystal_${i + 1}`, inlayGeo, matCoreSolid, false);
        const dirX = -Math.cos(ang);
        const dirZ = -Math.sin(ang);
        inlay.position.set(px + dirX * (L.pillarD * 0.48), L.daisH + L.pillarH * 0.58, pz + dirZ * (L.pillarD * 0.48));
        inlay.scale.set(0.75, 1.45, 0.55);
        inlay.rotation.y = faceCenterYaw;
        animGroup.add(inlay);

        pillarAnchors.push([px + dirX * 0.04, L.daisH + L.pillarH * 0.96, pz + dirZ * 0.04]);
    }
    plinthGeo.dispose();
    obeliskGeo.dispose();
    clampGeo.dispose();
    inlayGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.daisH + 0.014, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInnerRing * 0.96, L.rOuterRing, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('vfx_outer_rune_ring', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * L.rBase, 0)));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2;
        const shard = makeMesh(`vfx_floating_runestone_${i + 1}`, shardGeo, matStone);
        shard.position.set(Math.cos(ang) * L.rOuterRing * 0.94, 0.16 + (i % 2) * 0.12 * L.rBase, Math.sin(ang) * L.rOuterRing * 0.94);
        shard.scale.set(0.72, 1.45, 0.65);
        shard.rotation.set(0.22, ang, 0.16);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.16 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    const tierSpecs = [
        { rIn: L.rInnerRing * 0.86, rOut: L.rInnerRing * 1.10, h: 0.11 * L.rBase, yOff: 0, phase: 0 },
        { rIn: L.rInnerRing * 0.64, rOut: L.rInnerRing * 0.84, h: 0.10 * L.rBase, yOff: 0.28 * L.rBase, phase: 40 },
        { rIn: L.rInnerRing * 0.44, rOut: L.rInnerRing * 0.62, h: 0.09 * L.rBase, yOff: 0.56 * L.rBase, phase: 80 }
    ];
    for (let t = 0; t < L.ringTiers; t++) {
        const spec = tierSpecs[t];
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(spec.rIn, spec.rOut, spec.h, {
                arcDeg: 102,
                startDeg: a * 120 + spec.phase,
                waveCount: 3
            });
            const arcMesh = makeMesh(`vfx_glyph_tier${t + 1}_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.position.y = spec.yOff;
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_summon_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, L.rCore * 0.09, 8, 24);
    const gimbalOuter = markNamedPart(makeMesh('vfx_astrolabe_ring_a', gimbalGeo, matMetal));
    gimbalOuter.rotation.set(Math.PI * 0.28, 0.2, 0);
    gimbalOuter.userData.allowFloat = true;
    floatPivot.add(gimbalOuter);

    const gimbalInner = makeMesh('vfx_astrolabe_ring_b', gimbalGeo, matMetal);
    gimbalInner.scale.setScalar(0.84);
    gimbalInner.rotation.set(-Math.PI * 0.34, Math.PI * 0.42, 0);
    gimbalInner.userData.allowFloat = true;
    corePivot.add(gimbalInner);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_orbit_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 2.15, (m % 2 === 0 ? 0.10 : -0.10) * L.rBase, Math.sin(ma) * L.rCore * 2.15);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    if (hasSummonVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rBase, 0.66 * L.rBase, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_summon_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.04, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const boltCount = Math.min(3, pillarAnchors.length);
        for (let b = 0; b < boltCount; b++) {
            const pIdx = Math.floor((b * pillarAnchors.length) / boltCount);
            const pA = pillarAnchors[pIdx];
            const pB = [0, L.coreY, 0];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 7, jaggedness: 0.08 * L.rBase, radius: 0.011 * L.rBase, branches: 1, seed: 41 + b * 17
            });
            const boltMesh = makeMesh(`vfx_arcane_tether_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('top_stack', animGroup, [0, L.daisH + 0.006, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(daisMesh, { name: 'col_dais_base', type: 'box', parentNode: animGroup, layer: 'prop' });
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