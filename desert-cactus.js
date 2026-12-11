// Asset: desert_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Saguaro Cactus Diorama with Fluted Ribs, Articulated Silhouette Arms, Desert Blossoms & Sandstone Cluster
export const meta = {
    id: 'desert_cactus',
    name: 'Desert Saguaro Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_bloom', 'equippable_sockets'],
    sceneTags: ['cactus', 'saguaro', 'desert', 'arid', 'nature', 'plant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sonoran_sage', options: ['sonoran_sage', 'sunset_agave', 'moonlit_prickly'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.0, max: 3.6, step: 0.2 },
        armCount: { type: 'select', group: 'structure', default: 'three_arms', options: ['single_arm', 'two_arms', 'three_arms'] },
        hasDesertCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sonoran Saguaro', values: { colorway: 'sonoran_sage', accentColor: '', trunkHeight: 2.8, armCount: 'three_arms', hasDesertCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'sonoran_sage', accentColor: '', trunkHeight: 2.0, armCount: 'single_arm', hasDesertCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Giant', values: { colorway: 'sunset_agave', accentColor: '', trunkHeight: 3.6, armCount: 'three_arms', hasDesertCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Bloom', values: { colorway: 'moonlit_prickly', accentColor: '#FF9E2C', trunkHeight: 3.0, armCount: 'two_arms', hasDesertCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Arm Agave', values: { colorway: 'sunset_agave', accentColor: '#FF5E7E', trunkHeight: 2.4, armCount: 'two_arms', hasDesertCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_arch', 'oasis_date_palm', 'desert_terracotta_jars', 'arid_mesa_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sonoran_sage', 'sunset_agave', 'moonlit_prickly'], 'sonoran_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.0, 3.6, 2.8);
    const armCount = pick(options.armCount, ['single_arm', 'two_arms', 'three_arms'], 'three_arms');
    const hasDesertCluster = options.hasDesertCluster !== undefined ? Boolean(options.hasDesertCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasDesertCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sonoran_sage: {
            cactus: '#468C4D', rib: '#5BA35B', spine: '#FFF2D6',
            sand: '#E2C285', rock: '#C67A52', clay: '#B55838',
            flower: '#F25C78', glow: '#FFBE42', scrubBase: '#8A7B46', scrubTip: '#C9B36B'
        },
        sunset_agave: {
            cactus: '#3D8377', rib: '#569E8E', spine: '#FDECD0',
            sand: '#E5BA7E', rock: '#B86446', clay: '#9E4732',
            flower: '#FF7D3B', glow: '#FFD15C', scrubBase: '#7D6A42', scrubTip: '#C49A5A'
        },
        moonlit_prickly: {
            cactus: '#386B5E', rib: '#4D8677', spine: '#EAF4F0',
            sand: '#C9B698', rock: '#7E6F78', clay: '#6D545E',
            flower: '#E05A9A', glow: '#FF9E2C', scrubBase: '#5E685C', scrubTip: '#9BA892'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sonoran_sage;
    const bloomHex = resolveHex(accentColor, pal.flower);
    const glowHex = resolveHex(accentColor, pal.glow);

    const numArms = armCount === 'single_arm' ? 1 : (armCount === 'two_arms' ? 2 : 3);

    const L = strictLayout({
        S,
        numArms,
        hasDesertCluster: hasDesertCluster ? 1 : 0,
        rPlinth: 1.18 * S,
        plinthH: 0.22 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.34 * S,
        rTrunkMid: 0.28 * S,
        rTrunkTop: 0.25 * S,
        rRib: 0.072 * S,
        rArmBase: 0.165 * S,
        rArmTip: 0.15 * S,
        rPup: 0.24 * S
    });

    const matSand = makeMat('mat_cactus_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_cactus_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matClay = makeMat('mat_cactus_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.36, metalness: 0.06, surfaceFinish: 'satin'
    });
    const matCactus = makeMat('mat_cactus_body', 'organic_skin', {
        color: pal.cactus, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle',
        aoBottom: 0.62, aoTop: 1.04
    });
    const matRib = makeMat('mat_cactus_rib', 'primary_surface', {
        color: pal.rib, roughness: 0.44, metalness: 0.04,
        aoBottom: 0.68, aoTop: 1.06
    });
    const matSpine = makeMat('mat_cactus_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matHollow = makeMat('mat_cactus_hollow', 'wood_natural', {
        color: '#4A301E', roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matFlower = makeMat('mat_cactus_flower', 'cloth_accent', {
        color: bloomHex, roughness: 0.40, metalness: 0.02
    });
    const matGlow = makeMat('mat_cactus_stamen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const scrubTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.scrubBase, tipColor: pal.scrubTip
    });
    const matScrub = makeMat('mat_cactus_scrub', 'primary_surface', {
        color: '#FFFFFF', map: scrubTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.84, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sonoran_sage;
        const bHex = rHex(applied.accentColor, p.flower);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cactus_sand) matByName.mat_cactus_sand.color.set(p.sand);
        if (matByName.mat_cactus_rock) matByName.mat_cactus_rock.color.set(p.rock);
        if (matByName.mat_cactus_clay) matByName.mat_cactus_clay.color.set(p.clay);
        if (matByName.mat_cactus_body) matByName.mat_cactus_body.color.set(p.cactus);
        if (matByName.mat_cactus_rib) matByName.mat_cactus_rib.color.set(p.rib);
        if (matByName.mat_cactus_spine) matByName.mat_cactus_spine.color.set(p.spine);
        if (matByName.mat_cactus_flower) matByName.mat_cactus_flower.color.set(bHex);
        if (matByName.mat_cactus_stamen_glow) {
            matByName.mat_cactus_stamen_glow.color.set(gHex);
            setDayEmissive(matByName.mat_cactus_stamen_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_cactus_stamen_glow, gHex, 1.55);
        }
    });

    // 1. Desert Sand Plinth & Organic Dune Mound (Watertight Closed Lathe)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('desert_sand_plinth', makeLatheProfile(plinthPts, lodSeg(20, 12)), matSand));
    animGroup.add(plinthMesh);

    const duneMound = makeMesh('desert_dune_mound', makeSmoothBlob(0.68 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.15
    }), matSand);
    duneMound.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(duneMound);

    // 2. Primary Hero Saguaro Trunk + 8 Sculpted Longitudinal Ribs
    const trunkBaseY = L.plinthH - 0.04 * S;
    const trunkPts = [
        [0, 0],
        [L.rTrunkBase * 1.18, 0],
        [L.rTrunkBase, L.trunkH * 0.08],
        [L.rTrunkMid * 0.96, L.trunkH * 0.28],
        [L.rTrunkMid * 1.04, L.trunkH * 0.58],
        [L.rTrunkTop * 1.02, L.trunkH * 0.86],
        [L.rTrunkTop * 0.82, L.trunkH * 0.94],
        [L.rTrunkTop * 0.46, L.trunkH * 0.985],
        [0, L.trunkH]
    ];
    const trunkMesh = markNamedPart(makeMesh('saguaro_main_trunk', makeLatheProfile(trunkPts, lodSeg(16, 10)), matCactus));
    trunkMesh.position.set(0, trunkBaseY, 0);
    animGroup.add(trunkMesh);

    const evalTrunkR = (u) => {
        if (u < 0.15) return L.rTrunkBase * (1.06 - u * 1.1);
        if (u < 0.85) return L.rTrunkMid * (0.97 + 0.06 * Math.sin(u * Math.PI));
        const t = (u - 0.85) / 0.15;
        return L.rTrunkTop * Math.max(0.18, Math.cos(t * Math.PI * 0.48));
    };

    const spineGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.004 * S], [0.008 * S, 0.032 * S], [0, 0.068 * S]
    ], 6);

    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const ribCurve = [];
        const ribRadii = [];
        for (let k = 0; k <= 7; k++) {
            const u = 0.02 + (k / 7) * 0.93;
            const rSurf = evalTrunkR(u) - 0.022 * S;
            ribCurve.push([cosA * rSurf, trunkBaseY + u * L.trunkH, sinA * rSurf]);
            ribRadii.push(L.rRib * (k === 7 ? 0.65 : (k === 0 ? 1.12 : 1.0)));
        }
        const ribMesh = makeMesh(`trunk_rib_${i + 1}`, makeTaperedTube(ribCurve, ribRadii, lodSeg(10, 6), 6), matRib);
        animGroup.add(ribMesh);

        // Stylized chunky vinyl spine tufts along alternating heights
        for (let s = 0; s < 3; s++) {
            const u = 0.22 + s * 0.26 + (i % 2) * 0.08;
            if (u > 0.88) continue;
            const rOut = evalTrunkR(u) + L.rRib * 0.42;
            const sy = trunkBaseY + u * L.trunkH;
            const spine = makeMesh(`trunk_spine_${i + 1}_${s + 1}`, spineGeo, matSpine, false);
            spine.position.set(cosA * rOut, sy, sinA * rOut);
            spine.rotation.set(0, -ang + Math.PI * 0.5, -Math.PI * 0.42);
            animGroup.add(spine);
        }
    }

    // 3. Woodpecker Hollow Accent (Hero Asymmetry on Upper-Front Trunk)
    const hollowY = trunkBaseY + L.trunkH * 0.68;
    const hollowZ = evalTrunkR(0.68) + 0.025 * S;
    const hollowRim = makeMesh('saguaro_hollow_rim', makeLatheProfile([
        [0.042 * S, -0.02 * S], [0.095 * S, -0.015 * S], [0.098 * S, 0.024 * S],
        [0.056 * S, 0.036 * S], [0.042 * S, 0.012 * S], [0.042 * S, -0.02 * S]
    ], lodSeg(12, 8)), matHollow);
    hollowRim.position.set(0.06 * S, hollowY, hollowZ);
    hollowRim.rotation.set(Math.PI * 0.5, 0, -0.22);
    animGroup.add(hollowRim);

    const hollowCore = makeMesh('saguaro_hollow_cavity', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matHollow);
    hollowCore.position.set(0.055 * S, hollowY, hollowZ - 0.018 * S);
    animGroup.add(hollowCore);

    // Helper: Build Sculpted Desert Blossom Crown
    const petalGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.82, scaleY: 0.42, scaleZ: 1.42 });
    const stamenGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.85 });
    const buildBlossom = (prefix, posXYZ, scaleMul = 1.0) => {
        const [bx, by, bz] = posXYZ;
        const core = makeMesh(`${prefix}_stamen`, stamenGeo, matGlow, false);
        core.position.set(bx, by + 0.028 * S * scaleMul, bz);
        core.scale.setScalar(scaleMul);
        animGroup.add(core);
        for (let p = 0; p < 5; p++) {
            const pAng = (p / 5) * Math.PI * 2 + 0.25;
            const petal = makeMesh(`${prefix}_petal_${p + 1}`, petalGeo, matFlower);
            petal.position.set(
                bx + Math.cos(pAng) * 0.062 * S * scaleMul,
                by + 0.015 * S * scaleMul,
                bz + Math.sin(pAng) * 0.062 * S * scaleMul
            );
            petal.rotation.set(0, -pAng + Math.PI * 0.5, 0);
            petal.rotateX(-0.28);
            petal.scale.setScalar(scaleMul);
            animGroup.add(petal);
        }
    };

    // Main Crown Blossom (slightly off-center for organic vinyl charm)
    buildBlossom('crown_flower_main', [0.03 * S, trunkBaseY + L.trunkH - 0.01 * S, 0.02 * S], 1.15);

    // 4. Asymmetric Saguaro Arms (1 to 3 arms depending on armCount knob)
    const ARM_SPECS = [
        { tag: 'l_front', azDeg: 18, baseFrac: 0.40, reach: 0.62 * S, rise: 0.88 * S, rScale: 1.0, hasFlower: true },
        { tag: 'r_back', azDeg: 196, baseFrac: 0.54, reach: 0.56 * S, rise: 0.78 * S, rScale: 0.94, hasFlower: true },
        { tag: 'l_low', azDeg: -72, baseFrac: 0.30, reach: 0.46 * S, rise: 0.58 * S, rScale: 0.84, hasFlower: false }
    ];

    for (let a = 0; a < L.numArms; a++) {
        const spec = ARM_SPECS[a];
        const az = (spec.azDeg * Math.PI) / 180;
        const dx = Math.cos(az), dz = Math.sin(az);
        const y0 = trunkBaseY + L.trunkH * spec.baseFrac;
        const rBase = L.rArmBase * spec.rScale;
        const rTip = L.rArmTip * spec.rScale;

        const armPts = [
            [dx * 0.08 * S, y0, dz * 0.08 * S],
            [dx * (L.rTrunkMid + spec.reach * 0.32), y0 - 0.03 * S, dz * (L.rTrunkMid + spec.reach * 0.32)],
            [dx * (L.rTrunkMid + spec.reach * 0.78), y0 + 0.06 * S, dz * (L.rTrunkMid + spec.reach * 0.78)],
            [dx * (L.rTrunkMid + spec.reach), y0 + spec.rise * 0.34, dz * (L.rTrunkMid + spec.reach)],
            [dx * (L.rTrunkMid + spec.reach * 0.98), y0 + spec.rise * 0.72, dz * (L.rTrunkMid + spec.reach * 0.98)],
            [dx * (L.rTrunkMid + spec.reach * 0.96), y0 + spec.rise, dz * (L.rTrunkMid + spec.reach * 0.96)]
        ];
        const armRadii = [rBase * 0.88, rBase * 0.86, rBase * 1.02, rBase * 1.04, rTip * 1.02, rTip * 0.52];
        const armMesh = markNamedPart(makeMesh(`saguaro_arm_${spec.tag}`, makeTaperedTube(armPts, armRadii, lodSeg(14, 8), lodSeg(10, 6)), matCactus));
        animGroup.add(armMesh);

        // Rounded dome cap on arm tip
        const tipX = armPts[5][0], tipY = armPts[5][1], tipZ = armPts[5][2];
        const armCap = makeMesh(`saguaro_arm_cap_${spec.tag}`, makeSmoothBlob(rTip * 0.98, { wSeg: 10, hSeg: 8, amp: 0.03 }), matCactus);
        armCap.position.set(tipX, tipY - rTip * 0.16, tipZ);
        animGroup.add(armCap);

        // 4 Sculpted longitudinal ribs on the vertical rise of each arm
        const vertBaseX = armPts[3][0], vertBaseY = armPts[3][1] - 0.08 * S, vertBaseZ = armPts[3][2];
        for (let ri = 0; ri < 4; ri++) {
            const rAng = az + (ri * Math.PI) * 0.5 + Math.PI * 0.25;
            const rx = Math.cos(rAng) * (rTip * 0.84), rz = Math.sin(rAng) * (rTip * 0.84);
            const aRibPts = [
                [vertBaseX + rx, vertBaseY, vertBaseZ + rz],
                [tipX + rx, (vertBaseY + tipY) * 0.5, tipZ + rz],
                [tipX + rx * 0.72, tipY - 0.02 * S, tipZ + rz * 0.72]
            ];
            const aRib = makeMesh(`arm_rib_${spec.tag}_${ri + 1}`, makeTaperedTube(aRibPts, [rTip * 0.28, rTip * 0.30, rTip * 0.20], 6, 5), matRib);
            animGroup.add(aRib);
        }

        // Shoulder crease collar embedded into trunk
        const collar = makeMesh(`arm_collar_${spec.tag}`, makeSmoothBlob(rBase * 1.12, { wSeg: 8, hSeg: 6, amp: 0.05 }), matRib);
        collar.position.set(dx * (L.rTrunkMid * 0.96), y0, dz * (L.rTrunkMid * 0.96));
        animGroup.add(collar);

        if (spec.hasFlower) {
            buildBlossom(`arm_flower_${spec.tag}`, [tipX, tipY + rTip * 0.72, tipZ], 0.85);
        }
    }

    // 5. Optional Desert Cluster (Barrel Cactus Pup, Sandstone Boulders, Sunburst Marker & Scrub)
    if (L.hasDesertCluster) {
        // Baby Barrel Cactus Pup (clamped strictly inside plinth)
        const pupX = 0.58 * S, pupZ = 0.42 * S, pupY = L.plinthH + L.rPup * 0.72;
        const pupCore = markNamedPart(makeMesh('barrel_cactus_pup', makeSmoothBlob(L.rPup, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.05, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05
        }), matCactus));
        pupCore.position.set(pupX, pupY, pupZ);
        animGroup.add(pupCore);

        for (let pi = 0; pi < 6; pi++) {
            const pAng = (pi / 6) * Math.PI * 2;
            const px = Math.cos(pAng), pz = Math.sin(pAng);
            const pPts = [
                [pupX + px * L.rPup * 0.88, L.plinthH - 0.01 * S, pupZ + pz * L.rPup * 0.88],
                [pupX + px * L.rPup * 1.04, pupY, pupZ + pz * L.rPup * 1.04],
                [pupX + px * L.rPup * 0.32, pupY + L.rPup * 0.82, pupZ + pz * L.rPup * 0.32]
            ];
            const pRib = makeMesh(`pup_rib_${pi + 1}`, makeTaperedTube(pPts, [0.042 * S, 0.048 * S, 0.032 * S], 6, 5), matRib);
            animGroup.add(pRib);
        }
        buildBlossom('pup_flower', [pupX, pupY + L.rPup * 0.88, pupZ], 0.68);

        // Sculpted Desert Sandstone Boulders via makeImplicitBlob (strictly inside plinth, y >= 0)
        const boulderGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0.16 * S, 0], r: 0.24 * S },
            { op: 'add', pos: [0.16 * S, 0.11 * S, 0.08 * S], r: 0.17 * S },
            { op: 'add', pos: [-0.14 * S, 0.10 * S, -0.06 * S], r: 0.15 * S }
        ], { resolution: lodSeg(14, 10), blend: 0.08 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2 });
        const boulderA = markNamedPart(makeMesh('desert_boulder_main', boulderGeo, matRock));
        boulderA.position.set(-0.56 * S, L.plinthH - 0.04 * S, 0.36 * S);
        boulderA.rotation.y = 0.45 + (rand() - 0.5) * 0.12;
        animGroup.add(boulderA);

        const boulderB = makeMesh('desert_boulder_rear', makeSmoothBlob(0.22 * S, {
            wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05
        }), matRock);
        boulderB.position.set(-0.42 * S, L.plinthH + 0.08 * S, -0.58 * S);
        boulderB.rotation.set(0.05, -0.65, 0.08);
        animGroup.add(boulderB);

        // Half-Buried Glazed Terracotta Desert Water Jar (Provides PBR Roughness Spread)
        const jarPts = [
            [0, 0], [0.09 * S, 0], [0.15 * S, 0.08 * S], [0.17 * S, 0.18 * S],
            [0.12 * S, 0.28 * S], [0.075 * S, 0.34 * S], [0.098 * S, 0.38 * S],
            [0.068 * S, 0.38 * S], [0.055 * S, 0.30 * S], [0, 0.28 * S]
        ];
        const jarMesh = markNamedPart(makeMesh('desert_terracotta_jar', makeLatheProfile(jarPts, lodSeg(14, 8)), matClay));
        jarMesh.position.set(0.56 * S, L.plinthH - 0.03 * S, -0.44 * S);
        jarMesh.rotation.set(0.28, 0.55, -0.34);
        animGroup.add(jarMesh);

        // Carved Sandstone Trail Marker Slab with 512px Civilization Motif Decal
        const markerSlab = markNamedPart(makeMesh('desert_sunburst_marker', bakeConvexEdgeHighlight(
            makeRoundedBox(0.36 * S, 0.44 * S, 0.12 * S, 0.03 * S, 2, 2.4, 0.88)
        ), matRock));
        markerSlab.position.set(-0.18 * S, L.plinthH + 0.18 * S, 0.68 * S);
        markerSlab.rotation.set(-0.08, -0.24, 0.04);
        animGroup.add(markerSlab);

        const sunburstDecalMat = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rock, primaryColor: '#F6D379', accentColor: pal.clay, transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('desert_sunburst_motif', markerSlab, sunburstDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Grounded Dry Desert Scrub Tufts
        const scrubA = makeMesh('desert_scrub_front', makeGroundFoliageClump('scrub_a_geo', matScrub, {
            blades: 7, width: 0.16 * S, height: 0.28 * S, tiltDeg: 32
        }).geometry, matScrub, false);
        scrubA.position.set(0.24 * S, L.plinthH - 0.01 * S, 0.72 * S);
        const scrubB = makeMesh('desert_scrub_back', makeGroundFoliageClump('scrub_b_geo', matScrub, {
            blades: 6, width: 0.14 * S, height: 0.24 * S, tiltDeg: 28
        }).geometry, matScrub, false);
        scrubB.position.set(0.18 * S, L.plinthH - 0.01 * S, -0.68 * S);
        animGroup.add(scrubA, scrubB);
    }

    spineGeo.dispose();
    petalGeo.dispose();
    stamenGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, trunkBaseY + L.trunkH + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_cactus_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.rPlinth * 0.92, L.plinthH * 0.5, L.rPlinth * 0.92],
        layer: 'terrain'
    });
    addAutoCollider(trunkMesh, { name: 'col_cactus_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}