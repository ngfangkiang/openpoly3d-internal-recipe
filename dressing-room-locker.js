// Asset: dressing_room_locker | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Two-bay dressing room locker with hinged louvered doors, interior shelves & mirror,
// pull-out ventilated shoe drawer, optional slatted oak bench, and localized vanity LED.

export const meta = {
    id: 'dressing_room_locker',
    name: 'Dressing Room Locker',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'bench_seating'],
    sceneTags: ['locker', 'dressing_room', 'gym', 'changing_room', 'bench', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'varsity_teal', options: ['varsity_teal', 'atelier_cream', 'pro_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.28, step: 0.11 },
        hasBench: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Varsity Locker & Bench', values: { colorway: 'varsity_teal', accentColor: '', widthSpan: 1.04, hasBench: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Locker', values: { colorway: 'atelier_cream', accentColor: '', widthSpan: 0.84, hasBench: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Graphite Open Suite', values: { colorway: 'pro_graphite', accentColor: '', widthSpan: 1.28, hasBench: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Vanity Glow', values: { colorway: 'varsity_teal', accentColor: '#FF9E2C', widthSpan: 1.04, hasBench: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Standalone Atelier Bank', values: { colorway: 'atelier_cream', accentColor: '#00E5FF', widthSpan: 1.15, hasBench: false, openAmount: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_locker_bench', 'vanity_dressing_mirror', 'sports_duffel_bag', 'towel_storage_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['varsity_teal', 'atelier_cream', 'pro_graphite'], 'varsity_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.84, 1.28, 1.04);
    const hasBench = options.hasBench !== undefined ? Boolean(options.hasBench) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBench, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        varsity_teal: { body: '#2F6C73', trim: '#25323B', wood: '#B8834E', metal: '#D4A24C', cloth: '#C93B4B', accent: '#E8A838', glow: '#FF9E2C' },
        atelier_cream: { body: '#E8DFCF', trim: '#5A534C', wood: '#9C6B3F', metal: '#C8A45D', cloth: '#3B6E8C', accent: '#2F6FD6', glow: '#FFF2A6' },
        pro_graphite: { body: '#3B424D', trim: '#22262E', wood: '#7D5432', metal: '#B8C4D0', cloth: '#D95D39', accent: '#00B8D4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.varsity_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        cabH: 1.92 * S,
        cabD: 0.52 * S,
        plinthH: 0.08 * S,
        lowerZoneH: 0.38 * S,
        crownH: 0.075 * S,
        wallT: 0.032 * S,
        bayGap: 0.008 * S,
        seatY: 0.45 * S,
        benchD: 0.36 * S,
        benchThick: 0.034 * S,
        doorThick: 0.024 * S,
        drawerH: 0.24 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.30 * S,
        hasBench: hasBench ? 1 : 0,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.42)
    });

    const bodyStartY = L.plinthH + L.lowerZoneH;
    const bodyH = L.cabH - bodyStartY - L.crownH;
    const bayOuterW = (L.cabW - L.bayGap) * 0.5;
    const bayInnerW = bayOuterW - L.wallT * 2;
    const bayInnerD = L.cabD - 0.042 * S;
    const bayCenterOffset = bayOuterW * 0.5 + L.bayGap * 0.5;
    const doorW = bayOuterW - 0.016 * S;
    const doorH = bodyH - 0.020 * S;
    const doorCenterY = bodyStartY + bodyH * 0.5;
    const shelfY = bodyStartY + bodyH - 0.34 * S;
    const drawerW = L.cabW * 0.62;
    const drawerCenterY = L.plinthH + L.lowerZoneH * 0.5 - 0.01 * S;

    const matBody = makeMat('mat_locker_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_locker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.40,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matWood = makeMat('mat_locker_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_locker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_locker_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_locker_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.10
    });
    const matMirror = makeMat('mat_locker_mirror', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.44, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const makeNumberPlateDecal = (numStr, name) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(numStr, w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

    const decalNum01 = makeNumberPlateDecal('01', 'mat_decal_num_01');
    const decalNum02 = makeNumberPlateDecal('02', 'mat_decal_num_02');

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.varsity_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
        if (matByName.mat_locker_trim) matByName.mat_locker_trim.color.set(p.trim);
        if (matByName.mat_locker_wood) matByName.mat_locker_wood.color.set(p.wood);
        if (matByName.mat_locker_metal) matByName.mat_locker_metal.color.set(p.metal);
        if (matByName.mat_locker_cloth) matByName.mat_locker_cloth.color.set(p.cloth);
        if (matByName.mat_locker_accent) matByName.mat_locker_accent.color.set(p.accent);
        if (matByName.mat_locker_glow) {
            matByName.mat_locker_glow.color.set(g);
            setDayEmissive(matByName.mat_locker_glow, g, 0.22);
            setNightEmissive(matByName.mat_locker_glow, g, 1.55);
        }
    });

    const carcassGroup = makeGroup('locker_carcass_group');
    animGroup.add(carcassGroup);

    const plinth = markNamedPart(makeMesh('locker_plinth', makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.024 * S, 0.010 * S, 2, L.smoothness), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    carcassGroup.add(plinth);

    const lowerBase = markNamedPart(makeMesh('locker_lower_cubby', makeRecessedPanel(L.cabW, L.lowerZoneH, L.cabD, (L.cabW - drawerW) * 0.5 - 0.014 * S, L.drawerD + 0.02 * S, 0.010 * S, { upAxis: '+z' }), matBody));
    lowerBase.position.set(0, L.plinthH + L.lowerZoneH * 0.5, 0);
    carcassGroup.add(lowerBase);

    const bayMeshes = [];
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * bayCenterOffset;
        const bayMesh = markNamedPart(makeMesh(`locker_bay_${tag}`, makeRecessedPanel(bayOuterW, bodyH, L.cabD, L.wallT, bayInnerD, 0.008 * S, { upAxis: '+z' }), matBody));
        bayMesh.position.set(bx, doorCenterY, 0);
        carcassGroup.add(bayMesh);
        bayMeshes.push(bayMesh);

        const shelf = makeMesh(`locker_shelf_${tag}`, makeRoundedBox(bayInnerW - 0.014 * S, 0.022 * S, bayInnerD - 0.036 * S, 0.005 * S, 1, 2.5), matWood);
        shelf.position.set(bx, shelfY, -0.008 * S);
        carcassGroup.add(shelf);

        const rodY = shelfY - 0.055 * S;
        const rRod = 0.009 * S;
        makeStrutBetween(`locker_coat_rod_${tag}`, [bx - bayInnerW * 0.46, rodY, -0.02 * S], [bx + bayInnerW * 0.46, rodY, -0.02 * S], rRod, matMetal, { parent: carcassGroup, embed: 0.012 * S });

        for (const hx of [-0.24, 0.24]) {
            const hookBase = makeMesh(`locker_hook_${tag}_${hx > 0 ? 'a' : 'b'}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.4), matMetal);
            hookBase.position.set(bx + bayInnerW * hx, rodY - 0.14 * S, -L.cabD * 0.5 + 0.052 * S);
            const hookPeg = makeMesh(`locker_hook_peg_${tag}_${hx > 0 ? 'a' : 'b'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.038 * S, 0.004 * S, 1, 2.4), matMetal);
            hookPeg.position.set(bx + bayInnerW * hx, rodY - 0.15 * S, -L.cabD * 0.5 + 0.072 * S);
            hookPeg.rotation.x = -0.35;
            carcassGroup.add(hookBase, hookPeg);
        }
    }

    const rBottle = 0.034 * S;
    const bottleGeo = makeLatheProfile([[0, 0], [rBottle, 0], [rBottle, 0.15 * S], [rBottle * 0.62, 0.185 * S], [rBottle * 0.52, 0.215 * S], [0, 0.215 * S]], 12);
    const bottleMesh = makeMesh('locker_interior_bottle', bottleGeo, matAccent);
    bottleMesh.position.set(bayCenterOffset - bayInnerW * 0.22, shelfY + 0.011 * S, -0.04 * S);
    const towelFold = makeMesh('locker_interior_towel', makeRoundedBox(bayInnerW * 0.52, 0.072 * S, 0.22 * S, 0.024 * S, 2, 2.2), matCloth);
    towelFold.position.set(bayCenterOffset + bayInnerW * 0.12, shelfY + 0.047 * S, -0.02 * S);
    towelFold.rotation.y = 0.05;
    const hangingTowel = makeMesh('locker_hanging_towel', makeRoundedBox(bayInnerW * 0.34, 0.44 * S, 0.052 * S, 0.018 * S, 2, 2.2), matCloth);
    hangingTowel.position.set(bayCenterOffset - bayInnerW * 0.18, shelfY - 0.28 * S, -0.02 * S);
    hangingTowel.rotation.z = 0.03;
    carcassGroup.add(bottleMesh, towelFold, hangingTowel);
    bottleGeo.dispose();

    const crownCap = markNamedPart(makeMesh('locker_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.crownH, L.cabD + 0.034 * S, 0.014 * S, 2, L.smoothness)), matTrim));
    crownCap.position.set(0, L.cabH - L.crownH * 0.5, 0.008 * S);
    const vanityBar = markNamedPart(makeMesh('locker_vanity_led_bar', makeRoundedBox(L.cabW * 0.78, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlow, false));
    vanityBar.position.set(0, L.cabH - L.crownH - 0.004 * S, L.cabD * 0.5 + 0.012 * S);
    carcassGroup.add(crownCap, vanityBar);

    const rTowel = 0.058 * S;
    const topRollGeo = makeLatheProfile([[0, -0.14 * S], [rTowel, -0.14 * S], [rTowel, 0.14 * S], [0, 0.14 * S]], 12);
    const topRoll = makeMesh('locker_top_rolled_towel', topRollGeo, matCloth);
    topRoll.rotation.z = Math.PI * 0.5;
    topRoll.rotation.y = 0.14 + (rand() - 0.5) * 0.06;
    topRoll.position.set(-L.cabW * 0.22, L.cabH + rTowel - 0.008 * S, -0.02 * S);
    const topBox = makeMesh('locker_top_gear_box', makeRoundedBox(0.28 * S, 0.12 * S, 0.24 * S, 0.016 * S, 2, 2.4), matWood);
    topBox.position.set(L.cabW * 0.20, L.cabH + 0.056 * S, -0.01 * S);
    topBox.rotation.y = -0.08;
    carcassGroup.add(topRoll, topBox);
    topRollGeo.dispose();

    const rearPanel = markNamedPart(makeMesh('locker_rear_service_panel', makeRecessedPanel(L.cabW * 0.78, bodyH * 0.76, 0.028 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
    rearPanel.position.set(0, doorCenterY, -L.cabD * 0.5 - 0.008 * S);
    carcassGroup.add(rearPanel);
    for (let i = 0; i < 3; i++) {
        const rearLouver = makeMesh(`locker_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4), matBody);
        rearLouver.position.set(0, bodyStartY + bodyH * 0.76 - i * 0.044 * S, -L.cabD * 0.5 - 0.016 * S);
        rearLouver.rotation.x = 0.32;
        carcassGroup.add(rearLouver);
    }
    const rearConduit = makeMesh('locker_rear_conduit', makeRoundedBox(0.036 * S, L.cabH * 0.84, 0.026 * S, 0.008 * S, 1, 2.5), matMetal);
    rearConduit.position.set(L.cabW * 0.42, L.cabH * 0.48, -L.cabD * 0.5 - 0.012 * S);
    carcassGroup.add(rearConduit);

    const rDial = 0.022 * S;
    const rHinge = 0.010 * S;
    const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.016 * S], [rDial * 0.78, 0.022 * S], [0, 0.022 * S]], 12);
    const hingeGeo = makeLatheProfile([[0, -0.028 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [0, 0.028 * S]], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - 0.014 * S);
        const hingeZ = L.cabD * 0.5 + 0.006 * S;
        const doorLimits = sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] };
        const previewAngle = sgn > 0 ? openAmount * 1.15 : -(Math.max(0, openAmount - 0.45) * 0.65);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, hingeZ], {
            role: `locker_door_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: doorLimits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewAngle, 0] });

        const doorSlab = markNamedPart(makeMesh(`locker_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorThick, 0.010 * S, 2, L.smoothness)), matBody));
        doorSlab.position.set(-sgn * (doorW * 0.5), 0, L.doorThick * 0.5);
        doorOff.add(doorSlab);

        const doorTrimFrame = makeMesh(`locker_door_frame_${tag}`, makeRecessedPanel(doorW - 0.044 * S, doorH - 0.06 * S, 0.014 * S, 0.024 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matTrim);
        doorTrimFrame.position.set(-sgn * (doorW * 0.5), 0, L.doorThick + 0.002 * S);
        doorOff.add(doorTrimFrame);

        for (const tierY of [doorH * 0.34, -doorH * 0.36]) {
            for (let li = 0; li < 3; li++) {
                const slat = makeMesh(`locker_louver_${tag}_${tierY > 0 ? 'u' : 'd'}_${li + 1}`, makeRoundedBox(doorW * 0.58, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4), matTrim);
                slat.position.set(-sgn * (doorW * 0.5), tierY + (1 - li) * 0.032 * S, L.doorThick + 0.007 * S);
                slat.rotation.x = -0.34;
                doorOff.add(slat);
            }
        }

        const plateFrame = makeMesh(`locker_plate_frame_${tag}`, makeRoundedBox(0.115 * S, 0.058 * S, 0.010 * S, 0.004 * S, 1, 2.5), matMetal);
        mountOnBounds(plateFrame, doorSlab, '+z', 0.002 * S, [0, doorH * 0.20, 0.008 * S], doorOff);
        mountSurfaceDecal(`locker_number_decal_${tag}`, plateFrame, sgn > 0 ? decalNum01 : decalNum02, [0.102 * S, 0.048 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });

        const handleX = -sgn * (doorW - 0.056 * S);
        const lockPlate = makeMesh(`locker_lock_plate_${tag}`, makeRoundedBox(0.058 * S, 0.155 * S, 0.014 * S, 0.006 * S, 1, 2.5), matTrim);
        lockPlate.position.set(handleX, -0.02 * S, L.doorThick + 0.007 * S);
        const handleBar = makeMesh(`locker_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
        handleBar.position.set(handleX, -0.03 * S, L.doorThick + 0.022 * S);
        const dialMesh = makeMesh(`locker_dial_${tag}`, dialGeo, matMetal);
        dialMesh.rotation.x = Math.PI * 0.5;
        dialMesh.position.set(handleX, 0.032 * S, L.doorThick + 0.012 * S);
        const ledDot = makeMesh(`locker_led_${tag}`, new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
        ledDot.position.set(handleX, 0.072 * S, L.doorThick + 0.015 * S);
        doorOff.add(lockPlate, handleBar, dialMesh, ledDot);

        for (const hy of [doorH * 0.34, -doorH * 0.34]) {
            const barrel = makeMesh(`locker_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, hingeGeo, matMetal);
            barrel.position.set(0, hy, 0.004 * S);
            doorOff.add(barrel);
        }

        if (sgn > 0) {
            const mirrorFrame = makeMesh('locker_inner_mirror_frame', makeRoundedBox(doorW * 0.62, doorH * 0.44, 0.012 * S, 0.005 * S, 1, 2.5), matMetal);
            mirrorFrame.position.set(-sgn * (doorW * 0.5), 0.06 * S, -0.006 * S);
            const mirrorGlass = makeMesh('locker_inner_mirror_glass', makeRoundedBox(doorW * 0.54, doorH * 0.38, 0.006 * S, 0.003 * S, 1, 2.5), matMirror);
            mirrorGlass.position.set(-sgn * (doorW * 0.5), 0.06 * S, -0.011 * S);
            doorOff.add(mirrorFrame, mirrorGlass);
        }
    }
    dialGeo.dispose();
    hingeGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_shoe_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_shoe_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('locker_shoe_drawer_box', makeRecessedPanel(drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('locker_shoe_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.008 * S, 2, L.smoothness)), matTrim);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('locker_shoe_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0.015 * S, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    let benchGroup = null;
    if (hasBench) {
        benchGroup = makeGroup('locker_bench_group');
        animGroup.add(benchGroup);
        const benchZCenter = L.cabD * 0.5 + L.benchD * 0.5;
        const slatCount = 3;
        const slatD = (L.benchD - 0.045 * S) / slatCount;
        for (let si = 0; si < slatCount; si++) {
            const sz = L.cabD * 0.5 + 0.024 * S + slatD * 0.5 + si * (slatD + 0.010 * S);
            const slat = markNamedPart(makeMesh(`bench_slat_${si + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.020 * S, L.benchThick, slatD, 0.009 * S, 2, 2.4)), matWood));
            slat.position.set(0, L.seatY - L.benchThick * 0.5, sz);
            benchGroup.add(slat);
        }

        const legXAbs = L.cabW * 0.44;
        const frontLegZ = L.cabD * 0.5 + L.benchD - 0.052 * S;
        const legH = L.seatY - L.benchThick + 0.010 * S;
        const rFoot = 0.024 * S;
        const legGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.85, 0.03 * S], [rFoot * 0.82, legH], [0, legH]], 10);
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * legXAbs;
            const fLeg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matTrim));
            fLeg.position.set(lx, 0, frontLegZ);
            benchGroup.add(fLeg);

            const sideRail = makeMesh(`bench_side_apron_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, L.benchD + 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
            sideRail.position.set(lx, L.seatY - L.benchThick - 0.018 * S, benchZCenter - 0.02 * S);
            benchGroup.add(sideRail);

            makeStrutBetween(`bench_lower_stretcher_${tag}`, [lx, 0.09 * S, L.cabD * 0.5 - 0.02 * S], [lx, 0.09 * S, frontLegZ], 0.014 * S, matTrim, { parent: benchGroup, embed: 0.015 * S });
        }
        legGeo.dispose();

        const frontApron = makeMesh('bench_front_apron', makeRoundedBox(legXAbs * 2, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5), matTrim);
        frontApron.position.set(0, L.seatY - L.benchThick - 0.018 * S, frontLegZ);
        benchGroup.add(frontApron);

        addSocket('seat_point', animGroup, [0, L.seatY, benchZCenter], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    }

    addSocket('interior_socket', animGroup, [bayCenterOffset, shelfY + 0.012 * S, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-bayCenterOffset, shelfY + 0.012 * S, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(carcassGroup, { name: 'col_locker_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (benchGroup) {
        addAutoCollider(benchGroup, { name: 'col_locker_bench', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}