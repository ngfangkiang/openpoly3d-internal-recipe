// Asset: modular_dirt_path_curve | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked 90-degree curved dirt trail tile with sculpted ruts, cobblestone edging, and optional lantern signpost.
// Sockets: entry_port (-Z), exit_port (+X), tile_center.

export const meta = {
    id: 'modular_dirt_path_curve',
    name: 'Modular Dirt Path Curve',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'path_curve_90deg', 'tiling_surface'],
    sceneTags: ['modular', 'terrain', 'dirt', 'path', 'curve', 'trail', 'nature', 'tile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 36, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_trail', options: ['meadow_trail', 'autumn_forest', 'arid_canyon', 'mossy_highland'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.05 },
        borderStoneCount: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        hasTrailSignpost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Trail Bend', values: { colorway: 'meadow_trail', accentColor: '', pathWidth: 0.92, borderStoneCount: 7, hasTrailSignpost: true, nightMode: false } },
        compact_min: { label: 'Narrow Canyon Track', values: { colorway: 'arid_canyon', accentColor: '', pathWidth: 0.72, borderStoneCount: 4, hasTrailSignpost: false, nightMode: false } },
        grand_max: { label: 'Wide Autumn Carriageway', values: { colorway: 'autumn_forest', accentColor: '', pathWidth: 1.12, borderStoneCount: 10, hasTrailSignpost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Highland Night', values: { colorway: 'mossy_highland', accentColor: '#FF9E2C', pathWidth: 0.92, borderStoneCount: 8, hasTrailSignpost: true, nightMode: true } },
        alt_silhouette: { label: 'Open Autumn Footpath', values: { colorway: 'autumn_forest', accentColor: '#00E5FF', pathWidth: 0.82, borderStoneCount: 6, hasTrailSignpost: false, nightMode: false } }
    },
    relatedAssets: ['modular_dirt_path_straight', 'modular_dirt_path_t_junction', 'modular_stone_bridge_2m', 'modular_meadow_grass_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_trail', 'autumn_forest', 'arid_canyon', 'mossy_highland'], 'meadow_trail');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.72, 1.12, 0.92);
    const borderStoneCount = clampInt(options.borderStoneCount, 4, 10, 7);
    const hasTrailSignpost = options.hasTrailSignpost !== undefined ? Boolean(options.hasTrailSignpost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, borderStoneCount, hasTrailSignpost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_trail: {
            soil: '#6A4930', dirt: '#9C7148', dirtEdge: '#825B38', grass: '#56A846',
            bush: '#3B8C5A', stone: '#7E8691', wood: '#8E5E35', darkWood: '#5D3B20',
            iron: '#3A414A', brass: '#D4A24C', water: '#5FA8C8', glow: '#FF9E2C',
            signBg: '#EBD9B7', signInk: '#4A2F1B'
        },
        autumn_forest: {
            soil: '#5E3D26', dirt: '#8F603B', dirtEdge: '#734B2D', grass: '#B9823C',
            bush: '#C95A36', stone: '#7A7672', wood: '#7D4E2B', darkWood: '#4E2F1A',
            iron: '#3A3E45', brass: '#D99E44', water: '#588BA3', glow: '#FF9E2C',
            signBg: '#F0DEC0', signInk: '#4D2B16'
        },
        arid_canyon: {
            soil: '#8A5236', dirt: '#C8925C', dirtEdge: '#A97244', grass: '#9E9B56',
            bush: '#6B7E42', stone: '#A68367', wood: '#9E744B', darkWood: '#6E4C2E',
            iron: '#454340', brass: '#D4A24C', water: '#6DA4B0', glow: '#FFAE42',
            signBg: '#F2E2C4', signInk: '#59361F'
        },
        mossy_highland: {
            soil: '#4F4236', dirt: '#7B644D', dirtEdge: '#614F3D', grass: '#3F7D4C',
            bush: '#2E6F40', stone: '#6E7982', wood: '#6E4C32', darkWood: '#463020',
            iron: '#343B44', brass: '#CFA04E', water: '#4C8FA8', glow: '#FF9E2C',
            signBg: '#E3D7BE', signInk: '#382B1E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_trail;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 2.0,
        halfSnap: 1.0,
        subsoilH: 0.13,
        turfH: 0.08,
        grassY: 0.20,
        pathW: pathWidth,
        pathHalfW: pathWidth * 0.5,
        pathCrownH: 0.042,
        pathTopY: 0.242,
        rCenter: 1.0,
        rInner: 1.0 - pathWidth * 0.5,
        rOuter: 1.0 + pathWidth * 0.5,
        arcCx: 1.0,
        arcCz: -1.0,
        safeClamp: 0.89,
        stoneCount: borderStoneCount,
        hasSign: hasTrailSignpost ? 1 : 0
    });

    const evalArc = (t, r) => {
        const ang = Math.PI - t * (Math.PI * 0.5);
        return [L.arcCx + r * Math.cos(ang), L.arcCz + r * Math.sin(ang), ang];
    };

    const matSoil = makeMat('mat_terrain_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDirt = makeMat('mat_path_dirt', 'stone_mineral', {
        color: pal.dirt, roughness: 0.89, metalness: 0.02, microKind: 'stone', aoBottom: 0.72, aoTop: 1.02
    });
    const matDirtEdge = makeMat('mat_path_shoulder', 'stone_mineral', {
        color: pal.dirtEdge, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matGrass = makeMat('mat_terrain_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoBottom: 0.68, aoTop: 1.04
    });
    const matBush = makeMat('mat_foliage_bush', 'cloth_accent', {
        color: pal.bush, roughness: 0.76, metalness: 0.02, aoBottom: 0.60, aoTop: 1.05
    });
    const matStone = makeMat('mat_border_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matDarkWood = makeMat('mat_trail_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_trail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_puddle_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const texGrassClump = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 31, baseColor: pal.bush, tipColor: pal.grass
    });
    const matGrassClump = makeMat('mat_grass_tuft_card', 'cloth_accent', {
        color: '#FFFFFF', map: texGrassClump, alphaTest: 0.35, roughness: 0.80, metalness: 0.0,
        side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.02
    });

    const matSignDecal = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = Math.round(h * 0.055);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = pal.signInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.68, h * 0.28);
        ctx.lineTo(w * 0.88, h * 0.50);
        ctx.lineTo(w * 0.68, h * 0.72);
        ctx.lineTo(w * 0.68, h * 0.59);
        ctx.lineTo(w * 0.52, h * 0.59);
        ctx.lineTo(w * 0.52, h * 0.41);
        ctx.lineTo(w * 0.68, h * 0.41);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRAIL', w * 0.10, h * 0.52, w * 0.40);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_trail;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_terrain_soil) matByName.mat_terrain_soil.color.set(p.soil);
        if (matByName.mat_path_dirt) matByName.mat_path_dirt.color.set(p.dirt);
        if (matByName.mat_path_shoulder) matByName.mat_path_shoulder.color.set(p.dirtEdge);
        if (matByName.mat_terrain_grass) matByName.mat_terrain_grass.color.set(p.grass);
        if (matByName.mat_foliage_bush) matByName.mat_foliage_bush.color.set(p.bush);
        if (matByName.mat_border_stone) matByName.mat_border_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_trail_wood_dark) matByName.mat_trail_wood_dark.color.set(p.darkWood);
        if (matByName.mat_puddle_water) matByName.mat_puddle_water.color.set(p.water);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(g);
            setDayEmissive(matByName.mat_lantern_flame, g, 0.24);
            setNightEmissive(matByName.mat_lantern_flame, g, 1.55);
        }
    });

    // 1. Primary 2x2m modular earth subsoil & flush grass bed (flatAxes X/Z for seamless tiling)
    const subsoilGeo = makeRoundedBox(L.snap, L.subsoilH, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const subsoilMesh = markNamedPart(makeMesh('terrain_earth_base', subsoilGeo, matSoil));
    subsoilMesh.position.set(0, L.subsoilH * 0.5, 0);
    animGroup.add(subsoilMesh);

    const grassBedGeo = makeRoundedBox(L.snap, L.turfH, L.snap, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const grassBedMesh = markNamedPart(makeMesh('terrain_grass_bed', grassBedGeo, matGrass));
    grassBedMesh.position.set(0, L.subsoilH - 0.010 + L.turfH * 0.5, 0);
    animGroup.add(grassBedMesh);

    // 2. Sculpted 90-degree curved dirt path bed with gentle center crown & dual wagon ruts
    const arcSamples = lodSeg(14, 10);
    const pathPts = [];
    for (let i = 0; i <= arcSamples; i++) {
        const t = i / arcSamples;
        const [px, pz] = evalArc(t, L.rCenter);
        pathPts.push([px, L.grassY, pz]);
    }
    const hw = L.pathHalfW;
    const ch = L.pathCrownH;
    // Profile in (normal=+Y, binormal=radial width)
    const pathProfile = [
        [-0.024, -hw],
        [ch * 0.32, -hw * 0.96],
        [ch * 0.78, -hw * 0.78],
        [ch * 0.48, -hw * 0.44],
        [ch * 0.96, -hw * 0.14],
        [ch, 0],
        [ch * 0.96, hw * 0.14],
        [ch * 0.48, hw * 0.44],
        [ch * 0.78, hw * 0.78],
        [ch * 0.32, hw * 0.96],
        [-0.024, hw]
    ];
    const pathBedGeo = makeLoftSurface(pathPts, [
        { t: 0, profile: pathProfile, scaleX: 1, scaleY: 1 },
        { t: 0.5, profile: pathProfile, scaleX: 1.04, scaleY: 1 },
        { t: 1, profile: pathProfile, scaleX: 1, scaleY: 1 }
    ], { tubularSeg: arcSamples, radialSeg: pathProfile.length, normalHint: [0, 1, 0], smoothCapNormals: false });
    const pathBedMesh = markNamedPart(makeMesh('dirt_path_bed', pathBedGeo, matDirt));
    animGroup.add(pathBedMesh);

    // Soft compacted gravel shoulder trims hugging inner & outer curve edges
    const innerPts = [];
    const outerPts = [];
    for (let i = 0; i <= arcSamples; i++) {
        const t = i / arcSamples;
        const [ix, iz] = evalArc(t, L.rInner - 0.02);
        const [ox, oz] = evalArc(t, L.rOuter + 0.02);
        innerPts.push([ix, L.grassY + 0.002, iz]);
        outerPts.push([ox, L.grassY + 0.002, oz]);
    }
    const innerShoulderMesh = markNamedPart(makeMesh('dirt_shoulder_inner', makeTaperedTube(innerPts, 0.055, arcSamples, 8, {
        profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0]
    }), matDirtEdge));
    animGroup.add(innerShoulderMesh);

    const outerShoulderMesh = markNamedPart(makeMesh('dirt_shoulder_outer', makeTaperedTube(outerPts, 0.068, arcSamples, 8, {
        profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0]
    }), matDirtEdge));
    animGroup.add(outerShoulderMesh);

    // 3. Sculpted grassy berms on outer & inner corners for 3D diorama relief
    const outerBermGeo = makeSmoothBlob(0.46, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.12, scaleY: 0.24, scaleZ: 1.05, seed: 12 });
    const outerBerm = markNamedPart(makeMesh('outer_berm_mound', outerBermGeo, matGrass));
    outerBerm.position.set(-0.46, L.grassY - 0.015, 0.48);
    animGroup.add(outerBerm);

    const outerBermSubGeo = makeSmoothBlob(0.28, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.05, scaleY: 0.22, scaleZ: 0.92, seed: 27 });
    const outerBermSub = makeMesh('outer_berm_knoll', outerBermSubGeo, matGrass);
    outerBermSub.position.set(-0.66, L.grassY - 0.012, 0.08);
    animGroup.add(outerBermSub);

    if (L.rInner >= 0.42) {
        const innerKnollGeo = makeSmoothBlob(0.22, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.1, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 41 });
        const innerKnoll = markNamedPart(makeMesh('inner_knoll_mound', innerKnollGeo, matGrass));
        innerKnoll.position.set(0.76, L.grassY - 0.010, -0.76);
        animGroup.add(innerKnoll);
    }

    // 4. Cobblestone border kerbs along outer & inner curve (driven by borderStoneCount)
    const outerStoneN = Math.ceil(L.stoneCount * 0.65);
    const innerStoneN = Math.max(2, L.stoneCount - outerStoneN);

    for (let i = 0; i < outerStoneN; i++) {
        const t = (i + 0.5) / outerStoneN;
        const rPlace = L.rOuter + 0.055 + (rand() - 0.5) * 0.025;
        const [sx, sz, ang] = evalArc(t, rPlace);
        if (Math.abs(sx) <= L.safeClamp && Math.abs(sz) <= L.safeClamp) {
            const sw = 0.13 + rand() * 0.06;
            const sh = 0.075 + rand() * 0.035;
            const sd = 0.16 + rand() * 0.07;
            const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw, sh, sd, 0.024, 1, 2.3)));
            const stone = makeMesh(`border_stone_outer_${i + 1}`, stoneGeo, matStone);
            stone.position.set(sx, L.grassY + sh * 0.30, sz);
            stone.rotation.set((rand() - 0.5) * 0.08, -ang + (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.08);
            animGroup.add(stone);
        }
    }

    for (let i = 0; i < innerStoneN; i++) {
        const t = (i + 0.5) / innerStoneN;
        const rPlace = Math.max(0.24, L.rInner - 0.065);
        const [sx, sz, ang] = evalArc(t, rPlace);
        if (Math.abs(sx) <= L.safeClamp && Math.abs(sz) <= L.safeClamp) {
            const sw = 0.11 + rand() * 0.04;
            const sh = 0.065 + rand() * 0.03;
            const sd = 0.13 + rand() * 0.05;
            const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw, sh, sd, 0.022, 1, 2.3)));
            const stone = makeMesh(`border_stone_inner_${i + 1}`, stoneGeo, matStone);
            stone.position.set(sx, L.grassY + sh * 0.28, sz);
            stone.rotation.set((rand() - 0.5) * 0.07, -ang + (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.07);
            animGroup.add(stone);
        }
    }

    // 5. Embedded trail flagstones & glossy rainwater puddle in outer rut
    const flagSpots = [
        [0.16, 0.05, 0.20, 0.15],
        [0.42, -0.10, 0.22, 0.17],
        [0.68, 0.08, 0.19, 0.14],
        [0.86, -0.06, 0.17, 0.13]
    ];
    for (let i = 0; i < flagSpots.length; i++) {
        const [ft, dr, fw, fd] = flagSpots[i];
        const [fx, fz, ang] = evalArc(ft, L.rCenter + dr);
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.030, fd, 0.010, 1, 2.4));
        const flag = makeMesh(`trail_flagstone_${i + 1}`, flagGeo, matStone);
        flag.position.set(fx, L.pathTopY - 0.009, fz);
        flag.rotation.set(0, -ang + (rand() - 0.5) * 0.3, 0);
        animGroup.add(flag);
    }

    const [pudX, pudZ, pudAng] = evalArc(0.54, L.rCenter + L.pathHalfW * 0.42);
    const puddleGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.18, 0.008], [0.15, 0.014], [0, 0.015]
    ], 14, [1.35, 1.0, 0.78]);
    const puddleMesh = markNamedPart(makeMesh('trail_puddle_water', puddleGeo, matWater, false));
    puddleMesh.position.set(pudX, L.grassY + L.pathCrownH * 0.42, pudZ);
    puddleMesh.rotation.y = -pudAng;
    animGroup.add(puddleMesh);

    // 6. Hero asymmetric feature: rustic trail signpost + hanging brass lantern OR weathered milepost stump
    let signpostGroup = null;
    if (L.hasSign) {
        signpostGroup = makeGroup('trail_signpost_group');
        const signX = -0.56;
        const signZ = 0.56;
        const baseY = L.grassY + 0.045;
        signpostGroup.position.set(signX, baseY, signZ);
        signpostGroup.rotation.y = Math.PI * 0.25;
        animGroup.add(signpostGroup);

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, 0.24, 0.028, 1, 2.4));
        const plinth = markNamedPart(makeMesh('signpost_stone_plinth', plinthGeo, matStone));
        plinth.position.set(0, 0.03, 0);
        signpostGroup.add(plinth);

        const postH = 1.18;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, postH, 0.11, 0.018, 1, 2.4, 0.88));
        const post = markNamedPart(makeMesh('signpost_post', postGeo, matWood));
        post.position.set(0, postH * 0.5 + 0.04, 0);
        post.rotation.z = 0.025;
        signpostGroup.add(post);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.055, 0.14, 0.014, 1, 2.5));
        const postCap = makeMesh('signpost_post_cap', capGeo, matDarkWood);
        postCap.position.set(-0.015, postH + 0.045, 0);
        signpostGroup.add(postCap);

        const arrowPts = [
            [-0.24, -0.095],
            [0.16, -0.095],
            [0.29, 0.0],
            [0.16, 0.095],
            [-0.24, 0.095]
        ];
        const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.042, 0.008, { axis: 'z', bevelSegments: 2 }));
        const arrowBoard = markNamedPart(makeMesh('signpost_arrow_board', arrowGeo, matWood));
        arrowBoard.position.set(0.06, 0.94, 0.068);
        signpostGroup.add(arrowBoard);

        mountSurfaceDecal('signpost_trail_decal', arrowBoard, matSignDecal, [0.36, 0.135], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.02, 0], parent: signpostGroup
        });

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.042, 0.135, 0.008, 1, 2.6));
        const ironStrap = makeMesh('signpost_iron_band', strapGeo, matIron);
        ironStrap.position.set(-0.01, 0.94, 0);
        signpostGroup.add(ironStrap);

        // Wrought-iron lantern arm + diagonal brace + hanging brass lantern
        const armEnd = [-0.26, 1.06, 0];
        makeStrutBetween('lantern_arm_top', [0, 1.08, 0], armEnd, 0.018, matIron, { embed: 0.02, parent: signpostGroup });
        makeStrutBetween('lantern_arm_brace', [0, 0.86, 0], [-0.17, 1.06, 0], 0.014, matIron, { embed: 0.02, parent: signpostGroup });
        makeStrutBetween('lantern_hook_chain', armEnd, [-0.26, 0.94, 0], 0.010, matIron, { embed: 0.015, parent: signpostGroup });

        const lanX = -0.26;
        const lanY = 0.82;
        const lanCapGeo = makeLatheProfile([
            [0, 0.10], [0.022, 0.095], [0.032, 0.068], [0.088, 0.022], [0.095, 0.0], [0, 0.0]
        ], 10);
        const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanY + 0.065, 0);
        signpostGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.032], [0.056, -0.028], [0.082, 0.0], [0.072, 0.020], [0, 0.020]
        ], 10);
        const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanY - 0.085, 0);
        signpostGroup.add(lanBase);

        const lanGlassGeo = makeRoundedBox(0.115, 0.145, 0.115, 0.020, 1, 2.5);
        const lanGlass = markNamedPart(makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lanX, lanY - 0.005, 0);
        signpostGroup.add(lanGlass);

        const lanCoreGeo = makeLatheProfile([
            [0, -0.045], [0.026, -0.025], [0.032, 0.005], [0.018, 0.042], [0, 0.056]
        ], 10);
        const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanY - 0.010, 0);
        signpostGroup.add(lanCore);

        for (const [cx, cz] of [[-0.054, -0.054], [0.054, -0.054], [-0.054, 0.054], [0.054, 0.054]]) {
            makeStrutBetween(`lantern_rib_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
                [lanX + cx, lanY - 0.080, cz], [lanX + cx, lanY + 0.070, cz], 0.007, matBrass, { embed: 0.01, parent: signpostGroup });
        }

        // Rustic split-log wheel guard along the outer curve near signpost
        const logPts = [];
        for (let i = 0; i <= 5; i++) {
            const lt = 0.24 + (i / 5) * 0.42;
            const [lx, lz] = evalArc(lt, L.rOuter + 0.13);
            if (Math.abs(lx) <= L.safeClamp && Math.abs(lz) <= L.safeClamp) {
                logPts.push([lx, L.grassY + 0.055, lz]);
            }
        }
        if (logPts.length >= 3) {
            const logMesh = markNamedPart(makeMesh('outer_curb_log', makeTaperedTube(logPts, 0.052, 8, 8, {
                profile: 'round', normalHint: [0, 1, 0]
            }), matDarkWood));
            animGroup.add(logMesh);
            const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.18, 0.055, 0.012, 1, 2.4));
            for (const endIdx of [0, logPts.length - 1]) {
                const p = logPts[endIdx];
                const peg = makeMesh(`curb_log_peg_${endIdx}`, pegGeo, matWood);
                peg.position.set(p[0], L.grassY + 0.05, p[2]);
                animGroup.add(peg);
            }
            pegGeo.dispose();
        }
    } else {
        // Compact/open silhouette: low weathered wooden trail milepost + mossy cairn rock
        const stumpGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.095, 0.06], [0.082, 0.26], [0.076, 0.34], [0, 0.35]
        ], 10);
        const stump = markNamedPart(makeMesh('trail_milepost_stump', stumpGeo, matWood));
        stump.position.set(-0.54, L.grassY + 0.02, 0.54);
        stump.rotation.z = -0.04;
        animGroup.add(stump);

        const cairnGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24, 0.16, 0.20, 0.036, 1, 2.2)));
        const cairn = markNamedPart(makeMesh('trail_cairn_boulder', cairnGeo, matStone));
        cairn.position.set(-0.32, L.grassY + 0.055, 0.64);
        cairn.rotation.set(0.06, 0.55, -0.05);
        animGroup.add(cairn);
    }

    // 7. Plump vinyl foliage shrubs & grounded grass tuft clumps (strictly clamped inside +-0.88m)
    const bushSpots = [
        [-0.70, 0.30, 0.16, 1.05, 0.82],
        [-0.24, 0.72, 0.14, 1.10, 0.78]
    ];
    for (let i = 0; i < bushSpots.length; i++) {
        const [bx, bz, rB, sx, sy] = bushSpots[i];
        const bushGeo = makeSmoothBlob(rB, { wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: 0.96, seed: 60 + i * 17 });
        const bush = markNamedPart(makeMesh(`trail_shrub_${i + 1}`, bushGeo, matBush));
        bush.position.set(bx, L.grassY + rB * sy * 0.55, bz);
        animGroup.add(bush);
    }

    const tuftSpots = [
        [-0.68, 0.72, 0.24, 0.22],
        [-0.76, -0.14, 0.20, 0.18],
        [0.14, 0.76, 0.22, 0.20],
        [0.74, -0.74, 0.18, 0.17]
    ];
    for (let i = 0; i < tuftSpots.length; i++) {
        const [tx, tz, tw, th] = tuftSpots[i];
        if (i === 3 && L.rInner < 0.44) continue;
        const tuft = makeGroundFoliageClump(`trail_grass_tuft_${i + 1}`, matGrassClump, {
            blades: 4, width: tw, height: th, tiltDeg: 18
        });
        tuft.position.set(tx, L.grassY - 0.005, tz);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    // 8. Modular boundary sockets & analytical colliders
    addSocket('entry_port', animGroup, [0, L.pathTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'path_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.pathTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port', 'path_port'] });
    addSocket('tile_center', animGroup, [0, L.pathTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subsoilMesh, grassBedMesh, pathBedMesh], {
        name: 'col_terrain_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    if (signpostGroup) {
        addAutoCollider(signpostGroup, {
            name: 'col_trail_signpost', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}