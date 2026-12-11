// Asset: ice_spike | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted erupting glacial ice spike VFX with permafrost crater backing, counter-rotating MASK frost runes,
// single-shell volumetric frost core, orbiting crystal shards, and optional swirling blizzard vortex.

export const meta = {
    id: 'ice_spike',
    name: 'Ice Spike',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'combat_burst', 'night_beacon'],
    sceneTags: ['vfx', 'ice', 'frost', 'spike', 'magic', 'crystal', 'winter', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'black_ice'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        spikeHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.6, step: 0.3 },
        spikeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFrostVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Spike Eruption', values: { colorway: 'glacier_cyan', accentColor: '', radius: 1.0, spikeHeight: 2.0, spikeCount: 6, hasFrostVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Frost Shard', values: { colorway: 'glacier_cyan', accentColor: '', radius: 0.75, spikeHeight: 1.4, spikeCount: 4, hasFrostVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Aurora Glacier', values: { colorway: 'aurora_violet', accentColor: '', radius: 1.35, spikeHeight: 2.6, spikeCount: 8, hasFrostVortex: true, nightMode: false } },
        night_or_state: { label: 'Midnight Cryo Surge', values: { colorway: 'glacier_cyan', accentColor: '#00E5FF', radius: 1.05, spikeHeight: 2.15, spikeCount: 6, hasFrostVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Obsidian Black Ice', values: { colorway: 'black_ice', accentColor: '#7CE8FF', radius: 1.2, spikeHeight: 2.3, spikeCount: 8, hasFrostVortex: false, nightMode: false } }
    },
    relatedAssets: ['frost_nova_ring', 'glacial_crystal_pillar', 'blizzard_vortex_spell', 'frozen_shatter_debris'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferPropVfxRoleProfile,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeSmoothBlob,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'black_ice'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const spikeHeight = clamp(options.spikeHeight, 1.4, 2.6, 2.0);
    const spikeCount = clampInt(options.spikeCount, 4, 8, 6);
    const hasFrostVortex = options.hasFrostVortex !== undefined ? Boolean(options.hasFrostVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, spikeHeight, spikeCount, hasFrostVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        glacier_cyan: {
            ice: '#8FD3F4',
            iceTrim: '#D6F3FF',
            snow: '#EEF5FB',
            rock: '#354052',
            backing: '#151D2B',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#B5F6FF', '#28B8FF', '#0C3B75']
        },
        aurora_violet: {
            ice: '#9FA8F8',
            iceTrim: '#E2E4FF',
            snow: '#EFF0FB',
            rock: '#3B344D',
            backing: '#191529',
            glow: '#8A7CFF',
            ramp: ['#FFFFFF', '#D8C8FF', '#7B5CFF', '#26145C']
        },
        black_ice: {
            ice: '#3A536B',
            iceTrim: '#9AD4EA',
            snow: '#DDEAF2',
            rock: '#242A33',
            backing: '#10151E',
            glow: '#5CE1FF',
            ramp: ['#E6FBFF', '#7CE8FF', '#1F7A9E', '#0B1E30']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        H: spikeHeight,
        rBacking: radius * 1.04,
        rBackingCap: radius * 0.94,
        rInnerRing: radius * 0.56,
        rOuterRing: radius * 0.96,
        rMain: radius * 0.30,
        rSecBase: radius * 0.16,
        rCore: radius * 0.18,
        coreY: spikeHeight * 0.38,
        vortexH: spikeHeight * 0.72,
        mainLeanX: 0.07,
        mainLeanZ: -0.05
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texFrostBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_crater_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.05
    });
    const matRock = makeMat('mat_crater_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSnow = makeMat('mat_frost_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.82, metalness: 0.02
    });
    const matIceCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matIceTrim = makeMat('mat_ice_trim', 'secondary_trim', {
        color: pal.iceTrim, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFrostWaveMask = makeMat('mat_vfx_wave_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFrostBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.58,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matFrostSigilDecal = makeCanvasDecal('mat_frost_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#9FE8FF';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8FAFF';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const x1 = cx + Math.cos(a) * rMax * 0.24;
            const y1 = cy + Math.sin(a) * rMax * 0.24;
            const x2 = cx + Math.cos(a) * rMax * 0.90;
            const y2 = cy + Math.sin(a) * rMax * 0.90;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(a) * rMax * 0.62;
            const by = cy + Math.sin(a) * rMax * 0.62;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.58;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rMax * 0.18, by + Math.sin(ba) * rMax * 0.18);
                ctx.stroke();
            }
        }
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, transparent: false,
        roughness: 0.25, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fxScroll = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0, -1.2];
    const fxPulse = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    registerMaterialEffect(matFrostWaveMask, { scrollUV: [0.32, 0], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0.22, fxScroll[1] || -1.25], pulseHz: fxPulse * 1.15, pulseAmpRange: [0.70, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crater_backing) matByName.mat_crater_backing.color.set(p.backing);
        if (matByName.mat_crater_rock) matByName.mat_crater_rock.color.set(p.rock);
        if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.ice);
        if (matByName.mat_ice_trim) matByName.mat_ice_trim.color.set(p.iceTrim);
        for (const [mName, dInt, nInt] of [
            ['mat_ice_crystal', 0.06, 0.28],
            ['mat_ice_trim', 0.10, 0.42],
            ['mat_vfx_rune_mask', 0.80, 1.55],
            ['mat_vfx_wave_mask', 0.72, 1.45],
            ['mat_vfx_vortex_mask', 0.68, 1.40],
            ['mat_vfx_core_solid', 0.92, 1.75],
            ['mat_vfx_halo_blend', 0.58, 1.25],
            ['mat_frost_sigil_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Dark Permafrost Crater Backing & Ground Frost Sigil (Daylight/Snow Readability)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.98, 0.012],
        [L.rBackingCap, 0.020],
        [0, 0.020]
    ], 32);
    const backing = markNamedPart(makeMesh('ice_crater_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const sigilSize = L.rBackingCap * 1.74;
    mountSurfaceDecal('ice_frost_sigil_decal', backing, matFrostSigilDecal, [sigilSize, sigilSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    const snowGeo = makeSmoothBlob(L.rMain * 1.85, {
        wSeg: 18, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 17
    });
    const snowCollar = markNamedPart(makeMesh('ice_snow_collar', snowGeo, matSnow));
    snowCollar.position.set(0, 0.045, 0);
    animGroup.add(snowCollar);
    snowGeo.dispose();

    // 2. Primary Sculpted Hero Ice Spire + Asymmetric Crystal Spurs
    const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rMain * 1.14, 0.02],
        [L.rMain * 0.96, L.H * 0.14],
        [L.rMain * 0.80, L.H * 0.34],
        [L.rMain * 0.54, L.H * 0.58],
        [L.rMain * 0.28, L.H * 0.80],
        [L.rMain * 0.09, L.H * 0.94],
        [0, L.H]
    ], 7)), 0.18, 0.24);
    const mainSpire = markNamedPart(makeMesh('ice_spike_main', mainSpireGeo, matIceCrystal));
    mainSpire.position.set(0, 0.008, 0);
    mainSpire.rotation.set(L.mainLeanZ, 0.28, -L.mainLeanX);
    animGroup.add(mainSpire);
    mainSpireGeo.dispose();

    const spurSpecs = [
        { name: 'ice_spike_spur_a', h: L.H * 0.58, r: L.rMain * 0.56, pos: [L.rMain * 0.42, 0.006, L.rMain * 0.22], rot: [0.18, 0.4, -0.26] },
        { name: 'ice_spike_spur_b', h: L.H * 0.46, r: L.rMain * 0.48, pos: [-L.rMain * 0.38, 0.006, -L.rMain * 0.28], rot: [-0.22, 1.2, 0.24] }
    ];
    for (const sp of spurSpecs) {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [sp.r, 0.015],
            [sp.r * 0.78, sp.h * 0.28],
            [sp.r * 0.46, sp.h * 0.64],
            [sp.r * 0.14, sp.h * 0.90],
            [0, sp.h]
        ], 6)), 0.16, 0.24);
        const spurM = markNamedPart(makeMesh(sp.name, spurGeo, matIceTrim));
        spurM.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spurM.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(spurM);
        spurGeo.dispose();
    }

    // 3. Radial Burst of Secondary Ice Spikes & Uplifted Permafrost Crater Rocks
    const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.R * 0.12, 1)), 0.12, 0.28);
    for (let i = 0; i < spikeCount; i++) {
        const ang = (i / spikeCount) * Math.PI * 2 + 0.18;
        const heightFactor = 0.32 + (i % 3) * 0.11 + (rand() - 0.5) * 0.05;
        const sH = L.H * heightFactor;
        const sR = L.rSecBase * (0.82 + (i % 2) * 0.24);
        const secGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [sR, 0.012],
            [sR * 0.76, sH * 0.30],
            [sR * 0.44, sH * 0.66],
            [sR * 0.12, sH * 0.90],
            [0, sH]
        ], 6)), 0.16, 0.24);
        const dist = L.rMain * 1.38 + (i % 2) * 0.10 * L.R;
        const secSpike = makeMesh(`ice_spike_ring_${i + 1}`, secGeo, i % 2 === 0 ? matIceCrystal : matIceTrim);
        secSpike.position.set(Math.cos(ang) * dist, 0.008, Math.sin(ang) * dist);
        const outwardTilt = 0.34 + (i % 2) * 0.12 + (rand() - 0.5) * 0.06;
        secSpike.rotation.order = 'YXZ';
        secSpike.rotation.set(0, -ang + Math.PI * 0.5, outwardTilt);
        animGroup.add(secSpike);
        secGeo.dispose();

        const rockAng = ang + Math.PI / spikeCount;
        const rockDist = L.rMain * 1.68 + (i % 2) * 0.12 * L.R;
        const rock = makeMesh(`ice_crater_rock_${i + 1}`, rockBaseGeo, matRock);
        const rScale = 0.78 + (i % 3) * 0.18;
        rock.scale.set(rScale * 1.15, rScale * 0.68, rScale * 0.95);
        rock.position.set(Math.cos(rockAng) * rockDist, 0.042 * rScale, Math.sin(rockAng) * rockDist);
        rock.rotation.set((rand() - 0.5) * 0.5, rockAng, (rand() - 0.5) * 0.45);
        animGroup.add(rock);
    }
    rockBaseGeo.dispose();

    // 4. Outer Counter-Rotating Frost Rune Ring (MASK Cutout — Zero Sort Pop)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.032, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rInnerRing * 0.84, L.rOuterRing, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // 5. Inner Counter-Rotating Frost Shockwave Sector Arcs + Optional Blizzard Vortex
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.88, L.rInnerRing * 1.24, 0.15 * L.R, {
            radialSeg: 20, ringSeg: 3, arcDeg: 108, startDeg: a * 120, waveCount: 3, waveAmp: 0.04
        });
        const arcM = makeMesh(`vfx_frost_arc_${a + 1}`, arcGeo, matFrostWaveMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasFrostVortex) {
        const vortexGeo = makeErodedVortexGeo(L.rMain * 1.25, L.rOuterRing * 0.82, L.vortexH, {
            radialSeg: 22, heightSeg: 9, twistTurns: 1.35, waistPinch: 0.22
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_frost_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.04, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 6. Floating Volumetric Frost Core (Single BLEND Shell) & Orbiting Crystal Shards
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 2));
    const corePair = makeVolumetricShellPair('ice_core_sheath', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    corePair.coreMesh.scale.set(0.75, 1.55, 0.75);
    corePair.haloMesh.scale.set(0.85, 1.65, 0.85);
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.10 * L.R],
        [0.052 * L.R, -0.02 * L.R],
        [0.042 * L.R, 0.05 * L.R],
        [0, 0.14 * L.R]
    ], 5)), 0.16, 0.24);
    for (let s = 0; s < spikeCount; s++) {
        const sa = (s / spikeCount) * Math.PI * 2 + 0.45;
        const rOrbit = L.rOuterRing * (0.58 + (s % 2) * 0.20);
        const yOff = ((s % 3) - 0.6) * 0.28 * L.H;
        const shard = makeMesh(`vfx_frost_shard_${s + 1}`, shardGeo, s % 2 === 0 ? matIceTrim : matIceCrystal);
        shard.position.set(Math.cos(sa) * rOrbit, yOff, Math.sin(sa) * rOrbit);
        shard.rotation.set(0.28, sa, -0.22);
        shard.userData.allowFloat = true;
        floatPivot.add(shard);
    }
    shardGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.R, 0));
    const moteCount = hasFrostVortex ? 6 : 4;
    for (let m = 0; m < moteCount; m++) {
        const ma = (m / moteCount) * Math.PI * 2 + 0.2;
        const mote = makeMesh(`ice_upper_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        const mR = L.rMain * (1.25 + (m % 2) * 0.45);
        const mY = L.H * (0.18 + (m / moteCount) * 0.36);
        mote.position.set(Math.cos(ma) * mR, mY, Math.sin(ma) * mR);
        mote.rotation.set(0.4, ma, 0.3);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('spire_tip_fx', animGroup, [L.mainLeanX * L.H * 0.92, L.H * 0.96, L.mainLeanZ * L.H * 0.92], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_crater_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_ice_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.H * 0.48, 0],
        radius: L.rMain * 1.18,
        height: L.H * 0.72,
        axis: 'y',
        layer: 'prop'
    });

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