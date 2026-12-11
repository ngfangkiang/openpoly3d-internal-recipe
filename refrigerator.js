// Asset: refrigerator | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'refrigerator',
    name: 'Refrigerator',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_door', 'openable_drawer', 'interior_storage', 'surface_placement', 'water_dispenser'],
    sceneTags: ['refrigerator', 'fridge', 'kitchen', 'appliance', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_cream', options: ['mint_cream', 'cherry_retro', 'brushed_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightSpan: { type: 'number', group: 'proportion', default: 1.82, min: 1.55, max: 2.05, step: 0.05 },
        hasDispenser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Retro Fridge', values: { colorway: 'mint_cream', accentColor: '', heightSpan: 1.82, hasDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cherry Fridge', values: { colorway: 'cherry_retro', accentColor: '', heightSpan: 1.55, hasDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Steel Open', values: { colorway: 'brushed_steel', accentColor: '', heightSpan: 2.05, hasDispenser: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Snack Glow', values: { colorway: 'mint_cream', accentColor: '#00E5FF', heightSpan: 1.82, hasDispenser: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Retro Memo', values: { colorway: 'cherry_retro', accentColor: '#FF9E2C', heightSpan: 1.75, hasDispenser: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_counter', 'microwave_oven', 'retro_toaster', 'coffee_espresso_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_cream', 'cherry_retro', 'brushed_steel'], 'mint_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightSpan = clamp(options.heightSpan, 1.55, 2.05, 1.82);
    const hasDispenser = options.hasDispenser !== undefined ? Boolean(options.hasDispenser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, heightSpan, hasDispenser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_cream: { body: '#A8D8C9', interior: '#F2F6F8', trim: '#343B44', chrome: '#C8D2DC', accent: '#FF8A80', glow: '#00E5FF', metalness: 0.08, hdrMetalness: 0.20, roughness: 0.30 },
        cherry_retro: { body: '#C93B4B', interior: '#FFF6E5', trim: '#2E333B', chrome: '#D4DCE4', accent: '#D4A24C', glow: '#FF9E2C', metalness: 0.08, hdrMetalness: 0.22, roughness: 0.28 },
        brushed_steel: { body: '#9BA6B2', interior: '#EDF3F7', trim: '#2A3038', chrome: '#CFD8E2', accent: '#2F6FD6', glow: '#00E5FF', metalness: 0.52, hdrMetalness: 0.86, roughness: 0.26 }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = 0.84 * S;
    const cabH = heightSpan * S;
    const cabD = 0.74 * S;
    const footH = 0.055 * S;
    const bodyH = cabH - footH;
    const dividerH = 0.040 * S;
    const freezerH = bodyH * 0.31;
    const fridgeH = bodyH - freezerH - dividerH;
    const wallThick = 0.055 * S;
    const recessD = cabD - 0.085 * S;
    const doorW = cabW - 0.016 * S;
    const doorThick = 0.072 * S;
    const fridgeDoorH = fridgeH - 0.014 * S;
    const freezerDoorH = freezerH - 0.014 * S;
    const innerW = cabW - wallThick * 2;
    const innerFridgeH = fridgeH - wallThick * 2;
    const innerFreezerH = freezerH - wallThick * 2;
    const freezerY = footH + freezerH * 0.5;
    const dividerY = footH + freezerH + dividerH * 0.5;
    const fridgeY = footH + freezerH + dividerH + fridgeH * 0.5;
    const shelfMidY = fridgeY;
    const drawerStroke = 0.38 * S;
    const drawerW = innerW - 0.030 * S;
    const drawerH = innerFreezerH - 0.036 * S;
    const drawerD = recessD - 0.060 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, footH, bodyH, dividerH, freezerH, fridgeH,
        wallThick, recessD, doorW, doorThick, fridgeDoorH, freezerDoorH,
        innerW, innerFridgeH, innerFreezerH, freezerY, dividerY, fridgeY,
        shelfMidY, drawerStroke, drawerW, drawerH, drawerD,
        smooth: roleProfile.smoothness || 2.35
    });

    const matBody = makeMat('mat_fridge_body', 'primary_surface', {
        color: pal.body, roughness: pal.roughness, metalness: pal.metalness,
        hdrMetalness: pal.hdrMetalness, clearcoat: 0.42, clearcoatRoughness: 0.18,
        aoMode: 'warm'
    });
    const matInterior = makeMat('mat_fridge_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.58, metalness: 0.02
    });
    const matTrim = makeMat('mat_fridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_fridge_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_fridge_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_fridge_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
        color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matAccent = makeMat('mat_fridge_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.52, metalness: 0.04
    });
    const matMilk = makeMat('mat_fridge_milk', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.68, metalness: 0.02
    });
    const matJuice = makeMat('mat_fridge_juice', 'primary_surface', {
        color: '#FF9E2C', roughness: 0.44, metalness: 0.04
    });
    const matProduce = makeMat('mat_fridge_produce', 'organic_skin', {
        color: '#56A846', roughness: 0.54, metalness: 0.02
    });
    const matLed = makeMat('mat_fridge_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDisplayDecal = makeCanvasDecal('mat_fridge_display_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3A4A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4°C', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('FRZ -18°C  •  ICE', w * 0.5, h * 0.72, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_fridge_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A3038';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 26);
        ctx.fill();
        ctx.strokeStyle = '#D4DCE4';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'italic bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FROSTCO', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.24, metalness: 0.45 });

    const matMemoDecal = makeCanvasDecal('mat_fridge_memo_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF4B8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6D68A';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('GROCERIES', 26, 92, w - 52);
        ctx.font = '28px sans-serif';
        ctx.fillText('- Fresh Milk', 26, 144, w - 52);
        ctx.fillText('- Apples x4', 26, 186, w - 52);
        ctx.fillText('- Ice Cubes', 26, 228, w - 52);
    }, { width: 256, height: 256, transparent: false, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fridge_body) {
            matByName.mat_fridge_body.color.set(p.body);
            setBasePbr(matByName.mat_fridge_body, { roughness: p.roughness, metalness: p.metalness, hdrMetalness: p.hdrMetalness });
        }
        if (matByName.mat_fridge_interior) matByName.mat_fridge_interior.color.set(p.interior);
        if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
        if (matByName.mat_fridge_chrome) matByName.mat_fridge_chrome.color.set(p.chrome);
        if (matByName.mat_fridge_accent) matByName.mat_fridge_accent.color.set(p.accent);
        if (matByName.mat_fridge_led) {
            matByName.mat_fridge_led.color.set(g);
            setDayEmissive(matByName.mat_fridge_led, g, 0.30);
            setNightEmissive(matByName.mat_fridge_led, g, 1.65);
        }
        if (matByName.mat_fridge_display_decal) {
            setDayEmissive(matByName.mat_fridge_display_decal, g, 0.28);
            setNightEmissive(matByName.mat_fridge_display_decal, g, 1.15);
        }
    });

    // 1. Leveling feet & recessed front toe-kick grille
    const rFoot = 0.038 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.55], [rFoot * 0.75, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`fridge_foot_${tag}`, footGeo, matTrim);
            foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), 0, sz * (L.cabD * 0.5 - 0.095 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const toeKick = markNamedPart(makeMesh('fridge_toekick_grille', makeRecessedPanel(L.cabW - 0.14 * S, L.footH * 0.82, 0.04 * S, 0.012 * S, 0.020 * S, 0.004 * S, { upAxis: '+z' }), matTrim));
    toeKick.position.set(0, L.footH * 0.52, L.cabD * 0.5 - 0.055 * S);
    animGroup.add(toeKick);

    // 2. Main cabinet: twin true hollow recessed cavities + inset thermal divider + crown cap
    const fridgeCavity = markNamedPart(makeMesh('fridge_upper_cavity', makeRecessedPanel(L.cabW, L.fridgeH, L.cabD, L.wallThick, L.recessD, 0.022 * S, { upAxis: '+z' }), matBody));
    fridgeCavity.position.set(0, L.fridgeY, 0);
    const freezerCavity = markNamedPart(makeMesh('fridge_lower_cavity', makeRecessedPanel(L.cabW, L.freezerH, L.cabD, L.wallThick, L.recessD, 0.022 * S, { upAxis: '+z' }), matBody));
    freezerCavity.position.set(0, L.freezerY, 0);
    const dividerBeam = markNamedPart(makeMesh('fridge_mullion_divider', makeRoundedBox(L.cabW - 0.012 * S, L.dividerH + 0.008 * S, L.cabD - 0.012 * S, 0.008 * S, 2, L.smooth), matBody));
    dividerBeam.position.set(0, L.dividerY, 0);
    const crownCap = markNamedPart(makeMesh('fridge_crown_cap', makeRoundedBox(L.cabW - 0.028 * S, 0.022 * S, L.cabD - 0.028 * S, 0.010 * S, 2, L.smooth), matBody));
    crownCap.position.set(0, L.cabH + 0.004 * S, 0);
    animGroup.add(fridgeCavity, freezerCavity, dividerBeam, crownCap);

    // Clean interior white liner backplate & ceiling LED strip inside fridge cavity
    const backWallZ = L.cabD * 0.5 - L.recessD;
    const innerLinerBack = makeMesh('fridge_liner_back', makeRoundedBox(L.innerW - 0.014 * S, L.innerFridgeH - 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matInterior);
    innerLinerBack.position.set(0, L.fridgeY, backWallZ + 0.010 * S);
    const ledBar = markNamedPart(makeMesh('fridge_interior_led', makeRoundedBox(L.innerW * 0.68, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5), matLed, false));
    ledBar.position.set(0, L.fridgeY + L.innerFridgeH * 0.5 - 0.014 * S, backWallZ + 0.14 * S);
    animGroup.add(innerLinerBack, ledBar);

    // 3. Interior glass shelves, crisper bin & stylized food props
    const shelfD = L.recessD - 0.135 * S;
    const shelfZ = backWallZ + 0.020 * S + shelfD * 0.5;
    const shelfCount = 3;
    const shelfYs = [];
    for (let i = 0; i < shelfCount; i++) {
        const sy = (L.fridgeY - L.innerFridgeH * 0.5) + L.innerFridgeH * (0.28 + i * 0.25);
        shelfYs.push(sy);
        const glassShelf = makeMesh(`fridge_shelf_glass_${i + 1}`, makeRoundedBox(L.innerW - 0.016 * S, 0.014 * S, shelfD, 0.004 * S, 1, 2.5), matGlass, false);
        glassShelf.position.set(0, sy, shelfZ);
        const shelfRail = makeMesh(`fridge_shelf_rail_${i + 1}`, makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
        shelfRail.position.set(0, sy, shelfZ + shelfD * 0.5 + 0.004 * S);
        animGroup.add(glassShelf, shelfRail);
    }

    // Crisper bin at bottom of upper fridge cavity
    const crisperH = L.innerFridgeH * 0.20;
    const crisperBin = makeMesh('fridge_crisper_bin', makeRecessedPanel(L.innerW - 0.024 * S, crisperH, shelfD - 0.015 * S, 0.014 * S, crisperH * 0.80, 0.006 * S, { upAxis: '+y' }), matGlass, false);
    crisperBin.position.set(0, L.fridgeY - L.innerFridgeH * 0.5 + crisperH * 0.5 + 0.008 * S, shelfZ);
    animGroup.add(crisperBin);

    // Stylized food props resting on shelves
    const milkW = 0.088 * S, milkH = 0.195 * S, milkD = 0.088 * S;
    const milkBody = makeMesh('prop_milk_carton', makeRoundedBox(milkW, milkH, milkD, 0.010 * S, 2, 2.4), matMilk);
    milkBody.position.set(-L.innerW * 0.26, shelfYs[1] + 0.006 * S + milkH * 0.5, shelfZ - 0.02 * S);
    const milkCap = makeMesh('prop_milk_cap', makeRoundedBox(milkW * 0.92, 0.036 * S, milkD * 0.45, 0.008 * S, 1, 2.4, 0.55), matAccent);
    milkCap.position.set(-L.innerW * 0.26, shelfYs[1] + 0.006 * S + milkH + 0.014 * S, shelfZ - 0.02 * S);
    animGroup.add(milkBody, milkCap);

    const rBottle = 0.038 * S;
    const bottleGeo = makeLatheProfile([[0, 0], [rBottle, 0], [rBottle, 0.13 * S], [rBottle * 0.44, 0.175 * S], [rBottle * 0.44, 0.205 * S], [0, 0.205 * S]], 12);
    const bottleA = makeMesh('prop_juice_bottle_a', bottleGeo, matJuice);
    bottleA.position.set(L.innerW * 0.18, shelfYs[1] + 0.006 * S, shelfZ - 0.03 * S);
    const bottleB = makeMesh('prop_juice_bottle_b', bottleGeo, matAccent);
    bottleB.position.set(L.innerW * 0.30, shelfYs[1] + 0.006 * S, shelfZ + 0.03 * S);
    animGroup.add(bottleA, bottleB);
    bottleGeo.dispose();

    const bowlGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.095 * S, 0.068 * S], [0.082 * S, 0.072 * S], [0.045 * S, 0.014 * S], [0, 0.014 * S]], 14);
    const fruitBowl = makeMesh('prop_fruit_bowl', bowlGeo, matInterior);
    fruitBowl.position.set(-L.innerW * 0.04, shelfYs[0] + 0.006 * S, shelfZ);
    const appleA = makeMesh('prop_apple_a', new THREE.SphereGeometry(0.036 * S, 10, 8), matProduce);
    appleA.position.set(-L.innerW * 0.04 - 0.028 * S, shelfYs[0] + 0.052 * S, shelfZ + 0.012 * S);
    const appleB = makeMesh('prop_apple_b', new THREE.SphereGeometry(0.034 * S, 10, 8), matAccent);
    appleB.position.set(-L.innerW * 0.04 + 0.026 * S, shelfYs[0] + 0.050 * S, shelfZ - 0.010 * S);
    animGroup.add(fruitBowl, appleA, appleB);
    bowlGeo.dispose();

    // 4. Back-3/4 Mechanical Detail (condenser coils, compressor bay, power cord block)
    const rearBayH = L.freezerH * 0.78;
    const rearBay = markNamedPart(makeMesh('fridge_rear_service_bay', makeRecessedPanel(L.cabW - 0.16 * S, rearBayH, 0.055 * S, 0.022 * S, 0.038 * S, 0.006 * S, { upAxis: '-z' }), matDarkMetal));
    rearBay.position.set(0, L.freezerY, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearBay);

    const compGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.092 * S, 0.09 * S], [0.076 * S, 0.16 * S], [0, 0.175 * S]], 12);
    const compressor = makeMesh('fridge_rear_compressor', compGeo, matTrim);
    compressor.position.set(-0.12 * S, L.freezerY - rearBayH * 0.34, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(compressor);
    compGeo.dispose();

    const coilPipe = makeMesh('fridge_rear_copper_pipe', makeTaperedTube([
        [-0.04 * S, L.freezerY - 0.02 * S, -L.cabD * 0.5 - 0.012 * S],
        [0.10 * S, L.freezerY + 0.04 * S, -L.cabD * 0.5 - 0.026 * S],
        [0.18 * S, L.freezerY + 0.16 * S, -L.cabD * 0.5 - 0.012 * S]
    ], 0.011 * S, 12, 8), matBrass);
    animGroup.add(coilPipe);

    const gridW = L.cabW * 0.68;
    const gridBotY = L.dividerY + 0.08 * S;
    const gridTopY = L.cabH - 0.14 * S;
    const gridZ = -L.cabD * 0.5 - 0.022 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`fridge_condenser_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * gridW * 0.5, gridBotY, gridZ], [sgn * gridW * 0.5, gridTopY, gridZ], 0.010 * S, matDarkMetal, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween(`fridge_condenser_standoff_top_${sgn > 0 ? 'l' : 'r'}`, [sgn * gridW * 0.5, gridTopY - 0.04 * S, -L.cabD * 0.5 + 0.01 * S], [sgn * gridW * 0.5, gridTopY - 0.04 * S, gridZ], 0.008 * S, matDarkMetal, { parent: animGroup });
        makeStrutBetween(`fridge_condenser_standoff_bot_${sgn > 0 ? 'l' : 'r'}`, [sgn * gridW * 0.5, gridBotY + 0.04 * S, -L.cabD * 0.5 + 0.01 * S], [sgn * gridW * 0.5, gridBotY + 0.04 * S, gridZ], 0.008 * S, matDarkMetal, { parent: animGroup });
    }
    const finCount = 8;
    for (let i = 0; i < finCount; i++) {
        const fy = gridBotY + (gridTopY - gridBotY) * (i / (finCount - 1));
        makeStrutBetween(`fridge_condenser_fin_${i + 1}`, [-gridW * 0.5, fy, gridZ], [gridW * 0.5, fy, gridZ], 0.006 * S, matDarkMetal, { parent: animGroup, embed: 0.006 * S });
    }

    const cordBlock = makeMesh('fridge_rear_cord_block', makeRoundedBox(0.08 * S, 0.06 * S, 0.032 * S, 0.008 * S, 1, 2.4), matTrim);
    cordBlock.position.set(L.cabW * 0.24, L.freezerY - 0.04 * S, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(cordBlock);

    // 5. Articulated Upper Fridge Door (hinged on -X viewer-left, swings outward with -Y rotation)
    const hingeX = -L.cabW * 0.5 + 0.008 * S;
    const hingeZ = L.cabD * 0.5 + 0.006 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.fridgeY, hingeZ], {
        role: 'fridge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const openAngleRad = -openAmount * (Math.PI * 0.52);
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAngleRad, 0] });

    // Chrome top & middle hinge brackets anchoring door to cabinet
    const topHingeCap = makeMesh('fridge_top_hinge_cap', makeRoundedBox(0.072 * S, 0.032 * S, 0.088 * S, 0.008 * S, 2, 2.4), matChrome);
    topHingeCap.position.set(hingeX + 0.024 * S, L.cabH + 0.012 * S, L.cabD * 0.5 - 0.014 * S);
    const midHingePlate = makeMesh('fridge_mid_hinge_plate', makeRoundedBox(0.068 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.4), matChrome);
    midHingePlate.position.set(hingeX + 0.022 * S, L.dividerY, L.cabD * 0.5 - 0.004 * S);
    animGroup.add(topHingeCap, midHingePlate);

    const doorSlab = markNamedPart(makeMesh('fridge_upper_door', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.fridgeDoorH, L.doorThick, 0.028 * S, 2, L.smooth)), matBody));
    doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
    const doorGasket = makeMesh('fridge_door_gasket', makeRoundedBox(L.doorW - 0.036 * S, L.fridgeDoorH - 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
    doorGasket.position.set(L.doorW * 0.5, 0, -0.004 * S);
    doorOff.add(doorSlab, doorGasket);

    // Chunky retro chrome vertical handle on the right edge (+X) of the upper door
    const handleX = L.doorW - 0.062 * S;
    const handleH = L.fridgeDoorH * 0.34;
    const handleY = -L.fridgeDoorH * 0.10;
    const handleZ = L.doorThick + 0.044 * S;
    const handleBar = markNamedPart(makeMesh('fridge_upper_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, handleH, 0.028 * S, 0.010 * S, 2, 2.4)), matChrome));
    handleBar.position.set(handleX, handleY, handleZ);
    doorOff.add(handleBar);
    for (const sy of [-1, 1]) {
        const postY = handleY + sy * (handleH * 0.36);
        makeStrutBetween(`fridge_upper_handle_post_${sy > 0 ? 'top' : 'bot'}`, [handleX, postY, L.doorThick - 0.008 * S], [handleX, postY, handleZ], 0.012 * S, matChrome, { parent: doorOff });
    }

    // Interior door bins (clear acrylic, sized to clear main interior shelves when closed)
    const binW = L.innerW - 0.05 * S;
    const binD = 0.082 * S;
    const binH = 0.088 * S;
    for (let i = 0; i < 2; i++) {
        const by = -L.fridgeDoorH * 0.22 + i * (L.fridgeDoorH * 0.38);
        const doorBin = makeMesh(`fridge_door_bin_${i + 1}`, makeRecessedPanel(binW, binH, binD, 0.010 * S, binH * 0.78, 0.005 * S, { upAxis: '+y' }), matGlass, false);
        doorBin.position.set(L.doorW * 0.5, by, -binD * 0.5 - 0.004 * S);
        doorOff.add(doorBin);
    }

    // Conditional Structure Feature: Recessed Water & Ice Dispenser vs Classic Retro Badge & Memos
    if (hasDispenser) {
        const dispW = L.doorW * 0.36;
        const dispH = L.fridgeDoorH * 0.34;
        const dispD = 0.048 * S;
        const dispX = L.doorW * 0.44;
        const dispY = L.fridgeDoorH * 0.04;
        const dispBay = markNamedPart(makeMesh('fridge_dispenser_bay', makeRecessedPanel(dispW, dispH, dispD, 0.022 * S, 0.034 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
        dispBay.position.set(dispX, dispY, L.doorThick + dispD * 0.5 - 0.012 * S);

        const dispPad = makeMesh('fridge_dispenser_paddle', makeRoundedBox(dispW * 0.46, dispH * 0.36, 0.016 * S, 0.005 * S, 1, 2.4), matChrome);
        dispPad.position.set(dispX, dispY - dispH * 0.06, L.doorThick + 0.008 * S);

        const dispGrate = makeMesh('fridge_dispenser_grate', makeRoundedBox(dispW - 0.046 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4), matChrome);
        dispGrate.position.set(dispX, dispY - dispH * 0.5 + 0.028 * S, L.doorThick + 0.014 * S);

        const dispSpout = makeMesh('fridge_dispenser_spout', makeRoundedBox(0.028 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        dispSpout.position.set(dispX, dispY + dispH * 0.24, L.doorThick + 0.014 * S);

        const dispLed = makeMesh('fridge_dispenser_led', makeRoundedBox(dispW * 0.56, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4), matLed, false);
        dispLed.position.set(dispX, dispY + dispH * 0.36, L.doorThick + 0.016 * S);

        const uiPanel = makeMesh('fridge_ui_panel', makeRoundedBox(dispW, 0.115 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
        uiPanel.position.set(dispX, dispY + dispH * 0.5 + 0.068 * S, L.doorThick + 0.006 * S);
        doorOff.add(dispBay, dispPad, dispGrate, dispSpout, dispLed, uiPanel);

        mountSurfaceDecal('fridge_ui_decal', uiPanel, matDisplayDecal, [dispW * 0.88, 0.092 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });
    } else {
        const badgePlate = markNamedPart(makeMesh('fridge_retro_badge', makeRoundedBox(L.doorW * 0.44, 0.088 * S, 0.016 * S, 0.008 * S, 2, 2.4), matChrome));
        badgePlate.position.set(L.doorW * 0.46, L.fridgeDoorH * 0.28, L.doorThick + 0.006 * S);
        const memoCard = makeMesh('fridge_memo_note', makeRoundedBox(0.145 * S, 0.145 * S, 0.006 * S, 0.002 * S, 1, 2.5), matMilk);
        memoCard.position.set(L.doorW * 0.34, L.fridgeDoorH * 0.02, L.doorThick + 0.005 * S);
        memoCard.rotation.z = 0.06;
        const magGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.012 * S, 10);
        magGeo.rotateX(Math.PI * 0.5);
        const magnetPin = makeMesh('fridge_magnet_pin', magGeo, matAccent);
        magnetPin.position.set(L.doorW * 0.34, L.fridgeDoorH * 0.02 + 0.055 * S, L.doorThick + 0.012 * S);
        const magnetExtra = makeMesh('fridge_magnet_extra', magGeo, matProduce);
        magnetExtra.position.set(L.doorW * 0.58, -L.fridgeDoorH * 0.08, L.doorThick + 0.009 * S);
        doorOff.add(badgePlate, memoCard, magnetPin, magnetExtra);
        magGeo.dispose();

        mountSurfaceDecal('fridge_badge_decal', badgePlate, matBadgeDecal, [L.doorW * 0.40, 0.072 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });
        mountSurfaceDecal('fridge_memo_decal', memoCard, matMemoDecal, [0.132 * S, 0.132 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });
    }

    // 6. Articulated Lower Pull-Out Freezer Drawer (prismatic_slide along +Z)
    const freezerSlideRatio = openAmount * 0.75;
    const freezerPivot = markNamedPart(mountPivotAtLocal('drawer_freezer_pivot', animGroup, [0, L.freezerY, L.cabD * 0.5 + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: freezerSlideRatio
    }));
    const freezerOff = makeOffsetGroup(freezerPivot, 'drawer_freezer_offset', { pos: [0, 0, freezerSlideRatio * L.drawerStroke] });

    const freezerFront = markNamedPart(makeMesh('fridge_freezer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.freezerDoorH, L.doorThick, 0.028 * S, 2, L.smooth)), matBody));
    freezerFront.position.set(0, 0, L.doorThick * 0.5);
    const freezerGasket = makeMesh('fridge_freezer_gasket', makeRoundedBox(L.doorW - 0.036 * S, L.freezerDoorH - 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
    freezerGasket.position.set(0, 0, -0.004 * S);
    const freezerBin = markNamedPart(makeMesh('fridge_freezer_bin', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }), matInterior));
    freezerBin.position.set(0, -0.008 * S, -L.drawerD * 0.5 - 0.008 * S);
    freezerOff.add(freezerFront, freezerGasket, freezerBin);

    // Freezer horizontal chrome handle bar + twin standoffs
    const fHandleW = L.doorW * 0.48;
    const fHandleY = L.freezerDoorH * 0.28;
    const fHandleZ = L.doorThick + 0.044 * S;
    const fHandleBar = markNamedPart(makeMesh('fridge_freezer_handle', bakeConvexEdgeHighlight(makeRoundedBox(fHandleW, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.4)), matChrome));
    fHandleBar.position.set(0, fHandleY, fHandleZ);
    freezerOff.add(fHandleBar);
    for (const sx of [-1, 1]) {
        const px = sx * (fHandleW * 0.36);
        makeStrutBetween(`fridge_freezer_handle_post_${sx > 0 ? 'l' : 'r'}`, [px, fHandleY, L.doorThick - 0.008 * S], [px, fHandleY, fHandleZ], 0.012 * S, matChrome, { parent: freezerOff });
        const rail = makeMesh(`fridge_freezer_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.024 * S, L.drawerD * 0.86, 0.004 * S, 1, 2.5), matChrome);
        rail.position.set(sx * (L.drawerW * 0.5 + 0.008 * S), -0.010 * S, -L.drawerD * 0.5 - 0.008 * S);
        freezerOff.add(rail);
    }

    // Frozen goods inside the pull-out freezer bin
    const iceBoxA = makeMesh('prop_frozen_box_a', makeRoundedBox(0.18 * S, 0.095 * S, 0.22 * S, 0.012 * S, 2, 2.4), matAccent);
    iceBoxA.position.set(-L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.44);
    const iceTray = makeMesh('prop_ice_cube_tray', makeRoundedBox(0.20 * S, 0.042 * S, 0.11 * S, 0.008 * S, 1, 2.4), matGlass, false);
    iceTray.position.set(L.drawerW * 0.18, -L.drawerH * 0.24, -L.drawerD * 0.38);
    freezerOff.add(iceBoxA, iceTray);

    // 7. Standard Sockets & Colliders
    addSocket('top_stack', animGroup, [0, L.cabH + 0.015 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, shelfYs[2] + 0.012 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', freezerOff, [0, -L.drawerH * 0.08, -L.drawerD * 0.52], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([fridgeCavity, freezerCavity, crownCap], { name: 'col_fridge_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([doorSlab], { name: 'col_fridge_door', type: 'box', parentNode: doorOff, layer: 'prop' });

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