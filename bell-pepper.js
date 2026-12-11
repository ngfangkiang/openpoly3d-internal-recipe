// Asset: bell_pepper | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi culinary bell pepper pickup with 3-4 sculpted glossy lobes, recessed crown, curved fibrous stem, calyx, dewdrops, and optional wooden serving board with farm stamp.

export const meta = {
    id: 'bell_pepper',
    name: 'Fresh Bell Pepper',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'cooking_ingredient'],
    sceneTags: ['bell_pepper', 'capsicum', 'vegetable', 'food', 'produce', 'kitchen', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'red', options: ['red', 'yellow', 'green', 'orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lobeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasGarnishAndBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sweet Red Bell Pepper',
            values: { variety: 'red', accentColor: '', lobeCount: 4, bodyHeight: 1.0, hasGarnishAndBoard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Garden Green Pepper',
            values: { variety: 'green', accentColor: '', lobeCount: 3, bodyHeight: 0.85, hasGarnishAndBoard: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Prize Golden Pepper',
            values: { variety: 'yellow', accentColor: '', lobeCount: 4, bodyHeight: 1.18, hasGarnishAndBoard: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Dewy Harvest Orange',
            values: { variety: 'orange', accentColor: '#FF8C1A', lobeCount: 4, bodyHeight: 1.05, hasGarnishAndBoard: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Three-Lobe Sun Pepper',
            values: { variety: 'yellow', accentColor: '', lobeCount: 3, bodyHeight: 1.12, hasGarnishAndBoard: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['sliced_tomato_board', 'fresh_carrot_bundle', 'artisan_garlic_bulb', 'garden_herb_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['red', 'yellow', 'green', 'orange'], 'red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lobeCount = clampInt(options.lobeCount, 3, 4, 4);
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.2, 1.0);
    const hasGarnishAndBoard = options.hasGarnishAndBoard !== undefined ? Boolean(options.hasGarnishAndBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, lobeCount, bodyHeight, hasGarnishAndBoard, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const VARIETIES = {
        red: { skin: '#D62828', shoulder: '#E53E3E', stem: '#3B6E2E', leaf: '#4D943D' },
        yellow: { skin: '#F2C12E', shoulder: '#F8D459', stem: '#427532', leaf: '#529C40' },
        green: { skin: '#3D8C3A', shoulder: '#52A54A', stem: '#2E5B24', leaf: '#458A38' },
        orange: { skin: '#ED761F', shoulder: '#F7923E', stem: '#3D6E2E', leaf: '#4E963E' }
    };
    const pal = VARIETIES[variety] || VARIETIES.red;
    const skinHex = resolveHex(accentColor, pal.skin);
    const shoulderHex = accentColor ? skinHex : pal.shoulder;

    const boardH = hasGarnishAndBoard ? 0.028 * S : 0;
    const L = strictLayout({
        S,
        lobeCount,
        hasGarnishAndBoard,
        boardH,
        rBoard: 0.215 * S,
        baseY: hasGarnishAndBoard ? boardH - 0.004 * S : 0,
        bodyH: 0.285 * bodyHeight * S,
        rCore: 0.088 * S,
        rLobe: (lobeCount === 3 ? 0.084 : 0.074) * S,
        lobeOrbit: (lobeCount === 3 ? 0.048 : 0.054) * S,
        rCalyx: 0.048 * S,
        stemH: 0.092 * S,
        rStemBase: 0.022 * S,
        rStemTip: 0.015 * S
    });

    const matSkin = makeMat('mat_pepper_skin', 'organic_skin', {
        color: skinHex, roughness: 0.18, metalness: 0.02,
        clearcoat: 0.45, clearcoatRoughness: 0.14,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matShoulder = makeMat('mat_pepper_shoulder', 'organic_skin', {
        color: shoulderHex, roughness: 0.20, metalness: 0.02,
        clearcoat: 0.40, clearcoatRoughness: 0.16,
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.05
    });
    const matStem = makeMat('mat_pepper_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.78, metalness: 0.0,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.74, aoTop: 1.02
    });
    const matStemCut = makeMat('mat_pepper_stem_cut', 'organic_skin', {
        color: '#B5CE82', roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });
    const matBlossom = makeMat('mat_pepper_blossom', 'wood_natural', {
        color: '#6E5A3A', roughness: 0.86, metalness: 0.0
    });
    const matDew = makeMat('mat_pepper_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false,
        emissive: '#8CEEFF', emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#8CEEFF', dayEmissiveIntensity: 0.0,
        nightEmissive: '#8CEEFF', nightEmissiveIntensity: 0.85
    });
    const matWood = makeMat('mat_pepper_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm', aoBottom: 0.75, aoTop: 1.02
    });
    const matBrass = makeMat('mat_pepper_grommet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeaf = makeMat('mat_pepper_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.50, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04
    });
    const matTwine = makeMat('mat_pepper_twine', 'cloth_accent', {
        color: '#C8A87A', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlaque = makeMat('mat_pepper_plaque', 'wood_natural', {
        color: '#F5E8CE', roughness: 0.80, metalness: 0.0, microKind: 'cork'
    });

    const matFarmDecal = makeCanvasDecal('mat_pepper_farm_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E8CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3B6E2E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FRESH', w * 0.5, h * 0.66, w - 40);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HARVEST', w * 0.5, h * 0.84, w - 40);
    }, { width: 256, height: 256, roughness: 0.76, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive }) => {
        const p = VARIETIES[applied.variety] || VARIETIES.red;
        const sHex = rHex(applied.accentColor, p.skin);
        const shHex = applied.accentColor ? sHex : p.shoulder;
        if (matByName.mat_pepper_skin) matByName.mat_pepper_skin.color.set(sHex);
        if (matByName.mat_pepper_shoulder) matByName.mat_pepper_shoulder.color.set(shHex);
        if (matByName.mat_pepper_stem) matByName.mat_pepper_stem.color.set(p.stem);
        if (matByName.mat_pepper_leaf) matByName.mat_pepper_leaf.color.set(p.leaf);
        if (matByName.mat_pepper_dew) setNightEmissive(matByName.mat_pepper_dew, '#8CEEFF', 0.85);
    });

    const pepperGroup = makeGroup('bell_pepper_body_group');
    animGroup.add(pepperGroup);

    const coreGeo = makeLatheProfile([
        [0, L.baseY + 0.012 * S],
        [L.rCore * 0.68, L.baseY + 0.010 * S],
        [L.rCore * 0.96, L.baseY + L.bodyH * 0.25],
        [L.rCore * 1.06, L.baseY + L.bodyH * 0.65],
        [L.rCore * 0.92, L.baseY + L.bodyH * 0.88],
        [L.rCalyx * 0.82, L.baseY + L.bodyH * 0.84],
        [0, L.baseY + L.bodyH * 0.82]
    ], 16);
    pepperGroup.add(markNamedPart(makeMesh('pepper_core_body', coreGeo, matSkin)));
    coreGeo.dispose();

    const lobeProfile = [
        [0, 0],
        [L.rLobe * 0.54, 0.006 * S],
        [L.rLobe * 0.88, L.bodyH * 0.16],
        [L.rLobe * 0.96, L.bodyH * 0.44],
        [L.rLobe * 1.04, L.bodyH * 0.74],
        [L.rLobe * 0.86, L.bodyH * 0.93],
        [L.rLobe * 0.42, L.bodyH * 1.0],
        [0, L.bodyH * 0.97]
    ];
    const lobeBaseGeo = makeLatheProfile(lobeProfile, 16);

    const shoulderProfile = [
        [0, 0],
        [L.rLobe * 0.70, 0.010 * S],
        [L.rLobe * 0.84, 0.042 * S],
        [L.rLobe * 0.62, 0.072 * S],
        [0, 0.082 * S]
    ];
    const shoulderBaseGeo = makeLatheProfile(shoulderProfile, 14);

    for (let i = 0; i < L.lobeCount; i++) {
        const ang = (i / L.lobeCount) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const hJitter = 1.0 + (rand() - 0.5) * 0.05;
        const rJitter = 1.0 + (rand() - 0.5) * 0.06;

        const lobeMesh = makeMesh(`pepper_lobe_${i + 1}`, lobeBaseGeo, matSkin);
        lobeMesh.position.set(c * L.lobeOrbit, L.baseY, s * L.lobeOrbit);
        lobeMesh.scale.set(rJitter, hJitter, rJitter);
        lobeMesh.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
        pepperGroup.add(markNamedPart(lobeMesh));

        const shMesh = makeMesh(`pepper_shoulder_${i + 1}`, shoulderBaseGeo, matShoulder);
        shMesh.position.set(c * (L.lobeOrbit * 0.86), L.baseY + L.bodyH * 0.74 * hJitter, s * (L.lobeOrbit * 0.86));
        shMesh.rotation.set(s * 0.14, ang, -c * 0.14);
        pepperGroup.add(shMesh);
    }
    lobeBaseGeo.dispose();
    shoulderBaseGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, L.baseY + 0.008 * S],
        [0.016 * S, L.baseY + 0.012 * S],
        [0.012 * S, L.baseY + 0.022 * S],
        [0, L.baseY + 0.022 * S]
    ], 10);
    pepperGroup.add(makeMesh('pepper_blossom_scar', blossomGeo, matBlossom));
    blossomGeo.dispose();

    const crownY = L.baseY + L.bodyH * 0.85;
    const calyxGeo = makeLatheProfile([
        [0, crownY - 0.014 * S],
        [L.rCalyx * 0.92, crownY - 0.010 * S],
        [L.rCalyx * 1.10, crownY + 0.014 * S],
        [L.rCalyx * 0.72, crownY + 0.028 * S],
        [L.rStemBase * 1.15, crownY + 0.036 * S],
        [0, crownY + 0.036 * S]
    ], 14);
    pepperGroup.add(markNamedPart(makeMesh('pepper_calyx_hub', calyxGeo, matStem)));
    calyxGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const sepalPts = [
            [c * L.rCalyx * 0.45, crownY + 0.016 * S, s * L.rCalyx * 0.45],
            [c * L.rCalyx * 1.15, crownY + 0.024 * S, s * L.rCalyx * 1.15],
            [c * (L.rCalyx * 1.62), crownY + 0.010 * S, s * (L.rCalyx * 1.62)],
            [c * (L.rCalyx * 1.90), crownY - 0.006 * S, s * (L.rCalyx * 1.90)]
        ];
        const sepalGeo = makeTaperedTube(sepalPts, [0.016 * S, 0.014 * S, 0.009 * S, 0.003 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
        });
        pepperGroup.add(makeMesh(`pepper_calyx_sepal_${i + 1}`, sepalGeo, matStem));
        sepalGeo.dispose();
    }

    const stemPts = [
        [0, crownY + 0.008 * S, 0],
        [0.006 * S, crownY + L.stemH * 0.36, -0.004 * S],
        [0.024 * S, crownY + L.stemH * 0.74, -0.014 * S],
        [0.052 * S, crownY + L.stemH * 1.02, -0.022 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase * 1.18, L.rStemBase * 0.92, L.rStemTip * 1.05, L.rStemTip], 12, 10, {
        profile: 'round', capEnds: true
    });
    pepperGroup.add(markNamedPart(makeMesh('pepper_stem_stalk', stemGeo, matStem)));
    stemGeo.dispose();

    const cutFaceGeo = makeLatheProfile([
        [0, 0], [L.rStemTip * 0.94, 0], [L.rStemTip * 0.90, 0.006 * S], [0, 0.006 * S]
    ], 10);
    const cutFace = makeMesh('pepper_stem_cut_face', cutFaceGeo, matStemCut);
    cutFace.position.set(0.052 * S, crownY + L.stemH * 1.01, -0.022 * S);
    cutFace.rotation.set(-0.22, 0.25, -0.58);
    pepperGroup.add(cutFace);
    cutFaceGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ra = (i / 3) * Math.PI * 2 + 0.4;
        const rc = Math.cos(ra) * L.rStemBase * 0.78;
        const rs = Math.sin(ra) * L.rStemBase * 0.78;
        const ribPts = [
            [rc, crownY + 0.014 * S, rs],
            [0.006 * S + rc * 0.85, crownY + L.stemH * 0.38, -0.004 * S + rs * 0.85],
            [0.024 * S + rc * 0.72, crownY + L.stemH * 0.74, -0.014 * S + rs * 0.72],
            [0.048 * S + rc * 0.65, crownY + L.stemH * 0.98, -0.020 * S + rs * 0.65]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.005 * S, 0.004 * S, 0.003 * S], 8, 5);
        pepperGroup.add(makeMesh(`pepper_stem_rib_${i + 1}`, ribGeo, matStem));
        ribGeo.dispose();
    }

    const dewGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const dewSpecs = [
        [0.42, 0.74, 1.05],
        [1.95, 0.56, 0.82],
        [3.65, 0.68, 0.92],
        [5.10, 0.44, 0.76]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [da, dh, ds] = dewSpecs[i];
        const rSurface = L.lobeOrbit + L.rLobe * 0.94;
        const dew = makeMesh(`pepper_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(da) * rSurface, L.baseY + L.bodyH * dh, Math.sin(da) * rSurface);
        dew.scale.set(ds * 0.85, ds * 1.15, ds * 0.85);
        pepperGroup.add(dew);
    }
    dewGeo.dispose();

    if (L.hasGarnishAndBoard) {
        const boardGroup = makeGroup('pepper_board_group');
        animGroup.add(boardGroup);

        const boardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBoard * 0.94, 0],
            [L.rBoard, 0.006 * S],
            [L.rBoard, L.boardH - 0.006 * S],
            [L.rBoard * 0.96, L.boardH],
            [L.rBoard * 0.86, L.boardH],
            [L.rBoard * 0.84, L.boardH - 0.004 * S],
            [L.rBoard * 0.80, L.boardH - 0.004 * S],
            [L.rBoard * 0.78, L.boardH],
            [0, L.boardH]
        ], 24));
        boardGroup.add(markNamedPart(makeMesh('pepper_wood_board', boardGeo, matWood)));
        boardGeo.dispose();

        const handleGeo = makeRoundedBox(0.088 * S, L.boardH * 0.86, 0.064 * S, 0.010 * S, 2, 2.35);
        const handleMesh = makeMesh('pepper_board_handle', handleGeo, matWood);
        handleMesh.position.set(L.rBoard * 0.78, L.boardH * 0.5, -L.rBoard * 0.78);
        handleMesh.rotation.y = Math.PI * 0.25;
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, 0], [0.018 * S, 0], [0.018 * S, L.boardH * 0.94], [0.010 * S, L.boardH * 0.94]
        ], 12));
        const gromMesh = makeMesh('pepper_board_grommet', gromGeo, matBrass);
        gromMesh.position.set(L.rBoard * 0.92, L.boardH * 0.04, -L.rBoard * 0.92);
        boardGroup.add(gromMesh);
        gromGeo.dispose();

        const twinePts = [];
        for (let k = 0; k < 12; k++) {
            const ta = (k / 12) * Math.PI * 2;
            const tr = L.rStemBase * 1.18;
            twinePts.push([0.004 * S + Math.cos(ta) * tr, crownY + 0.036 * S, -0.002 * S + Math.sin(ta) * tr]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0055 * S, 16, 6, { closed: true });
        pepperGroup.add(makeMesh('pepper_twine_wrap', twineGeo, matTwine));
        twineGeo.dispose();

        const leafPts2D = [
            [0, 0], [0.026 * S, 0.018 * S], [0.034 * S, 0.052 * S],
            [0.016 * S, 0.084 * S], [0, 0.102 * S],
            [-0.016 * S, 0.084 * S], [-0.034 * S, 0.052 * S], [-0.026 * S, 0.018 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts2D, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 });
        const leaf1 = makeMesh('pepper_stem_leaf_1', leafGeo, matLeaf);
        leaf1.position.set(-0.020 * S, crownY + 0.032 * S, 0.014 * S);
        leaf1.rotation.set(0.32, 0.65, 0.42);
        pepperGroup.add(markNamedPart(leaf1));

        const leaf2 = makeMesh('pepper_stem_leaf_2', leafGeo, matLeaf);
        leaf2.position.set(-0.026 * S, crownY + 0.028 * S, -0.010 * S);
        leaf2.scale.setScalar(0.78);
        leaf2.rotation.set(-0.28, 2.35, 0.36);
        pepperGroup.add(leaf2);
        leafGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.086 * S, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const plaqueMesh = makeMesh('pepper_farm_plaque', plaqueGeo, matPlaque);
        plaqueMesh.position.set(L.rBoard * 0.56, L.boardH + 0.026 * S, L.rBoard * 0.56);
        plaqueMesh.rotation.set(-0.28, 0.72, 0);
        boardGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        mountSurfaceDecal('pepper_farm_plaque_decal', plaqueMesh, matFarmDecal, [0.072 * S, 0.050 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        addAutoCollider(boardGroup, { name: 'col_pepper_board', type: 'box', parentNode: boardGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(pepperGroup, { name: 'col_bell_pepper_main', type: 'capsule', axis: 'y', parentNode: pepperGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}