// Asset: bison_steak | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bone-in bison tomahawk steak on a recessed cast-iron sizzle platter & walnut butcher board.
// Features compound herb butter, crosshatch sear decal, optional rosemary/garlic/tomato/ramekin garnish, and hearth sizzle night glow.

export const meta = {
    id: 'bison_steak',
    name: 'Bison Steak',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'steak', 'bison', 'meat', 'grill', 'meal', 'culinary', 'tavern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        doneness: { type: 'select', group: 'style', default: 'medium_rare', options: ['rare', 'medium_rare', 'well_seared'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        steakThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prime Bison Tomahawk', values: { doneness: 'medium_rare', accentColor: '', steakThickness: 1.0, hasGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Campfire Cut', values: { doneness: 'rare', accentColor: '', steakThickness: 0.75, hasGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Feast Cowboy Ribeye', values: { doneness: 'well_seared', accentColor: '', steakThickness: 1.35, hasGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Sizzling Hearth Special', values: { doneness: 'medium_rare', accentColor: '#FF8C24', steakThickness: 1.10, hasGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Butcher Cut', values: { doneness: 'rare', accentColor: '', steakThickness: 1.0, hasGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cast_iron_skillet_feast', 'roasted_herb_potatoes', 'oak_ale_tankard', 'campfire_grill_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const doneness = pick(options.doneness, ['rare', 'medium_rare', 'well_seared'], 'medium_rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const steakThickness = clamp(options.steakThickness, 0.75, 1.35, 1.0);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ doneness, accentColor, steakThickness, hasGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        rare: { meat: '#8E322C', crust: '#54221C', fat: '#F3DFBE', sauce: '#6B2A1E', ember: '#FF6A2B' },
        medium_rare: { meat: '#7A3323', crust: '#3F1C14', fat: '#EDD4AA', sauce: '#56291A', ember: '#FF942B' },
        well_seared: { meat: '#5E291C', crust: '#2B130E', fat: '#E0BE8B', sauce: '#422015', ember: '#FF7B1F' }
    };
    const pal = PALETTES[doneness] || PALETTES.medium_rare;
    const emberHex = resolveHex(accentColor, pal.ember);

    const boardW = 0.48 * S;
    const boardD = 0.34 * S;
    const boardH = 0.028 * S;
    const skilletW = 0.31 * S;
    const skilletD = 0.24 * S;
    const skilletH = 0.024 * S;
    const skilletX = -0.055 * S;
    const skilletZ = 0.005 * S;
    const skilletFloorY = boardH + 0.006 * S;
    const steakH = 0.044 * S * steakThickness;
    const steakTopY = skilletFloorY + steakH - 0.003 * S;

    const L = strictLayout({
        S,
        steakThickness,
        hasGarnish,
        boardW,
        boardD,
        boardH,
        skilletW,
        skilletD,
        skilletH,
        skilletX,
        skilletZ,
        skilletFloorY,
        steakH,
        steakTopY,
        rBone: 0.016 * S * (0.9 + 0.1 * steakThickness),
        rButter: 0.024 * S,
        rRamekin: 0.040 * S,
        rMedallion: 0.027 * S,
        rTomato: 0.017 * S,
        rGarlic: 0.015 * S,
        rRivet: 0.006 * S
    });

    const matBoard = makeMat('mat_butcher_board', 'wood_natural', {
        color: '#8D5B34', roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_cast_iron', 'secondary_trim', {
        color: '#2F343B', roughness: 0.58, metalness: 0.44, hdrMetalness: 0.68, microKind: 'stone'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteak = makeMat('mat_bison_meat', 'organic_skin', {
        color: pal.meat, roughness: 0.24, metalness: 0.04, aoMode: 'warm', microKind: 'hide_wrinkle'
    });
    const matCrust = makeMat('mat_sear_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matFat = makeMat('mat_fat_marbling', 'organic_skin', {
        color: pal.fat, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matBone = makeMat('mat_rib_bone', 'stone_mineral', {
        color: '#EDE0C8', roughness: 0.64, metalness: 0.02, microKind: 'horn_bone'
    });
    const matButter = makeMat('mat_herb_butter', 'organic_skin', {
        color: '#FFE382', roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_rosemary_herb', 'cloth_accent', {
        color: '#3B7D3E', roughness: 0.78, metalness: 0.0
    });
    const matTomato = makeMat('mat_cherry_tomato', 'organic_skin', {
        color: '#D9342B', roughness: 0.14, metalness: 0.06, aoMode: 'warm'
    });
    const matGarlic = makeMat('mat_roasted_garlic', 'organic_skin', {
        color: '#E7CFA1', roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'stone_mineral', {
        color: '#F2E9DC', roughness: 0.46, metalness: 0.04
    });
    const matSauce = makeMat('mat_peppercorn_sauce', 'organic_skin', {
        color: pal.sauce, roughness: 0.14, metalness: 0.06, aoMode: 'warm'
    });
    const matEmber = makeMat('mat_sizzle_ember', 'emissive_core', {
        color: emberHex, roughness: 0.28, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalSear = makeCanvasDecal('decal_steak_sear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.48);
        grad.addColorStop(0, 'rgba(62, 22, 14, 0.35)');
        grad.addColorStop(0.7, 'rgba(42, 16, 10, 0.62)');
        grad.addColorStop(1, 'rgba(30, 11, 7, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(30, 12, 8, 0.88)';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.042;
        for (let i = -2; i <= 2; i++) {
            const off = i * w * 0.14;
            ctx.beginPath();
            ctx.moveTo(w * 0.16 + off, h * 0.18);
            ctx.lineTo(w * 0.54 + off, h * 0.82);
            ctx.stroke();
        }
        ctx.lineWidth = w * 0.032;
        for (let i = -2; i <= 2; i++) {
            const off = i * h * 0.15;
            ctx.beginPath();
            ctx.moveTo(w * 0.16, h * 0.62 + off);
            ctx.lineTo(w * 0.84, h * 0.28 + off);
            ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255, 240, 215, 0.55)';
        for (let k = 0; k < 28; k++) {
            const sx = w * (0.20 + ((k * 37) % 60) * 0.01);
            const sy = h * (0.22 + ((k * 53) % 56) * 0.01);
            ctx.beginPath();
            ctx.arc(sx, sy, w * 0.008, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.62, metalness: 0.02, transparent: true });

    const decalBrand = makeCanvasDecal('decal_bison_brand', (ctx, w, h) => {
        ctx.fillStyle = '#3B2414';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F5D68E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D68E';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.20, Math.PI * 0.12, Math.PI * 0.88, true);
        ctx.stroke();

        ctx.fillStyle = '#FFF2D2';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISON', w * 0.5, h * 0.72, w * 0.72);
    }, { size: 256, roughness: 0.34, metalness: 0.45, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.doneness] || PALETTES.medium_rare;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_bison_meat) matByName.mat_bison_meat.color.set(p.meat);
        if (matByName.mat_sear_crust) matByName.mat_sear_crust.color.set(p.crust);
        if (matByName.mat_fat_marbling) matByName.mat_fat_marbling.color.set(p.fat);
        if (matByName.mat_peppercorn_sauce) matByName.mat_peppercorn_sauce.color.set(p.sauce);
        if (matByName.mat_sizzle_ember) {
            matByName.mat_sizzle_ember.color.set(g);
            setDayEmissive(matByName.mat_sizzle_ember, g, 0.22);
            setNightEmissive(matByName.mat_sizzle_ember, g, 1.35);
        }
    });

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.4));
    const boardMesh = markNamedPart(makeMesh('board_base', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const handlePts = [
        [0, 0, -0.048 * S],
        [0.028 * S, 0.002 * S, -0.040 * S],
        [0.034 * S, 0.004 * S, 0],
        [0.028 * S, 0.002 * S, 0.040 * S],
        [0, 0, 0.048 * S]
    ];
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const pts = handlePts.map(([x, y, z]) => [sgn * x, y, z]);
        const hGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.0065 * S, 12, 8, { profile: 'round' }));
        const hMesh = makeMesh(`board_handle_${tag}`, hGeo, matBrass);
        hMesh.position.set(sgn * (L.boardW * 0.5 - 0.010 * S), L.boardH * 0.52, 0);
        animGroup.add(hMesh);
        hGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, rx, rz] of [
        [1, -L.boardW * 0.46, -L.boardD * 0.42],
        [2, L.boardW * 0.46, -L.boardD * 0.42],
        [3, -L.boardW * 0.46, L.boardD * 0.42],
        [4, L.boardW * 0.46, L.boardD * 0.42]
    ]) {
        const rv = makeMesh(`board_rivet_${idx}`, rivetGeo, matBrass);
        rv.position.set(rx, L.boardH + 0.001 * S, rz);
        rv.scale.set(1, 0.55, 1);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.005 * S], [L.rMedallion * 0.90, 0.007 * S], [0, 0.007 * S]
    ], 16));
    const medMesh = makeMesh('board_brand_medallion', medGeo, matBrass);
    medMesh.position.set(0.165 * S, L.boardH - 0.001 * S, 0.118 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('decal_brand_top', medMesh, decalBrand, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025, parent: animGroup
    });

    const skilletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.skilletW, L.skilletH, L.skilletD, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }
    ));
    const skilletMesh = markNamedPart(makeMesh('skillet_tray', skilletGeo, matIron));
    skilletMesh.position.set(L.skilletX, L.boardH + L.skilletH * 0.5 - 0.004 * S, L.skilletZ);
    animGroup.add(skilletMesh);
    skilletGeo.dispose();

    const emberPts = [
        [L.skilletX - L.skilletW * 0.40, L.skilletFloorY + 0.002 * S, L.skilletZ - L.skilletD * 0.36],
        [L.skilletX + L.skilletW * 0.38, L.skilletFloorY + 0.002 * S, L.skilletZ - L.skilletD * 0.36],
        [L.skilletX + L.skilletW * 0.38, L.skilletFloorY + 0.002 * S, L.skilletZ + L.skilletD * 0.36],
        [L.skilletX - L.skilletW * 0.40, L.skilletFloorY + 0.002 * S, L.skilletZ + L.skilletD * 0.36]
    ];
    const emberGeo = makeTaperedTube(emberPts, 0.0038 * S, 20, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('skillet_ember_ring', emberGeo, matEmber, false));
    emberGeo.dispose();

    const steakContour = [
        [-0.098 * S, -0.022 * S],
        [-0.088 * S, 0.044 * S],
        [-0.038 * S, 0.074 * S],
        [0.036 * S, 0.072 * S],
        [0.096 * S, 0.042 * S],
        [0.104 * S, -0.008 * S],
        [0.078 * S, -0.062 * S],
        [0.008 * S, -0.078 * S],
        [-0.064 * S, -0.064 * S]
    ];
    const steakGeo = makeBeveledExtrude(steakContour, L.steakH, 0.011 * S, {
        axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true
    });
    const steakMesh = markNamedPart(makeMesh('steak_body_main', steakGeo, matSteak));
    steakMesh.position.set(L.skilletX + 0.010 * S, L.skilletFloorY + L.steakH * 0.5 - 0.003 * S, L.skilletZ + 0.002 * S);
    animGroup.add(steakMesh);
    steakGeo.dispose();

    const lobe1Geo = makeSmoothBlob(0.056 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.25, scaleY: 0.32 * steakThickness, scaleZ: 0.92, seed: 11 });
    const lobe1 = makeMesh('steak_crown_lobe_1', lobe1Geo, matSteak);
    lobe1.position.set(L.skilletX - 0.012 * S, L.steakTopY - 0.004 * S, L.skilletZ + 0.008 * S);
    animGroup.add(lobe1);
    lobe1Geo.dispose();

    const lobe2Geo = makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.4, scaleX: 1.15, scaleY: 0.28 * steakThickness, scaleZ: 0.85, seed: 23 });
    const lobe2 = makeMesh('steak_crown_lobe_2', lobe2Geo, matSteak);
    lobe2.position.set(L.skilletX + 0.048 * S, L.steakTopY - 0.005 * S, L.skilletZ - 0.014 * S);
    animGroup.add(lobe2);
    lobe2Geo.dispose();

    const fatPts = [
        [L.skilletX - 0.072 * S, L.skilletFloorY + L.steakH * 0.55, L.skilletZ - 0.044 * S],
        [L.skilletX - 0.022 * S, L.skilletFloorY + L.steakH * 0.62, L.skilletZ - 0.068 * S],
        [L.skilletX + 0.042 * S, L.skilletFloorY + L.steakH * 0.60, L.skilletZ - 0.066 * S],
        [L.skilletX + 0.082 * S, L.skilletFloorY + L.steakH * 0.52, L.skilletZ - 0.036 * S]
    ];
    const fatGeo = makeTaperedTube(fatPts, [0.009 * S, 0.013 * S, 0.012 * S, 0.008 * S], 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('steak_fat_cap', fatGeo, matFat)));
    fatGeo.dispose();

    mountSurfaceDecal('steak_sear_decal', steakMesh, decalSear, [0.165 * S, 0.125 * S], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    for (let i = 0; i < 4; i++) {
        const zOff = (-0.036 + i * 0.024) * S;
        const xOff = (-0.018 + i * 0.016) * S;
        const searGeo = makeRoundedBox(0.082 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.2);
        const sear = makeMesh(`steak_sear_mark_${i + 1}`, searGeo, matCrust);
        sear.position.set(L.skilletX + 0.008 * S + xOff, L.steakTopY + 0.004 * S, L.skilletZ + zOff);
        sear.rotation.y = 0.46;
        animGroup.add(sear);
        searGeo.dispose();
    }

    const bonePts = [
        [L.skilletX + 0.048 * S, L.skilletFloorY + L.steakH * 0.44, L.skilletZ + 0.006 * S],
        [L.skilletX + 0.125 * S, L.skilletFloorY + L.steakH * 0.58, L.skilletZ + 0.022 * S],
        [L.skilletX + 0.198 * S, L.skilletFloorY + L.steakH * 0.72, L.skilletZ + 0.040 * S],
        [L.skilletX + 0.252 * S, L.skilletFloorY + L.steakH * 0.80, L.skilletZ + 0.052 * S]
    ];
    const boneGeo = makeTaperedTube(bonePts, [L.rBone * 1.18, L.rBone * 0.92, L.rBone * 0.82, L.rBone * 1.10], 14, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('steak_bone_shaft', boneGeo, matBone)));
    boneGeo.dispose();

    const knuckleGeo = makeSmoothBlob(L.rBone * 1.28, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.18, seed: 7 });
    const knuckle = makeMesh('steak_bone_knuckle', knuckleGeo, matBone);
    knuckle.position.set(L.skilletX + 0.256 * S, L.skilletFloorY + L.steakH * 0.80, L.skilletZ + 0.053 * S);
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const butterMeltGeo = makeSmoothBlob(L.rButter * 1.48, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.1, scaleX: 1.25, scaleY: 0.18, scaleZ: 1.05, seed: 31 });
    const butterMelt = makeMesh('steak_butter_melt', butterMeltGeo, matButter);
    butterMelt.position.set(L.skilletX + 0.002 * S, L.steakTopY + 0.006 * S, L.skilletZ + 0.006 * S);
    animGroup.add(butterMelt);
    butterMeltGeo.dispose();

    const butterPatGeo = makeRoundedBox(L.rButter * 1.65, 0.016 * S, L.rButter * 1.45, 0.005 * S, 2, 2.4);
    const butterPat = markNamedPart(makeMesh('steak_butter_pat', butterPatGeo, matButter));
    butterPat.position.set(L.skilletX + 0.002 * S, L.steakTopY + 0.014 * S, L.skilletZ + 0.006 * S);
    butterPat.rotation.set(0.05, 0.32, -0.06);
    animGroup.add(butterPat);
    butterPatGeo.dispose();

    if (hasGarnish) {
        const stemPts = [
            [L.skilletX - 0.036 * S, L.steakTopY + 0.012 * S, L.skilletZ + 0.026 * S],
            [L.skilletX + 0.008 * S, L.steakTopY + 0.025 * S, L.skilletZ + 0.002 * S],
            [L.skilletX + 0.052 * S, L.steakTopY + 0.018 * S, L.skilletZ - 0.026 * S],
            [L.skilletX + 0.084 * S, L.steakTopY + 0.010 * S, L.skilletZ - 0.044 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0038 * S, 0.0032 * S, 0.0026 * S, 0.0018 * S], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('garnish_rosemary_stem', stemGeo, matHerb)));
        stemGeo.dispose();

        const leafGeo = makeRoundedBox(0.020 * S, 0.004 * S, 0.006 * S, 0.0018 * S, 1, 2.2);
        for (let i = 0; i < 6; i++) {
            const t = (i + 0.5) / 6;
            const sgn = i % 2 === 0 ? 1 : -1;
            const lx = L.skilletX + (-0.026 + t * 0.102) * S;
            const ly = L.steakTopY + (0.014 + Math.sin(t * Math.PI) * 0.012) * S;
            const lz = L.skilletZ + (0.020 - t * 0.058) * S;
            const leaf = makeMesh(`garnish_rosemary_leaf_${i + 1}`, leafGeo, matHerb);
            leaf.position.set(lx + sgn * 0.006 * S, ly, lz + sgn * 0.007 * S);
            leaf.rotation.set((rand() - 0.5) * 0.12, sgn * 0.72 + 0.4, (rand() - 0.5) * 0.14);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const tomatoGeo = makeSmoothBlob(L.rTomato, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.90, scaleZ: 1.0, seed: 41 });
        for (const [idx, tx, tz, sc] of [
            [1, L.skilletX - 0.106 * S, L.skilletZ + 0.068 * S, 1.0],
            [2, L.skilletX - 0.082 * S, L.skilletZ + 0.082 * S, 0.90],
            [3, L.skilletX - 0.114 * S, L.skilletZ + 0.038 * S, 0.86]
        ]) {
            const tom = makeMesh(`garnish_tomato_${idx}`, tomatoGeo, matTomato);
            tom.position.set(tx, L.skilletFloorY + L.rTomato * 0.78 * sc, tz);
            tom.scale.setScalar(sc);
            tom.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(tom);
        }
        tomatoGeo.dispose();

        const vinePts = [
            [L.skilletX - 0.114 * S, L.skilletFloorY + L.rTomato * 1.32, L.skilletZ + 0.038 * S],
            [L.skilletX - 0.104 * S, L.skilletFloorY + L.rTomato * 1.56, L.skilletZ + 0.066 * S],
            [L.skilletX - 0.082 * S, L.skilletFloorY + L.rTomato * 1.38, L.skilletZ + 0.082 * S]
        ];
        const vineGeo = makeTaperedTube(vinePts, 0.0026 * S, 8, 5, { profile: 'round' });
        animGroup.add(makeMesh('garnish_tomato_vine', vineGeo, matHerb));
        vineGeo.dispose();

        const garlicGeo = makeSmoothBlob(L.rGarlic, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.18, scaleY: 0.82, scaleZ: 0.86, seed: 53 });
        for (const [idx, gx, gz, gyRot] of [
            [1, L.skilletX - 0.104 * S, L.skilletZ - 0.066 * S, 0.3],
            [2, L.skilletX - 0.082 * S, L.skilletZ - 0.078 * S, 1.4],
            [3, L.skilletX - 0.112 * S, L.skilletZ - 0.042 * S, 2.5]
        ]) {
            const clove = makeMesh(`garnish_garlic_clove_${idx}`, garlicGeo, matGarlic);
            clove.position.set(gx, L.skilletFloorY + L.rGarlic * 0.68, gz);
            clove.rotation.set((rand() - 0.5) * 0.12, gyRot, (rand() - 0.5) * 0.12);
            animGroup.add(clove);
        }
        garlicGeo.dispose();

        const ramX = 0.168 * S;
        const ramZ = -0.088 * S;
        const ramH = 0.044 * S;
        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRamekin * 0.84, 0], [L.rRamekin, ramH * 0.92], [L.rRamekin * 0.96, ramH],
            [L.rRamekin * 0.82, ramH], [L.rRamekin * 0.78, ramH * 0.24], [0, ramH * 0.24]
        ], 16));
        const ramMesh = markNamedPart(makeMesh('garnish_ramekin_cup', ramGeo, matCeramic));
        ramMesh.position.set(ramX, L.boardH - 0.002 * S, ramZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, ramH * 0.24], [L.rRamekin * 0.78, ramH * 0.24],
            [L.rRamekin * 0.81, ramH * 0.80], [0, ramH * 0.82]
        ], 14);
        const sauceMesh = makeMesh('garnish_peppercorn_sauce', sauceGeo, matSauce);
        sauceMesh.position.set(ramX, L.boardH - 0.002 * S, ramZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.steakTopY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bison_steak_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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