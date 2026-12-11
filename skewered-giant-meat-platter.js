// Asset: skewered_giant_meat_platter | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted oval oak feast platter on an iron warming cradle with stacked giant roast skewers, bone-in haunch, glaze caps & hearth embers.

export const meta = {
    id: 'skewered_giant_meat_platter',
    name: 'Skewered Giant Meat Platter',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'feast_platter'],
    sceneTags: ['food', 'meat', 'skewer', 'platter', 'feast', 'tavern', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_glaze', options: ['honey_glaze', 'smoky_bbq', 'spicy_chili'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        skewerCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tavern Feast Platter',
            values: { colorway: 'honey_glaze', accentColor: '', skewerCount: 3, hasGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Single Skewer',
            values: { colorway: 'smoky_bbq', accentColor: '', skewerCount: 1, hasGarnish: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Banquet Roast',
            values: { colorway: 'spicy_chili', accentColor: '', skewerCount: 3, hasGarnish: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Sizzling Hearth Roast',
            values: { colorway: 'spicy_chili', accentColor: '#FF9E2C', skewerCount: 2, hasGarnish: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Twin Roast',
            values: { colorway: 'smoky_bbq', accentColor: '', skewerCount: 2, hasGarnish: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['foaming_oak_tankard', 'hearth_cheese_wheel', 'spiced_meat_pie', 'wooden_tavern_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_glaze', 'smoky_bbq', 'spicy_chili'], 'honey_glaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const skewerCount = clampInt(options.skewerCount, 1, 3, 3);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, skewerCount, hasGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        honey_glaze: { meat: '#9E472A', glaze: '#CC6A1F', wood: '#8E5B32', brass: '#D4A24C', sauce: '#B83B1E', ember: '#FF8A2B' },
        smoky_bbq: { meat: '#6E2E1E', glaze: '#8F3219', wood: '#704423', brass: '#C4944A', sauce: '#7A2214', ember: '#FF6E24' },
        spicy_chili: { meat: '#A83824', glaze: '#D93B1C', wood: '#7E4D28', brass: '#DFAA46', sauce: '#CC2B18', ember: '#FF521B' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_glaze;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        skewerCount,
        hasGarnish,
        cradleH: 0.028 * S,
        platterBotY: 0.022 * S,
        platterH: 0.044 * S,
        wellTopY: 0.056 * S,
        rimTopY: 0.068 * S,
        rPlatX: 0.275 * S,
        rPlatZ: 0.205 * S,
        rCradleX: 0.195 * S,
        rCradleZ: 0.145 * S,
        rMeatHero: 0.066 * S,
        rMeatSide: 0.054 * S,
        rBone: 0.022 * S,
        rRod: 0.0085 * S,
        rBowl: 0.048 * S,
        bowlH: 0.036 * S,
        rGarlic: 0.026 * S,
        rTomato: 0.019 * S,
        rEmber: 0.018 * S
    });

    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodInner = makeMat('mat_platter_well', 'wood_natural', {
        color: '#6B4223', roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matIron = makeMat('mat_iron_forge', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMeat = makeMat('mat_meat_sear', 'organic_skin', {
        color: pal.meat, roughness: 0.44, metalness: 0.04, aoMode: 'warm', microKind: 'hide_wrinkle'
    });
    const matMeatDark = makeMat('mat_meat_char', 'organic_skin', {
        color: '#4F2014', roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_meat_glaze', 'primary_surface', {
        color: glazeHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matBone = makeMat('mat_bone_ivory', 'stone_mineral', {
        color: '#EFE4CE', roughness: 0.78, metalness: 0.0, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHerb = makeMat('mat_herb_green', 'cloth_accent', {
        color: '#4E9A42', roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matVegRed = makeMat('mat_veg_red', 'organic_skin', {
        color: '#D93E2F', roughness: 0.26, metalness: 0.04, aoMode: 'warm'
    });
    const matVegGold = makeMat('mat_veg_gold', 'organic_skin', {
        color: '#E8A838', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matCeramic = makeMat('mat_ceramic_bowl', 'stone_mineral', {
        color: '#F2E8D5', roughness: 0.22, metalness: 0.05
    });
    const matSauce = makeMat('mat_dip_sauce', 'primary_surface', {
        color: pal.sauce, roughness: 0.12, metalness: 0.06, clearcoat: 0.72, clearcoatRoughness: 0.10
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.56, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_feast_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E5B857';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.19, h * 0.70);
        ctx.quadraticCurveTo(w * 0.13, h * 0.45, w * 0.20, h * 0.26);
        ctx.quadraticCurveTo(w * 0.26, h * 0.44, w * 0.22, h * 0.70);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF2D6';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FEAST', w * 0.58, h * 0.52, w * 0.62);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_glaze;
        const gHex = rHex(applied.accentColor, p.glaze);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_platter_wood) matByName.mat_platter_wood.color.set(p.wood);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_meat_sear) matByName.mat_meat_sear.color.set(p.meat);
        if (matByName.mat_meat_glaze) matByName.mat_meat_glaze.color.set(gHex);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(p.sauce);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_ember_core, eHex, 0.24);
            setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
        }
    });

    // ---- 1. Forged Iron Warming Cradle & Recessed Hearth Embers ----
    const cradleRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        cradleRingPts.push([Math.cos(a) * L.rCradleX, L.cradleH * 0.68, Math.sin(a) * L.rCradleZ]);
    }
    const cradleRingGeo = makeTaperedTube(cradleRingPts, 0.011 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.35 });
    animGroup.add(markNamedPart(makeMesh('platter_iron_cradle_ring', cradleRingGeo, matIron)));
    cradleRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cradleH * 1.15, 0.036 * S, 0.008 * S, 2, 2.35, 0.86));
    const footAngles = [Math.PI * 0.22, Math.PI * 0.78, Math.PI * 1.22, Math.PI * 1.78];
    for (let i = 0; i < footAngles.length; i++) {
        const a = footAngles[i];
        const foot = makeMesh(`platter_cradle_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(Math.cos(a) * L.rCradleX, L.cradleH * 0.56, Math.sin(a) * L.rCradleZ);
        foot.rotation.y = -a;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const emberPanGeo = makeLatheProfile([
        [0, 0.005 * S], [L.rCradleZ * 0.72, 0.005 * S], [L.rCradleZ * 0.88, 0.016 * S],
        [L.rCradleZ * 0.78, 0.020 * S], [L.rCradleZ * 0.62, 0.011 * S], [0, 0.011 * S]
    ], 16, [1.28, 1.0, 1.0]);
    animGroup.add(markNamedPart(makeMesh('platter_ember_pan', emberPanGeo, matIron)));
    emberPanGeo.dispose();

    const emberCoords = [
        [0, 0.017 * S, 0],
        [-0.048 * S, 0.016 * S, 0.022 * S],
        [0.052 * S, 0.016 * S, 0.018 * S],
        [-0.036 * S, 0.016 * S, -0.028 * S],
        [0.044 * S, 0.016 * S, -0.024 * S]
    ];
    for (let i = 0; i < emberCoords.length; i++) {
        const rawCoal = makeSmoothBlob(L.rEmber * (0.85 + rand() * 0.30), { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 31 + i * 7 });
        const coalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoal));
        const coal = makeMesh(`hearth_ember_coal_${i + 1}`, coalGeo, matEmber);
        coal.position.set(emberCoords[i][0], emberCoords[i][1], emberCoords[i][2]);
        coal.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(coal);
        coalGeo.dispose();
    }

    // ---- 2. Carved Oval Oak Platter, Recessed Well, Handles & Brass Crest ----
    const platAspectX = L.rPlatX / L.rPlatZ;
    const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.platterBotY],
        [L.rPlatZ * 0.78, L.platterBotY],
        [L.rPlatZ * 0.94, L.platterBotY + 0.012 * S],
        [L.rPlatZ * 1.00, L.rimTopY - 0.010 * S],
        [L.rPlatZ * 0.98, L.rimTopY],
        [L.rPlatZ * 0.89, L.rimTopY],
        [L.rPlatZ * 0.85, L.wellTopY],
        [0, L.wellTopY]
    ], 24, [platAspectX, 1.0, 1.0]));
    const platterMesh = markNamedPart(makeMesh('oak_feast_platter_body', platterGeo, matWood));
    animGroup.add(platterMesh);
    platterGeo.dispose();

    const wellLinerGeo = makeLatheProfile([
        [0, L.wellTopY - 0.002 * S],
        [L.rPlatZ * 0.82, L.wellTopY - 0.002 * S],
        [L.rPlatZ * 0.84, L.wellTopY + 0.003 * S],
        [0, L.wellTopY + 0.003 * S]
    ], 22, [platAspectX, 1.0, 1.0]);
    animGroup.add(makeMesh('oak_platter_well_liner', wellLinerGeo, matWoodInner));
    wellLinerGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'r' : 'l';
        const hx = side * (L.rPlatX - 0.012 * S);
        const hPts = [
            [hx, L.platterBotY + 0.026 * S, -0.068 * S],
            [hx + side * 0.034 * S, L.platterBotY + 0.032 * S, -0.052 * S],
            [hx + side * 0.044 * S, L.platterBotY + 0.035 * S, 0],
            [hx + side * 0.034 * S, L.platterBotY + 0.032 * S, 0.052 * S],
            [hx, L.platterBotY + 0.026 * S, 0.068 * S]
        ];
        const handleGeo = makeTaperedTube(hPts, 0.011 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`platter_iron_handle_${tag}`, handleGeo, matIron)));
        handleGeo.dispose();

        for (const [ri, rz] of [[-0.068 * S, 'a'], [0.068 * S, 'b']].map((v, idx) => [idx + 1, v[0]])) {
            const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4));
            const bracket = makeMesh(`platter_handle_bracket_${tag}_${ri}`, bracketGeo, matBrass);
            bracket.position.set(side * (L.rPlatX - 0.014 * S), L.platterBotY + 0.026 * S, rz);
            animGroup.add(bracket);
            bracketGeo.dispose();

            const rivet = makeMesh(`platter_handle_rivet_${tag}_${ri}`, studGeo, matBrass);
            rivet.position.set(side * (L.rPlatX - 0.002 * S), L.rimTopY - 0.004 * S, rz);
            animGroup.add(rivet);
        }
    }
    studGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.034 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('platter_front_brass_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.platterBotY + 0.024 * S, L.rPlatZ - 0.003 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('platter_crest_decal', plaqueMesh, matPlaqueDecal, [0.088 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // ---- 3. Garnish Bed, Dipping Sauce Ramekin & Roasted Vegetables ----
    if (L.hasGarnish) {
        const leafAngles = [-2.6, -1.9, -1.1, -0.4, 0.35, 1.05, 1.85, 2.55];
        for (let i = 0; i < leafAngles.length; i++) {
            const a = leafAngles[i];
            const leafGeo = makeCurvedPatch(0.095 * S, 0.072 * S, 0.008 * S, 0.022 * S, 0.016 * S, { segX: 6, segY: 5, oval: 0.88 });
            const leaf = makeMesh(`platter_lettuce_leaf_${i + 1}`, leafGeo, matHerb);
            const distFrac = 0.56 + (i % 2) * 0.14;
            leaf.position.set(
                Math.cos(a) * L.rPlatX * distFrac * 0.85,
                L.wellTopY + 0.004 * S + (i % 2) * 0.003 * S,
                Math.sin(a) * L.rPlatZ * distFrac * 0.85
            );
            leaf.rotation.set(-Math.PI * 0.5 + (rand() - 0.5) * 0.14, a + (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.12);
            animGroup.add(leaf);
            leafGeo.dispose();
        }

        const bowlX = 0.148 * S;
        const bowlZ = 0.096 * S;
        const bowlBaseY = L.wellTopY - 0.003 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.68, 0], [L.rBowl * 0.96, L.bowlH * 0.55], [L.rBowl, L.bowlH],
            [L.rBowl * 0.84, L.bowlH], [L.rBowl * 0.76, L.bowlH * 0.32], [0, L.bowlH * 0.28]
        ], 16);
        const bowlMesh = markNamedPart(makeMesh('platter_sauce_ramekin', bowlGeo, matCeramic));
        bowlMesh.position.set(bowlX, bowlBaseY, bowlZ);
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, L.bowlH * 0.26], [L.rBowl * 0.78, L.bowlH * 0.26],
            [L.rBowl * 0.82, L.bowlH * 0.84], [0, L.bowlH * 0.88]
        ], 14);
        const sauceMesh = makeMesh('platter_sauce_fill', sauceGeo, matSauce);
        sauceMesh.position.set(bowlX, bowlBaseY, bowlZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        const garlicGeo = makeLatheProfile([
            [0, 0], [L.rGarlic * 0.75, 0], [L.rGarlic, L.rGarlic * 0.55],
            [L.rGarlic * 0.72, L.rGarlic * 1.12], [L.rGarlic * 0.22, L.rGarlic * 1.55], [0, L.rGarlic * 1.65]
        ], 12);
        const garlic = makeMesh('platter_roasted_garlic', garlicGeo, matBone);
        garlic.position.set(-0.155 * S, L.wellTopY - 0.002 * S, 0.098 * S);
        garlic.rotation.set(0.12, 0.4, -0.18);
        animGroup.add(garlic);
        garlicGeo.dispose();

        const tomatoPos = [
            [-0.105 * S, L.wellTopY + L.rTomato * 0.72, 0.116 * S],
            [-0.132 * S, L.wellTopY + L.rTomato * 0.68, 0.068 * S],
            [0.142 * S, L.wellTopY + L.rTomato * 0.70, -0.096 * S]
        ];
        for (let i = 0; i < tomatoPos.length; i++) {
            const tomGeo = makeSmoothBlob(L.rTomato * (0.92 + rand() * 0.16), { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: 70 + i * 11 });
            const tom = makeMesh(`platter_cherry_tomato_${i + 1}`, tomGeo, i === 2 ? matVegGold : matVegRed);
            tom.position.set(tomatoPos[i][0], tomatoPos[i][1], tomatoPos[i][2]);
            animGroup.add(tom);
            tomGeo.dispose();
        }
    }

    // ---- 4. Stacked Giant Meat Skewers (Primary Hero Silhouette) ----
    const buildSkewerAssembly = (index, cfg) => {
        const g = new THREE.Group();
        g.name = `meat_skewer_group_${index}`;
        g.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        g.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        animGroup.add(g);

        const halfLen = cfg.len * 0.5;
        const rodGeo = makeTaperedTube([
            [-halfLen, 0, 0],
            [0, 0, 0],
            [halfLen - 0.042 * S, 0, 0],
            [halfLen, 0, 0]
        ], [L.rRod, L.rRod * 0.95, L.rRod * 0.82, L.rRod * 0.18], 12, 8, { profile: 'round' });
        g.add(markNamedPart(makeMesh(`skewer_${index}_iron_rod`, rodGeo, matIron)));
        rodGeo.dispose();

        const loopPts = [];
        const loopR = 0.022 * S;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            loopPts.push([-halfLen - loopR * 0.85 + Math.cos(a) * loopR, Math.sin(a) * loopR, 0]);
        }
        const loopGeo = makeTaperedTube(loopPts, L.rRod * 0.82, 16, 6, { closed: true, profile: 'round' });
        g.add(makeMesh(`skewer_${index}_handle_ring`, loopGeo, matIron));
        loopGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.018 * S, -0.006 * S], [0.020 * S, 0.006 * S], [0, 0.008 * S]
        ], 10));
        const guard = makeMesh(`skewer_${index}_brass_guard`, guardGeo, matBrass);
        guard.position.set(-halfLen + 0.024 * S, 0, 0);
        guard.rotation.z = -Math.PI * 0.5;
        g.add(guard);
        guardGeo.dispose();

        if (cfg.isBoneInHero) {
            const haunchGeo = makeSmoothBlob(L.rMeatHero * 1.12, {
                wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.1, scaleX: 1.72, scaleY: 0.96, scaleZ: 1.04, seed: 101 + index * 13
            });
            const haunch = markNamedPart(makeMesh(`skewer_${index}_hero_haunch`, haunchGeo, matMeat));
            haunch.position.set(0.005 * S, 0, 0);
            g.add(haunch);
            haunchGeo.dispose();

            const glazeCapGeo = makeSmoothBlob(L.rMeatHero * 1.06, {
                wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.4, scaleX: 1.48, scaleY: 0.56, scaleZ: 0.88, seed: 151 + index * 9
            });
            const glazeCap = makeMesh(`skewer_${index}_haunch_glaze`, glazeCapGeo, matGlaze);
            glazeCap.position.set(0.005 * S, L.rMeatHero * 0.44, 0.004 * S);
            g.add(glazeCap);
            glazeCapGeo.dispose();

            for (const [si, sx] of [[-0.055 * S, 1], [0.005 * S, 2], [0.065 * S, 3]]) {
                const bandGeo = makeTaperedTube([
                    [si, L.rMeatHero * 0.72, -L.rMeatHero * 0.65],
                    [si + 0.008 * S, L.rMeatHero * 0.98, 0],
                    [si, L.rMeatHero * 0.72, L.rMeatHero * 0.65]
                ], 0.0075 * S, 8, 6, { profile: 'strap' });
                g.add(makeMesh(`skewer_${index}_sear_mark_${sx}`, bandGeo, matMeatDark));
                bandGeo.dispose();
            }

            for (const side of [-1, 1]) {
                const bTag = side < 0 ? 'l' : 'r';
                const boneShaftGeo = makeLatheProfile([
                    [0, 0], [L.rBone * 0.86, 0], [L.rBone * 0.64, 0.032 * S],
                    [L.rBone * 0.96, 0.062 * S], [0, 0.068 * S]
                ], 12);
                const boneShaft = markNamedPart(makeMesh(`skewer_${index}_bone_shaft_${bTag}`, boneShaftGeo, matBone));
                boneShaft.position.set(side * (L.rMeatHero * 1.46), 0, 0);
                boneShaft.rotation.z = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                g.add(boneShaft);
                boneShaftGeo.dispose();

                for (const [ki, kz] of [[1, -0.012 * S], [2, 0.012 * S]]) {
                    const knobGeo = makeSmoothBlob(L.rBone * 0.78, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, seed: 210 + ki * 5 });
                    const knob = makeMesh(`skewer_${index}_bone_knob_${bTag}_${ki}`, knobGeo, matBone);
                    knob.position.set(side * (L.rMeatHero * 1.46 + 0.064 * S), 0.004 * S * (ki === 1 ? 1 : -1), kz);
                    g.add(knob);
                    knobGeo.dispose();
                }
            }
        } else {
            const chunkOffsets = [-0.112 * S, 0, 0.112 * S];
            for (let c = 0; c < chunkOffsets.length; c++) {
                const cx = chunkOffsets[c];
                const chunkR = L.rMeatSide * (c === 1 ? 1.12 : 0.96);
                const chunkGeo = makeSmoothBlob(chunkR, {
                    wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.3, scaleX: 1.02, scaleY: 0.94, scaleZ: 1.06, seed: 300 + index * 31 + c * 11
                });
                const chunk = markNamedPart(makeMesh(`skewer_${index}_meat_chunk_${c + 1}`, chunkGeo, c === 1 ? matMeat : matMeat));
                chunk.position.set(cx, 0, 0);
                chunk.rotation.set((rand() - 0.5) * 0.28, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.18);
                g.add(chunk);
                chunkGeo.dispose();

                const capGeo = makeSmoothBlob(chunkR * 0.88, {
                    wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.2, scaleX: 0.92, scaleY: 0.46, scaleZ: 0.86, seed: 350 + index * 19 + c * 7
                });
                const cap = makeMesh(`skewer_${index}_chunk_glaze_${c + 1}`, capGeo, matGlaze);
                cap.position.set(cx, chunkR * 0.48, 0);
                g.add(cap);
                capGeo.dispose();
            }

            const vegOffsets = [-0.056 * S, 0.056 * S];
            for (let v = 0; v < vegOffsets.length; v++) {
                const vegGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.068 * S, 0.008 * S, 2, 2.35);
                const veg = makeMesh(`skewer_${index}_veg_slice_${v + 1}`, vegGeo, v === 0 ? matVegRed : matVegGold);
                veg.position.set(vegOffsets[v], 0.002 * S, 0);
                veg.rotation.set(0.35 + v * 0.5, (rand() - 0.5) * 0.15, (rand() - 0.5) * 0.12);
                g.add(veg);
                vegGeo.dispose();
            }
        }
    };

    const skewerConfigs = [
        {
            isBoneInHero: true,
            len: 0.48 * S,
            pos: [-0.006 * S, L.wellTopY + L.rMeatHero * 0.84, 0.016 * S],
            rot: [0.04, -0.05, 0.02]
        },
        {
            isBoneInHero: false,
            len: 0.44 * S,
            pos: [0.008 * S, L.wellTopY + L.rMeatSide * 0.96, -0.072 * S],
            rot: [-0.06, 0.09, -0.03]
        },
        {
            isBoneInHero: false,
            len: 0.43 * S,
            pos: [0.004 * S, L.wellTopY + L.rMeatHero * 1.56, -0.026 * S],
            rot: [0.05, -0.14, 0.04]
        }
    ];

    for (let i = 0; i < L.skewerCount; i++) {
        buildSkewerAssembly(i + 1, skewerConfigs[i]);
    }

    // ---- 5. Standard Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.wellTopY + L.rMeatHero * 1.15, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_meat_platter_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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