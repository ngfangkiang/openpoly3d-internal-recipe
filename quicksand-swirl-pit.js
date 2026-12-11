// Asset: quicksand_swirl_pit | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Style: vinyl_chibi diorama
// Funnel dune plinth + dual-speed swirling sand vortex + asymmetric desert hazard storytelling

export const meta = {
    id: 'quicksand_swirl_pit',
    name: 'Quicksand Swirl Pit',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'rotary_vortex', 'equippable_sockets', 'night_glow'],
    sceneTags: ['quicksand', 'pit', 'swirl', 'vortex', 'desert', 'hazard', 'trap', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.5, max: 2.2, step: 0.15 },
        swirlDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.06 },
        hasWarningSignAndDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sahara Quicksand Pit', values: { colorway: 'sahara_gold', accentColor: '', pitRadius: 1.85, swirlDepth: 0.42, hasWarningSignAndDebris: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Sand Sinkhole', values: { colorway: 'sahara_gold', accentColor: '', pitRadius: 1.5, swirlDepth: 0.30, hasWarningSignAndDebris: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Red Mesa Vortex', values: { colorway: 'red_mesa', accentColor: '', pitRadius: 2.2, swirlDepth: 0.56, hasWarningSignAndDebris: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Mirage Pit', values: { colorway: 'moonlit_oasis', accentColor: '#00E5FF', pitRadius: 1.85, swirlDepth: 0.48, hasWarningSignAndDebris: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Canyon Sink', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', pitRadius: 2.0, swirlDepth: 0.36, hasWarningSignAndDebris: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_obelisk', 'saguaro_cactus_cluster', 'sun_bleached_camel_bones', 'arid_oasis_palms'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_oasis'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitRadius = clamp(options.pitRadius, 1.5, 2.2, 1.85);
    const swirlDepth = clamp(options.swirlDepth, 0.30, 0.56, 0.42);
    const hasWarningSignAndDebris = options.hasWarningSignAndDebris !== undefined ? Boolean(options.hasWarningSignAndDebris) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pitRadius, swirlDepth, hasWarningSignAndDebris, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            sand: '#E2C285', wetSand: '#B5894B', deepSand: '#7A562B',
            stone: '#BA8756', bedrock: '#8F623B', timber: '#7C512D',
            cactus: '#4B8E4B', clay: '#C46842', bone: '#EFE5D1', glow: '#FF9E2C'
        },
        red_mesa: {
            sand: '#D99464', wetSand: '#A65B38', deepSand: '#6B341E',
            stone: '#A34E34', bedrock: '#703524', timber: '#6E4326',
            cactus: '#5C8A44', clay: '#D48A4C', bone: '#F0E4CE', glow: '#FF7A29'
        },
        moonlit_oasis: {
            sand: '#C9BEA5', wetSand: '#8E826C', deepSand: '#554E42',
            stone: '#7A818E', bedrock: '#525864', timber: '#5F4530',
            cactus: '#3D7D63', clay: '#9E6A52', bone: '#EAE6DC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: pitRadius * S,
        rRim: pitRadius * 0.82 * S,
        rSwirlOuter: pitRadius * 0.66 * S,
        rSwirlMid: pitRadius * 0.44 * S,
        rVortex: pitRadius * 0.24 * S,
        rimH: (0.44 + swirlDepth * 0.48) * S,
        basinMidY: (0.28 + swirlDepth * 0.14) * S,
        basinFloorY: 0.14 * S,
        bedrockH: 0.19 * S,
        signPostH: 1.48 * S,
        hasWarningSignAndDebris: hasWarningSignAndDebris ? 1 : 0
    });

    const matSand = makeMat('mat_qs_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWetSand = makeMat('mat_qs_wet_sand', 'secondary_trim', {
        color: pal.wetSand, roughness: 0.56, metalness: 0.02, microKind: 'stone'
    });
    const matDeepSand = makeMat('mat_qs_deep_sand', 'secondary_trim', {
        color: pal.deepSand, roughness: 0.44, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_qs_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBedrock = makeMat('mat_qs_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_qs_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_qs_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCactus = makeMat('mat_qs_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matClay = makeMat('mat_qs_clay', 'cloth_accent', {
        color: pal.clay, roughness: 0.70, metalness: 0.02, microKind: 'stone'
    });
    const matBone = makeMat('mat_qs_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBubble = makeMat('mat_qs_bubble', 'glass_clear', {
        color: pal.wetSand, roughness: 0.14, metalness: 0.12
    });
    const matGlow = makeMat('mat_qs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.6, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_qs_sand) matByName.mat_qs_sand.color.set(p.sand);
        if (matByName.mat_qs_wet_sand) matByName.mat_qs_wet_sand.color.set(p.wetSand);
        if (matByName.mat_qs_deep_sand) matByName.mat_qs_deep_sand.color.set(p.deepSand);
        if (matByName.mat_qs_stone) matByName.mat_qs_stone.color.set(p.stone);
        if (matByName.mat_qs_bedrock) matByName.mat_qs_bedrock.color.set(p.bedrock);
        if (matByName.mat_qs_timber) matByName.mat_qs_timber.color.set(p.timber);
        if (matByName.mat_qs_cactus) matByName.mat_qs_cactus.color.set(p.cactus);
        if (matByName.mat_qs_clay) matByName.mat_qs_clay.color.set(p.clay);
        if (matByName.mat_qs_bone) matByName.mat_qs_bone.color.set(p.bone);
        if (matByName.mat_qs_bubble) matByName.mat_qs_bubble.color.set(p.wetSand);
        if (matByName.mat_qs_glow) {
            matByName.mat_qs_glow.color.set(g);
            setDayEmissive(matByName.mat_qs_glow, g, 0.18);
            setNightEmissive(matByName.mat_qs_glow, g, 1.50);
        }
    });

    // 1. Primary Dune Plinth & Bedrock Skirt (watertight Lathe solids)
    const segLathe = lodSeg(32, 16);
    const bedrockProfile = [
        [0, 0],
        [L.rOuter * 1.03, 0],
        [L.rOuter * 1.05, L.bedrockH * 0.45],
        [L.rOuter * 0.99, L.bedrockH],
        [0, L.bedrockH]
    ];
    const bedrockMesh = markNamedPart(makeMesh('quicksand_bedrock_skirt', makeLatheProfile(bedrockProfile, segLathe, null, 38), matBedrock));
    animGroup.add(bedrockMesh);

    const duneProfile = [
        [0, L.bedrockH * 0.55],
        [L.rOuter * 0.98, L.bedrockH * 0.55],
        [L.rOuter * 0.96, L.rimH * 0.62],
        [L.rRim * 1.04, L.rimH * 0.96],
        [L.rRim * 0.94, L.rimH],
        [L.rSwirlOuter * 1.06, L.rimH * 0.80],
        [L.rSwirlOuter * 0.88, L.basinMidY + 0.04 * S],
        [L.rSwirlMid * 0.85, L.basinFloorY + 0.03 * S],
        [0, L.basinFloorY]
    ];
    const duneMesh = markNamedPart(makeMesh('quicksand_dune_plinth', makeLatheProfile(duneProfile, segLathe, null, 45), matSand));
    animGroup.add(duneMesh);

    // 2. Rotary Mechanism Hierarchy (3 concentric counter/stepped spinning swirl pivots)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.basinMidY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.basinMidY + 0.02 * S, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 13, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 0.65 }
    }));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.basinFloorY + 0.02 * S, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y' }
    }));

    // Outer terraced quicksand ring on ringOuterPivot
    const outerRingProfile = [
        [0, -0.04 * S],
        [L.rSwirlOuter * 1.02, -0.04 * S],
        [L.rSwirlOuter * 1.04, 0.08 * S],
        [L.rSwirlOuter * 0.92, 0.13 * S],
        [L.rSwirlMid * 1.08, 0.06 * S],
        [L.rSwirlMid * 0.92, 0.01 * S],
        [0, -0.01 * S]
    ];
    const outerSwirlRing = markNamedPart(makeMesh('swirl_ring_outer', makeLatheProfile(outerRingProfile, segLathe, null, 45), matWetSand));
    ringOuterPivot.add(outerSwirlRing);

    // 4 spiral sand-wave ridges on ringOuterPivot
    const outerArmCount = 4;
    for (let i = 0; i < outerArmCount; i++) {
        const a0 = (i / outerArmCount) * Math.PI * 2;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const ang = a0 + t * Math.PI * 0.92;
            const rad = L.rSwirlOuter * (1.0 - t * 0.44);
            const py = (0.14 - t * 0.13) * S;
            pts.push([Math.cos(ang) * rad, py, Math.sin(ang) * rad]);
            rads.push((0.085 - t * 0.032) * S);
        }
        const ridgeGeo = makeTaperedTube(pts, rads, lodSeg(14, 8), lodSeg(8, 6), { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] });
        ringOuterPivot.add(makeMesh(`swirl_ridge_outer_${i + 1}`, ridgeGeo, matSand));
    }

    // Inner deep vortex cone + spiral ribs + bubbles + subtle emissive ring on rotorPivot
    const coreProfile = [
        [0, -0.03 * S],
        [L.rSwirlMid * 0.96, -0.03 * S],
        [L.rSwirlMid * 0.92, 0.10 * S],
        [L.rVortex * 1.25, 0.07 * S],
        [L.rVortex * 0.72, 0.03 * S],
        [0, 0.02 * S]
    ];
    const vortexCoreMesh = markNamedPart(makeMesh('quicksand_vortex_core', makeLatheProfile(coreProfile, lodSeg(26, 14), null, 42), matDeepSand));
    rotorPivot.add(vortexCoreMesh);

    const innerArmCount = 3;
    for (let i = 0; i < innerArmCount; i++) {
        const a0 = (i / innerArmCount) * Math.PI * 2 + 0.35;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const ang = a0 + t * Math.PI * 1.05;
            const rad = L.rSwirlMid * (0.90 - t * 0.68);
            const py = (0.11 - t * 0.08) * S;
            pts.push([Math.cos(ang) * rad, py, Math.sin(ang) * rad]);
            rads.push((0.068 - t * 0.028) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, lodSeg(12, 8), lodSeg(7, 6), { profile: 'd_trim', aspect: 0.68, normalHint: [0, 1, 0] });
        rotorPivot.add(makeMesh(`swirl_ridge_inner_${i + 1}`, ribGeo, matWetSand));
    }

    // Wet sand bubbles symmetrically placed around vortex center
    const bubbleSpecs = [
        [0.16, 0.14, 0.068],
        [-0.18, 0.08, 0.052],
        [0.03, -0.19, 0.060]
    ];
    for (let i = 0; i < bubbleSpecs.length; i++) {
        const [bx, bz, rBub] = bubbleSpecs[i];
        const bGeo = makeSmoothBlob(rBub * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: i + 3 });
        const bub = makeMesh(`sand_bubble_${i + 1}`, bGeo, matBubble);
        bub.position.set(bx * pitRadius * 0.55 * S, 0.065 * S, bz * pitRadius * 0.55 * S);
        rotorPivot.add(bub);
    }

    // Subtle glowing mineral swirl ring inside vortex core (localized <= 10% accent)
    const glowRingPts = [];
    for (let k = 0; k < 18; k++) {
        const ang = (k / 18) * Math.PI * 2;
        const rad = L.rVortex * (0.86 + 0.06 * Math.sin(ang * 3));
        glowRingPts.push([Math.cos(ang) * rad, 0.062 * S, Math.sin(ang) * rad]);
    }
    const glowRingMesh = makeMesh('vortex_accent_ring', makeTaperedTube(glowRingPts, 0.024 * S, 24, 6, { closed: true }), matGlow, false);
    rotorPivot.add(glowRingMesh);

    // Circular swirl medallion decal on the center vortex cap
    const swirlDecalMat = makeCanvasDecal('mat_vortex_swirl_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.sand;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        for (let arm = 0; arm < 3; arm++) {
            const baseA = (arm / 3) * Math.PI * 2;
            ctx2d.beginPath();
            for (let s = 0; s <= 40; s++) {
                const u = s / 40;
                const a = baseA + u * Math.PI * 1.85;
                const r = u * (w * 0.42);
                const x = cx + Math.cos(a) * r;
                const y = cy + Math.sin(a) * r;
                if (s === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('vortex_center_swirl_decal', vortexCoreMesh, swirlDecalMat, [L.rVortex * 1.15, L.rVortex * 1.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: rotorPivot
    });

    // 3. Balanced mid-swirl spinning ring / sunken debris on ringInnerPivot (zero radial eccentricity)
    const midSwirlLoopPts = [];
    for (let k = 0; k < 20; k++) {
        const ang = (k / 20) * Math.PI * 2;
        const rad = L.rSwirlMid * (1.04 + 0.05 * Math.sin(ang * 2));
        midSwirlLoopPts.push([Math.cos(ang) * rad, 0.025 * S, Math.sin(ang) * rad]);
    }
    ringInnerPivot.add(makeMesh('swirl_mid_crest', makeTaperedTube(midSwirlLoopPts, 0.042 * S, 24, 6, { closed: true, profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matWetSand));

    if (hasWarningSignAndDebris) {
        // Sunken wooden supply crate (angle 30 deg)
        const crateAng = Math.PI * 0.18;
        const crateRad = L.rSwirlMid * 1.02;
        const crateGroup = new THREE.Group();
        crateGroup.name = 'sunken_crate_assembly';
        crateGroup.position.set(Math.cos(crateAng) * crateRad, 0.05 * S, Math.sin(crateAng) * crateRad);
        crateGroup.rotation.set(0.32, -0.45, 0.28);
        const crateBody = markNamedPart(makeMesh('sunken_crate_body', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.03 * S, 2, 2.4)), matTimber));
        const crateBand = makeMesh('sunken_crate_band', makeRoundedBox(0.385 * S, 0.07 * S, 0.385 * S, 0.015 * S, 1, 2.5), matIron);
        crateBand.position.y = 0.08 * S;
        crateGroup.add(crateBody, crateBand);
        ringInnerPivot.add(crateGroup);

        // Sunken terracotta desert amphora (angle 150 deg)
        const jarAng = Math.PI * 0.85;
        const jarRad = L.rSwirlMid * 1.02;
        const jarProfile = [
            [0, 0], [0.09 * S, 0], [0.15 * S, 0.14 * S], [0.13 * S, 0.26 * S],
            [0.065 * S, 0.34 * S], [0.095 * S, 0.39 * S], [0.06 * S, 0.40 * S], [0, 0.35 * S]
        ];
        const amphora = markNamedPart(makeMesh('sunken_amphora', makeLatheProfile(jarProfile, lodSeg(16, 10), null, 40), matClay));
        amphora.position.set(Math.cos(jarAng) * jarRad, -0.02 * S, Math.sin(jarAng) * jarRad);
        amphora.rotation.set(-0.42, 0.6, 0.38);
        ringInnerPivot.add(amphora);

        // Sunken sandstone chunk (angle 270 deg) for balanced rotary centroid
        const rockAng = Math.PI * 1.52;
        const rockRad = L.rSwirlMid * 1.02;
        const sinkRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.8, scaleZ: 1.05, seed: 11 })));
        const sinkRock = makeMesh('sunken_sandstone_chunk', sinkRockGeo, matStone);
        sinkRock.position.set(Math.cos(rockAng) * rockRad, 0.04 * S, Math.sin(rockAng) * rockRad);
        sinkRock.rotation.set(0.22, 0.8, -0.18);
        ringInnerPivot.add(sinkRock);
    } else {
        // Bare variant: 3 balanced sandstone pebbles swirling in mid-funnel
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.5;
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.11 + (i % 2) * 0.03) * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 20 + i })));
            const peb = makeMesh(`swirl_pebble_${i + 1}`, pGeo, matStone);
            peb.position.set(Math.cos(ang) * L.rSwirlMid * 0.98, 0.035 * S, Math.sin(ang) * L.rSwirlMid * 0.98);
            ringInnerPivot.add(peb);
        }
    }

    // 4. Perimeter Sandstone Boulders & Wind-Carved Rocks (asymmetric, grounded y >= 0.03*S)
    const boulderSpecs = [
        { ang: -2.35, dist: 0.86, r: 0.42, sx: 1.28, sy: 0.92, sz: 1.05, yFrac: 0.72 },
        { ang: -2.02, dist: 0.90, r: 0.28, sx: 1.15, sy: 0.78, sz: 1.12, yFrac: 0.64 },
        { ang: -1.10, dist: 0.88, r: 0.35, sx: 1.20, sy: 0.85, sz: 0.95, yFrac: 0.68 },
        { ang: -0.68, dist: 0.91, r: 0.23, sx: 1.18, sy: 0.74, sz: 1.10, yFrac: 0.60 },
        { ang: 0.35, dist: 0.92, r: 0.22, sx: 1.24, sy: 0.68, sz: 1.05, yFrac: 0.58 },
        { ang: 1.92, dist: 0.89, r: 0.30, sx: 1.16, sy: 0.82, sz: 1.08, yFrac: 0.66 },
        { ang: 2.58, dist: 0.88, r: 0.34, sx: 1.22, sy: 0.88, sz: 0.96, yFrac: 0.68 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r * S, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 31 + i
        })));
        const mesh = makeMesh(`rim_boulder_${i + 1}`, bGeo, i % 3 === 0 ? matBedrock : matStone);
        const rad = L.rOuter * b.dist;
        mesh.position.set(Math.cos(b.ang) * rad, Math.max(b.r * b.sy * 0.65 * S, L.rimH * b.yFrac), Math.sin(b.ang) * rad);
        mesh.rotation.set((rand() - 0.5) * 0.14, b.ang + (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.14);
        animGroup.add(mesh);
    }

    // 5. Desert Scrub Tufts around rim (back & side 4-view polish)
    const scrubAngles = [-1.52, -0.22, 1.38, 2.95];
    for (let i = 0; i < scrubAngles.length; i++) {
        const ang = scrubAngles[i];
        const rad = L.rOuter * 0.85;
        const cx = Math.cos(ang) * rad;
        const cz = Math.sin(ang) * rad;
        for (let leaf = 0; leaf < 3; leaf++) {
            const la = ang + (leaf - 1) * 1.05;
            const lGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.45, seed: 50 + i * 3 + leaf });
            const lm = makeMesh(`desert_scrub_${i + 1}_${leaf + 1}`, lGeo, matCactus);
            lm.position.set(cx + Math.cos(la) * 0.06 * S, L.rimH * 0.88, cz + Math.sin(la) * 0.06 * S);
            lm.rotation.set(Math.sin(la) * 0.35, la, -Math.cos(la) * 0.35);
            animGroup.add(lm);
        }
    }

    // 6. Hero Asymmetric Storytelling: Tilted Danger Signpost + Hanging Lantern + Saguaro Cactus + Bleached Ribs
    if (hasWarningSignAndDebris) {
        // Tilted warning signpost on front-right rim (+X, +Z) strictly inside plinth footprint
        const signX = L.rOuter * 0.62;
        const signZ = L.rOuter * 0.56;
        const postBaseY = L.rimH * 0.72;

        const signGroup = new THREE.Group();
        signGroup.name = 'warning_sign_assembly';
        signGroup.position.set(signX, postBaseY, signZ);
        signGroup.rotation.set(0.08, -0.42, -0.10);

        const postMesh = markNamedPart(makeMesh('warning_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.signPostH, 0.14 * S, 0.025 * S, 2, 2.5, 0.86)), matTimber));
        postMesh.position.y = L.signPostH * 0.5 - 0.12 * S;
        signGroup.add(postMesh);

        const boardMesh = markNamedPart(makeMesh('warning_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.42 * S, 0.09 * S, 0.022 * S, 2, 2.45)), matTimber));
        boardMesh.position.set(0.04 * S, L.signPostH * 0.76, 0.08 * S);
        boardMesh.rotation.z = 0.07;
        signGroup.add(boardMesh);

        const clampBar = makeMesh('warning_sign_iron_clamp', makeRoundedBox(0.19 * S, 0.45 * S, 0.11 * S, 0.015 * S, 1, 2.5), matIron);
        clampBar.position.set(0, L.signPostH * 0.76, 0.05 * S);
        signGroup.add(clampBar);

        // 512px Desert Hazard Sign Decal via drawCivilizationMotif + mountSurfaceDecal
        const signDecalMat = makeCanvasDecal('mat_desert_hazard_sign', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.timber, primaryColor: '#F4C95D', accentColor: '#C93B4B' });
            ctx2d.fillStyle = 'rgba(42, 24, 12, 0.72)';
            ctx2d.fillRect(w * 0.10, h * 0.66, w * 0.80, h * 0.22);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DANGER', w * 0.5, h * 0.77, w * 0.74);
        }, { width: 512, height: 320, roughness: 0.46, metalness: 0.08 });
        mountSurfaceDecal('warning_sign_face_decal', boardMesh, signDecalMat, [0.58 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: signGroup
        });

        // Hanging desert oil lantern on iron bracket arm (zero floating, bridged via makeStrutBetween)
        const armY = L.signPostH * 0.84;
        const armTipX = -0.34 * S;
        makeStrutBetween('lantern_bracket_arm', [0, armY, 0], [armTipX, armY + 0.04 * S, 0], 0.022 * S, matIron, { parent: signGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [0, armY - 0.22 * S, 0], [armTipX * 0.58, armY + 0.02 * S, 0], 0.016 * S, matIron, { parent: signGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [armTipX, armY + 0.04 * S, 0], [armTipX, armY - 0.14 * S, 0], 0.012 * S, matIron, { parent: signGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('rim_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.05 * S, 0.08 * S], [0, 0.09 * S]], 12), matIron);
        lanternCap.position.set(armTipX, armY - 0.21 * S, 0);
        const lanternCore = markNamedPart(makeMesh('rim_lantern_glow', makeLatheProfile([[0, 0], [0.072 * S, 0.01 * S], [0.082 * S, 0.08 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12), matGlow, false));
        lanternCore.position.set(armTipX, armY - 0.34 * S, 0);
        const lanternBase = makeMesh('rim_lantern_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.04 * S], [0, 0.04 * S]], 12), matIron);
        lanternBase.position.set(armTipX, armY - 0.37 * S, 0);
        signGroup.add(lanternCap, lanternCore, lanternBase);
        animGroup.add(signGroup);

        // Plump vinyl Saguaro Cactus on back-left rim (-X, -Z)
        const cacX = -L.rOuter * 0.58;
        const cacZ = -L.rOuter * 0.58;
        const cacY = L.rimH * 0.78;
        const cacProfile = [
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.30 * S], [0.17 * S, 0.85 * S],
            [0.14 * S, 1.04 * S], [0.08 * S, 1.12 * S], [0, 1.15 * S]
        ];
        const cacTrunk = markNamedPart(makeMesh('desert_cactus_trunk', makeLatheProfile(cacProfile, lodSeg(14, 10), null, 45), matCactus));
        cacTrunk.position.set(cacX, cacY, cacZ);
        animGroup.add(cacTrunk);

        const armL = makeMesh('desert_cactus_arm_l', makeTaperedTube([
            [cacX + 0.08 * S, cacY + 0.48 * S, cacZ],
            [cacX + 0.34 * S, cacY + 0.50 * S, cacZ + 0.04 * S],
            [cacX + 0.38 * S, cacY + 0.88 * S, cacZ + 0.06 * S]
        ], [0.11 * S, 0.10 * S, 0.085 * S], 10, 8), matCactus);
        const armR = makeMesh('desert_cactus_arm_r', makeTaperedTube([
            [cacX - 0.08 * S, cacY + 0.38 * S, cacZ],
            [cacX - 0.30 * S, cacY + 0.42 * S, cacZ - 0.05 * S],
            [cacX - 0.33 * S, cacY + 0.72 * S, cacZ - 0.06 * S]
        ], [0.10 * S, 0.095 * S, 0.08 * S], 10, 8), matCactus);
        const cacBloom = makeMesh('desert_cactus_bloom', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.65, seed: 77 }), matClay);
        cacBloom.position.set(cacX, cacY + 1.14 * S, cacZ);
        animGroup.add(armL, armR, cacBloom);

        // Sun-bleached desert rib arches on front-left rim (-X, +Z)
        const ribBaseX = -L.rOuter * 0.56;
        const ribBaseZ = L.rOuter * 0.46;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const dz = (rIdx - 1) * 0.15 * S;
            const rH = (0.32 - Math.abs(rIdx - 1) * 0.06) * S;
            const ribGeo = makeTaperedTube([
                [ribBaseX - 0.12 * S, L.rimH * 0.68, ribBaseZ + dz],
                [ribBaseX - 0.04 * S, L.rimH * 0.78 + rH, ribBaseZ + dz],
                [ribBaseX + 0.14 * S, L.rimH * 0.78 + rH * 0.72, ribBaseZ + dz]
            ], [0.036 * S, 0.030 * S, 0.018 * S], 10, 7);
            animGroup.add(makeMesh(`bleached_rib_${rIdx + 1}`, ribGeo, matBone));
        }
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('vfx_origin', rotorPivot, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('front_entry', animGroup, [0, L.rimH * 0.55, L.rOuter + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-L.rOuter * 0.58, L.rimH + (hasWarningSignAndDebris ? 1.16 * S : 0.12 * S), -L.rOuter * 0.58], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([bedrockMesh, duneMesh], { name: 'col_pit_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rotorPivot, { name: 'col_vortex_core', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}