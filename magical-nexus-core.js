// Asset: magical_nexus_core | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'magical_nexus_core',
    name: 'Magical Nexus Core',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'energy_core', 'night_beacon'],
    sceneTags: ['vfx', 'nexus', 'core', 'magic', 'arcane', 'crystal', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'aether_magenta', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasVortexCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Nexus Core', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.0, pylonCount: 4, hasVortexCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Aether Node', values: { colorway: 'aether_magenta', accentColor: '', radius: 0.75, pylonCount: 3, hasVortexCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Nexus', values: { colorway: 'solar_gold', accentColor: '', radius: 1.35, pylonCount: 6, hasVortexCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.05, pylonCount: 4, hasVortexCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Aether Pentagram Core', values: { colorway: 'aether_magenta', accentColor: '#FF3B6B', radius: 1.20, pylonCount: 5, hasVortexCrown: false, nightMode: false } }
    },
    relatedAssets: ['arcane_pylon_conduit', 'runic_teleport_pad', 'mana_shard_cluster', 'celestial_astrolabe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'aether_magenta', 'solar_gold'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasVortexCrown = options.hasVortexCrown !== undefined ? Boolean(options.hasVortexCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasVortexCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF', stone: '#363E4D', obsidian: '#232836', brass: '#D4A24C'
        },
        aether_magenta: {
            ramp: ['#FFFFFF', '#FFB3E6', '#D926A9', '#2E0938'],
            glow: '#FF3B6B', stone: '#3E3347', obsidian: '#271E30', brass: '#C99B5B'
        },
        solar_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C', stone: '#4A4338', obsidian: '#2F2A24', brass: '#DFB153'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rPlinth: radius * 0.96,
        rSeal: radius * 0.44,
        rInner: radius * 0.54,
        rOuter: radius * 0.98,
        rPylonRing: radius * 0.80,
        rGimbal: radius * 0.46,
        rCore: radius * 0.21,
        rMote: radius * 0.052,
        plinthH: radius * 0.072,
        pylonH: radius * 0.68,
        coreY: radius * 0.92,
        vortexH: radius * 1.42,
        pylonCount,
        hasVortexCrown
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBolt = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortexFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_nexus_backing', 'stone_mineral', {
        color: '#181D26', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_nexus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_nexus_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.52, metalness: 0.14
    });
    const matBrass = makeMat('mat_nexus_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matRuneMask = makeMat('mat_nexus_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_nexus_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matBoltMask = makeMat('mat_nexus_bolt_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_nexus_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortexFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_nexus_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_nexus_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matTipCrystal = makeMat('mat_nexus_tip_crystal', 'emissive_core', {
        color: '#E8FAFF', roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_nexus_seal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            const rA = k % 2 === 0 ? w * 0.41 : w * 0.28;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.10, cy + Math.sin(a) * w * 0.10);
            ctx2d.lineTo(cx + Math.cos(a) * rA, cy + Math.sin(a) * rA);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects.scrollUV || [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matBoltMask, { scrollUV: [0, -1.8], pulseHz: 2.2, pulseAmpRange: [0.70, 1.35] });
    registerMaterialEffect(matVortexMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.5, pulseAmpRange: [0.72, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nexus_stone) matByName.mat_nexus_stone.color.set(p.stone);
        if (matByName.mat_nexus_obsidian) matByName.mat_nexus_obsidian.color.set(p.obsidian);
        if (matByName.mat_nexus_brass) matByName.mat_nexus_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_nexus_rune_mask', 0.78, 1.55],
            ['mat_nexus_glyph_mask', 0.72, 1.50],
            ['mat_nexus_bolt_mask', 0.88, 1.65],
            ['mat_nexus_vortex_mask', 0.68, 1.45],
            ['mat_nexus_core_solid', 0.92, 1.80],
            ['mat_nexus_halo_blend', 0.60, 1.30],
            ['mat_nexus_tip_crystal', 0.72, 1.55],
            ['mat_nexus_seal_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary Ground Plinth (Daylight Contrast Backing + Brass Bezel + Central Seal Pad)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.03, 0],
        [L.rPlinth * 1.01, L.plinthH * 0.45],
        [L.rPlinth * 0.94, L.plinthH],
        [L.rSeal * 1.14, L.plinthH],
        [L.rSeal * 1.06, L.plinthH * 0.78],
        [0, L.plinthH * 0.78]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('nexus_daylight_plinth', plinthGeo, matBacking));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rSeal * 1.04, L.plinthH * 0.78],
        [L.rSeal * 1.16, L.plinthH * 0.78],
        [L.rSeal * 1.18, L.plinthH * 1.12],
        [L.rSeal * 1.08, L.plinthH * 1.16],
        [L.rSeal * 1.02, L.plinthH * 0.94],
        [L.rSeal * 1.04, L.plinthH * 0.78]
    ], 24);
    const bezelMesh = markNamedPart(makeMesh('nexus_plinth_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const sealPadGeo = makeLatheProfile([
        [0, L.plinthH * 0.70],
        [L.rSeal * 1.01, L.plinthH * 0.70],
        [L.rSeal * 0.99, L.plinthH * 0.92],
        [0, L.plinthH * 0.92]
    ], 24);
    const sealPad = markNamedPart(makeMesh('nexus_central_seal_pad', sealPadGeo, matStone));
    animGroup.add(sealPad);
    sealPadGeo.dispose();

    mountSurfaceDecal('nexus_seal_decal', sealPad, matSealDecal, [L.rSeal * 1.72, L.rSeal * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Conduit Pylons anchored on the Plinth + 3D Lightning Arcs to Core
    const pylonShaftGeo = makeRoundedBox(0.16 * L.R, L.pylonH, 0.16 * L.R, 0.025 * L.R, { segments: 2, smoothness: 2.3, taper: 0.66 });
    const pylonCollarGeo = makeLatheProfile([
        [0, 0], [0.125 * L.R, 0], [0.115 * L.R, 0.06 * L.R], [0.095 * L.R, 0.08 * L.R], [0, 0.08 * L.R]
    ], 12);
    const pylonCapGeo = makeLatheProfile([
        [0, 0], [0.095 * L.R, 0], [0.105 * L.R, 0.045 * L.R], [0.068 * L.R, 0.085 * L.R], [0, 0.085 * L.R]
    ], 12);
    const tipCrystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.052 * L.R, 0.055 * L.R], [0.044 * L.R, 0.125 * L.R], [0, 0.175 * L.R]
    ], 6));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPylonRing;
        const pz = Math.sin(ang) * L.rPylonRing;
        const baseY = L.plinthH - 0.018 * L.R;

        const collar = makeMesh(`nexus_pylon_collar_${i + 1}`, pylonCollarGeo, matBrass);
        collar.position.set(px, baseY, pz);
        collar.rotation.y = -ang;
        animGroup.add(collar);

        const shaft = makeMesh(`nexus_pylon_shaft_${i + 1}`, pylonShaftGeo, matStone);
        shaft.position.set(px, baseY + L.pylonH * 0.5, pz);
        shaft.rotation.y = -ang;
        animGroup.add(shaft);

        const capY = baseY + L.pylonH - 0.012 * L.R;
        const cap = makeMesh(`nexus_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
        cap.position.set(px, capY, pz);
        cap.rotation.y = -ang;
        animGroup.add(cap);

        const tipY = capY + 0.065 * L.R;
        const tip = makeMesh(`nexus_pylon_crystal_${i + 1}`, tipCrystalGeo, matTipCrystal);
        tip.position.set(px, tipY, pz);
        tip.rotation.y = -ang;
        animGroup.add(tip);

        const boltStart = [px * 0.96, tipY + 0.14 * L.R, pz * 0.96];
        const boltEnd = [Math.cos(ang) * L.rCore * 0.85, L.coreY, Math.sin(ang) * L.rCore * 0.85];
        const boltGeo = makeLightningBoltGeo(boltStart, boltEnd, {
            segments: 8, jaggedness: 0.055 * L.R, radius: 0.014 * L.R, branches: 1, seed: 101 + i * 17
        });
        const boltMesh = makeMesh(`nexus_conduit_arc_${i + 1}`, boltGeo, matBoltMask, false);
        boltMesh.userData.allowFloat = true;
        animGroup.add(boltMesh);
        boltGeo.dispose();
    }
    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonCapGeo.dispose();
    tipCrystalGeo.dispose();

    // Outer Counter-Rotating Rune Ring & Orbiting Obsidian Anchor Stones
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.plinthH + 0.016 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.88, L.rOuter * 1.02, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('nexus_ground_rune_ring', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const anchorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.R, 0)));
    const anchorBandGeo = makeLatheProfile([
        [0.068 * L.R, -0.018 * L.R], [0.092 * L.R, -0.014 * L.R], [0.092 * L.R, 0.014 * L.R], [0.068 * L.R, 0.018 * L.R]
    ], 8);
    for (let s = 0; s < L.pylonCount; s++) {
        const sAng = ((s + 0.5) / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
        const sx = Math.cos(sAng) * L.rOuter * 0.94;
        const sz = Math.sin(sAng) * L.rOuter * 0.94;
        const sy = (0.34 + (s % 2) * 0.16) * L.R;

        const stone = makeMesh(`nexus_anchor_stone_${s + 1}`, anchorGeo, matObsidian);
        stone.position.set(sx, sy, sz);
        stone.rotation.set(0.22, sAng, 0.16);
        stone.userData.allowFloat = true;
        ringOuterPivot.add(stone);

        const band = makeMesh(`nexus_anchor_band_${s + 1}`, anchorBandGeo, matBrass);
        band.position.set(sx, sy, sz);
        band.rotation.set(0.22, sAng, 0.16);
        band.userData.allowFloat = true;
        ringOuterPivot.add(band);
    }
    anchorGeo.dispose();
    anchorBandGeo.dispose();

    // Inner Counter-Rotating Gimbal Ring, Sector-Split Glyph Arcs & Optional Vortex Crown
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.75 }
    }));

    const gimbalOffset = makeOffsetGroup(ringInnerPivot, 'gimbal_ring_offset', { rot: [0.36, 0, 0.22] });
    const gimbalPts = [];
    const gimbalSegs = 28;
    for (let g = 0; g < gimbalSegs; g++) {
        const ga = (g / gimbalSegs) * Math.PI * 2;
        gimbalPts.push([Math.cos(ga) * L.rGimbal, 0, Math.sin(ga) * L.rGimbal]);
    }
    const gimbalRingGeo = makeTaperedTube(gimbalPts, 0.024 * L.R, { closed: true, tubularSeg: 32, radialSeg: 8, profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
    const gimbalRing = markNamedPart(makeMesh('nexus_brass_gimbal_ring', gimbalRingGeo, matBrass));
    gimbalRing.userData.allowFloat = true;
    gimbalOffset.add(gimbalRing);
    gimbalRingGeo.dispose();

    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.R, 0));
    for (let r = 0; r < 4; r++) {
        const ra = (r / 4) * Math.PI * 2;
        const rivet = makeMesh(`nexus_gimbal_node_${r + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ra) * L.rGimbal, 0, Math.sin(ra) * L.rGimbal);
        rivet.userData.allowFloat = true;
        gimbalOffset.add(rivet);
    }
    rivetGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.84, L.rInner * 1.10, 0.13 * L.R, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`nexus_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.position.set(0, -0.06 * L.R, 0);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (L.hasVortexCrown) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.R, 0.64 * L.R, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.25, waistPinch: 0.78
        });
        const vortexMesh = markNamedPart(makeMesh('nexus_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.coreY + L.plinthH + 0.04 * L.R, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const crownShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.055 * L.R, 0.08 * L.R], [0, 0.20 * L.R]
        ], 5)));
        for (let c = 0; c < 3; c++) {
            const ca = (c / 3) * Math.PI * 2;
            const cShard = makeMesh(`nexus_crown_shard_${c + 1}`, crownShardGeo, matObsidian);
            cShard.position.set(Math.cos(ca) * 0.28 * L.R, 0.44 * L.R, Math.sin(ca) * 0.28 * L.R);
            cShard.rotation.set(0.28, -ca, 0);
            cShard.userData.allowFloat = true;
            ringInnerPivot.add(cShard);
        }
        crownShardGeo.dispose();
    }

    // Levitating Energy Core (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06, bobHz: roleProfile.idleMotion.bobHz || 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.48],
        [L.rCore * 0.72, -L.rCore * 0.56],
        [L.rCore, 0],
        [L.rCore * 0.72, L.rCore * 0.56],
        [0, L.rCore * 1.48]
    ], 6));
    const coreShellPair = makeVolumetricShellPair('nexus_energy_core', coreCrystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShellPair.coreMesh.userData.allowFloat = true;
    coreShellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShellPair.group);
    coreCrystalGeo.dispose();

    const innerCageOffset = makeOffsetGroup(corePivot, 'core_cage_offset', { rot: [-0.24, 0, 0.30] });
    const cagePts = [];
    for (let k = 0; k < 20; k++) {
        const ka = (k / 20) * Math.PI * 2;
        cagePts.push([Math.cos(ka) * L.rCore * 1.32, 0, Math.sin(ka) * L.rCore * 1.32]);
    }
    const cageGeo = makeTaperedTube(cagePts, 0.016 * L.R, { closed: true, tubularSeg: 24, radialSeg: 6, normalHint: [0, 1, 0] });
    const cageMesh = markNamedPart(makeMesh('nexus_core_brass_cage', cageGeo, matBrass));
    cageMesh.userData.allowFloat = true;
    innerCageOffset.add(cageMesh);
    cageGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`nexus_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.16 : -0.16) * L.R, Math.sin(ma) * 0.34 * L.R);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('core_mount', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(plinthMesh, { name: 'col_nexus_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_nexus_core',
        type: 'sphere',
        parentNode: floatPivot,
        center: [0, 0, 0],
        radius: L.rGimbal * 1.05,
        layer: 'mechanism'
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