// Asset: elemental_fire_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Shell BLEND

export const meta = {
    id: 'elemental_fire_orb',
    name: 'Elemental Fire Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_orb', 'elemental_fire', 'night_beacon'],
    sceneTags: ['vfx', 'fire', 'orb', 'elemental', 'flame', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_inferno', options: ['solar_inferno', 'blue_plasma', 'hellfire_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.15, step: 0.10 },
        emberCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFlameCrown: { type: 'boolean', group: 'structure', default: true },
        hasContainmentRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Solar Inferno Orb',
            values: { colorway: 'solar_inferno', accentColor: '', radius: 0.85, emberCount: 6, hasFlameCrown: true, hasContainmentRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Ember Core',
            values: { colorway: 'solar_inferno', accentColor: '', radius: 0.65, emberCount: 4, hasFlameCrown: false, hasContainmentRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Blue Plasma Star',
            values: { colorway: 'blue_plasma', accentColor: '', radius: 1.15, emberCount: 8, hasFlameCrown: true, hasContainmentRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Wildfire Surge',
            values: { colorway: 'solar_inferno', accentColor: '#FF6B00', radius: 0.95, emberCount: 6, hasFlameCrown: true, hasContainmentRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unbound Hellfire Nova',
            values: { colorway: 'hellfire_violet', accentColor: '#FF3B6B', radius: 1.05, emberCount: 8, hasFlameCrown: true, hasContainmentRing: false, nightMode: false }
        }
    },
    relatedAssets: ['elemental_frost_orb', 'elemental_lightning_orb', 'arcane_fire_staff', 'volcanic_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeSlashArcGeo,
        makeTaperedTube, makeRoundedBox, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_inferno', 'blue_plasma', 'hellfire_violet'], 'solar_inferno');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.15, 0.85);
    const emberCount = clampInt(options.emberCount, 4, 8, 6);
    const hasFlameCrown = options.hasFlameCrown !== undefined ? Boolean(options.hasFlameCrown) : true;
    const hasContainmentRing = options.hasContainmentRing !== undefined ? Boolean(options.hasContainmentRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, emberCount, hasFlameCrown, hasContainmentRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        solar_inferno: {
            ramp: ['#FFFFFF', '#FFE066', '#FF5500', '#590012'],
            glow: '#FF6B00',
            core: '#FFF6D6',
            obsidian: '#2B2428',
            brass: '#D4A24C'
        },
        blue_plasma: {
            ramp: ['#FFFFFF', '#A6F4FF', '#0088FF', '#0D1B4C'],
            glow: '#00D8FF',
            core: '#E8FCFF',
            obsidian: '#232B38',
            brass: '#B8C4D0'
        },
        hellfire_violet: {
            ramp: ['#FFF0FF', '#FF80D5', '#A61CE8', '#2A063D'],
            glow: '#D93BFF',
            core: '#FFE6FA',
            obsidian: '#2D2235',
            brass: '#C98A5B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_inferno;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rCore: radius * 0.42,
        rCrust: radius * 0.35,
        rRibbonInner: radius * 0.50,
        rRibbonOuter: radius * 0.72,
        ribbonH: radius * 0.22,
        rEmberOrbit: radius * 0.84,
        rEmberShard: radius * 0.105,
        rEmberSpark: radius * 0.048,
        rBezelInner: radius * 0.78,
        rBezelOuter: radius * 0.94,
        bezelHalfH: radius * 0.055,
        vortexRBot: radius * 0.24,
        vortexRTop: radius * 0.62,
        vortexH: radius * 0.78,
        spireH: radius * 0.32,
        spireR: radius * 0.11,
        clampW: radius * 0.14,
        clampH: radius * 0.15,
        clampD: radius * 0.21,
        rRivet: radius * 0.028
    });

    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texFlameRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGlyphBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matObsidian = makeMat('mat_fire_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_fire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matMagmaCore = makeMat('mat_fire_core_solid', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_fire_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_fire_flame_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_fire_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlameRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_fire_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyphBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.6], pulseHz: 1.8, pulseAmpRange: [0.75, 1.32], flipbookFps: 18 };
    registerMaterialEffect(matFlameMask, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 18,
        pulseHz: fxPreset.pulseHz || 1.8,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.78, 1.30]
    });
    registerMaterialEffect(matRibbonMask, {
        scrollUV: [0, -1.65],
        pulseHz: 1.5,
        pulseAmpRange: [0.75, 1.35]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.45, 0],
        pulseHz: 1.2,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_inferno;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fire_obsidian) matByName.mat_fire_obsidian.color.set(p.obsidian);
        if (matByName.mat_fire_brass) matByName.mat_fire_brass.color.set(p.brass);
        if (matByName.mat_fire_core_solid) matByName.mat_fire_core_solid.color.set(p.core);
        if (matByName.mat_fire_halo_blend) matByName.mat_fire_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_fire_core_solid', 0.95, 1.75],
            ['mat_fire_halo_blend', 0.65, 1.35],
            ['mat_fire_flame_mask', 0.80, 1.55],
            ['mat_fire_ribbon_mask', 0.75, 1.50],
            ['mat_fire_glyph_mask', 0.72, 1.45]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('fire_orb_core', orbGeo, matMagmaCore, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const crustGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.24, 0)));
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + 0.35;
        const elev = (c % 2 === 0 ? 1 : -1) * 0.24 * L.rCore;
        const crust = makeMesh(`fire_magma_crust_${c + 1}`, crustGeo, matObsidian);
        crust.position.set(Math.cos(ang) * L.rCrust, elev, Math.sin(ang) * L.rCrust);
        crust.rotation.set(0.32 + rand() * 0.2, ang, -0.25 + rand() * 0.2);
        crust.scale.set(1.15, 0.55, 0.85);
        crust.userData.allowFloat = true;
        corePivot.add(crust);
    }
    crustGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRibbonInner, L.rRibbonOuter, L.ribbonH, {
            arcDeg: 112,
            startDeg: a * 120,
            waveCount: 4,
            waveAmp: 0.16
        });
        const arcOffset = makeOffsetGroup(ringInnerPivot, `fire_ribbon_arc_${a + 1}_offset`, {
            rot: [(a - 1) * 0.22, 0, (a % 2 === 0 ? 1 : -1) * 0.18],
            pos: [0, -L.ribbonH * 0.45, 0]
        });
        const arcMesh = makeMesh(`fire_orbit_ribbon_${a + 1}`, arcGeo, matRibbonMask, false);
        arcMesh.userData.allowFloat = true;
        arcOffset.add(arcMesh);
        arcGeo.dispose();
    }

    for (let t = 0; t < 3; t++) {
        const baseAng = (t / 3) * Math.PI * 2 + 0.4;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const ang = baseAng + u * 1.45;
            const rStep = L.rRibbonInner * (1.02 - u * 0.26) + Math.sin(u * Math.PI) * 0.10 * L.S;
            const yStep = (-0.34 + u * 0.88) * L.S;
            pts.push([Math.cos(ang) * rStep, yStep, Math.sin(ang) * rStep]);
        }
        const tongueGeo = makeTaperedTube(pts, [0.025 * L.S, 0.085 * L.S, 0.065 * L.S, 0.015 * L.S], 12, 6, {
            profile: 'ribbon',
            aspect: 1.5,
            normalHint: [0, 1, 0],
            vfxFadeEnds: true
        });
        const tongue = makeMesh(`fire_flame_tongue_${t + 1}`, tongueGeo, matFlameMask, false);
        tongue.userData.allowFloat = true;
        ringInnerPivot.add(tongue);
        tongueGeo.dispose();
    }

    if (hasFlameCrown) {
        const vortexGeo = makeErodedVortexGeo(L.vortexRBot, L.vortexRTop, L.vortexH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.35,
            waistPinch: 0.28
        });
        const vortexMesh = markNamedPart(makeMesh('fire_crown_vortex', vortexGeo, matFlameMask, false));
        vortexMesh.position.set(0, L.rCore * 0.12, 0);
        vortexMesh.userData.allowFloat = true;
        corePivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const slashGeo = makeSlashArcGeo(L.rCore * 0.92, L.rRibbonOuter * 1.04, {
                arcDeg: 118,
                radialSeg: 14,
                ringSeg: 3,
                archY: 0.12 * L.S
            });
            const slashOff = makeOffsetGroup(ringInnerPivot, `fire_crown_arc_${s + 1}_offset`, {
                rot: [0.38, (s / 3) * Math.PI * 2, 0.22],
                pos: [0, L.rCore * 0.34, 0]
            });
            const slashMesh = makeMesh(`fire_crown_flare_${s + 1}`, slashGeo, matRibbonMask, false);
            slashMesh.userData.allowFloat = true;
            slashOff.add(slashMesh);
            slashGeo.dispose();
        }

        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.spireR * 0.95, L.spireH * 0.18],
            [L.spireR * 0.62, L.spireH * 0.56],
            [L.spireR * 0.24, L.spireH * 0.85],
            [0, L.spireH]
        ], 10);
        const spireMesh = markNamedPart(makeMesh('fire_polar_spire', spireGeo, matMagmaCore, false));
        spireMesh.position.set(0, L.rCore * 0.58, 0);
        spireMesh.userData.allowFloat = true;
        corePivot.add(spireMesh);
        spireGeo.dispose();
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmberShard, 0)));
    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmberSpark, 0));
    for (let i = 0; i < emberCount; i++) {
        const ang = (i / emberCount) * Math.PI * 2;
        const yOff = (i % 2 === 0 ? 0.24 : -0.22) * L.S + (rand() - 0.5) * 0.08 * L.S;
        const rOrb = L.rEmberOrbit + (i % 3 === 0 ? 0.06 : -0.04) * L.S;

        const shard = makeMesh(`fire_obsidian_shard_${i + 1}`, shardGeo, matObsidian);
        shard.position.set(Math.cos(ang) * rOrb, yOff, Math.sin(ang) * rOrb);
        shard.rotation.set(0.35 + (i % 3) * 0.18, ang, -0.22 + (i % 2) * 0.30);
        shard.userData.allowFloat = true;
        ringOuterPivot.add(shard);

        const spark = makeMesh(`fire_ember_spark_${i + 1}`, sparkGeo, matMagmaCore, false);
        spark.position.set(
            Math.cos(ang + 0.18) * (rOrb - 0.14 * L.S),
            yOff + (i % 2 === 0 ? 0.12 : -0.10) * L.S,
            Math.sin(ang + 0.18) * (rOrb - 0.14 * L.S)
        );
        spark.rotation.set(0.4, ang, 0.2);
        spark.userData.allowFloat = true;
        ringOuterPivot.add(spark);
    }
    shardGeo.dispose();
    sparkGeo.dispose();

    if (hasContainmentRing) {
        const ringOffset = makeOffsetGroup(ringOuterPivot, 'containment_ring_offset', {
            rot: [0.34, 0, -0.22],
            pos: [0, 0, 0]
        });

        const bezelGeo = makeLatheProfile([
            [L.rBezelInner, -L.bezelHalfH * 0.72],
            [L.rBezelOuter * 0.97, -L.bezelHalfH],
            [L.rBezelOuter, 0],
            [L.rBezelOuter * 0.97, L.bezelHalfH],
            [L.rBezelInner, L.bezelHalfH * 0.72],
            [L.rBezelInner * 0.98, 0],
            [L.rBezelInner, -L.bezelHalfH * 0.72]
        ], 28);
        const bezelMesh = markNamedPart(makeMesh('fire_containment_bezel', bezelGeo, matObsidian));
        bezelMesh.userData.allowFloat = true;
        ringOffset.add(bezelMesh);
        bezelGeo.dispose();

        for (let g = 0; g < 2; g++) {
            const glyphGeo = makeShockwaveRingGeo(L.rBezelInner * 0.84, L.rBezelInner * 0.97, 0.08 * L.S, {
                arcDeg: 152,
                startDeg: g * 180 + 14,
                waveCount: 2,
                waveAmp: 0.04
            });
            const glyphMesh = makeMesh(`fire_bezel_glyph_${g + 1}`, glyphGeo, matGlyphMask, false);
            glyphMesh.position.set(0, -0.04 * L.S, 0);
            glyphMesh.userData.allowFloat = true;
            ringOffset.add(glyphMesh);
            glyphGeo.dispose();
        }

        const clampGeo = makeRoundedBox(L.clampW, L.clampH, L.clampD, 0.025 * L.S, { segments: 2, smoothness: 2.35 });
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, L.clampH * 1.18, 8);
        const rMidBezel = (L.rBezelInner + L.rBezelOuter) * 0.5;
        for (let b = 0; b < 4; b++) {
            const bAng = (b / 4) * Math.PI * 2;
            const clampMesh = makeMesh(`fire_bezel_clamp_${b + 1}`, clampGeo, matBrass);
            clampMesh.position.set(Math.cos(bAng) * rMidBezel, 0, Math.sin(bAng) * rMidBezel);
            clampMesh.rotation.set(0, -bAng + Math.PI * 0.5, 0);
            clampMesh.userData.allowFloat = true;
            ringOffset.add(clampMesh);

            const rivetMesh = makeMesh(`fire_bezel_rivet_${b + 1}`, rivetGeo, matBrass);
            rivetMesh.position.set(Math.cos(bAng) * (L.rBezelOuter - 0.03 * L.S), 0, Math.sin(bAng) * (L.rBezelOuter - 0.03 * L.S));
            rivetMesh.userData.allowFloat = true;
            ringOffset.add(rivetMesh);
        }
        clampGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fire_orb_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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