// Asset: ottoman | Pack: interior | OpenPoly3D V1.0 Recipe
// Tufted storage ottoman with hinged cushion lid, recessed storage cavity, turned wood legs, and optional slatted lower shelf.

export const meta = {
    id: 'ottoman',
    name: 'Tufted Storage Ottoman',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_footrest', 'openable_storage', 'surface_placement'],
    sceneTags: ['ottoman', 'footstool', 'furniture', 'interior', 'living_room', 'seating', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_velvet', options: ['emerald_velvet', 'cognac_leather', 'oatmeal_boucle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.68, max: 1.24, step: 0.08 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Velvet Hero', values: { colorway: 'emerald_velvet', accentColor: '', widthSpan: 0.96, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Boucle Footstool', values: { colorway: 'oatmeal_boucle', accentColor: '', widthSpan: 0.68, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Cognac Bench', values: { colorway: 'cognac_leather', accentColor: '', widthSpan: 1.24, hasLowerShelf: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lounge Glow', values: { colorway: 'emerald_velvet', accentColor: '#FF9E2C', widthSpan: 0.92, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Leg Cognac Bench', values: { colorway: 'cognac_leather', accentColor: '#00E5FF', widthSpan: 1.08, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tufted_armchair', 'midcentury_coffee_table', 'floor_reading_lamp', 'woven_storage_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_velvet', 'cognac_leather', 'oatmeal_boucle'], 'emerald_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.68, 1.24, 0.96);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_velvet: {
            fabric: '#235E4E', liner: '#E8DCC8', wood: '#764B2A',
            trim: '#4F3420', brass: '#D4A24C', throwCloth: '#C95B48', glow: '#FF9E2C',
            fabricMicro: 'cloth_fold', fabricRough: 0.86
        },
        cognac_leather: {
            fabric: '#9A542B', liner: '#D9CEBC', wood: '#5A3820',
            trim: '#3D2414', brass: '#CFA04E', throwCloth: '#3B5C6E', glow: '#FFB44C',
            fabricMicro: 'leather', fabricRough: 0.72
        },
        oatmeal_boucle: {
            fabric: '#DDD3C2', liner: '#B8A892', wood: '#B48858',
            trim: '#7A5B3E', brass: '#C8A65E', throwCloth: '#5B7C65', glow: '#FFE29A',
            fabricMicro: 'cloth_fold', fabricRough: 0.90
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = widthSpan * S;
    const bodyD = 0.56 * S;
    const legH = 0.145 * S;
    const plinthH = 0.042 * S;
    const boxH = 0.165 * S;
    const lidH = 0.105 * S;
    const wallThick = 0.048 * S;
    const cavityDepth = boxH * 0.78;
    const plinthBotY = legH;
    const boxBotY = plinthBotY + plinthH - 0.006 * S;
    const boxTopY = boxBotY + boxH;
    const cavityFloorY = boxTopY - cavityDepth;
    const lidHingeZ = -bodyD * 0.5 + 0.018 * S;
    const lidW = bodyW + 0.022 * S;
    const lidD = bodyD + 0.022 * S;

    const L = strictLayout({
        S, bodyW, bodyD, legH, plinthH, boxH, lidH, wallThick, cavityDepth,
        plinthBotY, boxBotY, boxTopY, cavityFloorY,
        totalH: boxTopY + lidH,
        plinthW: bodyW - 0.024 * S,
        plinthD: bodyD - 0.024 * S,
        lidW, lidD,
        lidHingeY: boxTopY,
        lidHingeZ,
        lidCenterZ: -lidHingeZ,
        legInsetX: bodyW * 0.5 - 0.075 * S,
        legInsetZ: bodyD * 0.5 - 0.075 * S,
        shelfY: legH * 0.44,
        rLegBot: 0.015 * S,
        rLegTop: 0.027 * S,
        rTuft: 0.016 * S,
        rHinge: 0.011 * S,
        rVent: 0.012 * S,
        rRivet: 0.007 * S,
        tuftCols: widthSpan >= 0.90 ? 3 : 2,
        hasLowerShelf: hasLowerShelf ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matFabric = makeMat('mat_ottoman_fabric', 'primary_surface', {
        color: pal.fabric, roughness: pal.fabricRough, metalness: 0.02,
        microKind: pal.fabricMicro, aoMode: 'warm'
    });
    const matLiner = makeMat('mat_ottoman_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matThrow = makeMat('mat_ottoman_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_ottoman_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matTrim = makeMat('mat_ottoman_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.04,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_ottoman_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ottoman_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ottoman_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE70';
        ctx.lineWidth = Math.max(3, Math.round(h * 0.08));
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = `700 ${Math.round(h * 0.40)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 10', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ottoman_fabric) matByName.mat_ottoman_fabric.color.set(p.fabric);
        if (matByName.mat_ottoman_liner) matByName.mat_ottoman_liner.color.set(p.liner);
        if (matByName.mat_ottoman_throw) matByName.mat_ottoman_throw.color.set(p.throwCloth);
        if (matByName.mat_ottoman_wood) matByName.mat_ottoman_wood.color.set(p.wood);
        if (matByName.mat_ottoman_trim) matByName.mat_ottoman_trim.color.set(p.trim);
        if (matByName.mat_ottoman_brass) matByName.mat_ottoman_brass.color.set(p.brass);
        if (matByName.mat_ottoman_glow) {
            matByName.mat_ottoman_glow.color.set(g);
            setDayEmissive(matByName.mat_ottoman_glow, g, 0.12);
            setNightEmissive(matByName.mat_ottoman_glow, g, 1.45);
        }
    });

    // 1. Hardwood plinth frame & turned legs with brass ferrules
    const plinthMesh = markNamedPart(makeMesh(
        'ottoman_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.5)),
        matWood
    ));
    plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const underGlow = makeMesh(
        'ottoman_under_glow',
        makeRoundedBox(L.plinthW * 0.56, 0.010 * S, L.plinthD * 0.48, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    underGlow.position.set(0, L.plinthBotY - 0.003 * S, 0);
    animGroup.add(underGlow);

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.12, 0.042 * S],
        [L.rLegTop * 0.92, L.legH * 0.72],
        [L.rLegTop, L.legH + 0.018 * S],
        [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.0025 * S, 0],
        [L.rLegBot * 1.12 + 0.0025 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 12);
    const legCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rLegTop + 0.005 * S, 0],
        [L.rLegTop + 0.007 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`ottoman_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`ottoman_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`ottoman_leg_collar_${tag}`, legCollarGeo, matBrass);
            collar.position.set(lx, L.legH - 0.012 * S, lz);
            animGroup.add(leg, ferrule, collar);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    legCollarGeo.dispose();

    if (hasLowerShelf) {
        const railSpanX = L.legInsetX * 2;
        const railSpanZ = L.legInsetZ * 2;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const rail = markNamedPart(makeMesh(
                `ottoman_shelf_rail_${tag}`,
                makeRoundedBox(railSpanX + 0.012 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5),
                matWood
            ));
            rail.position.set(0, L.shelfY, sz * L.legInsetZ);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `ottoman_shelf_side_${tag}`,
                [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
                [sx * L.legInsetX, L.shelfY, L.legInsetZ],
                0.011 * S,
                matWood,
                { parent: animGroup, embed: 0.010 * S }
            );
            for (const sz of [-1, 1]) {
                const brk = makeMesh(
                    `ottoman_shelf_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.026 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.5),
                    matBrass
                );
                brk.position.set(sx * L.legInsetX, L.shelfY, sz * L.legInsetZ);
                animGroup.add(brk);
            }
        }
        const slatCount = widthSpan >= 1.0 ? 6 : 5;
        const usableW = railSpanX - 0.08 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(
                `ottoman_shelf_slat_${i}`,
                makeRoundedBox(0.055 * S, 0.014 * S, railSpanZ - 0.020 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            slat.position.set(u * usableW, L.shelfY + 0.014 * S, 0);
            animGroup.add(slat);
        }
    }

    // 2. Upholstered storage box with true recessed +Y cavity
    const storageBox = markNamedPart(makeMesh(
        'ottoman_storage_box',
        makeRecessedPanel(L.bodyW, L.boxH, L.bodyD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' }),
        matFabric
    ));
    storageBox.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
    animGroup.add(storageBox);

    const lowerWelt = makeMesh(
        'ottoman_lower_welt',
        makeRoundedBox(L.bodyW + 0.012 * S, 0.018 * S, L.bodyD + 0.012 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    lowerWelt.position.set(0, L.boxBotY + 0.014 * S, 0);
    animGroup.add(lowerWelt);

    const innerW = L.bodyW - L.wallThick * 2 - 0.012 * S;
    const innerD = L.bodyD - L.wallThick * 2 - 0.012 * S;
    const interiorLiner = makeMesh(
        'ottoman_interior_liner',
        makeRoundedBox(innerW, 0.010 * S, innerD, 0.004 * S, 1, 2.5),
        matLiner
    );
    interiorLiner.position.set(0, L.cavityFloorY + 0.006 * S, 0);
    animGroup.add(interiorLiner);

    // Folded cozy throw blanket tucked inside the storage cavity
    const throwFold = markNamedPart(makeMesh(
        'ottoman_interior_throw',
        makeRoundedBox(innerW * 0.44, 0.068 * S, innerD * 0.72, 0.022 * S, 2, 2.15),
        matThrow
    ));
    throwFold.position.set(-innerW * 0.22, L.cavityFloorY + 0.044 * S, 0.012 * S);
    throwFold.rotation.y = 0.06;
    animGroup.add(throwFold);

    const throwBand = makeMesh(
        'ottoman_throw_strap',
        makeRoundedBox(innerW * 0.46, 0.072 * S, 0.028 * S, 0.008 * S, 1, 2.4),
        matTrim
    );
    throwBand.position.set(-innerW * 0.22, L.cavityFloorY + 0.044 * S, 0.012 * S);
    throwBand.rotation.y = 0.06;
    animGroup.add(throwBand);

    // Front brass maker's plaque on plinth + decal
    const frontPlaque = makeMesh(
        'ottoman_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
        matBrass
    );
    mountOnBounds(frontPlaque, plinthMesh, '+z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('ottoman_plaque_decal', frontPlaque, matPlaqueDecal, [0.112 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Side brass carry handles (+/- X)
    const bailGeo = makeTaperedTube([
        [0, 0, -0.055 * S],
        [0.028 * S, -0.014 * S, -0.048 * S],
        [0.032 * S, -0.022 * S, 0],
        [0.028 * S, -0.014 * S, 0.048 * S],
        [0, 0, 0.055 * S]
    ], 0.0075 * S, 12, 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plate = markNamedPart(makeMesh(
            `ottoman_handle_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.145 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        plate.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.boxBotY + L.boxH * 0.52, 0);
        animGroup.add(plate);

        const bail = makeMesh(`ottoman_handle_bail_${tag}`, bailGeo, matBrass);
        bail.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.boxBotY + L.boxH * 0.50, 0);
        if (sx < 0) bail.rotation.y = Math.PI;
        animGroup.add(bail);

        for (const sz of [-1, 1]) {
            const rv = makeMesh(`ottoman_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            rv.position.set(sx * (L.bodyW * 0.5 + 0.011 * S), L.boxBotY + L.boxH * 0.52, sz * 0.052 * S);
            animGroup.add(rv);
        }
    }
    bailGeo.dispose();

    // Rear hardware details (-Z): brass barrel hinges, stitched seam & ventilation grommets
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rHinge, -0.028 * S],
        [L.rHinge, 0.028 * S],
        [0, 0.028 * S]
    ], 10);
    hingeBarrelGeo.rotateZ(Math.PI * 0.5);

    const ventGeo = makeLatheProfile([
        [0, 0],
        [L.rVent, 0],
        [L.rVent, 0.012 * S],
        [0, 0.012 * S]
    ], 10);
    ventGeo.rotateX(-Math.PI * 0.5);

    const hingeSpacing = L.bodyW * 0.30;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingePlate = markNamedPart(makeMesh(
            `ottoman_rear_hinge_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
            matBrass
        ));
        hingePlate.position.set(sx * hingeSpacing, L.boxTopY - 0.024 * S, -L.bodyD * 0.5 - 0.003 * S);
        const hingeBarrel = makeMesh(`ottoman_rear_hinge_pin_${tag}`, hingeBarrelGeo, matBrass);
        hingeBarrel.position.set(sx * hingeSpacing, L.boxTopY, -L.bodyD * 0.5 - 0.006 * S);
        const vent = makeMesh(`ottoman_rear_vent_${tag}`, ventGeo, matBrass);
        vent.position.set(sx * (L.bodyW * 0.24), L.boxBotY + L.boxH * 0.44, -L.bodyD * 0.5 - 0.002 * S);
        animGroup.add(hingePlate, hingeBarrel, vent);
    }
    hingeBarrelGeo.dispose();
    ventGeo.dispose();

    const rearSeam = makeMesh(
        'ottoman_rear_seam',
        makeRoundedBox(0.014 * S, L.boxH - 0.024 * S, 0.012 * S, 0.005 * S, 1, 2.4),
        matTrim
    );
    rearSeam.position.set(0, L.boxBotY + L.boxH * 0.5, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearSeam);

    // 3. Hinged Tufted Cushion Lid (Zeroed lid_pivot at upper-rear rim)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.48), 0, 0] });

    const lidCushion = markNamedPart(makeMesh(
        'ottoman_lid_cushion',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.044 * S, 3, 2.2),
        matFabric
    ));
    lidCushion.position.set(0, L.lidH * 0.5 + 0.002 * S, L.lidCenterZ);
    lidOff.add(lidCushion);

    const lidWelt = makeMesh(
        'ottoman_lid_welt',
        makeRoundedBox(L.lidW + 0.010 * S, 0.016 * S, L.lidD + 0.010 * S, 0.007 * S, 2, 2.3),
        matTrim
    );
    lidWelt.position.set(0, 0.016 * S, L.lidCenterZ);
    lidOff.add(lidWelt);

    const lidLiner = makeMesh(
        'ottoman_lid_liner',
        makeRoundedBox(innerW - 0.014 * S, 0.012 * S, innerD - 0.014 * S, 0.004 * S, 1, 2.5),
        matWood
    );
    lidLiner.position.set(0, 0.008 * S, L.lidCenterZ);
    lidOff.add(lidLiner);

    // Sculpted button tufting grid on top of the cushion lid
    const tuftGeo = makeLatheProfile([
        [0, 0],
        [L.rTuft, 0.002 * S],
        [L.rTuft * 0.92, 0.012 * S],
        [0, 0.015 * S]
    ], 10);
    const tuftRingGeo = makeLatheProfile([
        [0, 0],
        [L.rTuft * 1.48, 0],
        [L.rTuft * 1.38, 0.006 * S],
        [0, 0.006 * S]
    ], 10);

    const cols = L.tuftCols;
    const tuftSpanX = L.lidW * 0.56;
    const tuftSpanZ = L.lidD * 0.42;
    let tuftIdx = 0;
    for (let r = 0; r < 2; r++) {
        const vz = (r === 0 ? -0.5 : 0.5) * tuftSpanZ;
        for (let c = 0; c < cols; c++) {
            const vx = cols > 1 ? (c / (cols - 1) - 0.5) * tuftSpanX : 0;
            const ring = makeMesh(`ottoman_tuft_ring_${tuftIdx}`, tuftRingGeo, matTrim, false);
            ring.position.set(vx, L.lidH - 0.003 * S, L.lidCenterZ + vz);
            const btn = makeMesh(`ottoman_tuft_btn_${tuftIdx}`, tuftGeo, matFabric);
            btn.position.set(vx, L.lidH - 0.001 * S, L.lidCenterZ + vz);
            lidOff.add(ring, btn);
            tuftIdx++;
        }
    }
    tuftGeo.dispose();
    tuftRingGeo.dispose();

    // Front leather pull tab & brass rivet on lid front edge
    const pullStrap = markNamedPart(makeMesh(
        'ottoman_lid_pull_strap',
        makeRoundedBox(0.036 * S, 0.012 * S, 0.064 * S, 0.005 * S, 1, 2.4),
        matTrim
    ));
    pullStrap.position.set(0, 0.022 * S, L.lidCenterZ + L.lidD * 0.5 + 0.016 * S);
    const pullRivet = makeMesh('ottoman_lid_pull_rivet', rivetGeo, matBrass, false);
    pullRivet.position.set(0, 0.028 * S, L.lidCenterZ + L.lidD * 0.5 + 0.032 * S);
    lidOff.add(pullStrap, pullRivet);
    rivetGeo.dispose();

    // Brass interior lid-stay arm on inner right wall
    makeStrutBetween(
        'ottoman_lid_stay_arm',
        [innerW * 0.44, 0.010 * S, 0.06 * S],
        [innerW * 0.44, 0.010 * S, 0.22 * S],
        0.007 * S,
        matBrass,
        { parent: lidOff, embed: 0.008 * S }
    );

    // 4. Strongly-bound sockets & analytical colliders
    addSocket('seat_point', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidH + 0.002 * S, L.lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.015 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ottoman_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_ottoman_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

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