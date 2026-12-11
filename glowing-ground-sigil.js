// Asset: glowing_ground_sigil | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored arcane sigil with daylight dark-backing plinth, 512px concentric rune decal,
// counter-rotating MASK glyph tiers, faceted floating rune stones, and volumetric core crystal.

export const meta = {
    id: 'glowing_ground_sigil',
    name: 'Glowing Ground Sigil',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'teleport_pad'],
    sceneTags: ['vfx', 'sigil', 'rune', 'magic', 'arcane', 'ground_rune', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_gold', 'eldritch_violet', 'ember_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.45, step: 0.10 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOuterPillars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Ground Sigil', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.05, ringTiers: 3, shardCount: 6, hasOuterPillars: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Seal', values: { colorway: 'solar_gold', accentColor: '', radius: 0.75, ringTiers: 2, shardCount: 4, hasOuterPillars: false, nightMode: false } },
        grand_max: { label: 'Grand Eldritch Circle', values: { colorway: 'eldritch_violet', accentColor: '', radius: 1.45, ringTiers: 4, shardCount: 8, hasOuterPillars: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.15, ringTiers: 3, shardCount: 6, hasOuterPillars: true, nightMode: true } },
        alt_silhouette: { label: 'Ember Forge Ritual', values: { colorway: 'ember_forge', accentColor: '#FF9E2C', radius: 1.25, ringTiers: 4, shardCount: 6, hasOuterPillars: false, nightMode: false } }
    },
    relatedAssets: ['arcane_crystal_pylon', 'runic_teleport_pad', 'floating_quest_beacon', 'elemental_vortex_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_gold', 'eldritch_violet', 'ember_forge'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.45, 1.05);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasOuterPillars = options.hasOuterPillars !== undefined ? Boolean(options.hasOuterPillars) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasOuterPillars, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#180B4A'],
            glow: '#00E5FF',
            stone: '#363E4D',
            backing: '#151A24',
            metal: '#B8C4D0'
        },
        solar_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#4A4338',
            backing: '#1F1B16',
            metal: '#D4A24C'
        },
        eldritch_violet: {
            ramp: ['#FFFFFF', '#F3B8FF', '#A832FF', '#280747'],
            glow: '#D455FF',
            stone: '#383047',
            backing: '#171221',
            metal: '#9EA8BC'
        },
        ember_forge: {
            ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'],
            glow: '#FF6B2B',
            stone: '#3F3432',
            backing: '#1B1514',
            metal: '#C48A47'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ramp4 = pal.ramp || roleProfile.colorRamp4;

    const L = strictLayout({
        rOuter: radius,
        rBackingFlat: radius * 0.94,
        rBezelOuter: radius * 1.04,
        rMid: radius * 0.68,
        rInner: radius * 0.44,
        rPillar: radius * 0.98,
        rCore: radius * 0.16,
        backingH: 0.022,
        bezelH: 0.034,
        outerPivotY: 0.038,
        innerPivotY: 0.17 * radius,
        midTierY: 0.34 * radius,
        coreY: 0.56 * radius,
        vortexH: 0.92 * radius,
        pillarH: 0.36 * radius,
        ringTiers,
        shardCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: ramp4 });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: ramp4 });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: ramp4 });

    const matBacking = makeMat('mat_sigil_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_sigil_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_sigil_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_sigil_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_sigil_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_sigil_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_sigil_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_sigil_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_sigil_ground_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;

        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, r * 0.06, cx, cy, r);
        grad.addColorStop(0.0, '#101520');
        grad.addColorStop(0.82, '#141B29');
        grad.addColorStop(1.0, '#0B0F17');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = ramp4[1];
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = ramp4[2];
        ctx.lineWidth = Math.max(3, w * 0.010);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        // 8-point arcane star geometry
        ctx.strokeStyle = ramp4[0];
        ctx.lineWidth = Math.max(3, w * 0.012);
        for (let k = 0; k < 2; k++) {
            const rot = (k * Math.PI) / 4;
            ctx.beginPath();
            for (let i = 0; i <= 4; i++) {
                const a = rot + (i * Math.PI) / 2;
                const px = cx + Math.cos(a) * r * 0.74;
                const py = cy + Math.sin(a) * r * 0.74;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Radial rune ticks between outer concentric circles
        ctx.strokeStyle = ramp4[1];
        ctx.lineWidth = Math.max(2, w * 0.008);
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = r * (i % 3 === 0 ? 0.77 : 0.80);
            const r1 = r * 0.90;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        // Center sigil eye diamond
        ctx.fillStyle = ramp4[0];
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.35,
        roughness: 0.32,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.15], pulseHz: 1.75, pulseAmpRange: [0.70, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sigil_backing) matByName.mat_sigil_backing.color.set(p.backing);
        if (matByName.mat_sigil_stone) matByName.mat_sigil_stone.color.set(p.stone);
        if (matByName.mat_sigil_metal) matByName.mat_sigil_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_sigil_rune_mask', 0.85, 1.65],
            ['mat_sigil_glyph_mask', 0.75, 1.55],
            ['mat_sigil_vortex_mask', 0.68, 1.45],
            ['mat_sigil_core_solid', 0.95, 1.80],
            ['mat_sigil_halo_blend', 0.62, 1.35],
            ['mat_sigil_ground_decal', 0.55, 1.25]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Ground Plinth + Brushed Metallic Bezel Rim
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBezelOuter * 0.99, 0],
        [L.rBezelOuter * 0.99, L.backingH * 0.55],
        [L.rBackingFlat, L.backingH],
        [0, L.backingH]
    ], lodSeg(28, 18));
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelPts = [];
    const bezelSegs = lodSeg(32, 20);
    for (let i = 0; i < bezelSegs; i++) {
        const a = (i / bezelSegs) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rBezelOuter, L.bezelH * 0.55, Math.sin(a) * L.rBezelOuter]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.022 * L.rOuter, bezelSegs, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const bezelMesh = markNamedPart(makeMesh('vfx_bezel_rim', bezelGeo, matMetal));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // 2. High-Contrast 512px Concentric Ground Sigil Decal
    const decalDiam = L.rBackingFlat * 1.80;
    mountSurfaceDecal('vfx_sigil_decal', backingMesh, matSigilDecal, [decalDiam, decalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 3. Outer Counter-Rotating Rune Ring + Sector-Split Shockwave Arcs + Floating Faceted Rune Stones
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.85, L.rBackingFlat * 0.96, lodSeg(32, 20));
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rMid * 0.94, L.rOuter * 0.92, 0.08 * L.rOuter, {
            arcDeg: 104, startDeg: a * 120, waveCount: 3, radialSeg: lodSeg(18, 12)
        });
        const arcMesh = makeMesh(`vfx_outer_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.position.set(0, 0.03 * L.rOuter, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.rOuter, 0)));
    const shardCapGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.rOuter, 0));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const rOrb = L.rOuter * 0.82;
        const yOrb = (0.18 + (i % 2) * 0.14) * L.rOuter;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        sh.scale.set(0.85, 1.55, 0.72);
        sh.rotation.set(0.22, -ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`vfx_shard_cap_${i + 1}`, shardCapGeo, matCoreSolid, false);
        cap.position.set(Math.cos(ang) * rOrb, yOrb + 0.14 * L.rOuter, Math.sin(ang) * rOrb);
        cap.rotation.set(0, ang, 0);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    // 4. Inner Counter-Rotating Glyph Crown Tier
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));

    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rInner * 0.86, L.rMid * 0.92, 0.11 * L.rOuter, {
            arcDeg: 102, startDeg: a * 120 + 40, waveCount: 3, radialSeg: lodSeg(18, 12)
        });
        const innerArc = makeMesh(`vfx_inner_arc_${a + 1}`, innerArcGeo, matGlyphMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    if (ringTiers >= 3) {
        for (let a = 0; a < 3; a++) {
            const midArcGeo = makeShockwaveRingGeo(L.rInner * 0.62, L.rInner * 0.96, 0.10 * L.rOuter, {
                arcDeg: 98, startDeg: a * 120 + 20, waveCount: 2, radialSeg: lodSeg(16, 10)
            });
            const midArc = makeMesh(`vfx_mid_crown_arc_${a + 1}`, midArcGeo, matRuneMask, false);
            midArc.position.set(0, L.midTierY - L.innerPivotY, 0);
            midArc.userData.allowFloat = true;
            ringInnerPivot.add(midArc);
            midArcGeo.dispose();
        }
    }

    if (ringTiers >= 4) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.rOuter, 0.64 * L.rOuter, L.vortexH, {
            radialSeg: lodSeg(20, 14), heightSeg: 8, twistTurns: 1.25
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_upper_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 5. Optional Grounded Runic Anchor Pillars (4 Cardinal Pylons)
    if (hasOuterPillars) {
        const pillarBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * L.rOuter, L.pillarH, 0.13 * L.rOuter, 0.018 * L.rOuter, { segments: 2, taper: 0.78 }));
        const pillarCollarGeo = makeRoundedBox(0.155 * L.rOuter, 0.045 * L.rOuter, 0.155 * L.rOuter, 0.012 * L.rOuter, 2);
        const pillarGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rOuter, 0));

        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = Math.cos(pa) * L.rPillar;
            const pz = Math.sin(pa) * L.rPillar;

            const body = makeMesh(`vfx_pillar_stone_${p + 1}`, pillarBodyGeo, matStone);
            body.position.set(px, L.pillarH * 0.5, pz);
            body.rotation.y = -pa;
            animGroup.add(body);

            const collar = makeMesh(`vfx_pillar_collar_${p + 1}`, pillarCollarGeo, matMetal);
            collar.position.set(px, L.pillarH * 0.82, pz);
            collar.rotation.y = -pa;
            animGroup.add(collar);

            const gem = makeMesh(`vfx_pillar_gem_${p + 1}`, pillarGemGeo, matCoreSolid, false);
            gem.position.set(px, L.pillarH + 0.045 * L.rOuter, pz);
            gem.scale.set(0.85, 1.45, 0.85);
            gem.rotation.y = -pa;
            gem.userData.allowFloat = true;
            animGroup.add(gem);
        }
        pillarBodyGeo.dispose();
        pillarCollarGeo.dispose();
        pillarGemGeo.dispose();
    }

    // 6. Central Floating Focus Crystal (Single BLEND Halo Cap) + Gyroscope Gimbal + Orbiting Motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    coreGeo.scale(0.82, 1.38, 0.82);
    const coreShell = makeVolumetricShellPair('vfx_energy_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    coreGeo.dispose();

    const gimbalPts = [];
    const gimbalSegs = lodSeg(24, 16);
    const rGimbal = L.rCore * 1.65;
    for (let i = 0; i < gimbalSegs; i++) {
        const a = (i / gimbalSegs) * Math.PI * 2;
        gimbalPts.push([Math.cos(a) * rGimbal, Math.sin(a) * rGimbal * 0.35, Math.sin(a) * rGimbal]);
    }
    const gimbalGeo = makeTaperedTube(gimbalPts, 0.014 * L.rOuter, gimbalSegs, 6, { closed: true });
    const gimbalMesh = markNamedPart(makeMesh('vfx_core_gimbal', gimbalGeo, matMetal));
    gimbalMesh.userData.allowFloat = true;
    floatPivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rOuter, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.32 * L.rOuter,
            (m % 2 === 0 ? 0.12 : -0.12) * L.rOuter,
            Math.sin(ma) * 0.32 * L.rOuter
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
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