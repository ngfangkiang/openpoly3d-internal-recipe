// Asset: arcane_shield_prism | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Safe MASK + Single-Shell Volumetric Hybrid

export const meta = {
    id: 'arcane_shield_prism',
    name: 'Arcane Shield Prism',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'barrier_shield', 'night_beacon'],
    sceneTags: ['vfx', 'arcane', 'shield', 'prism', 'magic', 'ward', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_aegis', 'amethyst_ward'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        facetCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAegisCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Aegis Prism', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.0, facetCount: 6, hasAegisCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Ward', values: { colorway: 'solar_aegis', accentColor: '', radius: 0.75, facetCount: 4, hasAegisCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Amethyst Bastion', values: { colorway: 'amethyst_ward', accentColor: '', radius: 1.35, facetCount: 8, hasAegisCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Barrier Surge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.05, facetCount: 6, hasAegisCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Bastion Ring', values: { colorway: 'solar_aegis', accentColor: '#FF9E2C', radius: 1.20, facetCount: 8, hasAegisCrown: false, nightMode: false } }
    },
    relatedAssets: ['arcane_leyline_obelisk', 'runic_ward_lantern', 'aegis_paladin_chibi', 'astral_spellbook_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_aegis', 'amethyst_ward'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const facetCount = clampInt(options.facetCount, 4, 8, 6);
    const hasAegisCrown = options.hasAegisCrown !== undefined ? Boolean(options.hasAegisCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, facetCount, hasAegisCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF',
            stone: '#2E3646',
            armor: '#3F4B63',
            brass: '#D4A24C'
        },
        solar_aegis: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#3E3830',
            armor: '#594D3D',
            brass: '#E0B254'
        },
        amethyst_ward: {
            ramp: ['#FFFFFF', '#F3B8FF', '#9B4DFF', '#260B47'],
            glow: '#C95BFF',
            stone: '#322940',
            armor: '#4A3B61',
            brass: '#D2A66A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.58,
        rBezel: radius * 0.88,
        rFacetOrbit: radius * 0.76,
        rPrism: radius * 0.24,
        prismHalfH: radius * 0.42,
        coreY: radius * 0.86,
        crownY: radius * 1.36,
        plinthH: 0.024,
        facetW: radius * 0.30,
        facetH: radius * 0.50,
        facetD: radius * 0.045
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_prism_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_prism_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matArmorFrame = makeMat('mat_prism_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.55
    });
    const matBrass = makeMat('mat_prism_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_prism_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_prism_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_prism_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_prism_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_prism_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#121824';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.86;
            const py = cy + Math.sin(a) * r * 0.86;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.64;
            const py = cy + Math.sin(a) * r * 0.64;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.4, roughness: 0.28, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prism_stone) matByName.mat_prism_stone.color.set(p.stone);
        if (matByName.mat_prism_armor) matByName.mat_prism_armor.color.set(p.armor);
        if (matByName.mat_prism_brass) matByName.mat_prism_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_prism_rune_mask', 0.80, 1.55],
            ['mat_prism_glyph_mask', 0.76, 1.50],
            ['mat_prism_core_solid', 0.92, 1.75],
            ['mat_prism_halo_blend', 0.62, 1.30],
            ['mat_prism_seal_decal', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Grounded daylight-backing octagonal plinth + gilded bezel + arcane sigil decal
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.02, L.plinthH * 0.75],
        [L.rOuter * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rBezel, L.plinthH + 0.004, Math.sin(a) * L.rBezel]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.018 * L.rBase, 24, 8, { closed: true });
    const bezel = markNamedPart(makeMesh('vfx_base_bezel', bezelGeo, matBrass));
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal('vfx_base_seal_decal', backing, matSealDecal, [L.rInner * 1.48, L.rInner * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.rBase, 0.14 * L.rBase, 0.16 * L.rBase, 0.018 * L.rBase, 2), 0.14);
    const pylonCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rBase, 0)), 0.16);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(a) * L.rOuter * 0.90;
        const pz = Math.sin(a) * L.rOuter * 0.90;
        const pylon = makeMesh(`vfx_base_pylon_${i + 1}`, pylonGeo, matStone);
        pylon.position.set(px, L.plinthH + 0.055 * L.rBase, pz);
        pylon.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(pylon);

        const cap = makeMesh(`vfx_pylon_gem_${i + 1}`, pylonCapGeo, matBrass);
        cap.position.set(px, L.plinthH + 0.145 * L.rBase, pz);
        cap.rotation.y = a;
        animGroup.add(cap);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();

    // Outer counter-rotating shield facet ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.76, L.rOuter * 0.95, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // Sculpted hexagonal kite-shield barrier facets
    const hw = L.facetW * 0.5;
    const hh = L.facetH * 0.5;
    const shieldPts = [
        [0, hh],
        [hw, hh * 0.48],
        [hw * 0.86, -hh * 0.42],
        [0, -hh],
        [-hw * 0.86, -hh * 0.42],
        [-hw, hh * 0.48]
    ];
    const facetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.facetD, 0.014 * L.rBase, {
        axis: 'z', bevelSegments: 2, smoothBevel: false
    }), 0.16);
    const facetTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.facetW * 0.34, L.facetH * 0.46, L.facetD * 1.45, 0.010 * L.rBase, 2), 0.14);

    for (let i = 0; i < facetCount; i++) {
        const a = (i / facetCount) * Math.PI * 2;
        const yOff = L.coreY - (L.plinthH + 0.012) + (i % 2 === 0 ? 0.04 : -0.04) * L.rBase;
        const fx = Math.cos(a) * L.rFacetOrbit;
        const fz = Math.sin(a) * L.rFacetOrbit;

        const facet = makeMesh(`vfx_shield_facet_${i + 1}`, facetGeo, matArmorFrame);
        facet.position.set(fx, yOff, fz);
        facet.rotation.set(0, -a + Math.PI * 0.5, 0);
        facet.rotateX(-0.14);
        facet.userData.allowFloat = true;
        ringOuterPivot.add(facet);

        const gem = makeMesh(`vfx_shield_gem_${i + 1}`, facetTrimGeo, matCoreSolid, false);
        gem.position.set(fx * 1.03, yOff, fz * 1.03);
        gem.rotation.copy(facet.rotation);
        gem.userData.allowFloat = true;
        ringOuterPivot.add(gem);
    }
    facetGeo.dispose();
    facetTrimGeo.dispose();

    // Inner counter-rotating arcane glyph ribbons + optional upper aegis crown
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY * 0.52, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.84, L.rInner * 1.08, 0.11 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.025 * L.rBase
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasAegisCrown) {
        const crownRelY = L.crownY - L.coreY * 0.52;
        for (let a = 0; a < 3; a++) {
            const crownGeo = makeShockwaveRingGeo(L.rInner * 0.56, L.rInner * 0.82, 0.08 * L.rBase, {
                arcDeg: 98, startDeg: a * 120 + 40, waveCount: 4, waveAmp: 0.02 * L.rBase
            });
            const crownM = makeMesh(`vfx_aegis_crown_arc_${a + 1}`, crownGeo, matGlyphMask, false);
            crownM.position.set(0, crownRelY, 0);
            crownM.userData.allowFloat = true;
            ringInnerPivot.add(crownM);
            crownGeo.dispose();
        }

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.35;
            const pA = [Math.cos(ba) * L.rOuter * 0.78, -L.coreY * 0.34, Math.sin(ba) * L.rOuter * 0.78];
            const pB = [Math.cos(ba) * L.rPrism * 1.15, L.coreY * 0.44, Math.sin(ba) * L.rPrism * 1.15];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 8, jaggedness: 0.055 * L.rBase, radius: 0.012 * L.rBase, branches: 1, seed: 41 + b * 17
            });
            const bolt = makeMesh(`vfx_arcane_tether_${b + 1}`, boltGeo, matCoreSolid, false);
            bolt.userData.allowFloat = true;
            ringInnerPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    // Floating central prism assembly: float_pivot (bobbing) -> core_pivot (energy_core)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: 0,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.055,
            bobHz: roleProfile.idleMotion.bobHz || 0.85
        }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Hero 6-sided bipyramidal arcane prism with single-shell volumetric halo
    const prismRawGeo = makeLatheProfile([
        [0, -L.prismHalfH],
        [L.rPrism * 0.88, -L.prismHalfH * 0.26],
        [L.rPrism, 0],
        [L.rPrism * 0.88, L.prismHalfH * 0.26],
        [0, L.prismHalfH]
    ], 6);
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(prismRawGeo), 0.18);
    const shellPair = makeVolumetricShellPair('vfx_prism_core', prismGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    prismGeo.dispose();

    // Sculpted brass equatorial collar + top/bottom crown finials on the central prism
    const collarPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        collarPts.push([Math.cos(a) * L.rPrism * 1.24, 0, Math.sin(a) * L.rPrism * 1.24]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * L.rBase, 18, 6, { closed: true });
    const collar = markNamedPart(makeMesh('vfx_prism_collar', collarGeo, matBrass));
    collar.userData.allowFloat = true;
    corePivot.add(collar);
    collarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.rBase, 0)), 0.16);
    const topCap = makeMesh('vfx_prism_cap_top', finialGeo, matBrass);
    topCap.position.set(0, L.prismHalfH + 0.095 * L.rBase, 0);
    topCap.scale.set(0.75, 1.35, 0.75);
    topCap.userData.allowFloat = true;
    corePivot.add(topCap);

    const botCap = makeMesh('vfx_prism_cap_bot', finialGeo, matBrass);
    botCap.position.set(0, -(L.prismHalfH + 0.095 * L.rBase), 0);
    botCap.scale.set(0.75, 1.35, 0.75);
    botCap.userData.allowFloat = true;
    corePivot.add(botCap);
    finialGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rBase, 0)), 0.14);
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
        const mote = makeMesh(`vfx_prism_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.42 * L.rBase, (m % 2 === 0 ? 0.18 : -0.18) * L.rBase, Math.sin(ma) * 0.42 * L.rBase);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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