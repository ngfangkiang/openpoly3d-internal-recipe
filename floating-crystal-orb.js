// Asset: floating_crystal_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker MASK + Single-Shell BLEND Hybrid

export const meta = {
    id: 'floating_crystal_orb',
    name: 'Floating Crystal Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_vfx', 'rotary_rune', 'energy_core', 'night_beacon'],
    sceneTags: ['vfx', 'crystal', 'orb', 'arcane', 'magic', 'floating', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_sapphire', options: ['arcane_sapphire', 'amethyst_void', 'emerald_aether', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.30, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasEnergyArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Sapphire Orb', values: { colorway: 'arcane_sapphire', accentColor: '', radius: 0.95, ringTiers: 2, shardCount: 6, hasEnergyArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Aether Focus', values: { colorway: 'emerald_aether', accentColor: '', radius: 0.70, ringTiers: 1, shardCount: 4, hasEnergyArcs: false, nightMode: false } },
        grand_max: { label: 'Grand Void Orrery', values: { colorway: 'amethyst_void', accentColor: '', radius: 1.30, ringTiers: 3, shardCount: 8, hasEnergyArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_sapphire', accentColor: '#00E5FF', radius: 1.00, ringTiers: 2, shardCount: 6, hasEnergyArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Astrolabe Orb', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', radius: 1.15, ringTiers: 3, shardCount: 4, hasEnergyArcs: false, nightMode: false } }
    },
    relatedAssets: ['arcane_rune_pedestal', 'levitating_spell_tome', 'astral_portal_ring', 'mana_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_sapphire', 'amethyst_void', 'emerald_aether', 'solar_amber'], 'arcane_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.30, 0.95);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasEnergyArcs = options.hasEnergyArcs !== undefined ? Boolean(options.hasEnergyArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasEnergyArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_sapphire: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', crystal: '#38B6FF', stone: '#323A4A', brass: '#D4A24C' },
        amethyst_void: { ramp: ['#FFF0FF', '#E599FF', '#8A2BE2', '#260845'], glow: '#D946EF', crystal: '#A855F7', stone: '#342B3E', brass: '#C8A86B' },
        emerald_aether: { ramp: ['#F0FFF4', '#86EFAC', '#10B981', '#064E3B'], glow: '#34D399', crystal: '#10B981', stone: '#2D3C38', brass: '#D4A24C' },
        solar_amber: { ramp: ['#FFFFFF', '#FFF2A6', '#F59E0B', '#5C2808'], glow: '#FF9E2C', crystal: '#F59E0B', stone: '#463C32', brass: '#E0AF52' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_sapphire;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        scaleVal: radius,
        rPlinth: radius * 0.68,
        rPlinthTop: radius * 0.56,
        plinthH: radius * 0.055,
        rRingInner: radius * 0.52,
        rRingOuter: radius * 0.92,
        coreY: radius * 0.92,
        rOrb: radius * 0.27,
        rAstrolabe: radius * 0.43,
        vortexH: radius * 0.72,
        ringTiers,
        shardCount
    });

    const makeCirclePts = (r, segs, clockwise = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_orb_backing', 'stone_mineral', {
        color: '#191E28', roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_orb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matIron = makeMat('mat_orb_iron', 'secondary_trim', {
        color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGem = makeMat('mat_orb_gem', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_orb_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_orb_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_orb_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_orb_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_orb_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalPlinthMat = makeCanvasDecal('mat_orb_plinth_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const aNext = ((i + 3) / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.74, cy + Math.sin(a) * rad * 0.74);
            ctx.lineTo(cx + Math.cos(aNext) * rad * 0.74, cy + Math.sin(aNext) * rad * 0.74);
            ctx.stroke();
        }
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.80, cy + Math.sin(a) * rad * 0.80);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.94, cy + Math.sin(a) * rad * 0.94);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.35, metalness: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fxPreset = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects : { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: fxPreset.pulseHz || 1.4, pulseAmpRange: fxPreset.pulseAmpRange || [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.15], pulseHz: 1.75, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_sapphire;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_brass) matByName.mat_orb_brass.color.set(p.brass);
        if (matByName.mat_orb_gem) {
            matByName.mat_orb_gem.color.set(p.crystal);
            setDayEmissive(matByName.mat_orb_gem, g, 0.45);
            setNightEmissive(matByName.mat_orb_gem, g, 1.15);
        }
        for (const [mName, dInt, nInt] of [
            ['mat_orb_core_solid', 0.95, 1.85],
            ['mat_orb_halo_blend', 0.65, 1.35],
            ['mat_orb_rune_mask', 0.82, 1.60],
            ['mat_orb_glyph_mask', 0.78, 1.55],
            ['mat_orb_vortex_mask', 0.72, 1.45],
            ['mat_orb_plinth_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Sculpted Daylight-Contrast Dark Rune Plinth + Gilded Bezel + Etched Compass Decal
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.48],
        [L.rPlinthTop * 1.05, L.plinthH * 0.82],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('orb_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = makeBeveledExtrude(
        makeCirclePts(L.rPlinth * 1.03, 24, false),
        L.plinthH * 0.36,
        0.008 * L.scaleVal,
        { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rPlinthTop * 1.03, 24, true)] }
    );
    const bezelMesh = markNamedPart(makeMesh('orb_plinth_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.plinthH * 0.34, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    mountSurfaceDecal('orb_plinth_rune_decal', backingMesh, decalPlinthMat, [L.rPlinthTop * 1.72, L.rPlinthTop * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const studGeo = makeRoundedBox(0.055 * L.scaleVal, 0.036 * L.scaleVal, 0.055 * L.scaleVal, 0.012 * L.scaleVal, 2);
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const stud = makeMesh(`orb_plinth_stud_${s + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rPlinth * 0.92, L.plinthH * 0.56, Math.sin(ang) * L.rPlinth * 0.92);
        stud.rotation.y = -ang;
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 2. Outer Counter-Rotating Rune Disc & Orbiting Faceted Crystal/Stone Shards
    const idlePreset = roleProfile && roleProfile.idleMotion ? roleProfile.idleMotion : { spinRpm: 16, bobAmpMeters: 0.055, bobHz: 0.85 };
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.016, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: Math.max(10, Math.round(idlePreset.spinRpm * 0.8)), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rPlinth * 0.96, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('orb_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.scaleVal, 0)));
    shardStoneGeo.scale(0.68, 1.75, 0.68);
    const shardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * L.scaleVal, 0)));
    shardGemGeo.scale(0.62, 1.90, 0.62);

    const shardTips = [];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const isGem = i % 2 === 1;
        const rOrbit = L.rRingOuter * (isGem ? 0.78 : 0.88);
        const yOrbit = (isGem ? 0.56 : 0.34) * L.scaleVal + (i % 3) * 0.07 * L.scaleVal;
        const sh = makeMesh(`orb_floating_shard_${i + 1}`, isGem ? shardGemGeo : shardStoneGeo, isGem ? matGem : matStone);
        sh.position.set(Math.cos(ang) * rOrbit, yOrbit, Math.sin(ang) * rOrbit);
        sh.rotation.set(0.18 * (isGem ? -1 : 1), ang, 0.14);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
        shardTips.push([Math.cos(ang) * rOrbit, yOrbit + L.plinthH + 0.016, Math.sin(ang) * rOrbit]);
    }
    shardStoneGeo.dispose();
    shardGemGeo.dispose();

    // 3. Inner Counter-Rotating Glyph Arcs & Tilted Metallic Astrolabe Rings
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.max(16, Math.round(idlePreset.spinRpm * 1.35)), spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.86, L.rRingInner * 1.10, 0.11 * L.scaleVal, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`orb_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.set(0, -L.coreY * 0.58, 0);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const ringConfigs = [
        { rIn: L.rAstrolabe * 0.92, rOut: L.rAstrolabe * 1.04, thick: 0.024 * L.scaleVal, rot: [0.46, 0, 0.24], mat: matBrass },
        { rIn: L.rAstrolabe * 1.12, rOut: L.rAstrolabe * 1.23, thick: 0.022 * L.scaleVal, rot: [-0.52, 0.40, -0.34], mat: matIron },
        { rIn: L.rAstrolabe * 1.32, rOut: L.rAstrolabe * 1.42, thick: 0.020 * L.scaleVal, rot: [0.24, -0.60, 0.58], mat: matBrass }
    ];
    const nodeBeadGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.scaleVal, 0));
    for (let t = 0; t < L.ringTiers; t++) {
        const cfg = ringConfigs[t];
        const ringOff = makeOffsetGroup(ringInnerPivot, `orb_astrolabe_tier_${t + 1}_offset`, { rot: cfg.rot });
        const astGeo = makeBeveledExtrude(
            makeCirclePts(cfg.rOut, 28, false),
            cfg.thick,
            0.005 * L.scaleVal,
            { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(cfg.rIn, 28, true)] }
        );
        const astMesh = markNamedPart(makeMesh(`orb_astrolabe_ring_${t + 1}`, astGeo, cfg.mat));
        astMesh.userData.allowFloat = true;
        ringOff.add(astMesh);
        astGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const ba = b * Math.PI + t * 0.7;
            const bead = makeMesh(`orb_astrolabe_node_${t + 1}_${b + 1}`, nodeBeadGeo, matGem);
            bead.position.set(Math.cos(ba) * ((cfg.rIn + cfg.rOut) * 0.5), 0, Math.sin(ba) * ((cfg.rIn + cfg.rOut) * 0.5));
            bead.userData.allowFloat = true;
            ringOff.add(bead);
        }
    }
    nodeBeadGeo.dispose();

    // 4. Bobbing Floating Crystal Core (`float_pivot` -> `core_pivot`) + Polar Filigree Caps + Orbiting Motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: idlePreset.bobAmpMeters || 0.055, bobHz: idlePreset.bobHz || 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)));
    const shellPair = makeVolumetricShellPair('orb_energy_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const polarCapGeo = makeLatheProfile([
        [0, 0],
        [L.rOrb * 0.44, 0],
        [L.rOrb * 0.36, L.rOrb * 0.16],
        [L.rOrb * 0.14, L.rOrb * 0.32],
        [0, L.rOrb * 0.46]
    ], 12);
    const capTop = markNamedPart(makeMesh('orb_polar_crown_top', polarCapGeo, matBrass));
    capTop.position.set(0, L.rOrb * 0.62, 0);
    capTop.userData.allowFloat = true;
    corePivot.add(capTop);

    const capBot = markNamedPart(makeMesh('orb_polar_crown_bot', polarCapGeo, matBrass));
    capBot.position.set(0, -L.rOrb * 0.62, 0);
    capBot.rotation.x = Math.PI;
    capBot.userData.allowFloat = true;
    corePivot.add(capBot);
    polarCapGeo.dispose();

    const eqBandGeo = makeBeveledExtrude(
        makeCirclePts(L.rOrb * 0.86, 20, false),
        0.024 * L.scaleVal,
        0.005 * L.scaleVal,
        { axis: 'y', bevelSegments: 2, holes: [makeCirclePts(L.rOrb * 0.72, 20, true)] }
    );
    const eqBand = markNamedPart(makeMesh('orb_equator_bezel', eqBandGeo, matIron));
    eqBand.userData.allowFloat = true;
    corePivot.add(eqBand);
    eqBandGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.scaleVal, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`orb_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rOrb * 1.42, (m % 2 === 0 ? 0.12 : -0.12) * L.scaleVal, Math.sin(ma) * L.rOrb * 1.42);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Arcane Energy Arcs & Spiraling Updraft Funnel
    if (hasEnergyArcs) {
        const vortexGeo = makeErodedVortexGeo(0.22 * L.scaleVal, 0.56 * L.scaleVal, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15
        });
        const vortexMesh = markNamedPart(makeMesh('orb_updraft_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.coreY + L.plinthH + 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const tip = shardTips[b % shardTips.length];
            const ang = (b / 3) * Math.PI * 2;
            const pA = [tip[0], tip[1] - L.coreY, tip[2]];
            const pB = [Math.cos(ang) * L.rOrb * 0.78, 0, Math.sin(ang) * L.rOrb * 0.78];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 9, jaggedness: 0.11 * L.scaleVal, radius: 0.014 * L.scaleVal, branches: 1, seed: 101 + b * 17
            });
            const boltMesh = makeMesh(`orb_arcane_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            floatPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 6. Standard Sockets & Analytical Physics Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('core_focus', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'vfx_status', accepts: ['vfx_trail'] });

    addAutoCollider(backingMesh, { name: 'col_orb_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_orb_core', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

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