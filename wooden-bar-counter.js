// Asset: wooden_bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden bar counter with front wainscoting, brass foot rail, draft tap tower,
// outward-swinging rear service doors, sliding bartender drawer, and optional overhead stemware rack.

export const meta = {
    id: 'wooden_bar_counter',
    name: 'Wooden Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bar', 'counter', 'tavern', 'pub', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_tavern', 'espresso_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Brass Bar',
            values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.00, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oak Pub Bar',
            values: { colorway: 'oak_tavern', accentColor: '', widthSpan: 1.60, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Espresso Lounge',
            values: { colorway: 'espresso_copper', accentColor: '', widthSpan: 2.40, hasOverheadRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Lounge Glow',
            values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 2.00, hasOverheadRack: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Top Oak Counter',
            values: { colorway: 'oak_tavern', accentColor: '#FFB84D', widthSpan: 2.20, hasOverheadRack: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_bar_stool', 'wall_bottle_shelf', 'vintage_cash_register', 'pub_pendant_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_tavern', 'espresso_copper'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B26', woodDark: '#4A2517', top: '#854B2E', metal: '#D4A24C', steel: '#B8C4D0', accent: '#2C4A3E', glow: '#FF9E2C' },
        oak_tavern: { wood: '#9C6B3F', woodDark: '#6E4726', top: '#B37E4C', metal: '#C89B48', steel: '#AEB9C4', accent: '#7D2F38', glow: '#FFB84D' },
        espresso_copper: { wood: '#3E2B24', woodDark: '#291C18', top: '#593D32', metal: '#C97B4B', steel: '#9DA7B2', accent: '#2E3A4A', glow: '#FF8C42' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const L = strictLayout({
        S,
        topW: widthSpan * S,
        topD: 0.68 * S,
        topThick: 0.064 * S,
        barH: 1.06 * S,
        plinthH: 0.11 * S,
        bodyW: (widthSpan - 0.14) * S,
        bodyD: 0.50 * S,
        bodyZ: -0.05 * S,
        bodyH: 0.886 * S,
        railY: 0.18 * S,
        rRail: 0.020 * S,
        drawerH: 0.125 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S,
        rackH: 0.90 * S,
        hasOverheadRack
    });

    const bodyFrontZ = L.bodyZ + L.bodyD * 0.5;
    const bodyBackZ = L.bodyZ - L.bodyD * 0.5;
    const bodyBotY = L.plinthH;
    const bodyTopY = L.barH - L.topThick;

    const matWood = makeMat('mat_bar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_bar_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
    });
    const matTopWood = makeMat('mat_bar_top', 'wood_natural', {
        color: pal.top, roughness: 0.44, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.30
    });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_bar_leather', 'secondary_trim', {
        color: pal.accent, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#CFEBF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
        side: THREE.FrontSide, depthWrite: false
    });
    const matAmberGlass = makeMat('mat_bar_bottle_amber', 'primary_surface', {
        color: '#A85A1C', roughness: 0.14, metalness: 0.10
    });
    const matGreenGlass = makeMat('mat_bar_bottle_green', 'primary_surface', {
        color: '#2F6B43', roughness: 0.14, metalness: 0.10
    });
    const matFoam = makeMat('mat_bar_foam', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.78, metalness: 0.02
    });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bar_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241812';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F5DCA8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('OAK & BRASS', w * 0.5, h * 0.42, w - 84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('CRAFT TAVERN · EST. 1924', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bar_top) matByName.mat_bar_top.color.set(p.top);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.metal);
        if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
        if (matByName.mat_bar_leather) matByName.mat_bar_leather.color.set(p.accent);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bar_glow, g, 1.55);
        }
    });

    // 1. Grounded Plinth & Brass Kickplate
    const plinthMesh = markNamedPart(makeMesh(
        'bar_plinth',
        makeRoundedBox(L.bodyW - 0.02 * S, L.plinthH, L.bodyD - 0.02 * S, 0.012 * S, 2, smooth),
        matWoodDark
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, L.bodyZ);
    animGroup.add(plinthMesh);

    const kickplate = makeMesh(
        'bar_kickplate_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH * 0.72, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    kickplate.position.set(0, L.plinthH * 0.42, bodyFrontZ - 0.004 * S);
    animGroup.add(kickplate);

    // 2. Main Hollow Cabinet Carcass (recessed opening on -Z bartender side)
    const carcassWall = 0.045 * S;
    const carcassRecess = L.bodyD - 0.065 * S;
    const carcassMesh = markNamedPart(makeMesh(
        'bar_cabinet_carcass',
        makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, carcassWall, carcassRecess, 0.010 * S, { upAxis: '-z' }),
        matWood
    ));
    carcassMesh.position.set(0, bodyBotY + L.bodyH * 0.5, L.bodyZ);
    animGroup.add(carcassMesh);

    // 3. Front (+Z) Wainscoting Panels, Pilasters & Brass Sign Plaque
    const bayCount = 3;
    const pilasterW = 0.062 * S;
    const baySpan = (L.bodyW - pilasterW * (bayCount + 1)) / bayCount;
    const wainscotH = L.bodyH - 0.09 * S;
    let centerWainscot = null;

    for (let i = 0; i <= bayCount; i++) {
        const px = -L.bodyW * 0.5 + pilasterW * 0.5 + i * (baySpan + pilasterW);
        const pil = makeMesh(
            `bar_pilaster_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.bodyH + 0.008 * S, 0.036 * S, 0.008 * S, 2, smooth)),
            matWoodDark
        );
        pil.position.set(px, bodyBotY + L.bodyH * 0.5, bodyFrontZ + 0.012 * S);
        const cap = makeMesh(
            `bar_pilaster_cap_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.016 * S, 0.032 * S, 0.048 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        cap.position.set(px, bodyTopY - 0.022 * S, bodyFrontZ + 0.016 * S);
        animGroup.add(pil, cap);

        if (i < bayCount) {
            const bx = px + (baySpan + pilasterW) * 0.5;
            const panel = markNamedPart(makeMesh(
                `bar_wainscot_${i + 1}`,
                makeRecessedPanel(baySpan - 0.016 * S, wainscotH, 0.026 * S, 0.038 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
                matWood
            ));
            panel.position.set(bx, bodyBotY + L.bodyH * 0.5, bodyFrontZ + 0.008 * S);
            animGroup.add(panel);
            if (i === 1) centerWainscot = panel;
        }
    }

    if (centerWainscot) {
        const plaqueW = Math.min(baySpan * 0.78, 0.42 * S);
        const plaqueH = 0.21 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'bar_front_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, centerWainscot, '+z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
        mountSurfaceDecal('bar_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.80], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // Side decorative panels (±X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bar_side_wainscot_${tag}`,
            makeRecessedPanel(0.024 * S, wainscotH, L.bodyD - 0.10 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), bodyBotY + L.bodyH * 0.5, L.bodyZ);
        animGroup.add(sidePanel);
    }

    // 4. Front Brass Foot Rail & Floor Flanges
    const railZ = bodyFrontZ + 0.16 * S;
    const railHalfW = L.bodyW * 0.47;
    const footRail = markNamedPart(makeStrutBetween(
        'bar_footrail_tube',
        [-railHalfW, L.railY, railZ],
        [railHalfW, L.railY, railZ],
        L.rRail, matBrass, { parent: animGroup, embed: 0.0, radialSeg: 12 }
    ));
    const endCapGeo = makeLatheProfile([[0, 0], [L.rRail * 1.35, 0], [L.rRail * 1.35, 0.018 * S], [L.rRail * 0.8, 0.028 * S], [0, 0.030 * S]], 10);
    const flangeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.036 * S, 0.014 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bar_footrail_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * railHalfW, L.railY, railZ);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
    }
    const bracketXs = [-railHalfW + 0.08 * S, 0, railHalfW - 0.08 * S];
    bracketXs.forEach((bx, idx) => {
        const fl = makeMesh(`bar_footrail_flange_${idx + 1}`, flangeGeo, matBrass);
        fl.position.set(bx, 0, railZ);
        animGroup.add(fl);
        makeStrutBetween(`bar_footrail_post_${idx + 1}`, [bx, 0.012 * S, railZ], [bx, L.railY, railZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween(`bar_footrail_tie_${idx + 1}`, [bx, L.railY, railZ], [bx, L.railY, bodyFrontZ - 0.01 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    });
    endCapGeo.dispose();
    flangeGeo.dispose();

    // 5. Thick Bar Countertop, Overhang Corbels, Drink Rail & Under-Counter Cove LED
    const topMesh = markNamedPart(makeMesh(
        'bar_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.020 * S, 2, smooth)),
        matTopWood
    ));
    topMesh.position.set(0, L.barH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const drinkRail = makeMesh(
        'bar_drink_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW - 0.03 * S, 0.024 * S, 0.044 * S, 0.010 * S, 2, 2.4)),
        matWoodDark
    );
    drinkRail.position.set(0, L.barH + 0.008 * S, L.topD * 0.5 - 0.030 * S);
    animGroup.add(drinkRail);

    const corbelPts = [[0, 0], [0.11 * S, 0], [0.11 * S, -0.028 * S], [0.075 * S, -0.085 * S], [0.028 * S, -0.15 * S], [0, -0.16 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (let i = 0; i <= bayCount; i++) {
        const cx = -L.bodyW * 0.5 + pilasterW * 0.5 + i * (baySpan + pilasterW);
        const corbel = makeMesh(`bar_corbel_${i + 1}`, corbelGeo, matWoodDark);
        corbel.position.set(cx, bodyTopY + 0.008 * S, bodyFrontZ + 0.010 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const coveLed = makeMesh(
        'bar_cove_led_strip',
        makeRoundedBox(L.bodyW - 0.08 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    coveLed.position.set(0, bodyTopY - 0.008 * S, bodyFrontZ + 0.042 * S);
    animGroup.add(coveLed);

    // 6. Rear (-Z) Interior Shelf, Bottles, Outward-Swinging Service Doors & Sliding Drawer
    const innerW = L.bodyW - carcassWall * 2;
    const drawerBandY = bodyTopY - L.drawerH * 0.5 - 0.035 * S;
    const upperDeckY = drawerBandY - L.drawerH * 0.5 - 0.018 * S;
    const midShelfY = bodyBotY + (upperDeckY - bodyBotY) * 0.50;

    const shelfDeck = makeMesh('bar_rear_upper_deck', makeRoundedBox(innerW + 0.01 * S, 0.024 * S, carcassRecess - 0.02 * S, 0.005 * S, 1, 2.6), matWoodDark);
    shelfDeck.position.set(0, upperDeckY, L.bodyZ - 0.018 * S);
    const midShelf = markNamedPart(makeMesh('bar_interior_shelf', makeRoundedBox(innerW + 0.01 * S, 0.024 * S, carcassRecess - 0.05 * S, 0.005 * S, 1, 2.6), matWoodDark));
    midShelf.position.set(0, midShelfY, L.bodyZ - 0.005 * S);
    animGroup.add(shelfDeck, midShelf);

    // Interior bottles on mid-shelf (visible when rear doors open)
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.14 * S], [0.020 * S, 0.19 * S],
        [0.015 * S, 0.25 * S], [0.018 * S, 0.265 * S], [0, 0.265 * S]
    ], 10);
    const bottleSpecs = [
        { x: -innerW * 0.28, z: L.bodyZ + 0.04 * S, mat: matAmberGlass },
        { x: -innerW * 0.16, z: L.bodyZ + 0.02 * S, mat: matGreenGlass },
        { x: innerW * 0.20, z: L.bodyZ + 0.03 * S, mat: matAmberGlass }
    ];
    bottleSpecs.forEach((bs, idx) => {
        const b = makeMesh(`bar_shelf_bottle_${idx + 1}`, bottleGeo, bs.mat);
        b.position.set(bs.x, midShelfY + 0.012 * S, bs.z);
        b.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(b);
    });
    bottleGeo.dispose();

    // Twin Outward-Swinging Rear Service Doors (-Z face)
    const doorH = upperDeckY - bodyBotY - 0.042 * S;
    const doorY = bodyBotY + 0.022 * S + doorH * 0.5;
    const doorSpanW = innerW * 0.49;
    const doorHingeX = innerW * 0.5 - 0.004 * S;
    const maxDoorRad = 1.65;

    // Left rear door (hinged at +X, panel extends toward -X; negative Y rotates outward toward -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorY, bodyBackZ - 0.004 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorLPanel = markNamedPart(makeMesh(
        'bar_rear_door_l',
        makeRecessedPanel(doorSpanW, doorH, 0.024 * S, 0.032 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    doorLPanel.position.set(-doorSpanW * 0.5, 0, -0.012 * S);
    const doorLHandle = makeMesh('bar_rear_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    doorLHandle.position.set(-doorSpanW + 0.042 * S, 0.04 * S, -0.032 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    // Right rear door (hinged at -X, panel extends toward +X; positive Y rotates outward toward -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorY, bodyBackZ - 0.004 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorRPanel = markNamedPart(makeMesh(
        'bar_rear_door_r',
        makeRecessedPanel(doorSpanW, doorH, 0.024 * S, 0.032 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    doorRPanel.position.set(doorSpanW * 0.5, 0, -0.012 * S);
    const doorRHandle = makeMesh('bar_rear_handle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    doorRHandle.position.set(doorSpanW - 0.042 * S, 0.04 * S, -0.032 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // Rear Sliding Bartender Utensil Drawer (prismatic_slide along -Z)
    const drawerW = innerW * 0.44;
    const drawerX = innerW * 0.24;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, drawerBandY, bodyBackZ - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bar_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh(
        'bar_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.025 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Rear Speed Rail on the opposite side of the upper drawer bay
    const speedRail = makeMesh(
        'bar_rear_speed_rail',
        makeRecessedPanel(innerW * 0.42, 0.095 * S, 0.11 * S, 0.012 * S, 0.080 * S, 0.005 * S, { upAxis: '+y' }),
        matSteel
    );
    speedRail.position.set(-innerW * 0.25, drawerBandY - 0.01 * S, bodyBackZ - 0.055 * S);
    animGroup.add(speedRail);

    // 7. Countertop Hero Props: Brass Draft Tap Tower, Drip Tray, Frothy Mug & Coasters
    const tapX = -L.topW * 0.22;
    const tapZ = -0.06 * S;
    const dripTray = markNamedPart(makeMesh(
        'bar_drip_tray',
        makeRecessedPanel(0.28 * S, 0.024 * S, 0.16 * S, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }),
        matSteel
    ));
    dripTray.position.set(tapX, L.barH + 0.010 * S, tapZ - 0.06 * S);
    animGroup.add(dripTray);

    const towerColGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.054 * S, 0.024 * S], [0.036 * S, 0.048 * S],
        [0.032 * S, 0.28 * S], [0.042 * S, 0.30 * S], [0.042 * S, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const towerCol = markNamedPart(makeMesh('bar_tap_tower_column', towerColGeo, matBrass));
    towerCol.position.set(tapX, L.barH - 0.006 * S, tapZ + 0.04 * S);
    const towerHead = makeMesh('bar_tap_tower_head', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.072 * S, 0.018 * S, 2, 2.3)), matBrass);
    towerHead.position.set(tapX, L.barH + 0.31 * S, tapZ + 0.04 * S);
    animGroup.add(towerCol, towerHead);
    towerColGeo.dispose();

    const handleGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.012 * S, 0.03 * S], [0.019 * S, 0.11 * S],
        [0.016 * S, 0.145 * S], [0, 0.155 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const hx = tapX + sgn * 0.062 * S;
        const nozzle = makeStrutBetween(`bar_tap_nozzle_${sgn > 0 ? 'l' : 'r'}`, [hx, L.barH + 0.31 * S, tapZ + 0.01 * S], [hx, L.barH + 0.255 * S, tapZ - 0.05 * S], [0.012 * S, 0.008 * S], matSteel, { parent: animGroup, embed: 0.012 * S });
        const lever = makeMesh(`bar_tap_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matWoodDark);
        lever.position.set(hx, L.barH + 0.33 * S, tapZ - 0.01 * S);
        lever.rotation.x = 0.22;
        animGroup.add(lever);
    }
    handleGeo.dispose();

    // Frothy Beer Mug & Leather Coaster on +X side of Countertop
    const mugX = L.topW * 0.26;
    const mugZ = 0.06 * S;
    const coaster = makeMesh('bar_coaster', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.009 * S], [0, 0.009 * S]], 12), matLeather);
    coaster.position.set(mugX, L.barH - 0.001 * S, mugZ);
    const mugBodyGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.03 * S], [0.044 * S, 0.125 * S], [0.040 * S, 0.135 * S], [0, 0.135 * S]
    ], 12);
    const mugBody = markNamedPart(makeMesh('bar_beer_mug', mugBodyGeo, matAmberGlass));
    mugBody.position.set(mugX, L.barH + 0.008 * S, mugZ);
    const mugFoam = makeMesh('bar_beer_foam', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.045 * S, 0.016 * S], [0.034 * S, 0.032 * S], [0, 0.036 * S]], 12), matFoam);
    mugFoam.position.set(mugX, L.barH + 0.138 * S, mugZ);
    const mugHandle = makeMesh(
        'bar_beer_mug_handle',
        makeTaperedTube([[0.040 * S, 0.105 * S, 0], [0.072 * S, 0.098 * S, 0], [0.074 * S, 0.048 * S, 0], [0.040 * S, 0.034 * S, 0]], 0.009 * S, 10, 8),
        matGlass
    );
    mugHandle.position.set(mugX, L.barH + 0.008 * S, mugZ);
    mugHandle.rotation.y = 0.35 + (rand() - 0.5) * 0.2;
    animGroup.add(coaster, mugBody, mugFoam, mugHandle);
    mugBodyGeo.dispose();

    // 8. Optional Overhead Brass & Wood Stemware Rack + Pendant Lamps
    let rackGroup = null;
    if (hasOverheadRack) {
        rackGroup = makeGroup('bar_overhead_rack_group');
        animGroup.add(rackGroup);
        const postX = L.topW * 0.43;
        const postZ = -0.02 * S;
        const rackY = L.barH + L.rackH;
        const postBaseGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.022 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * postX;
            const pBase = makeMesh(`bar_rack_flange_${tag}`, postBaseGeo, matBrass);
            pBase.position.set(px, L.barH - 0.004 * S, postZ);
            rackGroup.add(pBase);
            makeStrutBetween(`bar_rack_post_${tag}`, [px, L.barH - 0.01 * S, postZ], [px, rackY + 0.01 * S, postZ], 0.020 * S, matBrass, { parent: rackGroup, embed: 0.015 * S, radialSeg: 10 });
        }
        postBaseGeo.dispose();

        const rackFrameW = postX * 2 + 0.16 * S;
        const rackFrameD = 0.42 * S;
        const rackFrame = markNamedPart(makeMesh(
            'bar_overhead_frame',
            makeRecessedPanel(rackFrameW, 0.075 * S, rackFrameD, 0.048 * S, 0.055 * S, 0.010 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        rackFrame.position.set(0, rackY, postZ);
        rackGroup.add(rackFrame);

        // Brass Hanging Stemware Rails & 4 Inverted Wine Glasses
        const glassGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.006 * S], [0.006 * S, 0.012 * S],
            [0.006 * S, 0.085 * S], [0.034 * S, 0.115 * S], [0.036 * S, 0.165 * S], [0.028 * S, 0.185 * S], [0, 0.185 * S]
        ], 10);
        const glassCount = 4;
        for (let g = 0; g < glassCount; g++) {
            const gx = -postX * 0.62 + (g / (glassCount - 1)) * (postX * 1.24);
            const rail = makeStrutBetween(`bar_stem_rail_${g + 1}`, [gx, rackY - 0.042 * S, postZ - 0.13 * S], [gx, rackY - 0.042 * S, postZ + 0.13 * S], 0.006 * S, matBrass, { parent: rackGroup, embed: 0.01 * S });
            const wineGlass = makeMesh(`bar_hanging_glass_${g + 1}`, glassGeo, matGlass, false);
            wineGlass.position.set(gx, rackY - 0.046 * S, postZ + (g % 2 === 0 ? 0.04 : -0.04) * S);
            wineGlass.rotation.x = Math.PI;
            rackGroup.add(wineGlass);
        }
        glassGeo.dispose();

        // Twin Warm Brass Pendant Lamps under the Overhead Rack
        const shadeGeo = makeLatheProfile([
            [0, 0.10 * S], [0.024 * S, 0.10 * S], [0.045 * S, 0.065 * S],
            [0.095 * S, 0], [0.084 * S, 0], [0.020 * S, 0.090 * S], [0, 0.090 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * postX * 0.52;
            makeStrutBetween(`bar_pendant_stem_${tag}`, [lx, rackY - 0.02 * S, postZ + 0.14 * S], [lx, rackY - 0.16 * S, postZ + 0.14 * S], 0.007 * S, matBrass, { parent: rackGroup, embed: 0.01 * S });
            const shade = markNamedPart(makeMesh(`bar_pendant_shade_${tag}`, shadeGeo, matBrass));
            shade.position.set(lx, rackY - 0.25 * S, postZ + 0.14 * S);
            const bulb = makeMesh(`bar_pendant_bulb_${tag}`, new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
            bulb.position.set(lx, rackY - 0.23 * S, postZ + 0.14 * S);
            rackGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.barH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_1', animGroup, [L.topW * 0.10, L.barH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [-L.topW * 0.36, L.barH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, carcassMesh, topMesh, footRail], {
        name: 'col_bar_counter_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (rackGroup) {
        addAutoCollider(rackGroup, {
            name: 'col_bar_overhead_rack', type: 'box', parentNode: animGroup, layer: 'prop'
        });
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