// Asset: desert_agave_plant | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi hero desert agave rosette with concave lofted blades, terminal thorns, pup offshoot, sandstone waystone, and optional quiote bloom stalk.

export const meta = {
    id: 'desert_agave_plant',
    name: 'Desert Agave Plant',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_scatter', 'night_accent'],
    sceneTags: ['agave', 'succulent', 'desert', 'arid', 'plant', 'flora', 'cactus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blue_weber', options: ['blue_weber', 'golden_variegated', 'crimson_century'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rosetteSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        leafTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBloomStalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Blue Weber Bloom',
            values: { colorway: 'blue_weber', accentColor: '', rosetteSpread: 1.0, leafTiers: 3, hasBloomStalk: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Desert Sprout',
            values: { colorway: 'blue_weber', accentColor: '', rosetteSpread: 0.8, leafTiers: 2, hasBloomStalk: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Century Agave',
            values: { colorway: 'golden_variegated', accentColor: '', rosetteSpread: 1.25, leafTiers: 4, hasBloomStalk: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Bloom',
            values: { colorway: 'crimson_century', accentColor: '#FF9E2C', rosetteSpread: 1.05, leafTiers: 3, hasBloomStalk: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Crown Rosette',
            values: { colorway: 'golden_variegated', accentColor: '#FFBE42', rosetteSpread: 1.15, leafTiers: 4, hasBloomStalk: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['saguaro_cactus_cluster', 'desert_sandstone_arch', 'arid_oasis_palm', 'adobe_desert_merchant_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blue_weber', 'golden_variegated', 'crimson_century'], 'blue_weber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rosetteSpread = clamp(options.rosetteSpread, 0.78, 1.25, 1.0);
    const leafTiers = clampInt(options.leafTiers, 2, 4, 3);
    const hasBloomStalk = options.hasBloomStalk !== undefined ? Boolean(options.hasBloomStalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rosetteSpread, leafTiers, hasBloomStalk, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        blue_weber: {
            leafOuter: '#4D8E84',
            leafInner: '#74B4A2',
            spine: '#3E2318',
            stalk: '#6F8B57',
            blossom: '#E8B838',
            sand: '#DFBC82',
            rock: '#B86E4A',
            glow: '#FFBE42'
        },
        golden_variegated: {
            leafOuter: '#4E8652',
            leafInner: '#C9C458',
            spine: '#4C2B1A',
            stalk: '#889448',
            blossom: '#F2A83B',
            sand: '#E4C58D',
            rock: '#C27E54',
            glow: '#FFD25A'
        },
        crimson_century: {
            leafOuter: '#6D6E5E',
            leafInner: '#B4564C',
            spine: '#2D1A18',
            stalk: '#7A5E4B',
            blossom: '#F07E3E',
            sand: '#D8B07C',
            rock: '#9E533E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blue_weber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rosetteSpread,
        leafTiers,
        hasBloomStalk,
        rMound: 0.72 * S * (0.9 + 0.1 * rosetteSpread),
        moundH: 0.16 * S,
        rPina: 0.17 * S,
        pinaH: 0.22 * S,
        bladeBaseLen: 0.54 * S * rosetteSpread,
        bladeWidth: 0.105 * S,
        bladeThick: 0.048 * S,
        rSpine: 0.015 * S,
        spineLen: 0.072 * S,
        stalkH: 1.28 * S,
        rStalkBase: 0.056 * S,
        rStalkTop: 0.024 * S,
        pupX: -0.42 * S * (0.9 + 0.1 * rosetteSpread),
        pupZ: 0.26 * S * (0.9 + 0.1 * rosetteSpread),
        rPup: 0.075 * S
    });

    const matSand = makeMat('mat_agave_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoMode: 'warm', aoBottom: 0.62
    });
    const matRock = makeMat('mat_agave_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone', aoMode: 'warm', aoBottom: 0.54
    });
    const matLeafOuter = makeMat('mat_agave_leaf_outer', 'primary_surface', {
        color: pal.leafOuter, roughness: 0.46, metalness: 0.04, aoMode: 'warm', aoBottom: 0.56
    });
    const matLeafInner = makeMat('mat_agave_leaf_inner', 'secondary_trim', {
        color: pal.leafInner, roughness: 0.42, metalness: 0.05, aoMode: 'warm', aoBottom: 0.60
    });
    const matSpine = makeMat('mat_agave_spine', 'organic_skin', {
        color: pal.spine, roughness: 0.26, metalness: 0.14, microKind: 'horn_bone'
    });
    const matStalk = makeMat('mat_agave_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.72, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.58
    });
    const matBlossom = makeMat('mat_agave_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.52, metalness: 0.04, aoMode: 'warm', aoBottom: 0.68
    });
    const matNectarGlow = makeMat('mat_agave_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const waystoneDecalMat = makeCanvasDecal('mat_agave_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.rock,
            primaryColor: '#F2C97D',
            accentColor: pal.leafOuter
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blue_weber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_agave_sand) matByName.mat_agave_sand.color.set(p.sand);
        if (matByName.mat_agave_rock) matByName.mat_agave_rock.color.set(p.rock);
        if (matByName.mat_agave_leaf_outer) matByName.mat_agave_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_agave_leaf_inner) matByName.mat_agave_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_agave_spine) matByName.mat_agave_spine.color.set(p.spine);
        if (matByName.mat_agave_stalk) matByName.mat_agave_stalk.color.set(p.stalk);
        if (matByName.mat_agave_blossom) matByName.mat_agave_blossom.color.set(p.blossom);
        if (matByName.mat_agave_nectar_glow) {
            matByName.mat_agave_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_agave_nectar_glow, g, 0.18);
            setNightEmissive(matByName.mat_agave_nectar_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('agave_base_group');
    const rosetteGroup = makeGroup('agave_rosette_group');
    const stalkGroup = makeGroup('agave_stalk_group');
    animGroup.add(baseGroup, rosetteGroup, stalkGroup);

    // 1. Grounded desert sand dune mound (watertight lathe, bottom at y = 0)
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, 0.032 * S],
        [L.rMound * 0.88, L.moundH * 0.62],
        [L.rMound * 0.56, L.moundH * 0.94],
        [0, L.moundH]
    ], 18, [1.04, 1.0, 0.96]);
    const moundMesh = markNamedPart(makeMesh('agave_sand_mound', moundGeo, matSand));
    baseGroup.add(moundMesh);
    moundGeo.dispose();

    // 2. Sculpted red-sandstone outcrops (back-3/4 asymmetric hero mass + flanking stones)
    const heroRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], rx: 0.22 * S, ry: 0.15 * S, rz: 0.18 * S },
        { op: 'add', pos: [0.14 * S, 0.09 * S, 0.06 * S], rx: 0.15 * S, ry: 0.11 * S, rz: 0.14 * S },
        { op: 'add', pos: [-0.09 * S, 0.17 * S, -0.05 * S], rx: 0.13 * S, ry: 0.13 * S, rz: 0.12 * S },
        { op: 'sub', pos: [0.05 * S, 0.18 * S, 0.11 * S], r: 0.075 * S }
    ], { resolution: 14, blend: 0.05 * S, noiseAmp: 0.015 * S, seed: 17 });
    const heroRock = markNamedPart(makeMesh('agave_sandstone_outcrop', heroRockGeo, matRock));
    heroRock.position.set(-0.36 * S, 0.03 * S, -0.34 * S);
    heroRock.rotation.y = 0.45;
    baseGroup.add(heroRock);
    heroRockGeo.dispose();

    const flankRockGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 23 });
    for (const [ri, rx, ry, rz, rotY] of [
        [1, 0.44 * S, 0.075 * S, -0.22 * S, -0.6],
        [2, -0.18 * S, 0.068 * S, -0.48 * S, 1.1]
    ]) {
        const rock = makeMesh(`agave_flank_rock_${ri}`, flankRockGeo, matRock);
        rock.position.set(rx, ry, rz);
        rock.rotation.set(0.04 * (ri - 1.5), rotY, 0.03);
        baseGroup.add(rock);
    }
    flankRockGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 31 });
    for (const [pi, px, pz, sc, ry] of [
        [1, 0.24 * S, 0.48 * S, 1.0, 0.4],
        [2, -0.08 * S, 0.54 * S, 0.82, 1.9],
        [3, 0.52 * S, 0.12 * S, 0.9, -0.8],
        [4, -0.54 * S, -0.02 * S, 1.12, 2.3]
    ]) {
        const peb = makeMesh(`agave_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, 0.045 * S, pz);
        peb.scale.setScalar(sc);
        peb.rotation.y = ry;
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 3. Asymmetric desert trail waystone with 512px desert sunburst motif decal
    const waystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.10 * S, 0.026 * S, 2, 2.45, 0.88));
    const waystone = markNamedPart(makeMesh('agave_desert_waystone', waystoneGeo, matRock));
    waystone.position.set(0.42 * S, L.moundH * 0.5 + 0.06 * S, 0.36 * S);
    waystone.rotation.set(-0.08, 0.55, -0.06);
    baseGroup.add(waystone);
    waystoneGeo.dispose();

    mountSurfaceDecal('agave_waystone_sunburst', waystone, waystoneDecalMat, [0.12 * S, 0.12 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: baseGroup
    });

    // 4. Agave Pina (central bulbous stem heart embedded into sand mound)
    const pinaBaseY = L.moundH - 0.04 * S;
    const pinaGeo = makeLatheProfile([
        [0, 0],
        [L.rPina * 0.82, 0],
        [L.rPina * 1.04, L.pinaH * 0.36],
        [L.rPina * 0.96, L.pinaH * 0.74],
        [L.rPina * 0.58, L.pinaH * 0.95],
        [0, L.pinaH]
    ], 14);
    const pinaMesh = markNamedPart(makeMesh('agave_pina_heart', pinaGeo, matStalk));
    pinaMesh.position.set(0, pinaBaseY, 0);
    rosetteGroup.add(pinaMesh);
    pinaGeo.dispose();

    // Shared fleshy concave-channeled agave blade cross-section (CCW)
    const leafProfile = [
        [0, -0.46],
        [0.52, -0.34],
        [0.98, 0.04],
        [0.88, 0.22],
        [0.38, 0.06],
        [-0.38, 0.06],
        [-0.88, 0.22],
        [-0.98, 0.04],
        [-0.52, -0.34]
    ];

    // Shared watertight terminal thorn geometry (aligned along +Y)
    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rSpine, 0.004 * S],
        [L.rSpine * 0.55, L.spineLen * 0.55],
        [0.0018 * S, L.spineLen * 0.96],
        [0, L.spineLen]
    ], 7);

    const buildAgaveBladeData = (bladeLen, wScale, tScale, archLift, tipDrop) => {
        const path = [
            [0, 0, 0],
            [0, archLift * 0.48, bladeLen * 0.28],
            [0, archLift * 0.92, bladeLen * 0.62],
            [0, archLift - tipDrop * 0.35, bladeLen * 0.86],
            [0, archLift - tipDrop, bladeLen]
        ];
        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: L.bladeWidth * 0.82 * wScale, scaleY: L.bladeThick * 1.12 * tScale },
            { t: 0.30, profile: leafProfile, scaleX: L.bladeWidth * 1.08 * wScale, scaleY: L.bladeThick * 0.96 * tScale },
            { t: 0.68, profile: leafProfile, scaleX: L.bladeWidth * 0.70 * wScale, scaleY: L.bladeThick * 0.58 * tScale },
            { t: 1.0, profile: leafProfile, scaleX: 0.008 * S, scaleY: 0.008 * S }
        ];
        const geo = bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
            tubularSeg: 10,
            radialSeg: 9,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        }));
        const tipPos = path[4];
        const prevPos = path[3];
        const tipDir = new THREE.Vector3(tipPos[0] - prevPos[0], tipPos[1] - prevPos[1], tipPos[2] - prevPos[2]).normalize();
        return { geo, tipPos, tipDir };
    };

    // 5. Concentric Rosette Leaf Tiers (2..4 tiers controlled by leafTiers knob)
    const TIER_SPECS = [
        { count: 8, lenMul: 1.04, wMul: 1.06, tMul: 1.05, archLift: 0.16 * S, tipDrop: 0.11 * S, pitchDeg: 18, yOff: 0.06 * S, phase: 0.12, inner: false },
        { count: 7, lenMul: 0.92, wMul: 0.96, tMul: 0.96, archLift: 0.26 * S, tipDrop: 0.07 * S, pitchDeg: 36, yOff: 0.10 * S, phase: 0.56, inner: false },
        { count: 6, lenMul: 0.78, wMul: 0.84, tMul: 0.88, archLift: 0.34 * S, tipDrop: 0.03 * S, pitchDeg: 55, yOff: 0.14 * S, phase: 0.28, inner: true },
        { count: 5, lenMul: 0.62, wMul: 0.70, tMul: 0.78, archLift: 0.36 * S, tipDrop: 0.005 * S, pitchDeg: 72, yOff: 0.17 * S, phase: 0.82, inner: true }
    ];

    const upVec = new THREE.Vector3(0, 1, 0);
    let rosetteTopY = pinaBaseY + L.pinaH;

    for (let ti = 0; ti < L.leafTiers; ti++) {
        const spec = TIER_SPECS[ti];
        const bladeLen = L.bladeBaseLen * spec.lenMul;
        const { geo: bladeGeo, tipPos, tipDir } = buildAgaveBladeData(bladeLen, spec.wMul, spec.tMul, spec.archLift, spec.tipDrop);
        const leafMat = spec.inner ? matLeafInner : matLeafOuter;
        const pitchRad = THREE.MathUtils.degToRad(spec.pitchDeg);

        for (let li = 0; li < spec.count; li++) {
            const yaw = spec.phase + (li / spec.count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
            const pitchJitter = (rand() - 0.5) * 0.08;
            const rollJitter = (rand() - 0.5) * 0.09;
            const bladeHolder = makeGroup(`agave_tier${ti + 1}_holder_${li + 1}`);
            bladeHolder.position.set(
                Math.sin(yaw) * L.rPina * 0.36,
                pinaBaseY + spec.yOff,
                Math.cos(yaw) * L.rPina * 0.36
            );
            bladeHolder.rotation.order = 'YXZ';
            bladeHolder.rotation.set(-(pitchRad + pitchJitter), yaw, rollJitter);

            const leafMesh = makeMesh(`agave_t${ti + 1}_leaf_${li + 1}`, bladeGeo, leafMat);
            if (ti === 0 && li === 0) markNamedPart(leafMesh);
            bladeHolder.add(leafMesh);

            const spineMesh = makeMesh(`agave_t${ti + 1}_spine_${li + 1}`, spineGeo, matSpine);
            spineMesh.position.set(
                tipPos[0] - tipDir.x * 0.012 * S,
                tipPos[1] - tipDir.y * 0.012 * S,
                tipPos[2] - tipDir.z * 0.012 * S
            );
            spineMesh.quaternion.setFromUnitVectors(upVec, tipDir);
            bladeHolder.add(spineMesh);

            rosetteGroup.add(bladeHolder);
        }
        rosetteTopY = Math.max(rosetteTopY, pinaBaseY + spec.yOff + Math.sin(pitchRad) * bladeLen + spec.archLift * 0.5);
        bladeGeo.dispose();
    }

    // 6. Asymmetric Baby Agave Pup Offshoot (front-left shoulder of mound)
    const pupGroup = makeGroup('agave_pup_cluster');
    pupGroup.position.set(L.pupX, L.moundH * 0.62, L.pupZ);
    pupGroup.rotation.set(0.08, 0.35, 0.12);
    rosetteGroup.add(pupGroup);

    const pupHeartGeo = makeLatheProfile([
        [0, 0],
        [L.rPup * 0.85, 0],
        [L.rPup, 0.045 * S],
        [L.rPup * 0.55, 0.085 * S],
        [0, 0.095 * S]
    ], 10);
    const pupHeart = markNamedPart(makeMesh('agave_pup_heart', pupHeartGeo, matStalk));
    pupGroup.add(pupHeart);
    pupHeartGeo.dispose();

    const { geo: pupLeafGeo } = buildAgaveBladeData(0.22 * S, 0.46, 0.52, 0.08 * S, 0.02 * S);
    for (let pi = 0; pi < 5; pi++) {
        const pyaw = (pi / 5) * Math.PI * 2 + 0.4;
        const pLeaf = makeMesh(`agave_pup_leaf_${pi + 1}`, pupLeafGeo, pi % 2 === 0 ? matLeafInner : matLeafOuter);
        pLeaf.position.set(Math.sin(pyaw) * 0.02 * S, 0.03 * S, Math.cos(pyaw) * 0.02 * S);
        pLeaf.rotation.order = 'YXZ';
        pLeaf.rotation.set(-THREE.MathUtils.degToRad(34 + (pi % 2) * 14), pyaw, 0);
        pupGroup.add(pLeaf);
    }
    pupLeafGeo.dispose();

    // 7. Central Crown: Either Flowering Quiote Stalk (hasBloomStalk) OR Tight Meristem Spear Bud
    let topSocketY = rosetteTopY;
    if (L.hasBloomStalk) {
        const stalkBaseY = pinaBaseY + L.pinaH * 0.55;
        const stalkPts = [
            [0, stalkBaseY, 0],
            [0.025 * S, stalkBaseY + L.stalkH * 0.28, 0.015 * S],
            [-0.018 * S, stalkBaseY + L.stalkH * 0.58, -0.02 * S],
            [0.012 * S, stalkBaseY + L.stalkH * 0.84, 0.01 * S],
            [0, stalkBaseY + L.stalkH, 0]
        ];
        const stalkGeo = makeTaperedTube(
            stalkPts,
            [L.rStalkBase, L.rStalkBase * 0.84, L.rStalkBase * 0.68, L.rStalkTop * 1.25, L.rStalkTop],
            14, 10
        );
        const stalkMesh = markNamedPart(makeMesh('agave_bloom_stalk', stalkGeo, matStalk));
        stalkGroup.add(stalkMesh);
        stalkGeo.dispose();

        // Sheathing stalk bracts along lower/mid shaft
        const bractGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.5, 0.45));
        for (let bi = 0; bi < 4; bi++) {
            const frac = 0.22 + bi * 0.15;
            const by = stalkBaseY + L.stalkH * frac;
            const bang = bi * 2.1 + 0.35;
            const rAtB = THREE.MathUtils.lerp(L.rStalkBase, L.rStalkTop, frac);
            const bract = makeMesh(`agave_stalk_bract_${bi + 1}`, bractGeo, matLeafInner);
            bract.position.set(Math.sin(bang) * (rAtB + 0.004 * S), by, Math.cos(bang) * (rAtB + 0.004 * S));
            bract.rotation.order = 'YXZ';
            bract.rotation.set(0.32, bang, 0);
            stalkGroup.add(bract);
        }
        bractGeo.dispose();

        // Candelabra flower panicle arms + golden blossom umbels + localized nectar glow buds
        const blossomGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.38, scaleY: 0.58, scaleZ: 1.38, seed: 41 });
        const nectarGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2, seed: 53 });

        const PANICLE_ARMS = [
            { yFrac: 0.64, ang: 0.45, reach: 0.25 * S, lift: 0.11 * S, sc: 1.0 },
            { yFrac: 0.73, ang: 2.35, reach: 0.22 * S, lift: 0.10 * S, sc: 0.92 },
            { yFrac: 0.82, ang: 4.15, reach: 0.19 * S, lift: 0.09 * S, sc: 0.85 },
            { yFrac: 0.90, ang: 5.55, reach: 0.15 * S, lift: 0.08 * S, sc: 0.78 }
        ];

        for (let ai = 0; ai < PANICLE_ARMS.length; ai++) {
            const arm = PANICLE_ARMS[ai];
            const ay = stalkBaseY + L.stalkH * arm.yFrac;
            const dx = Math.sin(arm.ang);
            const dz = Math.cos(arm.ang);
            const tipX = dx * arm.reach;
            const tipY = ay + arm.lift;
            const tipZ = dz * arm.reach;

            const armGeo = makeTaperedTube([
                [0, ay - 0.015 * S, 0],
                [dx * arm.reach * 0.55, ay + arm.lift * 0.25, dz * arm.reach * 0.55],
                [tipX, tipY, tipZ]
            ], [0.022 * S, 0.016 * S, 0.012 * S], 8, 7);
            const armMesh = makeMesh(`agave_panicle_arm_${ai + 1}`, armGeo, matStalk);
            stalkGroup.add(armMesh);
            armGeo.dispose();

            const umbel = makeMesh(`agave_blossom_umbel_${ai + 1}`, blossomGeo, matBlossom);
            umbel.position.set(tipX, tipY + 0.025 * S, tipZ);
            umbel.scale.setScalar(arm.sc);
            umbel.rotation.y = arm.ang;
            stalkGroup.add(umbel);

            const nectar = makeMesh(`agave_nectar_bud_${ai + 1}`, nectarGeo, matNectarGlow, false);
            nectar.position.set(tipX, tipY + 0.068 * S * arm.sc, tipZ);
            nectar.scale.setScalar(arm.sc);
            stalkGroup.add(nectar);
        }

        // Apex crown blossom cluster
        const apexY = stalkBaseY + L.stalkH;
        const apexUmbel = markNamedPart(makeMesh('agave_apex_blossom', blossomGeo, matBlossom));
        apexUmbel.position.set(0, apexY + 0.02 * S, 0);
        apexUmbel.scale.setScalar(0.88);
        const apexNectar = makeMesh('agave_apex_nectar', nectarGeo, matNectarGlow, false);
        apexNectar.position.set(0, apexY + 0.064 * S, 0);
        stalkGroup.add(apexUmbel, apexNectar);

        topSocketY = apexY + 0.11 * S;
        blossomGeo.dispose();
        nectarGeo.dispose();
    } else {
        // Tight central unopened meristem spear bud
        const budH = 0.34 * S;
        const budGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.072 * S, budH * 0.32],
            [0.044 * S, budH * 0.72],
            [0.008 * S, budH * 0.96],
            [0, budH]
        ], 12);
        const budMesh = markNamedPart(makeMesh('agave_center_spear_bud', budGeo, matLeafInner));
        budMesh.position.set(0, pinaBaseY + L.pinaH * 0.65, 0);
        rosetteGroup.add(budMesh);
        budGeo.dispose();

        const budSpine = makeMesh('agave_bud_terminal_spine', spineGeo, matSpine);
        budSpine.position.set(0, pinaBaseY + L.pinaH * 0.65 + budH - 0.012 * S, 0);
        rosetteGroup.add(budSpine);

        // Localized night-dew accent on bud collar for night_or_state consistency
        const dewGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
        const dewMesh = makeMesh('agave_bud_dewdrop', dewGeo, matNectarGlow, false);
        dewMesh.position.set(0.036 * S, pinaBaseY + L.pinaH * 0.65 + budH * 0.52, 0.036 * S);
        rosetteGroup.add(dewMesh);
        dewGeo.dispose();

        topSocketY = pinaBaseY + L.pinaH * 0.65 + budH + L.spineLen;
    }

    spineGeo.dispose();

    // Standard static_diorama sockets & analytical colliders
    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_agave_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rosetteGroup, { name: 'col_agave_rosette', type: 'box', parentNode: animGroup, layer: 'foliage' });
    if (L.hasBloomStalk) {
        addAutoCollider(stalkGroup, { name: 'col_agave_stalk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    }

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