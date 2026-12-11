// Asset: arcane_power_rune | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'arcane_power_rune',
    name: 'Arcane Power Rune',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'power_buff', 'night_beacon'],
    sceneTags: ['vfx', 'rune', 'magic', 'arcane', 'power', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_azure', options: ['arcane_azure', 'solar_sanctum', 'eldritch_violet', 'ember_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPowerArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Azure Surge', values: { colorway: 'arcane_azure', accentColor: '', radius: 1.05, ringTiers: 2, shardCount: 6, hasPowerArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Seal', values: { colorway: 'solar_sanctum', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasPowerArcs: false, nightMode: false } },
        grand_max: { label: 'Grand Eldritch Conduit', values: { colorway: 'eldritch_violet', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasPowerArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Overcharge', values: { colorway: 'arcane_azure', accentColor: '#00E5FF', radius: 1.05, ringTiers: 3, shardCount: 6, hasPowerArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Ember Forge Circle', values: { colorway: 'ember_forge', accentColor: '#FF9E2C', radius: 1.20, ringTiers: 2, shardCount: 8, hasPowerArcs: false, nightMode: false } }
    },
    relatedAssets: ['mana_leyline_obelisk', 'arcane_spell_tome', 'aether_ward_barrier', 'runic_teleport_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_azure', 'solar_sanctum', 'eldritch_violet', 'ember_forge'], 'arcane_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.05);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasPowerArcs = options.hasPowerArcs !== undefined ? Boolean(options.hasPowerArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasPowerArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_azure: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', stone: '#364052', brass: '#D4A24C' },
        solar_sanctum: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', stone: '#4B4439', brass: '#E2B659' },
        eldritch_violet: { ramp: ['#FFF0FF', '#F299FF', '#9B2CFF', '#26084A'], glow: '#D946EF', stone: '#39324A', brass: '#C79B58' },
        ember_forge: { ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'], glow: '#FF6B2B', stone: '#3E3335', brass: '#C88D48' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rOuter: radius * 0.98,
        rMid: radius * 0.68,
        rInner: radius * 0.44,
        rShardOrbit: radius * 0.84,
        rCore: radius * 0.17,
        rGimbal: radius * 0.30,
        baseH: 0.024,
        vortexH: radius * 1.38,
        coreY: radius * 0.74,
        upperTierY: radius * 0.70,
        ringTiers,
        shardCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_vfx_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matArc = makeMat('mat_vfx_arc', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_rune_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.008;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        for (let sq = 0; sq < 2; sq++) {
            const rot = sq * (Math.PI * 0.25);
            ctx.beginPath();
            for (let k = 0; k < 4; k++) {
                const a = rot + k * (Math.PI * 0.5);
                const px = cx + Math.cos(a) * rMax * 0.76;
                const py = cy + Math.sin(a) * rMax * 0.76;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.lineWidth = w * 0.011;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = rMax * 0.81;
            const r1 = rMax * 0.91;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
            const a2 = a + 0.11;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r0 + r1) * 0.5, cy + Math.sin(a) * (r0 + r1) * 0.5);
            ctx.lineTo(cx + Math.cos(a2) * r1, cy + Math.sin(a2) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.44, cy + Math.sin(a) * rMax * 0.44, w * 0.015, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, alphaTest: 0.35, transparent: false,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fxPresets = roleProfile.materialEffects || { scrollUV: [0, -1.2], pulseHz: 1.5, pulseAmpRange: [0.72, 1.32] };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.36, 0], pulseHz: fxPresets.pulseHz, pulseAmpRange: fxPresets.pulseAmpRange });
    registerMaterialEffect(matVortexMask, { scrollUV: fxPresets.scrollUV, pulseHz: fxPresets.pulseHz * 1.15, pulseAmpRange: fxPresets.pulseAmpRange });
    registerMaterialEffect(matArc, { scrollUV: [0, -2.0], pulseHz: 2.4, pulseAmpRange: [0.65, 1.40] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_brass) matByName.mat_vfx_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.50],
            ['mat_vfx_core_solid', 0.98, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_vfx_arc', 0.92, 1.75],
            ['mat_rune_seal_decal', 0.82, 1.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.06, 0],
        [L.rOuter * 1.06, 0.012],
        [L.rOuter * 1.01, L.baseH],
        [L.rOuter * 0.92, L.baseH],
        [L.rOuter * 0.89, 0.016],
        [0, 0.016]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rOuter * 0.925, 0.014],
        [L.rOuter * 1.015, 0.014],
        [L.rOuter * 1.022, 0.028],
        [L.rOuter * 0.995, 0.036],
        [L.rOuter * 0.945, 0.036],
        [L.rOuter * 0.925, 0.026],
        [L.rOuter * 0.925, 0.014]
    ], 32);
    const bezel = markNamedPart(makeMesh('vfx_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const clampGeo = makeRoundedBox(0.085 * L.rScale, 0.034, 0.13 * L.rScale, 0.008, 2, 2.3);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const cl = makeMesh(`vfx_bezel_clamp_${i + 1}`, clampGeo, matBrass);
        cl.position.set(Math.sin(ang) * L.rOuter * 0.98, 0.024, Math.cos(ang) * L.rOuter * 0.98);
        cl.rotation.y = ang;
        animGroup.add(cl);
    }
    clampGeo.dispose();

    mountSurfaceDecal('vfx_seal_decal', backing, matSealDecal, [L.rOuter * 1.72, L.rOuter * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.044, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.86, L.rOuter * 0.92, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.position.y = 0.006;
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardBodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.15 * L.rScale],
        [0.055 * L.rScale, -0.05 * L.rScale],
        [0.072 * L.rScale, 0.08 * L.rScale],
        [0.048 * L.rScale, 0.16 * L.rScale],
        [0, 0.21 * L.rScale]
    ], 6)));
    const shardCapGeo = makeLatheProfile([
        [0, -0.015 * L.rScale],
        [0.078 * L.rScale, -0.015 * L.rScale],
        [0.082 * L.rScale, 0.012 * L.rScale],
        [0.068 * L.rScale, 0.028 * L.rScale],
        [0, 0.028 * L.rScale]
    ], 6);
    const shardGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * L.rScale, 0));

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const elev = (0.24 + (i % 2) * 0.18) * L.rScale;
        const sx = Math.sin(ang) * L.rShardOrbit;
        const sz = Math.cos(ang) * L.rShardOrbit;
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.14;

        const shard = makeMesh(`vfx_rune_shard_${i + 1}`, shardBodyGeo, matStone);
        shard.position.set(sx, elev, sz);
        shard.rotation.set(tiltX, ang, tiltZ);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const cap = makeMesh(`vfx_shard_cap_${i + 1}`, shardCapGeo, matBrass);
        cap.position.set(sx, elev - 0.06 * L.rScale, sz);
        cap.rotation.set(tiltX, ang, tiltZ);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);

        const gem = makeMesh(`vfx_shard_gem_${i + 1}`, shardGemGeo, matCoreSolid, false);
        gem.position.set(Math.sin(ang) * (L.rShardOrbit - 0.068 * L.rScale), elev + 0.03 * L.rScale, Math.cos(ang) * (L.rShardOrbit - 0.068 * L.rScale));
        gem.rotation.set(0, ang, 0);
        gem.userData.allowFloat = true;
        ringOuterPivot.add(gem);
    }
    shardBodyGeo.dispose();
    shardCapGeo.dispose();
    shardGemGeo.dispose();

    if (L.ringTiers >= 2) {
        for (let a = 0; a < 3; a++) {
            const outerArcGeo = makeShockwaveRingGeo(L.rMid * 0.96, L.rOuter * 0.88, 0.11 * L.rScale, {
                arcDeg: 102, startDeg: a * 120, waveCount: 3
            });
            const outerArc = makeMesh(`vfx_outer_glyph_arc_${a + 1}`, outerArcGeo, matGlyphMask, false);
            outerArc.position.y = 0.11 * L.rScale;
            outerArc.userData.allowFloat = true;
            ringOuterPivot.add(outerArc);
            outerArcGeo.dispose();
        }
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.22 * L.rScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rInner * 0.82, L.rInner * 1.24, 0.13 * L.rScale, {
            arcDeg: 108, startDeg: a * 120 + 28, waveCount: 3
        });
        const innerArc = makeMesh(`vfx_inner_glyph_arc_${a + 1}`, innerArcGeo, matGlyphMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    if (L.ringTiers >= 3) {
        const crownPrismGeo = makeFaceted(new THREE.OctahedronGeometry(0.065 * L.rScale, 0));
        for (let a = 0; a < 3; a++) {
            const crownArcGeo = makeShockwaveRingGeo(L.rInner * 1.15, L.rMid * 0.98, 0.10 * L.rScale, {
                arcDeg: 96, startDeg: a * 120 + 60, waveCount: 2
            });
            const crownArc = makeMesh(`vfx_crown_glyph_arc_${a + 1}`, crownArcGeo, matRuneMask, false);
            crownArc.position.y = L.upperTierY;
            crownArc.userData.allowFloat = true;
            ringInnerPivot.add(crownArc);
            crownArcGeo.dispose();
        }
        for (let k = 0; k < 4; k++) {
            const ka = (k / 4) * Math.PI * 2 + 0.4;
            const prism = makeMesh(`vfx_crown_prism_${k + 1}`, crownPrismGeo, matBrass);
            prism.position.set(Math.sin(ka) * L.rMid * 0.86, L.upperTierY + 0.05 * L.rScale, Math.cos(ka) * L.rMid * 0.86);
            prism.rotation.set(0.3, ka, 0.25);
            prism.userData.allowFloat = true;
            ringInnerPivot.add(prism);
        }
        crownPrismGeo.dispose();
    }

    if (hasPowerArcs) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rScale, 0.70 * L.rScale, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.25, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.y = -0.14 * L.rScale;
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.2;
            const pA = [Math.sin(ba) * L.rMid * 0.92, 0.04 * L.rScale, Math.cos(ba) * L.rMid * 0.92];
            const pB = [Math.sin(ba + 0.45) * L.rCore * 1.15, (L.coreY - 0.22 * L.rScale) + (b - 1) * 0.08 * L.rScale, Math.cos(ba + 0.45) * L.rCore * 1.15];
            const boltGeo = makeLightningBoltGeo(pA, pB, { segments: 8, jaggedness: 0.065 * L.rScale, radius: 0.016 * L.rScale, branches: 1, seed: 41 + b * 17 });
            const bolt = makeMesh(`vfx_power_arc_${b + 1}`, boltGeo, matArc, false);
            bolt.userData.allowFloat = true;
            ringInnerPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.32 * L.rScale],
        [L.rCore * 0.62, -0.14 * L.rScale],
        [L.rCore, 0.02 * L.rScale],
        [L.rCore * 0.68, 0.18 * L.rScale],
        [0, 0.34 * L.rScale]
    ], 6));
    const shellPair = makeVolumetricShellPair('vfx_energy_core', coreCrystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreCrystalGeo.dispose();

    const gimbalPts = [];
    for (let g = 0; g < 16; g++) {
        const ga = (g / 16) * Math.PI * 2;
        gimbalPts.push([Math.cos(ga) * L.rGimbal, 0, Math.sin(ga) * L.rGimbal]);
    }
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.018 * L.rScale, 24, 6, { closed: true, profile: 'd_trim' });
    const gimbal = markNamedPart(makeMesh('vfx_core_gimbal', gimbalGeo, matBrass));
    gimbal.rotation.set(0.48, 0.2, 0.24);
    gimbal.userData.allowFloat = true;
    corePivot.add(gimbal);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.35;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.sin(ma) * L.rGimbal * 1.24, (m % 2 === 0 ? 0.14 : -0.14) * L.rScale, Math.cos(ma) * L.rGimbal * 1.24);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}