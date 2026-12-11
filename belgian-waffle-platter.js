// Asset: belgian_waffle_platter | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase
export const meta = {
    id: 'belgian_waffle_platter',
    name: 'Belgian Waffle Platter',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['waffle', 'breakfast', 'bakery', 'dessert', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'maple_classic', options: ['maple_classic', 'berry_matcha', 'choco_hazelnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasToppings: { type: 'boolean', group: 'structure', default: true },
        hasPlateAndFork: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Maple Stack',
            values: { flavor: 'maple_classic', accentColor: '', stackCount: 2, hasToppings: true, hasPlateAndFork: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Bare Waffle',
            values: { flavor: 'maple_classic', accentColor: '', stackCount: 1, hasToppings: false, hasPlateAndFork: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Matcha Berry Tower',
            values: { flavor: 'berry_matcha', accentColor: '', stackCount: 3, hasToppings: true, hasPlateAndFork: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Cafe Treat',
            values: { flavor: 'choco_hazelnut', accentColor: '#FF9E2C', stackCount: 2, hasToppings: true, hasPlateAndFork: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Choco Stack To-Go',
            values: { flavor: 'choco_hazelnut', accentColor: '', stackCount: 2, hasToppings: true, hasPlateAndFork: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['strawberry_shortcake_slice', 'honey_pancake_stack', 'artisan_latte_mug', 'cinnamon_croissant_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['maple_classic', 'berry_matcha', 'choco_hazelnut'], 'maple_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 1, 3, 2);
    const hasToppings = options.hasToppings !== undefined ? Boolean(options.hasToppings) : true;
    const hasPlateAndFork = options.hasPlateAndFork !== undefined ? Boolean(options.hasPlateAndFork) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, stackCount, hasToppings, hasPlateAndFork, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        maple_classic: {
            dough: '#E4A853', crust: '#B87228', syrup: '#9E4710',
            cream: '#FFF7E8', butter: '#FFE270', berry: '#D92B3A',
            plate: '#F7F3EA', flag: '#C93B4B', star: '#FF9E2C'
        },
        berry_matcha: {
            dough: '#8BB35C', crust: '#5D8038', syrup: '#C92A4C',
            cream: '#FFF9F0', butter: '#F5E4A4', berry: '#E03452',
            plate: '#EEF4EC', flag: '#3B8C5A', star: '#FFB84D'
        },
        choco_hazelnut: {
            dough: '#7A4C32', crust: '#4E2D1B', syrup: '#3B1E12',
            cream: '#F5E6D3', butter: '#E8B86B', berry: '#C83244',
            plate: '#F2ECE4', flag: '#6E4726', star: '#FF9E2C'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.maple_classic;
    const syrupHex = resolveHex(accentColor, pal.syrup);
    const starHex = resolveHex(accentColor, pal.star);

    const waffleW = 0.230 * S;
    const waffleBaseH = 0.026 * S;
    const rimThick = 0.020 * S;
    const rimH = 0.028 * S;
    const ribThick = 0.014 * S;
    const zRibH = 0.022 * S;
    const xRibH = 0.014 * S;
    const waffleStepY = 0.042 * S;
    const stackBaseY = hasPlateAndFork ? 0.012 * S : 0.0;
    const topWaffleTopY = stackBaseY + (stackCount - 1) * waffleStepY + 0.048 * S;

    const L = strictLayout({
        S, stackCount, hasToppings, hasPlateAndFork,
        waffleW, waffleBaseH, rimThick, rimH, ribThick, zRibH, xRibH,
        waffleStepY, stackBaseY, topWaffleTopY,
        rPlate: 0.245 * S, plateWellR: 0.175 * S, plateWellY: 0.014 * S, plateRimY: 0.036 * S,
        rCream: 0.048 * S, rBerry: 0.022 * S, rBlueberry: 0.011 * S, rStick: 0.0032 * S,
        centerY: (topWaffleTopY + (hasToppings ? 0.065 * S : 0.02 * S)) * 0.5
    });

    const matDough = makeMat('mat_waffle_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.35
    });
    const matCrust = makeMat('mat_waffle_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.84, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.42
    });
    const matSyrup = makeMat('mat_waffle_syrup', 'primary_surface', {
        color: syrupHex, roughness: 0.12, metalness: 0.04, clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matCream = makeMat('mat_whipped_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.52, metalness: 0.0, aoMode: 'warm'
    });
    const matButter = makeMat('mat_butter_pat', 'organic_skin', {
        color: pal.butter, roughness: 0.36, metalness: 0.02, clearcoat: 0.35, clearcoatRoughness: 0.24, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_strawberry', 'organic_skin', {
        color: pal.berry, roughness: 0.24, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matBlueberry = makeMat('mat_blueberry', 'organic_skin', {
        color: '#34478A', roughness: 0.32, metalness: 0.04, aoMode: 'warm'
    });
    const matMint = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3E9B4F', roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matPlate = makeMat('mat_cafe_plate', 'stone_mineral', {
        color: pal.plate, roughness: 0.22, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matHardware = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_pick_wood', 'wood_natural', {
        color: '#B98A57', roughness: 0.78, metalness: 0.0, microKind: 'wood'
    });
    const matFlag = makeMat('mat_flag_paper', 'cloth_accent', {
        color: pal.flag, roughness: 0.72, metalness: 0.0
    });
    const matStar = makeMat('mat_sugar_star', 'emissive_core', {
        color: starHex, roughness: 0.16, metalness: 0.12,
        emissive: starHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: starHex, dayEmissiveIntensity: 0.12,
        nightEmissive: starHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalFlag = makeCanvasDecal('decal_bakery_flag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WAFFLE', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.maple_classic;
        const sHex = rHex(applied.accentColor, p.syrup);
        const gHex = rHex(applied.accentColor, p.star);
        if (matByName.mat_waffle_dough) matByName.mat_waffle_dough.color.set(p.dough);
        if (matByName.mat_waffle_crust) matByName.mat_waffle_crust.color.set(p.crust);
        if (matByName.mat_waffle_syrup) matByName.mat_waffle_syrup.color.set(sHex);
        if (matByName.mat_whipped_cream) matByName.mat_whipped_cream.color.set(p.cream);
        if (matByName.mat_butter_pat) matByName.mat_butter_pat.color.set(p.butter);
        if (matByName.mat_strawberry) matByName.mat_strawberry.color.set(p.berry);
        if (matByName.mat_cafe_plate) matByName.mat_cafe_plate.color.set(p.plate);
        if (matByName.mat_flag_paper) matByName.mat_flag_paper.color.set(p.flag);
        if (matByName.mat_sugar_star) {
            matByName.mat_sugar_star.color.set(gHex);
            setDayEmissive(matByName.mat_sugar_star, gHex, 0.12);
            setNightEmissive(matByName.mat_sugar_star, gHex, 1.35);
        }
    });

    if (L.hasPlateAndFork) {
        const plateGeo = makeLatheProfile([
            [0, 0], [L.plateWellR * 0.80, 0], [L.plateWellR * 0.86, 0.008 * S],
            [L.plateWellR, L.plateWellY], [L.rPlate, L.plateRimY - 0.004 * S],
            [L.rPlate * 0.99, L.plateRimY], [L.plateWellR * 0.98, L.plateWellY + 0.004 * S],
            [L.plateWellR * 0.82, L.plateWellY], [0, L.plateWellY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('cafe_porcelain_plate', plateGeo, matPlate)));
        plateGeo.dispose();

        const plateRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.96, L.plateRimY - 0.004 * S], [L.rPlate * 1.012, L.plateRimY - 0.002 * S],
            [L.rPlate * 1.012, L.plateRimY + 0.003 * S], [L.rPlate * 0.96, L.plateRimY + 0.003 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('cafe_plate_gold_rim', plateRimGeo, matHardware)));
        plateRimGeo.dispose();

        const forkGroup = makeGroup('dessert_fork_group');
        forkGroup.position.set(L.plateWellR + 0.018 * S, L.plateWellY + 0.011 * S, 0.010 * S);
        forkGroup.rotation.set(0, -0.14, 0.24);
        const handleGeo = makeTaperedTube([
            [0, 0, -0.095 * S], [0, 0.002 * S, -0.040 * S], [0, 0.003 * S, 0.018 * S]
        ], [0.0075 * S, 0.0055 * S, 0.0042 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
        forkGroup.add(markNamedPart(makeMesh('dessert_fork_handle', handleGeo, matHardware)));
        handleGeo.dispose();

        const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.004 * S, 0.016 * S, 0.002 * S, 1, 2.3));
        const shoulder = makeMesh('dessert_fork_shoulder', shoulderGeo, matHardware);
        shoulder.position.set(0, 0.003 * S, 0.024 * S);
        forkGroup.add(shoulder);
        shoulderGeo.dispose();

        const tineGeo = makeRoundedBox(0.0032 * S, 0.0032 * S, 0.036 * S, 0.0012 * S, 1, 2.2);
        for (const [ti, tx] of [-0.0072, 0, 0.0072].entries()) {
            const tine = makeMesh(`dessert_fork_tine_${ti + 1}`, tineGeo, matHardware);
            tine.position.set(tx * S, 0.004 * S, 0.048 * S);
            forkGroup.add(tine);
        }
        tineGeo.dispose();
        animGroup.add(forkGroup);
    }

    const baseSlabGeo = makeRoundedBox(L.waffleW, L.waffleBaseH, L.waffleW, 0.014 * S, 2, 2.35);
    const rimFbGeo = makeRoundedBox(L.waffleW - 0.004 * S, L.rimH, L.rimThick, 0.006 * S, 2, 2.3);
    const rimLrGeo = makeRoundedBox(L.rimThick, L.rimH, L.waffleW - L.rimThick * 2 - 0.004 * S, 0.006 * S, 2, 2.3);
    const zRibGeo = makeRoundedBox(L.ribThick, L.zRibH, L.waffleW - L.rimThick * 2 + 0.006 * S, 0.004 * S, 2, 2.25);
    const xRibGeo = makeRoundedBox(L.waffleW - L.rimThick * 2 + 0.006 * S, L.xRibH, L.ribThick, 0.004 * S, 2, 2.25);
    const puffGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 17 });

    const ribOffsets = [-0.0475 * S, 0, 0.0475 * S];
    const cornerOffsets = [-0.071 * S, 0.071 * S];
    const layerYaws = [0.06, -0.34, 0.24];

    for (let wi = 0; wi < L.stackCount; wi++) {
        const layerGroup = makeGroup(`waffle_layer_${wi + 1}`);
        layerGroup.position.set(
            wi === 0 ? 0 : (rand() - 0.5) * 0.010 * S,
            L.stackBaseY + wi * L.waffleStepY,
            wi === 0 ? 0 : (rand() - 0.5) * 0.010 * S
        );
        layerGroup.rotation.y = layerYaws[wi % layerYaws.length] + (rand() - 0.5) * 0.06;

        const baseMesh = makeMesh(`waffle_${wi + 1}_base`, baseSlabGeo, matDough);
        baseMesh.position.y = L.waffleBaseH * 0.5;
        layerGroup.add(wi === 0 ? markNamedPart(baseMesh) : baseMesh);

        const rimPos = L.waffleW * 0.5 - L.rimThick * 0.5;
        const rimCenterY = L.waffleBaseH + 0.008 * S;
        for (const [ri, sgn] of [-1, 1].entries()) {
            const fb = makeMesh(`waffle_${wi + 1}_rim_fb_${ri + 1}`, rimFbGeo, matCrust);
            fb.position.set(0, rimCenterY, sgn * rimPos);
            layerGroup.add(fb);

            const lr = makeMesh(`waffle_${wi + 1}_rim_lr_${ri + 1}`, rimLrGeo, matCrust);
            lr.position.set(sgn * rimPos, rimCenterY, 0);
            layerGroup.add(lr);
        }

        for (const [zi, xOff] of ribOffsets.entries()) {
            const zr = makeMesh(`waffle_${wi + 1}_zrib_${zi + 1}`, zRibGeo, matDough);
            zr.position.set(xOff, 0.0305 * S, 0);
            layerGroup.add(zr);
        }

        for (const [xi, zOff] of ribOffsets.entries()) {
            const xr = makeMesh(`waffle_${wi + 1}_xrib_${xi + 1}`, xRibGeo, matCrust);
            xr.position.set(0, 0.0280 * S, zOff);
            layerGroup.add(xr);
        }

        let puffIdx = 0;
        for (const cx of cornerOffsets) {
            for (const cz of cornerOffsets) {
                puffIdx++;
                const puff = makeMesh(`waffle_${wi + 1}_corner_puff_${puffIdx}`, puffGeo, matCrust);
                puff.position.set(cx, L.waffleBaseH + 0.002 * S, cz);
                puff.rotation.y = rand() * Math.PI;
                layerGroup.add(puff);
            }
        }
        animGroup.add(layerGroup);
    }
    baseSlabGeo.dispose();
    rimFbGeo.dispose();
    rimLrGeo.dispose();
    zRibGeo.dispose();
    xRibGeo.dispose();
    puffGeo.dispose();

    const pickGroup = makeGroup('bakery_flag_pick_group');
    const pickBase = [0.048 * S, L.topWaffleTopY - 0.022 * S, -0.026 * S];
    const pickTop = [0.058 * S, L.topWaffleTopY + 0.118 * S, -0.026 * S];
    const stickGeo = makeTaperedTube([pickBase, pickTop], [L.rStick * 0.9, L.rStick], 8, 6);
    pickGroup.add(markNamedPart(makeMesh('bakery_pick_stick', stickGeo, matWood)));
    stickGeo.dispose();

    const pennantGeo = makeRoundedBox(0.074 * S, 0.034 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const pennant = markNamedPart(makeMesh('bakery_pick_pennant', pennantGeo, matFlag));
    pennant.position.set(0.092 * S, L.topWaffleTopY + 0.090 * S, -0.026 * S);
    pennant.rotation.y = -0.18;
    pickGroup.add(pennant);
    pennantGeo.dispose();
    mountSurfaceDecal('bakery_flag_label', pennant, decalFlag, [0.066 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: pennant
    });

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const starMesh = markNamedPart(makeMesh('bakery_sugar_star', starGeo, matStar));
    starMesh.position.set(pickTop[0], pickTop[1] + 0.008 * S, pickTop[2]);
    starMesh.rotation.set(0.3, 0.6, 0.2);
    pickGroup.add(starMesh);
    starGeo.dispose();
    animGroup.add(pickGroup);

    if (L.hasToppings) {
        const poolGeo = makeSmoothBlob(0.088 * S, { wSeg: 16, hSeg: 10, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 0.16, scaleZ: 0.98, seed: 31 });
        const pool = markNamedPart(makeMesh('syrup_top_pool', poolGeo, matSyrup));
        pool.position.set(-0.008 * S, L.topWaffleTopY - 0.002 * S, 0.006 * S);
        animGroup.add(pool);
        poolGeo.dispose();

        const dripSpecs = [
            { ang: 0.35, drop: 0.056, r0: 0.011, r1: 0.0065 },
            { ang: 1.38, drop: 0.044, r0: 0.009, r1: 0.0055 },
            { ang: 2.55, drop: 0.060, r0: 0.011, r1: 0.0070 },
            { ang: -2.20, drop: 0.048, r0: 0.0095, r1: 0.0058 },
            { ang: -0.92, drop: 0.052, r0: 0.010, r1: 0.0060 }
        ];
        const edgeR = L.waffleW * 0.49;
        for (const [di, d] of dripSpecs.entries()) {
            const c = Math.cos(d.ang), s = Math.sin(d.ang);
            const dropH = Math.min(d.drop * S, L.topWaffleTopY - L.stackBaseY - 0.008 * S);
            const pts = [
                [c * (edgeR - 0.024 * S), L.topWaffleTopY + 0.001 * S, s * (edgeR - 0.024 * S)],
                [c * (edgeR + 0.005 * S), L.topWaffleTopY - 0.005 * S, s * (edgeR + 0.005 * S)],
                [c * (edgeR + 0.009 * S), L.topWaffleTopY - dropH * 0.55, s * (edgeR + 0.009 * S)],
                [c * (edgeR + 0.007 * S), L.topWaffleTopY - dropH, s * (edgeR + 0.007 * S)]
            ];
            const dripGeo = makeTaperedTube(pts, [d.r0 * S, d.r0 * 0.85 * S, d.r1 * 0.78 * S, d.r1 * 1.18 * S], 10, 6);
            animGroup.add(makeMesh(`syrup_drip_${di + 1}`, dripGeo, matSyrup));
            dripGeo.dispose();
        }

        const creamGeo = makeLatheProfile([
            [0, 0], [L.rCream, 0], [L.rCream * 1.06, 0.016 * S], [L.rCream * 0.78, 0.026 * S],
            [L.rCream * 0.84, 0.036 * S], [L.rCream * 0.50, 0.048 * S], [L.rCream * 0.54, 0.056 * S],
            [L.rCream * 0.22, 0.070 * S], [0, 0.080 * S]
        ], 16);
        const cream = markNamedPart(makeMesh('whipped_cream_swirl', creamGeo, matCream));
        cream.position.set(-0.028 * S, L.topWaffleTopY - 0.004 * S, -0.018 * S);
        animGroup.add(cream);
        creamGeo.dispose();

        const butterGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, 2.4);
        const butter = markNamedPart(makeMesh('melting_butter_pat', butterGeo, matButter));
        butter.position.set(0.018 * S, L.topWaffleTopY + 0.012 * S, 0.022 * S);
        butter.rotation.set(0.08, 0.42, -0.10);
        animGroup.add(butter);
        butterGeo.dispose();

        const berryGeo = makeLatheProfile([
            [0, 0], [L.rBerry * 0.65, 0.004 * S], [L.rBerry, 0.016 * S],
            [L.rBerry * 0.88, 0.032 * S], [L.rBerry * 0.45, 0.046 * S], [0, 0.052 * S]
        ], 12);
        const calyxGeo = makeSmoothBlob(L.rBerry * 0.58, { wSeg: 8, hSeg: 6, amp: 0.28, scaleX: 1.2, scaleY: 0.35, scaleZ: 1.2, seed: 41 });
        for (const [bi, bx, by, bz, rx, ry, rz] of [
            [1, -0.058, 0.004, 0.036, 0.32, 0.45, -0.25],
            [2, 0.052, 0.003, 0.044, -0.22, -0.85, 0.38]
        ]) {
            const bGrp = makeGroup(`strawberry_garnish_${bi}`);
            bGrp.position.set(bx * S, L.topWaffleTopY + by * S, bz * S);
            bGrp.rotation.set(rx, ry, rz);
            bGrp.add(makeMesh(`strawberry_body_${bi}`, berryGeo, matBerry));
            const calyx = makeMesh(`strawberry_calyx_${bi}`, calyxGeo, matMint);
            calyx.position.y = 0.002 * S;
            bGrp.add(calyx);
            animGroup.add(bGrp);
        }
        berryGeo.dispose();
        calyxGeo.dispose();

        const blueGeo = makeSmoothBlob(L.rBlueberry, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 53 });
        for (const [ui, ux, uz] of [
            [1, -0.018, 0.056], [2, -0.072, -0.008], [3, 0.015, -0.054], [4, 0.068, 0.004]
        ]) {
            const blu = makeMesh(`blueberry_${ui}`, blueGeo, matBlueberry);
            blu.position.set(ux * S, L.topWaffleTopY + L.rBlueberry * 0.55, uz * S);
            blu.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            animGroup.add(blu);
        }
        blueGeo.dispose();

        const leafGeo = makeCurvedPatch(0.036 * S, 0.022 * S, 0.003 * S, 0.006 * S, 0.004 * S, { segX: 6, segY: 4, oval: 0.85 });
        for (const [li, lx, ly, lz, rx, ry, rz] of [
            [1, -0.062, 0.038, -0.036, -0.65, 0.55, 0.25],
            [2, -0.004, 0.052, -0.044, -0.78, -0.45, -0.18]
        ]) {
            const leaf = makeMesh(`mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(lx * S, L.topWaffleTopY + ly * S, lz * S);
            leaf.rotation.set(rx, ry, rz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_waffle_platter_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}