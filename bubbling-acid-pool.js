// Asset: bubbling_acid_pool | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Sculpted rocky acid crater basin with scrolling caustic liquid, bobbing bubbles, vapor wisps & hazard props.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'bubbling_acid_pool',
    name: 'Bubbling Acid Pool',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_hazard', 'acid_caustics', 'night_bioluminescence'],
    sceneTags: ['acid', 'pool', 'swamp', 'toxic', 'hazard', 'marsh', 'bubbles', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_lime', options: ['toxic_lime', 'violet_blight', 'amber_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        bubbleCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasHazardProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Toxic Lime Basin',
            values: { colorway: 'toxic_lime', accentColor: '', poolRadius: 1.25, bubbleCount: 6, hasHazardProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Acid Puddle',
            values: { colorway: 'toxic_lime', accentColor: '', poolRadius: 0.95, bubbleCount: 4, hasHazardProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Blight Crater',
            values: { colorway: 'violet_blight', accentColor: '', poolRadius: 1.55, bubbleCount: 10, hasHazardProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Biohazard Surge',
            values: { colorway: 'toxic_lime', accentColor: '#8BFF2B', poolRadius: 1.25, bubbleCount: 8, hasHazardProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sulfur Caldera',
            values: { colorway: 'amber_sulfur', accentColor: '#FFB300', poolRadius: 1.40, bubbleCount: 8, hasHazardProps: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'corroded_warning_signpost',
        'toxic_sludge_barrel_cluster',
        'bioluminescent_swamp_mushroom',
        'mossy_dungeon_drain_grate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeErodedVortexGeo,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_lime', 'violet_blight', 'amber_sulfur'], 'toxic_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 0.95, 1.55, 1.25);
    const bubbleCount = clampInt(options.bubbleCount, 4, 10, 6);
    const hasHazardProps = options.hasHazardProps !== undefined ? Boolean(options.hasHazardProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, bubbleCount, hasHazardProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        toxic_lime: {
            rock: '#48505A',
            crust: '#6D7D47',
            moss: '#3E7A44',
            wood: '#6A4B32',
            drum: '#C9962E',
            mushroom: '#7D4B9E',
            acid: '#6AE82C',
            bubble: '#B5FF5C',
            glow: '#7CFF3B',
            ramp: ['#F2FFE0', '#9BFF3B', '#37B81E', '#133D12']
        },
        violet_blight: {
            rock: '#433F52',
            crust: '#68507A',
            moss: '#36635C',
            wood: '#5A4136',
            drum: '#B8543B',
            mushroom: '#3FA89B',
            acid: '#B44CFF',
            bubble: '#E09EFF',
            glow: '#C86BFF',
            ramp: ['#FAF0FF', '#D97BFF', '#7E22CE', '#260B42']
        },
        amber_sulfur: {
            rock: '#544B42',
            crust: '#9C8240',
            moss: '#62733A',
            wood: '#6E4A2A',
            drum: '#A84832',
            mushroom: '#C95B38',
            acid: '#F5A623',
            bubble: '#FFE066',
            glow: '#FFB300',
            ramp: ['#FFF8DC', '#FFD447', '#E07A00', '#4A2006']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_lime;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPool: poolRadius * S,
        rBasinOuter: poolRadius * 1.24 * S,
        rAcidSurface: poolRadius * 0.90 * S,
        rimH: 0.34 * S,
        acidY: 0.21 * S,
        floorY: 0.08 * S,
        rDrum: 0.24 * S,
        drumH: 0.62 * S,
        signPostH: 0.92 * S,
        bubbleCount,
        hasHazardProps
    });

    const texCaustic = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVapor = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGrass = makeFoliageAlphaTexture('grass_tuft', { size: 128, baseColor: '#254A28', tipColor: pal.moss });

    const matRock = makeMat('mat_acid_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.89,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrust = makeMat('mat_acid_crust', 'stone_mineral', {
        color: pal.crust,
        roughness: 0.83,
        metalness: 0.02
    });
    const matMoss = makeMat('mat_acid_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.85,
        metalness: 0.02
    });
    const matGrass = makeMat('mat_acid_grass', 'primary_surface', {
        color: '#FFFFFF',
        map: texGrass,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.84,
        metalness: 0.02,
        aoBottom: 0.48
    });
    const matWood = makeMat('mat_acid_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.02
    });
    const matDrum = makeMat('mat_acid_drum', 'metal_hardware', {
        color: pal.drum,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_acid_iron', 'metal_hardware', {
        color: '#39404A',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMushroom = makeMat('mat_acid_mushroom', 'organic_skin', {
        color: pal.mushroom,
        roughness: 0.44,
        metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_acid_stem', 'organic_skin', {
        color: '#E6DEC8',
        roughness: 0.58,
        metalness: 0.02
    });
    const matAcidLiquid = makeMat('mat_acid_liquid', 'emissive_core', {
        color: pal.acid,
        map: texCaustic,
        roughness: 0.12,
        metalness: 0.06,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.32 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.32,
        nightUseAccent: true
    });
    const matBubble = makeMat('mat_acid_bubble', 'emissive_core', {
        color: pal.bubble,
        roughness: 0.10,
        metalness: 0.08,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.48 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_acid_crystal', 'emissive_core', {
        color: pal.bubble,
        roughness: 0.14,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.40 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matVaporMask = makeMat('mat_acid_vapor_mask', 'emissive_core', {
        color: '#FFFFFF',
        map: texVapor,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.24,
        metalness: 0.0,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerMaterialEffect(matAcidLiquid, { scrollUV: [0.06, 0.04], pulseHz: 0.85, pulseAmpRange: [0.84, 1.22] });
    registerMaterialEffect(matVaporMask, { scrollUV: [0.0, -0.45], pulseHz: 1.15, pulseAmpRange: [0.76, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_lime;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acid_rock) matByName.mat_acid_rock.color.set(p.rock);
        if (matByName.mat_acid_crust) matByName.mat_acid_crust.color.set(p.crust);
        if (matByName.mat_acid_moss) matByName.mat_acid_moss.color.set(p.moss);
        if (matByName.mat_acid_drum) matByName.mat_acid_drum.color.set(p.drum);
        if (matByName.mat_acid_mushroom) matByName.mat_acid_mushroom.color.set(p.mushroom);
        if (matByName.mat_acid_liquid) {
            matByName.mat_acid_liquid.color.set(p.acid);
            setDayEmissive(matByName.mat_acid_liquid, g, 0.42);
            setNightEmissive(matByName.mat_acid_liquid, g, 1.32);
        }
        if (matByName.mat_acid_bubble) {
            matByName.mat_acid_bubble.color.set(p.bubble);
            setDayEmissive(matByName.mat_acid_bubble, g, 0.48);
            setNightEmissive(matByName.mat_acid_bubble, g, 1.48);
        }
        if (matByName.mat_acid_crystal) {
            matByName.mat_acid_crystal.color.set(p.bubble);
            setDayEmissive(matByName.mat_acid_crystal, g, 0.36);
            setNightEmissive(matByName.mat_acid_crystal, g, 1.40);
        }
        if (matByName.mat_acid_vapor_mask) {
            setDayEmissive(matByName.mat_acid_vapor_mask, g, 0.34);
            setNightEmissive(matByName.mat_acid_vapor_mask, g, 1.25);
        }
    });

    // 1. Sculpted Crater Basin Plinth (watertight lathe bowl)
    const basinGeo = makeLatheProfile([
        [0, 0],
        [L.rBasinOuter * 0.96, 0],
        [L.rBasinOuter, 0.08 * S],
        [L.rBasinOuter * 0.92, L.rimH * 0.76],
        [L.rPool * 1.01, L.rimH],
        [L.rPool * 0.90, L.rimH * 0.88],
        [L.rPool * 0.84, L.floorY],
        [0, L.floorY]
    ], 28);
    const basinMesh = markNamedPart(makeMesh('acid_basin_base', basinGeo, matRock));
    animGroup.add(basinMesh);
    basinGeo.dispose();

    // 2. Corroded Sulfur/Mineral Inner Crust Collar
    const crustGeo = makeLatheProfile([
        [L.rAcidSurface * 0.92, L.acidY - 0.04 * S],
        [L.rPool * 0.96, L.acidY - 0.02 * S],
        [L.rPool * 0.98, L.acidY + 0.055 * S],
        [L.rAcidSurface * 0.98, L.acidY + 0.048 * S],
        [L.rAcidSurface * 0.92, L.acidY - 0.04 * S]
    ], 24);
    const crustMesh = markNamedPart(makeMesh('acid_mineral_crust', crustGeo, matCrust));
    animGroup.add(crustMesh);
    crustGeo.dispose();

    // 3. Glowing Caustic Acid Surface (watertight domed meniscus)
    const acidGeo = makeLatheProfile([
        [0, L.floorY + 0.02 * S],
        [L.rAcidSurface, L.floorY + 0.02 * S],
        [L.rAcidSurface, L.acidY],
        [L.rAcidSurface * 0.72, L.acidY + 0.016 * S],
        [L.rAcidSurface * 0.36, L.acidY + 0.022 * S],
        [0, L.acidY + 0.025 * S]
    ], 28);
    const acidSurface = markNamedPart(makeMesh('acid_liquid_surface', acidGeo, matAcidLiquid));
    animGroup.add(acidSurface);
    acidGeo.dispose();

    // 4. Sculpted Organic Crater Rim Boulders (9 varied boulders around perimeter)
    const boulderCount = 9;
    for (let i = 0; i < boulderCount; i++) {
        const baseAng = (i / boulderCount) * Math.PI * 2 + 0.22;
        const rB = (0.24 + (i % 3) * 0.065) * S;
        const sx = 1.25 + (i % 2) * 0.22;
        const sy = 0.78 + ((i + 1) % 3) * 0.16;
        const sz = 1.05 + (i % 3) * 0.12;
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
            wSeg: 9, hSeg: 7, amp: 0.14, freq: 1.7,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17
        })));
        const bMesh = makeMesh(`rim_boulder_${i + 1}`, bGeo, matRock);
        const dist = L.rPool * (0.98 + (i % 2) * 0.06);
        bMesh.position.set(
            Math.cos(baseAng) * dist,
            Math.max(rB * sy * 0.62, 0.16 * S),
            Math.sin(baseAng) * dist
        );
        bMesh.rotation.set((rand() - 0.5) * 0.10, baseAng + 0.4, (rand() - 0.5) * 0.10);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 5. Moss Cushions & Grounded Swamp Grass Clumps around Outer Rim
    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 6, amp: 0.12, scaleX: 1.45, scaleY: 0.48, scaleZ: 1.25, seed: 109 });
    for (let m = 0; m < 6; m++) {
        const ma = (m / 6) * Math.PI * 2 + 0.52;
        const moss = makeMesh(`rim_moss_pad_${m + 1}`, mossGeo, matMoss);
        moss.position.set(Math.cos(ma) * L.rPool * 1.10, 0.14 * S + (m % 2) * 0.04 * S, Math.sin(ma) * L.rPool * 1.10);
        moss.rotation.set(0.06, ma, -0.05);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    for (let g = 0; g < 4; g++) {
        const ga = g * (Math.PI * 0.5) + 0.85;
        const tuft = makeGroundFoliageClump(`swamp_grass_tuft_${g + 1}`, matGrass, {
            blades: 5, width: 0.11 * S, height: 0.28 * S, tiltDeg: 22
        });
        tuft.position.set(Math.cos(ga) * L.rBasinOuter * 0.94, 0.03 * S, Math.sin(ga) * L.rBasinOuter * 0.94);
        tuft.rotation.y = ga;
        animGroup.add(tuft);
    }

    // 6. Surface Acid Bubbles + Ripple Foam Rings (controlled by bubbleCount knob)
    const foamRingGeo = makeLatheProfile([
        [0.10 * S, 0],
        [0.16 * S, 0],
        [0.155 * S, 0.022 * S],
        [0.105 * S, 0.022 * S],
        [0.10 * S, 0]
    ], 18);
    for (let b = 0; b < L.bubbleCount; b++) {
        const goldenAng = b * 2.39996 + 0.4;
        const normR = 0.16 + 0.58 * Math.sqrt((b + 0.5) / L.bubbleCount);
        const rBub = (0.075 + ((b * 3) % 4) * 0.028) * S;
        const bx = Math.cos(goldenAng) * L.rAcidSurface * normR;
        const bz = Math.sin(goldenAng) * L.rAcidSurface * normR;

        const bubGeo = makeSmoothBlob(rBub, {
            wSeg: 10, hSeg: 7, amp: 0.035, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 201 + b * 13
        });
        const bubMesh = makeMesh(`acid_bubble_surface_${b + 1}`, bubGeo, matBubble);
        bubMesh.position.set(bx, L.acidY + rBub * 0.28, bz);
        animGroup.add(bubMesh);
        bubGeo.dispose();

        if (b < 3) {
            const foam = makeMesh(`acid_foam_ring_${b + 1}`, foamRingGeo, matCrust, false);
            const fScale = (rBub / (0.11 * S));
            foam.scale.set(fScale, 1, fScale);
            foam.position.set(bx, L.acidY + 0.008 * S, bz);
            animGroup.add(foam);
        }
    }
    foamRingGeo.dispose();

    // 7. Bobbing Rising Acid Bubbles (prismatic_slide idleMotion)
    const bubbleFloatPivot = markNamedPart(mountPivotAtLocal('bubble_float_pivot', animGroup, [0, L.acidY + 0.30 * S, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07 * S, 0.07 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055 * S, bobHz: 1.05 }
    }));
    const floatBubbleOffsets = [
        [-0.22 * S, 0.08 * S, 0.18 * S, 0.085 * S],
        [0.26 * S, 0.24 * S, -0.14 * S, 0.068 * S],
        [-0.08 * S, 0.42 * S, -0.24 * S, 0.052 * S],
        [0.14 * S, 0.56 * S, 0.16 * S, 0.042 * S]
    ];
    for (let fb = 0; fb < floatBubbleOffsets.length; fb++) {
        const [fx, fy, fz, rFb] = floatBubbleOffsets[fb];
        const fbGeo = makeSmoothBlob(rFb, { wSeg: 10, hSeg: 7, amp: 0.03, seed: 311 + fb * 19 });
        const fbMesh = makeMesh(`acid_bubble_rising_${fb + 1}`, fbGeo, matBubble, false);
        fbMesh.position.set(fx, fy, fz);
        fbMesh.userData.allowFloat = true;
        bubbleFloatPivot.add(fbMesh);
        fbGeo.dispose();
    }

    // 8. Swirling Toxic Vapor Wisps (glTF-safe MASK alphaTest: 0.35, zero BLEND flicker)
    const vaporPivot = markNamedPart(mountPivotAtLocal('vapor_wisp_pivot', animGroup, [0, L.acidY + 0.04 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 9, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.65 }
    }));
    const vaporInnerGeo = makeErodedVortexGeo(L.rAcidSurface * 0.24, L.rAcidSurface * 0.48, 0.78 * S, {
        radialSeg: 16, heightSeg: 6, twistTurns: 0.95, waistPinch: 0.82
    });
    const vaporInner = makeMesh('acid_vapor_plume_inner', vaporInnerGeo, matVaporMask, false);
    vaporInner.userData.allowFloat = true;
    vaporPivot.add(vaporInner);
    vaporInnerGeo.dispose();

    const vaporOuterGeo = makeErodedVortexGeo(L.rAcidSurface * 0.48, L.rAcidSurface * 0.72, 0.56 * S, {
        radialSeg: 16, heightSeg: 5, twistTurns: -0.75, waistPinch: 0.90
    });
    const vaporOuter = makeMesh('acid_vapor_plume_outer', vaporOuterGeo, matVaporMask, false);
    vaporOuter.rotation.y = Math.PI * 0.45;
    vaporOuter.userData.allowFloat = true;
    vaporPivot.add(vaporOuter);
    vaporOuterGeo.dispose();

    // 9. Bioluminescent Swamp Mushrooms (always present on rear-right rim for silhouette contrast)
    const shroomCluster = [
        [0.42, 0.14 * S, 0.24 * S],
        [0.58, 0.10 * S, 0.17 * S],
        [0.31, 0.085 * S, 0.14 * S]
    ];
    for (let sh = 0; sh < shroomCluster.length; sh++) {
        const [ang, rCap, stemH] = shroomCluster[sh];
        const sx = Math.cos(ang) * L.rPool * 1.03;
        const sz = Math.sin(ang) * L.rPool * 1.03;
        const stemGeo = makeLatheProfile([
            [0, 0],
            [rCap * 0.38, 0],
            [rCap * 0.26, stemH * 0.55],
            [rCap * 0.30, stemH],
            [0, stemH]
        ], 12);
        const stem = makeMesh(`swamp_shroom_stem_${sh + 1}`, stemGeo, matMushroomStem);
        stem.position.set(sx, L.rimH * 0.65, sz);
        stem.rotation.z = (sh - 1) * 0.10;
        animGroup.add(stem);
        stemGeo.dispose();

        const capGeo = makeSmoothBlob(rCap, { wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.15, seed: 410 + sh * 9 });
        const cap = makeMesh(`swamp_shroom_cap_${sh + 1}`, capGeo, matMushroom);
        cap.position.set(sx - Math.sin(stem.rotation.z) * stemH, L.rimH * 0.65 + stemH * 0.96, sz);
        cap.rotation.z = stem.rotation.z;
        animGroup.add(cap);
        capGeo.dispose();
    }

    // 10. Hero Asymmetric Hazard Props (Leaking Acid Drum + Ooze Stream + Warning Signpost + Crystals)
    if (L.hasHazardProps) {
        // 10A. Half-submerged Corroded Hazard Drum on Rear-Left Rim (-X, -Z)
        const drumGroup = markNamedPart(makeGroup('hazard_drum_assembly'));
        const drumGeo = makeLatheProfile([
            [0, 0],
            [L.rDrum * 0.96, 0],
            [L.rDrum, 0.04 * S],
            [L.rDrum, L.drumH * 0.30],
            [L.rDrum * 1.07, L.drumH * 0.33],
            [L.rDrum * 1.07, L.drumH * 0.37],
            [L.rDrum, L.drumH * 0.40],
            [L.rDrum, L.drumH * 0.62],
            [L.rDrum * 1.07, L.drumH * 0.65],
            [L.rDrum * 1.07, L.drumH * 0.69],
            [L.rDrum, L.drumH * 0.72],
            [L.rDrum, L.drumH - 0.03 * S],
            [L.rDrum * 0.95, L.drumH],
            [0, L.drumH]
        ], 20);
        const drumBody = makeMesh('hazard_drum_body', drumGeo, matDrum);
        drumGroup.add(drumBody);
        drumGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.04 * S], [0, 0.04 * S]
        ], 10);
        const bungCap = makeMesh('hazard_drum_bung', capGeo, matIron);
        bungCap.position.set(L.rDrum * 0.45, L.drumH - 0.01 * S, L.rDrum * 0.25);
        drumGroup.add(bungCap);
        capGeo.dispose();

        const hazardDecalMat = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E6B422';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E2228';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#1E2228';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.16);
            ctx2d.lineTo(w * 0.80, h * 0.70);
            ctx2d.lineTo(w * 0.20, h * 0.70);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#E6B422';
            ctx2d.font = 'bold 124px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('!', w * 0.5, h * 0.52, w * 0.5);
            ctx2d.fillStyle = '#1E2228';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('ACID', w * 0.5, h * 0.85, w * 0.78);
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('hazard_drum_stencil', drumBody, hazardDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z',
            offsetUV: [0, 0.02 * S],
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: drumGroup
        });

        const drumX = -L.rPool * 0.76;
        const drumZ = -L.rPool * 0.62;
        drumGroup.position.set(drumX, L.rimH * 0.52, drumZ);
        drumGroup.rotation.set(0.58, 0.65, -0.32);
        animGroup.add(drumGroup);

        // Thick Glowing Acid Ooze Pouring from Drum into Pool
        const oozeGeo = makeTaperedTube([
            [drumX + 0.14 * S, L.rimH * 0.52 + 0.30 * S, drumZ + 0.14 * S],
            [drumX + 0.26 * S, L.acidY + 0.24 * S, drumZ + 0.26 * S],
            [drumX + 0.34 * S, L.acidY + 0.08 * S, drumZ + 0.32 * S],
            [drumX + 0.38 * S, L.acidY - 0.04 * S, drumZ + 0.36 * S]
        ], [0.055 * S, 0.044 * S, 0.052 * S, 0.072 * S], 14, 10);
        const oozeStream = markNamedPart(makeMesh('acid_ooze_stream', oozeGeo, matBubble));
        animGroup.add(oozeStream);
        oozeGeo.dispose();

        // 10B. Tilted Wooden Hazard Warning Signpost on Front-Right Rim (+X, +Z)
        const signGroup = markNamedPart(makeGroup('warning_sign_assembly'));
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.signPostH, 0.085 * S, 0.016 * S, 2, 2.5));
        const signPost = makeMesh('warning_sign_post', postGeo, matWood);
        signPost.position.set(0, L.signPostH * 0.5, 0);
        signGroup.add(signPost);
        postGeo.dispose();

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.36 * S, 0.055 * S, 0.015 * S, 2, 2.4));
        const signBoard = makeMesh('warning_sign_board', boardGeo, matWood);
        signBoard.position.set(0, L.signPostH * 0.78, 0.052 * S);
        signGroup.add(signBoard);
        boardGeo.dispose();

        const signDecalMat = makeCanvasDecal('mat_acid_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2C94C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#23272E';
            ctx2d.lineWidth = 22;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#23272E';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DANGER', w * 0.5, h * 0.36, w * 0.80);
            ctx2d.fillStyle = '#1E6B23';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.fillText('TOXIC ACID', w * 0.5, h * 0.70, w * 0.80);
        }, { width: 512, height: 360, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('warning_sign_face', signBoard, signDecalMat, [0.44 * S, 0.30 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: signGroup
        });

        const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.02 * S], [0, 0.024 * S]], 8);
        for (const dy of [-0.08 * S, 0.08 * S]) {
            const bolt = makeMesh(`sign_bolt_${dy > 0 ? 'top' : 'bot'}`, boltGeo, matIron);
            bolt.position.set(0, L.signPostH * 0.78 + dy, 0.082 * S);
            bolt.rotation.x = Math.PI * 0.5;
            signGroup.add(bolt);
        }
        boltGeo.dispose();

        signGroup.position.set(L.rPool * 0.78, L.rimH * 0.52, L.rPool * 0.68);
        signGroup.rotation.set(0.06, -0.42, -0.09);
        animGroup.add(signGroup);

        // 10C. Faceted Toxic Mineral Crystal Cluster on Front-Left Rim (-X, +Z)
        const crystalSpecs = [
            [-L.rPool * 0.86, L.rPool * 0.46, 0.34 * S, 0.075 * S, 0.16, -0.22],
            [-L.rPool * 0.76, L.rPool * 0.58, 0.24 * S, 0.058 * S, -0.18, 0.28],
            [-L.rPool * 0.94, L.rPool * 0.36, 0.20 * S, 0.050 * S, 0.24, 0.18]
        ];
        for (let c = 0; c < crystalSpecs.length; c++) {
            const [cx, cz, ch, rCr, rx, rz] = crystalSpecs[c];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [rCr, 0.02 * S],
                [rCr * 0.84, ch * 0.72],
                [0, ch]
            ], 6)));
            const crystal = makeMesh(`acid_crystal_${c + 1}`, cGeo, matCrystal);
            crystal.position.set(cx, L.rimH * 0.56, cz);
            crystal.rotation.set(rx, c * 0.9, rz);
            animGroup.add(crystal);
            cGeo.dispose();
        }
    }

    addSocket('tile_center', animGroup, [0, L.acidY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', animGroup, [0, L.acidY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_acid_pool_bounds', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}