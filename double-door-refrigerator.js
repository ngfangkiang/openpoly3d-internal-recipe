// Asset: double_door_refrigerator | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (French double doors + bottom freezer slide)
// Features: Recessed chiller & freezer bays, interior glass shelves, ice/water dispenser, rear condenser coils

export const meta = {
    id: 'double_door_refrigerator',
    name: 'Double Door Refrigerator',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_appliance', 'openable_double_door', 'openable_drawer', 'ice_dispenser', 'surface_placement'],
    sceneTags: ['refrigerator', 'fridge', 'kitchen', 'appliance', 'interior', 'double_door', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_inox', options: ['brushed_inox', 'retro_mint', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.80, max: 1.06, step: 0.06 },
        hasDispenser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Inox French Door', values: { colorway: 'brushed_inox', accentColor: '', widthSpan: 0.92, hasDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Retro Mint', values: { colorway: 'retro_mint', accentColor: '', widthSpan: 0.80, hasDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Obsidian Open', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.06, hasDispenser: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Snack Glow', values: { colorway: 'brushed_inox', accentColor: '#00E5FF', widthSpan: 0.98, hasDispenser: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mint Classic', values: { colorway: 'retro_mint', accentColor: '#FF9E2C', widthSpan: 0.86, hasDispenser: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_island_counter', 'espresso_coffee_machine', 'dining_table_set', 'retro_microwave_oven'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_inox', 'retro_mint', 'matte_obsidian'], 'brushed_inox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.80, 1.06, 0.92);
    const hasDispenser = options.hasDispenser !== undefined ? Boolean(options.hasDispenser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDispenser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brushed_inox: {
            door: '#C4CCD4', side: '#4A525D', handle: '#DDE4EC', trim: '#7A8490',
            inner: '#F2F6FA', rubber: '#262A30', glow: '#00E5FF', magnetA: '#C93B4B', magnetB: '#FF9E2C',
            doorRough: 0.28, doorMetal: 0.54, doorHdrMetal: 0.88
        },
        retro_mint: {
            door: '#86D4C2', side: '#6BB8A6', handle: '#D8DDE4', trim: '#D4A24C',
            inner: '#FFF9EE', rubber: '#333840', glow: '#FFF2A6', magnetA: '#FF6F61', magnetB: '#2F6FD6',
            doorRough: 0.34, doorMetal: 0.08, doorHdrMetal: 0.14
        },
        matte_obsidian: {
            door: '#2C313A', side: '#1E2228', handle: '#B8C4D0', trim: '#525964',
            inner: '#EDF2F7', rubber: '#181B20', glow: '#00E5FF', magnetA: '#D4A24C', magnetB: '#3B8C5A',
            doorRough: 0.50, doorMetal: 0.22, doorHdrMetal: 0.45
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_inox;
    const glowHex = resolveHex(accentColor, pal.glow);

    const fridgeW = widthSpan * S;
    const fridgeH = 1.82 * S;
    const bodyD = 0.68 * S;
    const plinthH = 0.085 * S;
    const freezerH = 0.54 * S;
    const dividerH = 0.032 * S;
    const upperH = fridgeH - plinthH - freezerH - dividerH;
    const wallT = 0.048 * S;
    const doorD = 0.082 * S;
    const doorGap = 0.012 * S;
    const doorW = (fridgeW - doorGap) * 0.5;
    const freezerCenterY = plinthH + freezerH * 0.5;
    const dividerY = plinthH + freezerH + dividerH * 0.5;
    const upperBotY = plinthH + freezerH + dividerH;
    const upperCenterY = upperBotY + upperH * 0.5;
    const drawerStroke = 0.38 * S;
    const drawerD = bodyD - 0.12 * S;
    const drawerInnerW = fridgeW - wallT * 2 - 0.024 * S;
    const drawerInnerH = freezerH - wallT * 2 - 0.024 * S;
    const innerW = fridgeW - wallT * 2;
    const innerD = bodyD - 0.085 * S;
    const shelf1Y = upperBotY + upperH * 0.28;
    const shelf2Y = upperBotY + upperH * 0.54;
    const shelf3Y = upperBotY + upperH * 0.78;
    const openAngleRad = openAmount * (102 * Math.PI / 180);

    const L = strictLayout({
        S, fridgeW, fridgeH, bodyD, plinthH, freezerH, dividerH, upperH, wallT,
        doorD, doorGap, doorW, freezerCenterY, dividerY, upperBotY, upperCenterY,
        drawerStroke, drawerD, drawerInnerW, drawerInnerH, innerW, innerD,
        shelf1Y, shelf2Y, shelf3Y, openAngleRad,
        smooth: roleProfile.smoothness || 2.4,
        rFoot: 0.028 * S, rHandle: 0.014 * S, rBottle: 0.036 * S, rCoil: 0.008 * S
    });

    const matDoor = makeMat('mat_fridge_door', 'primary_surface', {
        color: pal.door, roughness: pal.doorRough, metalness: pal.doorMetal,
        hdrMetalness: pal.doorHdrMetal, microKind: 'metal', aoMode: 'cool'
    });
    const matSide = makeMat('mat_fridge_side', 'secondary_trim', {
        color: pal.side, roughness: 0.58, metalness: 0.24, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matHandle = makeMat('mat_fridge_handle', 'metal_hardware', {
        color: pal.handle, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_fridge_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matInner = makeMat('mat_fridge_inner', 'primary_surface', {
        color: pal.inner, roughness: 0.38, metalness: 0.02, aoMode: 'cool'
    });
    const matRubber = makeMat('mat_fridge_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
        color: '#BFE8FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matMagnetA = makeMat('mat_fridge_magnet_a', 'cloth_accent', {
        color: pal.magnetA, roughness: 0.44, metalness: 0.04
    });
    const matMagnetB = makeMat('mat_fridge_magnet_b', 'cloth_accent', {
        color: pal.magnetB, roughness: 0.44, metalness: 0.04
    });
    const matCarton = makeMat('mat_fridge_carton', 'secondary_trim', {
        color: '#2F6FD6', roughness: 0.68, metalness: 0.02
    });

    const matDisplayDecal = makeCanvasDecal('mat_fridge_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0F1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3B4D';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('3°C  |  -18°C', w * 0.5, h * 0.42, w - 40);
        ctx.fillStyle = '#9BB8D3';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('ICE  •  CRUSHED  •  WATER', w * 0.5, h * 0.78, w - 44);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matNoteDecal = makeCanvasDecal('mat_fridge_note', (ctx, w, h) => {
        ctx.fillStyle = '#FFF099';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6D273';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#3B3228';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('GROCERIES:', 20, 74, w - 40);
        ctx.font = '24px sans-serif';
        ctx.fillText('- Fresh Milk', 22, 118, w - 44);
        ctx.fillText('- Strawberries', 22, 156, w - 44);
        ctx.fillText('- Ice Cubes', 22, 194, w - 44);
        ctx.fillText('- Oat Latte', 22, 232, w - 44);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_inox;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fridge_door) {
            matByName.mat_fridge_door.color.set(p.door);
            setBasePbr(matByName.mat_fridge_door, { roughness: p.doorRough, metalness: p.doorMetal, hdrMetalness: p.doorHdrMetal });
        }
        if (matByName.mat_fridge_side) matByName.mat_fridge_side.color.set(p.side);
        if (matByName.mat_fridge_handle) matByName.mat_fridge_handle.color.set(p.handle);
        if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
        if (matByName.mat_fridge_inner) matByName.mat_fridge_inner.color.set(p.inner);
        if (matByName.mat_fridge_rubber) matByName.mat_fridge_rubber.color.set(p.rubber);
        if (matByName.mat_fridge_magnet_a) matByName.mat_fridge_magnet_a.color.set(p.magnetA);
        if (matByName.mat_fridge_magnet_b) matByName.mat_fridge_magnet_b.color.set(p.magnetB);
        if (matByName.mat_fridge_glow) {
            matByName.mat_fridge_glow.color.set(g);
            setDayEmissive(matByName.mat_fridge_glow, g, 0.32);
            setNightEmissive(matByName.mat_fridge_glow, g, 1.60);
        }
        if (matByName.mat_fridge_oled) {
            setDayEmissive(matByName.mat_fridge_oled, g, 0.35);
            setNightEmissive(matByName.mat_fridge_oled, g, 1.35);
        }
    });

    // ---- 1. Base Plinth, Toe-Kick Grille & Leveling Feet ----
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`fridge_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.fridgeW * 0.5 - 0.075 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('fridge_base_plinth', makeRoundedBox(L.fridgeW - 0.024 * S, L.plinthH - 0.016 * S, L.bodyD - 0.024 * S, 0.012 * S, 2, L.smooth), matRubber));
    plinth.position.set(0, 0.016 * S + (L.plinthH - 0.016 * S) * 0.5, 0);
    animGroup.add(plinth);

    for (let i = 0; i < 3; i++) {
        const ventSlat = makeMesh(`fridge_toe_vent_${i + 1}`, makeRoundedBox(L.fridgeW * 0.72, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.5), matTrim);
        ventSlat.position.set(0, 0.032 * S + i * 0.018 * S, L.bodyD * 0.5 - 0.008 * S);
        animGroup.add(ventSlat);
    }

    // ---- 2. Main Cabinet Shells (True Recessed Front Cavities) ----
    const lowerShell = markNamedPart(makeMesh('fridge_lower_cabinet', makeRecessedPanel(L.fridgeW, L.freezerH, L.bodyD, L.wallT, L.bodyD - 0.08 * S, 0.014 * S, { upAxis: '+z' }), matSide));
    lowerShell.position.set(0, L.freezerCenterY, 0);
    animGroup.add(lowerShell);

    const midDivider = makeMesh('fridge_mid_divider', makeRoundedBox(L.fridgeW - 0.008 * S, L.dividerH, L.bodyD - 0.008 * S, 0.008 * S, 2, L.smooth), matTrim);
    midDivider.position.set(0, L.dividerY, 0);
    animGroup.add(midDivider);

    const upperShell = markNamedPart(makeMesh('fridge_upper_cabinet', makeRecessedPanel(L.fridgeW, L.upperH, L.bodyD, L.wallT, L.innerD, 0.016 * S, { upAxis: '+z' }), matSide));
    upperShell.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperShell);

    const topCrown = makeMesh('fridge_top_crown', makeRoundedBox(L.fridgeW - 0.016 * S, 0.018 * S, L.bodyD - 0.016 * S, 0.008 * S, 2, L.smooth), matDoor);
    topCrown.position.set(0, L.fridgeH - 0.006 * S, 0);
    animGroup.add(topCrown);

    // ---- 3. Upper Chiller Interior (Liner, LED Strip, Glass Shelves, Crispers & Props) ----
    const backLinerZ = L.bodyD * 0.5 - L.innerD + 0.010 * S;
    const backLiner = makeMesh('fridge_inner_back_liner', makeRoundedBox(L.innerW - 0.016 * S, L.upperH - L.wallT * 2 - 0.016 * S, 0.014 * S, 0.006 * S, 1, 2.5), matInner);
    backLiner.position.set(0, L.upperCenterY, backLinerZ);
    animGroup.add(backLiner);

    const innerLedBar = markNamedPart(makeMesh('fridge_interior_led', makeRoundedBox(L.innerW * 0.68, 0.016 * S, 0.042 * S, 0.006 * S, 1, 2.5), matGlow, false));
    innerLedBar.position.set(0, L.upperBotY + L.upperH - L.wallT - 0.016 * S, 0.04 * S);
    animGroup.add(innerLedBar);

    const shelfD = L.innerD - 0.10 * S;
    const shelfZ = backLinerZ + shelfD * 0.5 + 0.014 * S;
    for (const [idx, sy] of [L.shelf1Y, L.shelf2Y, L.shelf3Y].entries()) {
        const glassShelf = markNamedPart(makeMesh(`fridge_glass_shelf_${idx + 1}`, makeRoundedBox(L.innerW - 0.024 * S, 0.012 * S, shelfD, 0.004 * S, 1, 2.5), matGlass));
        glassShelf.position.set(0, sy, shelfZ);
        const frontTrim = makeMesh(`fridge_shelf_trim_${idx + 1}`, makeRoundedBox(L.innerW - 0.020 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6), matHandle);
        frontTrim.position.set(0, sy, shelfZ + shelfD * 0.5 + 0.004 * S);
        animGroup.add(glassShelf, frontTrim);
    }

    const crisperH = (L.shelf1Y - (L.upperBotY + L.wallT)) * 0.78;
    const crisperW = (L.innerW - 0.056 * S) * 0.5;
    const crisperY = L.upperBotY + L.wallT + crisperH * 0.5 + 0.008 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bin = makeMesh(`fridge_crisper_bin_${tag}`, makeRecessedPanel(crisperW, crisperH, shelfD * 0.88, 0.014 * S, crisperH * 0.75, 0.005 * S, { upAxis: '+y' }), matGlass);
        bin.position.set(sgn * (crisperW * 0.5 + 0.010 * S), crisperY, shelfZ);
        const pull = makeMesh(`fridge_crisper_pull_${tag}`, makeRoundedBox(crisperW * 0.42, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matInner);
        pull.position.set(sgn * (crisperW * 0.5 + 0.010 * S), crisperY + crisperH * 0.25, shelfZ + shelfD * 0.44 + 0.008 * S);
        animGroup.add(bin, pull);
    }

    // Stylized interior beverage props
    const carton = makeMesh('fridge_milk_carton', makeRoundedBox(0.085 * S, 0.19 * S, 0.085 * S, 0.008 * S, 1, 2.4), matCarton);
    carton.position.set(-L.innerW * 0.24, L.shelf2Y + 0.006 * S + 0.095 * S, shelfZ + 0.04 * S);
    const bottleGeo = makeLatheProfile([[0, 0], [L.rBottle, 0], [L.rBottle, 0.13 * S], [L.rBottle * 0.42, 0.175 * S], [L.rBottle * 0.42, 0.20 * S], [0, 0.20 * S]], 10);
    const bottleA = makeMesh('fridge_juice_bottle_a', bottleGeo, matMagnetB);
    bottleA.position.set(L.innerW * 0.18, L.shelf2Y + 0.006 * S, shelfZ - 0.02 * S);
    const bottleB = makeMesh('fridge_juice_bottle_b', bottleGeo, matMagnetA);
    bottleB.position.set(L.innerW * 0.28, L.shelf1Y + 0.006 * S, shelfZ + 0.05 * S);
    animGroup.add(carton, bottleA, bottleB);
    bottleGeo.dispose();

    // ---- 4. Articulated French Double Doors (Zeroed Rest Pose) ----
    const buildUpperDoor = (side) => {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        const hingeX = sgn * (L.fridgeW * 0.5 - 0.016 * S);
        const hingeZ = L.bodyD * 0.5;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.upperCenterY, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 115] : [-115, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * L.openAngleRad, 0] });

        const slabX = -sgn * (L.doorW * 0.5 - 0.016 * S);
        const slabZ = L.doorD * 0.5 + 0.008 * S;
        const slab = markNamedPart(makeMesh(`fridge_door_slab_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.upperH - 0.010 * S, L.doorD, 0.018 * S, 2, L.smooth)), matDoor));
        slab.position.set(slabX, 0, slabZ);
        doorOff.add(slab);

        const gasket = makeMesh(`fridge_door_gasket_${side}`, makeRoundedBox(L.doorW - 0.022 * S, L.upperH - 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.5), matRubber);
        gasket.position.set(slabX, 0, 0.004 * S);
        doorOff.add(gasket);

        // Exposed top & bottom hinge caps bridging cabinet to door
        for (const hy of [L.upperH * 0.5 - 0.012 * S, -L.upperH * 0.5 + 0.012 * S]) {
            const cap = makeMesh(`fridge_hinge_cap_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.056 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5), matTrim);
            cap.position.set(-sgn * 0.012 * S, hy, 0.012 * S);
            doorOff.add(cap);
        }

        // Chunky vertical tubular bar handle near center seam
        const handleX = -sgn * (L.doorW - 0.062 * S);
        const handleH = L.upperH * 0.56;
        const handleZ = L.doorD + 0.044 * S;
        const bar = markNamedPart(makeMesh(`fridge_door_handle_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rHandle * 1.9, handleH, L.rHandle * 1.9, L.rHandle * 0.75, 2, 2.4)), matHandle));
        bar.position.set(handleX, -0.04 * S, handleZ);
        doorOff.add(bar);

        for (const sy of [-handleH * 0.36, handleH * 0.36]) {
            const standoff = makeMesh(`fridge_handle_standoff_${side}_${sy > 0 ? 'u' : 'd'}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5), matTrim);
            standoff.position.set(handleX, -0.04 * S + sy, L.doorD + 0.020 * S);
            doorOff.add(standoff);
        }

        // Inner door bottle balconies
        const rackW = L.doorW - 0.08 * S;
        for (const [rIdx, ry] of [-L.upperH * 0.26, L.upperH * 0.08].entries()) {
            const rackBase = makeMesh(`fridge_door_rack_${side}_${rIdx + 1}`, makeRoundedBox(rackW, 0.016 * S, 0.095 * S, 0.005 * S, 1, 2.5), matInner);
            rackBase.position.set(slabX, ry, -0.045 * S);
            const rackRail = makeMesh(`fridge_door_rail_${side}_${rIdx + 1}`, makeRoundedBox(rackW, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass);
            rackRail.position.set(slabX, ry + 0.032 * S, -0.088 * S);
            doorOff.add(rackBase, rackRail);
        }

        return { doorPivot, doorOff, slab, slabX, slabZ };
    };

    const leftDoor = buildUpperDoor('l');
    const rightDoor = buildUpperDoor('r');

    // ---- 5. Ice & Water Dispenser Bay + OLED Display (Viewer-Left / Right Door) ----
    if (hasDispenser) {
        const dispW = L.doorW * 0.56;
        const dispH = 0.34 * S;
        const dispD = 0.034 * S;
        const dispX = rightDoor.slabX - 0.012 * S;
        const dispY = 0.02 * S;
        const doorFrontZ = rightDoor.slabZ + L.doorD * 0.5;

        const dispBay = markNamedPart(makeMesh('fridge_dispenser_bay', makeRecessedPanel(dispW, dispH, dispD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matRubber));
        dispBay.position.set(dispX, dispY, doorFrontZ + dispD * 0.5 - 0.002 * S);
        rightDoor.doorOff.add(dispBay);

        const dispNozzle = makeMesh('fridge_dispenser_nozzle', makeRoundedBox(0.038 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, 2.5), matHandle);
        dispNozzle.position.set(dispX, dispY + dispH * 0.28, doorFrontZ + 0.022 * S);
        const dispPaddle = makeMesh('fridge_dispenser_paddle', makeRoundedBox(dispW * 0.38, dispH * 0.42, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
        dispPaddle.position.set(dispX, dispY - 0.02 * S, doorFrontZ + 0.019 * S);
        const dispTray = makeMesh('fridge_dispenser_tray', makeRoundedBox(dispW - 0.036 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5), matHandle);
        dispTray.position.set(dispX, dispY - dispH * 0.42, doorFrontZ + 0.028 * S);
        const dispLed = makeMesh('fridge_dispenser_led', makeRoundedBox(dispW * 0.52, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        dispLed.position.set(dispX, dispY + dispH * 0.38, doorFrontZ + 0.026 * S);
        rightDoor.doorOff.add(dispNozzle, dispPaddle, dispTray, dispLed);

        const oledPlate = markNamedPart(makeMesh('fridge_oled_bezel', makeRoundedBox(dispW, 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.5), matRubber));
        oledPlate.position.set(dispX, dispY + dispH * 0.5 + 0.068 * S, doorFrontZ + 0.007 * S);
        rightDoor.doorOff.add(oledPlate);
        mountSurfaceDecal('fridge_oled_screen', oledPlate, matDisplayDecal, [dispW * 0.88, 0.088 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: rightDoor.doorOff
        });
    }

    // ---- 6. Hero Asymmetry: Brand Badge, Fridge Magnets & Sticky Note (Viewer-Right / Left Door) ----
    const badge = makeMesh('fridge_brand_badge', makeRoundedBox(0.11 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.5), matHandle);
    badge.position.set(leftDoor.slabX + 0.04 * S, L.upperH * 0.38, leftDoor.slabZ + L.doorD * 0.5 + 0.005 * S);
    const noteCard = makeMesh('fridge_sticky_note', makeRoundedBox(0.115 * S, 0.115 * S, 0.006 * S, 0.002 * S, 1, 2.5), matInner);
    noteCard.position.set(leftDoor.slabX - 0.03 * S, L.upperH * 0.16, leftDoor.slabZ + L.doorD * 0.5 + 0.004 * S);
    noteCard.rotation.z = -0.06;
    const magnetA = makeMesh('fridge_magnet_pin_a', makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.010 * S, 2, 2.2), matMagnetA);
    magnetA.position.set(leftDoor.slabX - 0.03 * S, L.upperH * 0.16 + 0.044 * S, leftDoor.slabZ + L.doorD * 0.5 + 0.010 * S);
    const magnetB = makeMesh('fridge_magnet_pin_b', makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.012 * S, 2, 2.2), matMagnetB);
    magnetB.position.set(leftDoor.slabX + 0.07 * S, L.upperH * 0.06, leftDoor.slabZ + L.doorD * 0.5 + 0.008 * S);
    leftDoor.doorOff.add(badge, noteCard, magnetA, magnetB);
    mountSurfaceDecal('fridge_note_decal', noteCard, matNoteDecal, [0.106 * S, 0.106 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: leftDoor.doorOff
    });

    // ---- 7. Articulated Bottom Freezer Drawer (Prismatic Slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_freezer_pivot', animGroup, [0, L.freezerCenterY, L.bodyD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.85
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_freezer_offset', { pos: [0, 0, openAmount * 0.85 * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('fridge_freezer_basket', makeRecessedPanel(L.drawerInnerW, L.drawerInnerH, L.drawerD, 0.020 * S, L.drawerInnerH * 0.78, 0.006 * S, { upAxis: '+y' }), matInner));
    drawerBox.position.set(0, -0.010 * S, -L.drawerD * 0.5);
    const freezerFront = markNamedPart(makeMesh('fridge_freezer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.fridgeW, L.freezerH - 0.010 * S, L.doorD, 0.018 * S, 2, L.smooth)), matDoor));
    freezerFront.position.set(0, 0, L.doorD * 0.5 + 0.008 * S);
    const freezerGasket = makeMesh('fridge_freezer_gasket', makeRoundedBox(L.fridgeW - 0.024 * S, L.freezerH - 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.5), matRubber);
    freezerGasket.position.set(0, 0, 0.004 * S);
    const freezerHandle = markNamedPart(makeMesh('fridge_freezer_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.fridgeW * 0.68, L.rHandle * 1.9, L.rHandle * 1.9, L.rHandle * 0.75, 2, 2.4)), matHandle));
    freezerHandle.position.set(0, L.freezerH * 0.30, L.doorD + 0.044 * S);
    drawerOff.add(drawerBox, freezerFront, freezerGasket, freezerHandle);

    for (const sx of [-1, 1]) {
        const fStandoff = makeMesh(`fridge_freezer_standoff_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5), matTrim);
        fStandoff.position.set(sx * L.fridgeW * 0.24, L.freezerH * 0.30, L.doorD + 0.020 * S);
        const rail = makeMesh(`fridge_freezer_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.028 * S, L.drawerD * 0.92, 0.004 * S, 1, 2.5), matTrim);
        rail.position.set(sx * (L.drawerInnerW * 0.5 + 0.006 * S), -0.010 * S, -L.drawerD * 0.5);
        drawerOff.add(fStandoff, rail);
    }

    const iceBin = makeMesh('fridge_freezer_ice_bin', makeRoundedBox(L.drawerInnerW * 0.34, L.drawerInnerH * 0.52, L.drawerD * 0.42, 0.010 * S, 1, 2.5), matGlass);
    iceBin.position.set(-L.drawerInnerW * 0.24, -0.04 * S, -L.drawerD * 0.52);
    drawerOff.add(iceBin);

    // ---- 8. Back 3/4 Mechanical Detail (Condenser Coils, Compressor Bay & Power Cord) ----
    const backZ = -L.bodyD * 0.5;
    const compPanel = markNamedPart(makeMesh('fridge_rear_compressor_bay', makeRecessedPanel(L.fridgeW * 0.78, L.freezerH * 0.76, 0.032 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matRubber));
    compPanel.position.set(0, L.freezerCenterY, backZ - 0.014 * S);
    animGroup.add(compPanel);

    const coilTopY = L.fridgeH - 0.16 * S;
    const coilBotY = L.upperBotY + 0.08 * S;
    const coilSpanW = L.fridgeW * 0.68;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`fridge_coil_rail_${sx > 0 ? 'l' : 'r'}`, [sx * coilSpanW * 0.5, coilBotY, backZ - 0.026 * S], [sx * coilSpanW * 0.5, coilTopY, backZ - 0.026 * S], L.rCoil, matRubber, { parent: animGroup, embed: 0.010 * S });
    }
    const coilCount = 7;
    for (let i = 0; i < coilCount; i++) {
        const cy = coilBotY + (coilTopY - coilBotY) * (i / (coilCount - 1));
        makeStrutBetween(`fridge_coil_pipe_${i + 1}`, [-coilSpanW * 0.5, cy, backZ - 0.026 * S], [coilSpanW * 0.5, cy, backZ - 0.026 * S], L.rCoil * 0.85, matRubber, { parent: animGroup, embed: 0.006 * S });
    }

    const cordClip = makeMesh('fridge_power_cord_box', makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
    cordClip.position.set(L.fridgeW * 0.30, L.freezerCenterY + 0.06 * S, backZ - 0.014 * S);
    animGroup.add(cordClip);

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.fridgeH + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelf2Y + 0.008 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [L.drawerInnerW * 0.16, -0.06 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([lowerShell, upperShell, plinth], { name: 'col_fridge_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_fridge_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}