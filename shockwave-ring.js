// Asset: shockwave_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)

export const meta = {
    id: 'shockwave_ring',
    name: 'Shockwave Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'impact_shockwave', 'rotary_ring', 'night_beacon'],
    sceneTags: ['vfx', 'shockwave', 'ring', 'impact', 'blast', 'combat', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kinetic_cyan', options: ['kinetic_cyan', 'magma_slam', 'void_pulse', 'solar_nova'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.80, max: 1.50, step: 0.10 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        debrisCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasLightningArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Kinetic Shockwave Ring', values: { colorway: 'kinetic_cyan', accentColor: '', radius: 1.15, ringTiers: 2, debrisCount: 8, hasLightningArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Impact Ripple', values: { colorway: 'solar_nova', accentColor: '', radius: 0.80, ringTiers: 1, debrisCount: 4, hasLightningArcs: false, nightMode: false } },
        grand_max: { label: 'Grand Magma Crater Blast', values: { colorway: 'magma_slam', accentColor: '', radius: 1.50, ringTiers: 3, debrisCount: 12, hasLightningArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Void Overcharge', values: { colorway: 'void_pulse', accentColor: '#C94BFF', radius: 1.25, ringTiers: 2, debrisCount: 10, hasLightningArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Triple-Crest Wave', values: { colorway: 'solar_nova', accentColor: '#FF9E2C', radius: 1.30, ringTiers: 3, debrisCount: 6, hasLightningArcs: false, nightMode: false } }
    },
    relatedAssets: ['arcane_vortex_rune', 'lightning_strike_pillar', 'plasma_slash_arc', 'frost_nova_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeShockwaveRingGeo, makeSlashArcGeo, makeLightningBoltGeo,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kinetic_cyan', 'magma_slam', 'void_pulse', 'solar_nova'], 'kinetic_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.50, 1.15);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const debrisCount = clampInt(options.debrisCount, 4, 12, 8);
    const hasLightningArcs = options.hasLightningArcs !== undefined ? Boolean(options.hasLightningArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, debrisCount, hasLightningArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        kinetic_cyan: { ramp: ['#FFFFFF', '#A6F8FF', '#00A3FF', '#0C1E4A'], glow: '#00E5FF', rock: '#3B424F', trim: '#7D8FA3', crack: '#7CEEFF' },
        magma_slam: { ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'], glow: '#FF7B24', rock: '#3D3130', trim: '#8F6B4A', crack: '#FFAE42' },
        void_pulse: { ramp: ['#FFFFFF', '#F0A6FF', '#9D2BFF', '#240842'], glow: '#C94BFF', rock: '#352B42', trim: '#7C6E96', crack: '#E28CFF' },
        solar_nova: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', rock: '#4A4338', trim: '#C29B53', crack: '#FFD970' }
    };
    const pal = PALETTES[colorway] || PALETTES.kinetic_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rInner: radius * 0.44,
        rMid: radius * 0.72,
        rOuter: radius * 0.98,
        rCore: radius * 0.17,
        rCollar: radius * 0.28,
        crestH: radius * 0.25,
        midCrestH: radius * 0.19,
        upperCrestH: radius * 0.15,
        coreY: radius * 0.36,
        backingH: 0.018
    });

    const texPulseFlipbook = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texCrestWave = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBandGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSlashWind = makeVfxAlphaGradient('slash_crescent', { size: 128, wrap: 'clamp', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_crater_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matImpactRock = makeMat('mat_impact_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matImpactTrim = makeMat('mat_impact_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.82
    });
    const matFlipbookPulse = makeMat('mat_shockwave_pulse_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShockwaveCrest = makeMat('mat_shockwave_crest_mask', 'emissive_core', {
        color: '#FFFFFF', map: texCrestWave, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphBand = makeMat('mat_shockwave_band_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBandGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matWindShear = makeMat('mat_shockwave_wind_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSlashWind, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_shockwave_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_shockwave_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCraterDecal = makeCanvasDecal('mat_crater_fracture_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.92)');
        grad.addColorStop(0.28, pal.crack);
        grad.addColorStop(0.72, 'rgba(18,24,34,0.75)');
        grad.addColorStop(1.0, 'rgba(12,16,24,0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.crack;
        ctx.lineWidth = 4;
        for (const frac of [0.34, 0.58, 0.82]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.lineWidth = 3;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = rMax * 0.22;
            const r1 = rMax * (i % 2 === 0 ? 0.94 : 0.74);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a + 0.06) * (r0 + r1) * 0.5, cy + Math.sin(a + 0.06) * (r0 + r1) * 0.5);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.45, metalness: 0.05, alphaTest: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fxPulseHz = roleProfile?.materialEffects?.pulseHz || 1.8;
    const fxFlipFps = roleProfile?.materialEffects?.flipbookFps || 18;
    registerMaterialEffect(matFlipbookPulse, { flipbookGrid: [4, 4], flipbookFps: fxFlipFps, pulseHz: fxPulseHz, pulseAmpRange: [0.75, 1.32] });
    registerMaterialEffect(matShockwaveCrest, { scrollUV: [0, -1.6], pulseHz: fxPulseHz, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matGlyphBand, { scrollUV: [0.55, 0], pulseHz: 1.4, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matWindShear, { scrollUV: [-0.85, 0], pulseHz: 2.1, pulseAmpRange: [0.70, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kinetic_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_impact_rock) matByName.mat_impact_rock.color.set(p.rock);
        if (matByName.mat_impact_trim) matByName.mat_impact_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_shockwave_pulse_mask', 0.80, 1.55],
            ['mat_shockwave_crest_mask', 0.85, 1.65],
            ['mat_shockwave_band_mask', 0.72, 1.50],
            ['mat_shockwave_wind_mask', 0.68, 1.40],
            ['mat_shockwave_core_solid', 0.95, 1.85],
            ['mat_shockwave_halo_blend', 0.62, 1.35],
            ['mat_crater_fracture_decal', 0.45, 1.15]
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
        [L.rOuter * 1.03, 0.012],
        [L.rOuter * 0.96, L.backingH],
        [L.rInner * 0.48, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_crater_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const decalSize = L.rOuter * 1.68;
    mountSurfaceDecal('vfx_crater_fracture_decal', backing, matCraterDecal, [decalSize, decalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.11 * L.rBase, 1)));
    const anchorGeo = makeRoundedBox(0.11 * L.rBase, 0.048 * L.rBase, 0.16 * L.rBase, 0.014 * L.rBase, 2);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.28;
        const ridge = makeMesh(`vfx_crater_ridge_${i + 1}`, ridgeGeo, matImpactRock);
        const rDist = L.rOuter * (0.86 + (i % 2) * 0.06);
        ridge.position.set(Math.cos(ang) * rDist, 0.036 * L.rBase, Math.sin(ang) * rDist);
        ridge.scale.set(1.35 + (i % 2) * 0.25, 0.55 + (i % 2) * 0.18, 0.82);
        ridge.rotation.set(0.14 + (rand() - 0.5) * 0.10, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(ridge);

        const aAng = ang + Math.PI * 0.25;
        const anchor = makeMesh(`vfx_rim_anchor_${i + 1}`, anchorGeo, matImpactTrim);
        anchor.position.set(Math.cos(aAng) * L.rOuter * 0.94, 0.022 * L.rBase, Math.sin(aAng) * L.rOuter * 0.94);
        anchor.rotation.set(0.08, -aAng + Math.PI * 0.5, 0);
        animGroup.add(anchor);
    }
    ridgeGeo.dispose();
    anchorGeo.dispose();

    const baseSpin = roleProfile?.idleMotion?.spinRpm || 22;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: baseSpin, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const pulseDiscGeo = new THREE.RingGeometry(L.rInner * 0.52, L.rOuter * 0.96, 32);
    pulseDiscGeo.rotateX(-Math.PI * 0.5);
    const pulseDisc = markNamedPart(makeMesh('vfx_pulse_disc', pulseDiscGeo, matFlipbookPulse, false));
    pulseDisc.userData.allowFloat = true;
    ringOuterPivot.add(pulseDisc);
    pulseDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const crestGeo = makeShockwaveRingGeo(L.rMid * 0.92, L.rOuter * 1.04, L.crestH, {
            radialSeg: 24, ringSeg: 4, waveCount: 4, waveAmp: 0.045 * L.rBase, arcDeg: 108, startDeg: a * 120
        });
        const crestMesh = makeMesh(`vfx_wave_crest_${a + 1}`, crestGeo, matShockwaveCrest, false);
        crestMesh.position.y = 0.018 * L.rBase;
        crestMesh.userData.allowFloat = true;
        ringOuterPivot.add(crestMesh);
        crestGeo.dispose();
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.11 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.round(baseSpin * 1.45), spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.1 }
    }));

    if (ringTiers >= 2) {
        for (let a = 0; a < 3; a++) {
            const midArcGeo = makeShockwaveRingGeo(L.rInner * 0.88, L.rMid * 0.96, L.midCrestH, {
                radialSeg: 20, ringSeg: 3, waveCount: 5, waveAmp: 0.032 * L.rBase, arcDeg: 104, startDeg: a * 120 + 60
            });
            const midArc = makeMesh(`vfx_mid_wave_${a + 1}`, midArcGeo, matGlyphBand, false);
            midArc.userData.allowFloat = true;
            ringInnerPivot.add(midArc);
            midArcGeo.dispose();

            const slashGeo = makeSlashArcGeo(L.rMid * 0.96, L.rOuter * 1.12, {
                arcDeg: 96, radialSeg: 18, ringSeg: 2, archY: 0.075 * L.rBase
            });
            const slashMesh = makeMesh(`vfx_wind_shear_${a + 1}`, slashGeo, matWindShear, false);
            slashMesh.position.y = 0.14 * L.rBase;
            slashMesh.rotation.set(0.14, (a / 3) * Math.PI * 2 + 0.35, 0.08);
            slashMesh.userData.allowFloat = true;
            ringOuterPivot.add(slashMesh);
            slashGeo.dispose();
        }
    }

    if (ringTiers >= 3) {
        for (let a = 0; a < 3; a++) {
            const crownGeo = makeShockwaveRingGeo(L.rInner * 0.62, L.rMid * 0.78, L.upperCrestH, {
                radialSeg: 18, ringSeg: 3, waveCount: 6, waveAmp: 0.028 * L.rBase, arcDeg: 98, startDeg: a * 120 + 30
            });
            const crownMesh = makeMesh(`vfx_upper_crown_${a + 1}`, crownGeo, matShockwaveCrest, false);
            crownMesh.position.y = 0.24 * L.rBase;
            crownMesh.userData.allowFloat = true;
            ringInnerPivot.add(crownMesh);
            crownGeo.dispose();
        }
    }

    const debrisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.072 * L.rBase, 1)));
    for (let i = 0; i < debrisCount; i++) {
        const ang = (i / debrisCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const tierFrac = (i % 3) * 0.33;
        const rOrb = L.rMid + (L.rOuter - L.rMid) * (0.28 + tierFrac * 0.85);
        const yOrb = (0.14 + tierFrac * 0.24) * L.rBase;
        const matChunk = i % 3 === 0 ? matImpactTrim : matImpactRock;
        const chunk = makeMesh(`vfx_debris_chunk_${i + 1}`, debrisGeo, matChunk);
        chunk.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        chunk.scale.set(0.75 + rand() * 0.55, 0.55 + rand() * 0.45, 0.80 + rand() * 0.50);
        chunk.rotation.set(rand() * 1.4, ang, rand() * 1.2);
        chunk.userData.allowFloat = true;
        ringOuterPivot.add(chunk);
    }
    debrisGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 1.05 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 2));
    const shellPair = makeVolumetricShellPair('vfx_epicenter_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rCollar * 0.80, -0.022 * L.rBase],
        [L.rCollar, -0.012 * L.rBase],
        [L.rCollar, 0.012 * L.rBase],
        [L.rCollar * 0.80, 0.022 * L.rBase],
        [L.rCollar * 0.80, -0.022 * L.rBase]
    ], 24);
    const collarMesh = markNamedPart(makeMesh('vfx_core_collar', collarGeo, matImpactTrim));
    collarMesh.rotation.set(0.22, 0, -0.16);
    collarMesh.userData.allowFloat = true;
    floatPivot.add(collarMesh);
    collarGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.40;
        const shard = makeMesh(`vfx_core_shard_${m + 1}`, shardGeo, matCoreSolid, false);
        shard.position.set(Math.cos(ma) * L.rCollar * 1.28, (m % 2 === 0 ? 0.09 : -0.09) * L.rBase, Math.sin(ma) * L.rCollar * 1.28);
        shard.rotation.set(0.4, ma, 0.3);
        shard.userData.allowFloat = true;
        floatPivot.add(shard);
    }
    shardGeo.dispose();

    if (hasLightningArcs) {
        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + 0.55;
            const pA = [Math.cos(ba) * L.rCore * 0.85, L.coreY - 0.11 * L.rBase, Math.sin(ba) * L.rCore * 0.85];
            const pB = [Math.cos(ba + 0.24) * L.rOuter * 0.86, 0.14 * L.rBase, Math.sin(ba + 0.24) * L.rOuter * 0.86];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 9, jaggedness: 0.075 * L.rBase, radius: 0.016 * L.rBase, branches: 1, seed: 101 + b * 37
            });
            const boltMesh = makeMesh(`vfx_discharge_arc_${b + 1}`, boltGeo, matShockwaveCrest, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shockwave_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}