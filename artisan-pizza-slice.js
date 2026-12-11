// Asset: artisan_pizza_slice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi wood-fired pizza slice with puffed cornicione crust, glossy sauce/cheese contrast,
// cupped toppings, fresh basil/oil accents, and optional rustic oak serving peel with branded handle stamp.

export const meta = {
    id: 'artisan_pizza_slice',
    name: 'Artisan Pizza Slice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pizza', 'slice', 'food', 'pickup', 'bakery', 'italian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'pepperoni', options: ['pepperoni', 'margherita', 'supreme'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crustThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        hasBasilAndDrizzle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Pepperoni Slice',
            values: { flavor: 'pepperoni', accentColor: '', crustThickness: 1.0, hasServingBoard: true, hasBasilAndDrizzle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Thin-Crust Street Slice',
            values: { flavor: 'margherita', accentColor: '', crustThickness: 0.75, hasServingBoard: false, hasBasilAndDrizzle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Deep-Dish Supreme Feast',
            values: { flavor: 'supreme', accentColor: '', crustThickness: 1.35, hasServingBoard: true, hasBasilAndDrizzle: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Wood-Fired Night Slice',
            values: { flavor: 'pepperoni', accentColor: '#FF9E2C', crustThickness: 1.05, hasServingBoard: true, hasBasilAndDrizzle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Margherita Wedge',
            values: { flavor: 'margherita', accentColor: '#3B8C5A', crustThickness: 1.15, hasServingBoard: false, hasBasilAndDrizzle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_burger_stack', 'wood_fired_pizza_box', 'glazed_berry_donut', 'frothy_rootbeer_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['pepperoni', 'margherita', 'supreme'], 'pepperoni');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crustThickness = clamp(options.crustThickness, 0.75, 1.35, 1.0);
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const hasBasilAndDrizzle = options.hasBasilAndDrizzle !== undefined ? Boolean(options.hasBasilAndDrizzle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, crustThickness, hasServingBoard, hasBasilAndDrizzle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        pepperoni: {
            crust: '#E3A75E', char: '#704120', sauce: '#C93228', cheese: '#F7D272',
            mainTop: '#A82622', secTop: '#2E3138', basil: '#368C48', glow: '#FF9E2C', board: '#9C6B3F'
        },
        margherita: {
            crust: '#E6AE68', char: '#7A4926', sauce: '#D4382C', cheese: '#F9DC8A',
            mainTop: '#FFF5E0', secTop: '#C93B4B', basil: '#2F8A47', glow: '#FFB84D', board: '#A67546'
        },
        supreme: {
            crust: '#DDA058', char: '#683B1C', sauce: '#B82C24', cheese: '#F5C963',
            mainTop: '#9E2B24', secTop: '#3E8F4E', basil: '#358546', glow: '#FF8A2B', board: '#8A5C34'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.pepperoni;
    const mainTopHex = resolveHex(accentColor, pal.mainTop);
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardH = hasServingBoard ? 0.022 * S : 0;
    const parchH = hasServingBoard ? 0.004 * S : 0;
    const doughBaseY = hasServingBoard ? (boardH + parchH - 0.0015 * S) : 0;
    const doughThick = (0.022 + 0.008 * (crustThickness - 0.75)) * S;
    const doughTopY = doughBaseY + doughThick;
    const sauceThick = 0.008 * S;
    const sauceTopY = doughTopY + sauceThick - 0.002 * S;
    const cheeseThick = 0.010 * S;
    const cheeseTopY = sauceTopY + cheeseThick - 0.002 * S;

    const L = strictLayout({
        S,
        crustThickness,
        boardH,
        parchH,
        doughBaseY,
        doughThick,
        doughTopY,
        sauceThick,
        sauceTopY,
        cheeseThick,
        cheeseTopY,
        sliceHalfW: 0.165 * S,
        zRear: -0.17 * S,
        zTip: 0.21 * S,
        rCrust: 0.027 * S * crustThickness,
        rMainTop: 0.031 * S,
        rSecTop: 0.015 * S,
        boardW: 0.42 * S,
        boardD: 0.46 * S,
        handleLen: 0.13 * S,
        handleW: 0.088 * S,
        rGrommet: 0.016 * S,
        centerY: cheeseTopY * 0.55
    });

    const matCrust = makeMat('mat_pizza_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matChar = makeMat('mat_crust_char', 'stone_mineral', {
        color: pal.char, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_tomato_sauce', 'primary_surface', {
        color: pal.sauce, roughness: 0.20, metalness: 0.02, clearcoat: 0.55, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_melted_cheese', 'organic_skin', {
        color: pal.cheese, roughness: 0.24, metalness: 0.02, clearcoat: 0.48, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matMainTop = makeMat('mat_topping_main', 'secondary_trim', {
        color: mainTopHex, roughness: 0.34, metalness: 0.02, clearcoat: 0.28, clearcoatRoughness: 0.30, aoMode: 'warm'
    });
    const matSecTop = makeMat('mat_topping_sec', 'cloth_accent', {
        color: pal.secTop, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matBasil = makeMat('mat_basil_leaf', 'cloth_accent', {
        color: pal.basil, roughness: 0.32, metalness: 0.02, aoMode: 'warm'
    });
    const matOilGlow = makeMat('mat_oil_gleam', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matWood = makeMat('mat_serving_wood', 'wood_natural', {
        color: pal.board, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matParchment = makeMat('mat_wax_parchment', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });

    const matStampDecal = makeCanvasDecal('mat_board_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#523018';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2913';
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FORNO', cx, cy - h * 0.05, w * 0.64);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('1984', cx, cy + h * 0.16, w * 0.48);
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.pepperoni;
        const mHex = rHex(applied.accentColor, p.mainTop);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pizza_crust) matByName.mat_pizza_crust.color.set(p.crust);
        if (matByName.mat_crust_char) matByName.mat_crust_char.color.set(p.char);
        if (matByName.mat_tomato_sauce) matByName.mat_tomato_sauce.color.set(p.sauce);
        if (matByName.mat_melted_cheese) matByName.mat_melted_cheese.color.set(p.cheese);
        if (matByName.mat_topping_main) matByName.mat_topping_main.color.set(mHex);
        if (matByName.mat_topping_sec) matByName.mat_topping_sec.color.set(p.secTop);
        if (matByName.mat_basil_leaf) matByName.mat_basil_leaf.color.set(p.basil);
        if (matByName.mat_serving_wood) matByName.mat_serving_wood.color.set(p.board);
        if (matByName.mat_oil_gleam) {
            matByName.mat_oil_gleam.color.set(gHex);
            setDayEmissive(matByName.mat_oil_gleam, gHex, 0.10);
            setNightEmissive(matByName.mat_oil_gleam, gHex, 1.25);
        }
    });

    const evalHalfWAtZ = (z) => {
        const u = Math.max(0, Math.min(1, (z - L.zRear) / (L.zTip - L.zRear)));
        return L.sliceHalfW * (1 - u * 0.88);
    };

    const makeFlatStadiumProfile = (ptsCount = 12) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const a = (i / ptsCount) * Math.PI * 2;
            const c = Math.cos(a), s = Math.sin(a);
            const sx = Math.sign(c) * Math.pow(Math.abs(c), 0.55);
            const sy = Math.sign(s) * Math.pow(Math.abs(s), 0.72);
            pts.push([sx, sy]);
        }
        return pts;
    };

    const sSlab = makeFlatStadiumProfile(14);
    const sCheese = makeFlatStadiumProfile(14);

    // 1. Primary Dough Wedge (Lofted along +Z: wide crust at zRear -> pointed tip at zTip)
    const doughMidY = L.doughBaseY + L.doughThick * 0.5;
    const doughPath = [
        [0, doughMidY, L.zRear],
        [0, doughMidY, L.zRear + (L.zTip - L.zRear) * 0.35],
        [0, doughMidY, L.zRear + (L.zTip - L.zRear) * 0.72],
        [0, doughMidY - 0.002 * S, L.zTip]
    ];
    const doughStations = [
        { t: 0.0, profile: sSlab, scaleX: L.sliceHalfW * 0.96, scaleY: L.doughThick * 0.52 },
        { t: 0.08, profile: sSlab, scaleX: L.sliceHalfW * 0.94, scaleY: L.doughThick * 0.50 },
        { t: 0.50, profile: sSlab, scaleX: L.sliceHalfW * 0.56, scaleY: L.doughThick * 0.48 },
        { t: 0.90, profile: sSlab, scaleX: L.sliceHalfW * 0.18, scaleY: L.doughThick * 0.45 },
        { t: 1.0, profile: sSlab, scaleX: 0.015 * S, scaleY: L.doughThick * 0.36 }
    ];
    const doughGeo = bakeConvexEdgeHighlight(makeLoftSurface(doughPath, doughStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('pizza_dough_base', doughGeo, matCrust)));
    doughGeo.dispose();

    // 2. Puffy Curved Cornicione Crust Rim + Wood-Fired Blisters
    const crustY = L.doughBaseY + L.rCrust * 0.92;
    const crustPts = [
        [-L.sliceHalfW * 0.96, crustY - 0.002 * S, L.zRear + 0.022 * S],
        [-L.sliceHalfW * 0.54, crustY + 0.004 * S, L.zRear - 0.006 * S],
        [0, crustY + 0.007 * S, L.zRear - 0.016 * S],
        [L.sliceHalfW * 0.54, crustY + 0.004 * S, L.zRear - 0.006 * S],
        [L.sliceHalfW * 0.96, crustY - 0.002 * S, L.zRear + 0.022 * S]
    ];
    const crustRadii = [L.rCrust * 0.84, L.rCrust * 1.06, L.rCrust * 1.14, L.rCrust * 1.06, L.rCrust * 0.84];
    const crustGeo = bakeConvexEdgeHighlight(makeTaperedTube(crustPts, crustRadii, 16, 12, { capEnds: true }));
    animGroup.add(markNamedPart(makeMesh('pizza_crust_rim', crustGeo, matCrust)));
    crustGeo.dispose();

    const blisterCoords = [
        [-0.58, 0.010, -0.005, 0.020, 0.012, 0.018],
        [-0.14, 0.014, -0.015, 0.022, 0.013, 0.020],
        [0.30, 0.012, -0.011, 0.019, 0.012, 0.018],
        [0.64, 0.008, 0.002, 0.017, 0.011, 0.016]
    ];
    for (let i = 0; i < blisterCoords.length; i++) {
        const [xf, dy, dz, rx, ry, rz] = blisterCoords[i];
        const bGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: rx * S, scaleY: ry * S, scaleZ: rz * S, seed: 31 + i * 17 });
        const bMesh = makeMesh(`pizza_crust_blister_${i + 1}`, bGeo, i % 2 === 0 ? matChar : matCrust);
        bMesh.position.set(L.sliceHalfW * xf, crustY + L.rCrust * 0.58 + dy * S, L.zRear + dz * S);
        bMesh.rotation.set((rand() - 0.5) * 0.18, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.18);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // 3. Glossy San Marzano Tomato Sauce Layer
    const sauceStartZ = L.zRear + 0.028 * S;
    const sauceEndZ = L.zTip - 0.016 * S;
    const sauceMidY = L.doughTopY + L.sauceThick * 0.32;
    const saucePath = [
        [0, sauceMidY, sauceStartZ],
        [0, sauceMidY, (sauceStartZ + sauceEndZ) * 0.5],
        [0, sauceMidY - 0.0015 * S, sauceEndZ]
    ];
    const sauceStations = [
        { t: 0.0, profile: sSlab, scaleX: evalHalfWAtZ(sauceStartZ) - 0.014 * S, scaleY: L.sauceThick * 0.5 },
        { t: 0.5, profile: sSlab, scaleX: evalHalfWAtZ((sauceStartZ + sauceEndZ) * 0.5) - 0.012 * S, scaleY: L.sauceThick * 0.5 },
        { t: 1.0, profile: sSlab, scaleX: 0.014 * S, scaleY: L.sauceThick * 0.42 }
    ];
    const sauceGeo = makeLoftSurface(saucePath, sauceStations, {
        tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('pizza_tomato_sauce', sauceGeo, matSauce)));
    sauceGeo.dispose();

    // 4. Glossy Melted Mozzarella Cheese Blanket + Side Cheese Drips
    const cheeseStartZ = sauceStartZ + 0.012 * S;
    const cheeseEndZ = sauceEndZ - 0.006 * S;
    const cheeseMidY = L.sauceTopY + L.cheeseThick * 0.36;
    const cheesePath = [
        [0, cheeseMidY, cheeseStartZ],
        [0, cheeseMidY + 0.001 * S, (cheeseStartZ + cheeseEndZ) * 0.5],
        [0, cheeseMidY - 0.0015 * S, cheeseEndZ]
    ];
    const cheeseStations = [
        { t: 0.0, profile: sCheese, scaleX: evalHalfWAtZ(cheeseStartZ) - 0.020 * S, scaleY: L.cheeseThick * 0.54 },
        { t: 0.48, profile: sCheese, scaleX: evalHalfWAtZ((cheeseStartZ + cheeseEndZ) * 0.5) - 0.016 * S, scaleY: L.cheeseThick * 0.56 },
        { t: 0.88, profile: sCheese, scaleX: evalHalfWAtZ(cheeseEndZ) - 0.008 * S, scaleY: L.cheeseThick * 0.50 },
        { t: 1.0, profile: sCheese, scaleX: 0.013 * S, scaleY: L.cheeseThick * 0.42 }
    ];
    const cheeseGeo = makeLoftSurface(cheesePath, cheeseStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('pizza_melted_cheese', cheeseGeo, matCheese)));
    cheeseGeo.dispose();

    const dripSpecs = [
        [-1, -0.06, 0.014],
        [-1, 0.06, 0.012],
        [1, -0.03, 0.015],
        [1, 0.09, 0.011]
    ];
    for (let i = 0; i < dripSpecs.length; i++) {
        const [sgn, zOff, rBase] = dripSpecs[i];
        const zPos = zOff * S;
        const hw = evalHalfWAtZ(zPos);
        const dripPts = [
            [sgn * (hw - 0.024 * S), L.cheeseTopY - 0.002 * S, zPos],
            [sgn * (hw - 0.002 * S), L.cheeseTopY - 0.004 * S, zPos + 0.004 * S],
            [sgn * (hw + 0.005 * S), L.doughBaseY + L.doughThick * 0.42, zPos + 0.007 * S]
        ];
        const dripGeo = makeTaperedTube(dripPts, [rBase * S, rBase * 0.85 * S, rBase * 0.55 * S], 8, 8, { capEnds: true });
        animGroup.add(makeMesh(`pizza_cheese_drip_${i + 1}`, dripGeo, matCheese));
        dripGeo.dispose();
    }

    // 5. Cupped Artisan Main Toppings (Pepperoni / Buffalo Mozzarella / Supreme)
    const mainTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMainTop * 0.82, 0],
        [L.rMainTop, 0.004 * S],
        [L.rMainTop * 0.98, 0.009 * S],
        [L.rMainTop * 0.86, 0.010 * S],
        [L.rMainTop * 0.70, 0.006 * S],
        [0, 0.005 * S]
    ], 14));
    const mainPositions = [
        [-0.072, -0.088, 1.05],
        [0.004, -0.094, 0.96],
        [0.074, -0.082, 1.02],
        [-0.044, -0.008, 0.98],
        [0.042, 0.004, 1.00],
        [-0.002, 0.086, 0.90]
    ];
    for (let i = 0; i < mainPositions.length; i++) {
        const [px, pz, sc] = mainPositions[i];
        const m = makeMesh(`pizza_topping_main_${i + 1}`, mainTopGeo, matMainTop);
        m.position.set(px * S, L.cheeseTopY - 0.003 * S, pz * S);
        m.scale.setScalar(sc);
        m.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(i === 0 ? markNamedPart(m) : m);
    }
    mainTopGeo.dispose();

    // 6. Secondary Toppings (Sculpted Olive Rings / Roasted Pepper Rings)
    const oliveRingPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        oliveRingPts.push([Math.cos(a) * L.rSecTop, 0, Math.sin(a) * L.rSecTop]);
    }
    const secTopGeo = makeTaperedTube(oliveRingPts, 0.0055 * S, 12, 6, { closed: true });
    const secPositions = [
        [-0.036, -0.056],
        [0.044, -0.048],
        [-0.004, 0.032],
        [-0.034, 0.050],
        [0.024, 0.124]
    ];
    for (let i = 0; i < secPositions.length; i++) {
        const [sx, sz] = secPositions[i];
        const sm = makeMesh(`pizza_topping_sec_${i + 1}`, secTopGeo, matSecTop);
        sm.position.set(sx * S, L.cheeseTopY + 0.001 * S, sz * S);
        sm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(sm);
    }
    secTopGeo.dispose();

    // 7. Optional Fresh 3D Basil Leaves, Warm Herb Oil Drizzle & Spice Flakes
    if (hasBasilAndDrizzle) {
        const basilGeo = makeCurvedPatch(0.036 * S, 0.052 * S, 0.0035 * S, 0.18, -0.14, { segX: 6, segY: 6, oval: 1.0 });
        const basilSpecs = [
            [-0.040, -0.088, 0.55, 0.35],
            [0.048, -0.026, -0.62, 0.30],
            [-0.022, 0.032, 0.85, 0.28],
            [0.016, 0.072, -0.45, 0.26]
        ];
        for (let i = 0; i < basilSpecs.length; i++) {
            const [bx, bz, yaw, pitch] = basilSpecs[i];
            const leaf = makeMesh(`pizza_basil_leaf_${i + 1}`, basilGeo, matBasil);
            leaf.position.set(bx * S, L.cheeseTopY + 0.006 * S, bz * S);
            leaf.rotation.set(Math.PI * 0.5 - pitch, yaw, (rand() - 0.5) * 0.20);
            animGroup.add(i === 0 ? markNamedPart(leaf) : leaf);
        }
        basilGeo.dispose();

        const drizzlePaths = [
            [[-0.085, -0.068], [-0.030, -0.076], [0.028, -0.062], [0.078, -0.070]],
            [[-0.056, 0.012], [-0.008, 0.002], [0.046, 0.016]],
            [[-0.024, 0.098], [0.004, 0.112], [0.020, 0.132]]
        ];
        for (let i = 0; i < drizzlePaths.length; i++) {
            const pts3 = drizzlePaths[i].map(([dx, dz]) => [dx * S, L.cheeseTopY + 0.0025 * S, dz * S]);
            const dGeo = makeTaperedTube(pts3, 0.0032 * S, 10, 6, { capEnds: true });
            animGroup.add(makeMesh(`pizza_oil_drizzle_${i + 1}`, dGeo, matOilGlow, false));
            dGeo.dispose();
        }

        const flakeGeo = makeRoundedBox(0.008 * S, 0.003 * S, 0.006 * S, 0.001 * S, 1, 2.2);
        const flakeCoords = [[-0.062, -0.032], [0.018, -0.064], [0.058, -0.058], [-0.016, 0.062], [0.010, 0.146]];
        for (let i = 0; i < flakeCoords.length; i++) {
            const [fx, fz] = flakeCoords[i];
            const fm = makeMesh(`pizza_spice_flake_${i + 1}`, flakeGeo, matOilGlow, false);
            fm.position.set(fx * S, L.cheeseTopY + 0.002 * S, fz * S);
            fm.rotation.set(0, rand() * Math.PI, 0);
            animGroup.add(fm);
        }
        flakeGeo.dispose();
    }

    // 8. Optional Rustic Oak Serving Peel Board + Wax Parchment Liner + Branded Handle Stamp
    if (hasServingBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.009 * S, 2, 2.3));
        const boardMesh = makeMesh('serving_board_base', boardGeo, matWood);
        boardMesh.position.set(0, L.boardH * 0.5, 0.015 * S);
        animGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW, L.boardH * 0.90, L.handleLen, 0.008 * S, 2, 2.3));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matWood);
        handleMesh.position.set(0, L.boardH * 0.48, -L.boardD * 0.5 - L.handleLen * 0.42 + 0.015 * S);
        animGroup.add(markNamedPart(handleMesh));
        handleGeo.dispose();

        const gromPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            gromPts.push([Math.cos(a) * L.rGrommet, 0, Math.sin(a) * L.rGrommet]);
        }
        const gromGeo = bakeConvexEdgeHighlight(makeTaperedTube(gromPts, 0.005 * S, 14, 8, { closed: true }));
        const gromMesh = makeMesh('serving_board_grommet', gromGeo, matBrass);
        gromMesh.position.set(0, L.boardH * 0.52, -L.boardD * 0.5 - L.handleLen * 0.72 + 0.015 * S);
        animGroup.add(gromMesh);
        gromGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        for (const [idx, rx] of [[-1, -0.028 * S], [1, 0.028 * S]].entries()) {
            const riv = makeMesh(`serving_board_rivet_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(rx[1], L.boardH * 0.94, -L.boardD * 0.5 + 0.006 * S);
            riv.scale.set(1, 0.55, 1);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const parchGeo = makeRoundedBox(L.boardW * 0.84, L.parchH, L.boardD * 0.82, 0.002 * S, 1, 2.2);
        const parchMesh = makeMesh('serving_parchment_sheet', parchGeo, matParchment);
        parchMesh.position.set(0, L.boardH + L.parchH * 0.5 - 0.0005 * S, 0.015 * S);
        parchMesh.rotation.y = 0.09;
        animGroup.add(parchMesh);
        parchGeo.dispose();

        mountSurfaceDecal('serving_board_stamp_decal', handleMesh, matStampDecal, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, offsetUV: [0, -0.016 * S], conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pizza_slice_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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