// Asset: curry_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase
export const meta = {
    id: 'curry_plate',
    name: 'Curry Plate',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['curry', 'plate', 'food', 'meal', 'rice', 'katsu', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        curryStyle: { type: 'select', group: 'style', default: 'golden_japanese', options: ['golden_japanese', 'spicy_masala', 'green_thai'] },
        plateColor: { type: 'color', group: 'style', default: '' },
        portionFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasCutletAndSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Katsu Curry', values: { curryStyle: 'golden_japanese', plateColor: '', portionFullness: 1.0, hasCutletAndSpoon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Masala Serving', values: { curryStyle: 'spicy_masala', plateColor: '', portionFullness: 0.75, hasCutletAndSpoon: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Banquet Curry', values: { curryStyle: 'golden_japanese', plateColor: '#EDE6D6', portionFullness: 1.25, hasCutletAndSpoon: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Late-Night Izakaya Curry', values: { curryStyle: 'spicy_masala', plateColor: '#3A3532', portionFullness: 1.05, hasCutletAndSpoon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Thai Green Curry Bowl', values: { curryStyle: 'green_thai', plateColor: '#F5EFE2', portionFullness: 0.90, hasCutletAndSpoon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ramen_bowl', 'bento_lunch_box', 'tea_kettle_set', 'wooden_dining_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const curryStyle = pick(options.curryStyle, ['golden_japanese', 'spicy_masala', 'green_thai'], 'golden_japanese');
    const plateColor = typeof options.plateColor === 'string' ? options.plateColor.trim() : '';
    const portionFullness = clamp(options.portionFullness, 0.75, 1.25, 1.0);
    const hasCutletAndSpoon = options.hasCutletAndSpoon !== undefined ? Boolean(options.hasCutletAndSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ curryStyle, plateColor, portionFullness, hasCutletAndSpoon, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_japanese: {
            sauce: '#9A5218', plate: '#F7F1E3', rim: '#2E5283',
            swirl: '#FFF3D6', garnish: '#3F8C3A', pickle: '#B82936', glow: '#FFB84D'
        },
        spicy_masala: {
            sauce: '#B83E1A', plate: '#F5ECE0', rim: '#A83828',
            swirl: '#FFF0C8', garnish: '#4A9942', pickle: '#C94B22', glow: '#FF7E38'
        },
        green_thai: {
            sauce: '#6D8C3B', plate: '#F2F0E6', rim: '#2E6F4E',
            swirl: '#FAF5E4', garnish: '#D63E2F', pickle: '#9C2B3B', glow: '#A8E063'
        }
    };
    const pal = PALETTES[curryStyle] || PALETTES.golden_japanese;
    const plateHex = resolveHex(plateColor, pal.plate);

    const L = strictLayout({
        S,
        footH: 0.008 * S,
        trivetW: 0.52 * S,
        trivetH: 0.018 * S,
        trivetD: 0.44 * S,
        plateY: 0.023 * S,
        plateZ: -0.016 * S,
        rPlate: 0.194 * S,
        plateScaleX: 1.12,
        plateScaleZ: 0.92,
        plateH: 0.050 * S,
        wellFloorY: 0.036 * S,
        sauceY: (0.051 + 0.007 * (portionFullness - 0.75) / 0.5) * S,
        riceX: -0.068 * S,
        riceZ: -0.022 * S,
        rRice: (0.088 * (0.86 + 0.14 * portionFullness)) * S,
        riceH: (0.064 * portionFullness) * S,
        spoonZ: 0.184 * S
    });

    const matWood = makeMat('mat_wood_trivet', 'wood_natural', {
        color: '#825534', roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matPlate = makeMat('mat_plate_ceramic', 'primary_surface', {
        color: plateHex, roughness: 0.24, metalness: 0.04, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matRim = makeMat('mat_plate_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.22, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matSauce = makeMat('mat_curry_sauce', 'organic_skin', {
        color: pal.sauce, roughness: 0.14, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matRice = makeMat('mat_rice_mound', 'organic_skin', {
        color: '#FFF8EC', roughness: 0.62, metalness: 0.0, microKind: 'cork', normalScale: 0.35, aoMode: 'warm'
    });
    const matKatsuCrust = makeMat('mat_katsu_crust', 'organic_skin', {
        color: '#C8802C', roughness: 0.84, metalness: 0.0, microKind: 'cork', normalScale: 0.55, aoMode: 'warm'
    });
    const matKatsuMeat = makeMat('mat_katsu_meat', 'organic_skin', {
        color: '#ECCBB0', roughness: 0.54, metalness: 0.0, aoMode: 'warm'
    });
    const matCarrot = makeMat('mat_carrot_chunk', 'organic_skin', {
        color: '#E26824', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matPotato = makeMat('mat_potato_chunk', 'organic_skin', {
        color: '#E6CA8C', roughness: 0.34, metalness: 0.0, aoMode: 'warm'
    });
    const matGarnish = makeMat('mat_herb_garnish', 'organic_skin', {
        color: pal.garnish, roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matPickle = makeMat('mat_pickle_relish', 'organic_skin', {
        color: pal.pickle, roughness: 0.20, metalness: 0.02, aoMode: 'warm'
    });
    const matSwirl = makeMat('mat_cream_swirl', 'organic_skin', {
        color: pal.swirl, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matSpoon = makeMat('mat_spoon_steel', 'metal_hardware', {
        color: '#C4CED8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteam = makeMat('mat_aroma_steam', 'emissive_core', {
        color: '#FFF5E0', roughness: 0.45, metalness: 0.0,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matDecal = makeCanvasDecal('mat_trivet_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3C2214';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7E7C4';
        ctx.font = `bold ${Math.round(w * 0.21)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CURRY', w * 0.5, h * 0.44, w * 0.66);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('HOUSE', w * 0.5, h * 0.64, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.64, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.curryStyle] || PALETTES.golden_japanese;
        const pHex = rHex(applied.plateColor, p.plate);
        if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(pHex);
        if (matByName.mat_plate_rim) matByName.mat_plate_rim.color.set(p.rim);
        if (matByName.mat_curry_sauce) matByName.mat_curry_sauce.color.set(p.sauce);
        if (matByName.mat_cream_swirl) matByName.mat_cream_swirl.color.set(p.swirl);
        if (matByName.mat_herb_garnish) matByName.mat_herb_garnish.color.set(p.garnish);
        if (matByName.mat_pickle_relish) matByName.mat_pickle_relish.color.set(p.pickle);
        if (matByName.mat_aroma_steam) {
            setDayEmissive(matByName.mat_aroma_steam, p.glow, 0.12);
            setNightEmissive(matByName.mat_aroma_steam, p.glow, 1.15);
        }
    });

    // 1. Wooden Serving Trivet + 4 Corner Feet + Culinary Stamp Decal
    const trivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trivetW, L.trivetH, L.trivetD, 0.028 * S, 2, 2.35));
    const trivetMesh = markNamedPart(makeMesh('curry_wood_trivet', trivetGeo, matWood));
    trivetMesh.position.set(0, L.footH + L.trivetH * 0.5, 0);
    animGroup.add(trivetMesh);
    trivetGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.046 * S, 0.008 * S, 1, 2.3);
    for (const [fi, fx, fz] of [
        [1, -0.20, -0.16], [2, 0.20, -0.16], [3, -0.20, 0.16], [4, 0.20, 0.16]
    ]) {
        const foot = makeMesh(`trivet_foot_${fi}`, footGeo, matWood);
        foot.position.set(fx * S, (L.footH + 0.004 * S) * 0.5, fz * S);
        animGroup.add(foot);
    }
    footGeo.dispose();

    mountSurfaceDecal('trivet_brand_decal', trivetMesh, matDecal, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045,
        offsetUV: [-0.202 * S, -0.162 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 2. Sculpted Oval Ceramic Plate + Glazed Accent Rim
    const plateSegs = lodSeg(28, 16);
    const plateGeo = makeLatheProfile([
        [0, 0],
        [L.rPlate * 0.58, 0],
        [L.rPlate * 0.62, 0.009 * S],
        [L.rPlate * 0.78, 0.016 * S],
        [L.rPlate * 0.96, L.plateH * 0.80],
        [L.rPlate * 1.00, L.plateH * 0.96],
        [L.rPlate * 0.97, L.plateH],
        [L.rPlate * 0.90, L.plateH * 0.95],
        [L.rPlate * 0.72, 0.016 * S],
        [0, 0.013 * S]
    ], plateSegs, [L.plateScaleX, 1.0, L.plateScaleZ]);
    const plateMesh = markNamedPart(makeMesh('curry_plate_body', plateGeo, matPlate));
    plateMesh.position.set(0, L.plateY, L.plateZ);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlate * 0.935, L.plateH * 0.91],
        [L.rPlate * 1.012, L.plateH * 0.94],
        [L.rPlate * 1.008, L.plateH * 1.015],
        [L.rPlate * 0.935, L.plateH * 1.015],
        [L.rPlate * 0.920, L.plateH * 0.95]
    ], plateSegs, [L.plateScaleX, 1.0, L.plateScaleZ]));
    const rimMesh = markNamedPart(makeMesh('curry_plate_rim_band', rimBandGeo, matRim));
    rimMesh.position.set(0, L.plateY, L.plateZ);
    animGroup.add(rimMesh);
    rimBandGeo.dispose();

    // 3. Glossy Curry Sauce Pool + Organic Simmer Wave + Cream Swirl
    const sauceThick = L.sauceY - L.wellFloorY;
    const sauceGeo = makeLatheProfile([
        [0, 0],
        [L.rPlate * 0.68, 0],
        [L.rPlate * 0.84, sauceThick * 0.78],
        [L.rPlate * 0.82, sauceThick],
        [L.rPlate * 0.45, sauceThick * 1.06],
        [0, sauceThick * 1.02]
    ], lodSeg(24, 14), [L.plateScaleX * 0.96, 1.0, L.plateScaleZ * 0.96]);
    const sauceMesh = markNamedPart(makeMesh('curry_sauce_pool', sauceGeo, matSauce));
    sauceMesh.position.set(0, L.wellFloorY, L.plateZ);
    animGroup.add(sauceMesh);
    sauceGeo.dispose();

    const waveGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.1, scaleX: 1.15, scaleY: 0.14, scaleZ: 0.95, seed: 17 });
    const waveMesh = makeMesh('curry_sauce_gloss_wave', waveGeo, matSauce);
    waveMesh.position.set(0.068 * S, L.sauceY - 0.002 * S, L.plateZ + 0.012 * S);
    animGroup.add(waveMesh);
    waveGeo.dispose();

    const swirlPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 2.4 + 0.4;
        const rad = (0.012 + t * 0.056) * S;
        swirlPts.push([
            0.072 * S + Math.cos(ang) * rad,
            L.sauceY + 0.003 * S + Math.sin(t * Math.PI) * 0.002 * S,
            L.plateZ + 0.014 * S + Math.sin(ang) * rad * 0.82
        ]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.0028 * S, 0.0046 * S, 0.0020 * S], 16, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('curry_cream_swirl', swirlGeo, matSwirl));
    swirlGeo.dispose();

    // 4. Steamed Rice Mound + Overlapping Scoops + Top Herb Garnish
    const riceMainGeo = makeSmoothBlob(L.rRice, { wSeg: 16, hSeg: 12, amp: 0.06, freq: 3.6, scaleX: 1.06, scaleY: 0.72, scaleZ: 1.18, seed: 11 });
    const riceMain = markNamedPart(makeMesh('curry_rice_mound', riceMainGeo, matRice));
    riceMain.position.set(L.riceX, L.wellFloorY + L.riceH * 0.42, L.riceZ);
    animGroup.add(riceMain);
    riceMainGeo.dispose();

    for (const [ri, rx, ry, rz, rad, sx, sy, sz, sd] of [
        [1, -0.095, 0.34, 0.036, 0.056, 1.08, 0.65, 1.02, 23],
        [2, -0.088, 0.36, -0.072, 0.054, 1.02, 0.68, 1.08, 31],
        [3, -0.024, 0.32, -0.044, 0.052, 0.96, 0.66, 1.04, 47],
        [4, -0.062, 0.68, -0.016, 0.044, 1.10, 0.56, 1.06, 59]
    ]) {
        const g = makeSmoothBlob(rad * (0.88 + 0.12 * portionFullness) * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 4.0, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
        const m = makeMesh(`curry_rice_cluster_${ri}`, g, matRice);
        m.position.set(rx * S, L.wellFloorY + L.riceH * ry, rz * S);
        m.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.08);
        animGroup.add(m);
        g.dispose();
    }

    const leafGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 1.35, scaleY: 0.36, scaleZ: 0.85, seed: 71 });
    for (const [gi, gx, gz, gyRot] of [
        [1, L.riceX - 0.008 * S, L.riceZ - 0.004 * S, 0.3],
        [2, L.riceX + 0.012 * S, L.riceZ + 0.006 * S, 2.2],
        [3, L.riceX - 0.002 * S, L.riceZ + 0.014 * S, 4.1]
    ]) {
        const leaf = makeMesh(`curry_rice_garnish_${gi}`, leafGeo, matGarnish);
        leaf.position.set(gx, L.wellFloorY + L.riceH * 0.96, gz);
        leaf.rotation.set(0.18, gyRot, -0.14);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 5. Chunky Simmered Vegetables (Carrots, Potatoes, Peas)
    const carrotGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.25);
    for (const [ci, cx, cz, cyRot] of [
        [1, 0.095, -0.056, 0.45],
        [2, 0.124, 0.024, 1.30],
        [3, 0.048, 0.068, 2.15],
        [4, 0.038, -0.088, 0.95]
    ]) {
        const c = makeMesh(`curry_carrot_${ci}`, carrotGeo, matCarrot);
        c.position.set(cx * S, L.sauceY + 0.004 * S, L.plateZ + cz * S);
        c.rotation.set((rand() - 0.5) * 0.22, cyRot, (rand() - 0.5) * 0.22);
        animGroup.add(c);
    }
    carrotGeo.dispose();

    const potatoGeo = makeSmoothBlob(0.023 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.12, scaleY: 0.82, scaleZ: 0.96, seed: 83 });
    for (const [pi, px, pz, pyRot] of [
        [1, 0.132, -0.024, 0.6],
        [2, 0.086, 0.058, 1.9],
        [3, 0.062, -0.018, 2.8],
        [4, 0.012, 0.088, 0.2]
    ]) {
        const p = makeMesh(`curry_potato_${pi}`, potatoGeo, matPotato);
        p.position.set(px * S, L.sauceY + 0.006 * S, L.plateZ + pz * S);
        p.rotation.set((rand() - 0.5) * 0.18, pyRot, (rand() - 0.5) * 0.18);
        animGroup.add(p);
    }
    potatoGeo.dispose();

    const peaGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [ei, ex, ez] of [
        [1, 0.106, 0.002], [2, 0.068, 0.032], [3, 0.118, -0.064], [4, 0.026, 0.046]
    ]) {
        const pea = makeMesh(`curry_pea_${ei}`, peaGeo, matGarnish);
        pea.position.set(ex * S, L.sauceY + 0.005 * S, L.plateZ + ez * S);
        animGroup.add(pea);
    }
    peaGeo.dispose();

    // 6. Optional Structure: Sliced Crispy Katsu Cutlet, Red Pickles & Steel Curry Spoon
    if (hasCutletAndSpoon) {
        const sliceGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.025 * S, 0.007 * S, 2, 2.35);
        const coreGeo = makeRoundedBox(0.072 * S, 0.017 * S, 0.030 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const zOff = (-0.066 + i * 0.033) * S;
            const xOff = (0.008 + i * 0.006) * S;
            const yOff = L.sauceY + 0.020 * S - i * 0.0012 * S;
            const rotZ = -0.34 + (rand() - 0.5) * 0.05;
            const rotY = 0.22 + (rand() - 0.5) * 0.06;

            const slice = makeMesh(`curry_katsu_slice_${i + 1}`, sliceGeo, matKatsuCrust);
            slice.position.set(xOff, yOff, L.plateZ + zOff);
            slice.rotation.set(0.06, rotY, rotZ);
            if (i === 2) markNamedPart(slice);
            animGroup.add(slice);

            const core = makeMesh(`curry_katsu_core_${i + 1}`, coreGeo, matKatsuMeat);
            core.position.set(xOff, yOff, L.plateZ + zOff);
            core.rotation.set(0.06, rotY, rotZ);
            animGroup.add(core);
        }
        sliceGeo.dispose();
        coreGeo.dispose();

        const pickleGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.2);
        for (const [ki, kx, ky, kz, kr] of [
            [1, -0.142, 0.008, -0.056, 0.4],
            [2, -0.152, 0.012, -0.034, 1.2],
            [3, -0.132, 0.014, -0.042, 2.3],
            [4, -0.146, 0.017, -0.046, 0.8]
        ]) {
            const pk = makeMesh(`curry_pickle_${ki}`, pickleGeo, matPickle);
            pk.position.set(kx * S, L.sauceY + ky * S, L.plateZ + kz * S);
            pk.rotation.set(0.25, kr, -0.20);
            animGroup.add(pk);
        }
        pickleGeo.dispose();

        // Ceramic Spoon Rest + Brushed Steel Curry Spoon along front trivet margin
        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const restMesh = makeMesh('curry_spoon_rest', restGeo, matRim);
        restMesh.position.set(0.022 * S, L.footH + L.trivetH + 0.006 * S, L.spoonZ);
        animGroup.add(restMesh);
        restGeo.dispose();

        const spoonHandleGeo = makeTaperedTube([
            [-0.035 * S, L.footH + L.trivetH + 0.016 * S, L.spoonZ],
            [0.022 * S, L.footH + L.trivetH + 0.017 * S, L.spoonZ],
            [0.095 * S, L.footH + L.trivetH + 0.014 * S, L.spoonZ],
            [0.168 * S, L.footH + L.trivetH + 0.008 * S, L.spoonZ]
        ], [0.006 * S, 0.007 * S, 0.009 * S, 0.011 * S], 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('curry_spoon_handle', spoonHandleGeo, matSpoon)));
        spoonHandleGeo.dispose();

        const spoonBowlGeo = makeSmoothBlob(0.028 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.92, seed: 91 });
        const spoonBowl = makeMesh('curry_spoon_bowl', spoonBowlGeo, matSpoon);
        spoonBowl.position.set(-0.068 * S, L.footH + L.trivetH + 0.012 * S, L.spoonZ);
        spoonBowl.rotation.z = 0.06;
        animGroup.add(spoonBowl);
        spoonBowlGeo.dispose();
    }

    // 7. Rising Hot Aroma Steam Wisps (anchored into curry surface, warm glow at night)
    for (const [wi, wx, wz, wh, dir] of [
        [1, 0.082, -0.018, 0.092, 1],
        [2, 0.026, 0.034, 0.078, -1],
        [3, -0.038, -0.024, 0.084, 1]
    ]) {
        const wispPts = [
            [wx * S, L.sauceY - 0.004 * S, L.plateZ + wz * S],
            [(wx + 0.012 * dir) * S, L.sauceY + wh * 0.35 * S, L.plateZ + (wz - 0.008) * S],
            [(wx - 0.010 * dir) * S, L.sauceY + wh * 0.72 * S, L.plateZ + (wz + 0.006) * S],
            [(wx + 0.006 * dir) * S, L.sauceY + wh * S, L.plateZ + wz * S]
        ];
        const wispGeo = makeTaperedTube(wispPts, [0.0045 * S, 0.0062 * S, 0.0042 * S, 0.0014 * S], 12, 6, { profile: 'round' });
        const wisp = makeMesh(`curry_steam_wisp_${wi}`, wispGeo, matSteam, false);
        wisp.userData.allowFloat = true;
        animGroup.add(wisp);
        wispGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.plateY + L.plateH * 0.65, L.plateZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_curry_plate_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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